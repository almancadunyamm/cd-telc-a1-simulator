import crypto from "crypto";
import { getServiceSupabase } from "@/lib/documents/server";
import { getPricedProduct } from "@/lib/billing/pricing";
import {
  ELIGIBLE_SLUGS,
  FIRST_PAYOUT_MIN_STUDENTS,
  REFUND_DAYS,
  REF_CODE_RE,
  rateAt,
} from "@/lib/ao-partner/config";
import { isValidTrIban, type Payout, type Referral } from "@/lib/ao-partner/demo";
import { A1_COURSE, A1_COURSE_SLUGS, computeA1Plan, qualifyingCourseOrder } from "@/lib/billing/a1-live-campaign";

// "Davet Et, Kazan" sunucu iş mantığı. Tablolar yalnızca service role ile erişilir (RLS açık, policy yok).
// Komisyon, davet edilen kişinin orders tablosundaki İLK tamamlanmış Gelişim/Zirve siparişinden hesaplanır;
// böylece PayTR, yönetici aktivasyonu ve Shopier siparişlerinin hepsi kapsanır. Mevcut tablolara yazılmaz.

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://almancaokulum.com").replace(/\/+$/, "");
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const DAY = 24 * 60 * 60 * 1000;

type CommissionRow = {
  id: string;
  referrer_email: string;
  referred_email: string;
  order_id: string;
  product_slug: string;
  sale_amount: number;
  rate: number;
  commission: number;
  status: "active" | "requested" | "paid" | "cancelled";
  eligible_at: string;
  payout_id: string | null;
  cancel_reason: string | null;
  created_at: string;
};

type PayoutRow = {
  id: string;
  payout_no: string;
  partner_email: string;
  amount: number;
  full_name: string;
  iban: string;
  status: "requested" | "paid" | "rejected";
  reference: string | null;
  note: string | null;
  requested_at: string;
  processed_at: string | null;
};

const norm = (e: string) => String(e || "").trim().toLowerCase();

function randomCode(): string {
  const bytes = crypto.randomBytes(6);
  let s = "AO";
  for (const b of bytes) s += ALPHABET[b % ALPHABET.length];
  return s;
}

export async function getOrCreateCode(email: string): Promise<string> {
  const db = getServiceSupabase();
  const user = norm(email);
  const { data } = await db.from("partner_codes").select("code").eq("user_email", user).maybeSingle();
  if (data?.code) return data.code;
  for (let i = 0; i < 5; i++) {
    const code = randomCode();
    const { error } = await db.from("partner_codes").insert({ user_email: user, code });
    if (!error) return code;
    // Aynı anda iki istek: önce oluşan kodu döndür
    const again = await db.from("partner_codes").select("code").eq("user_email", user).maybeSingle();
    if (again.data?.code) return again.data.code;
  }
  throw new Error("Davet kodu oluşturulamadı.");
}

export const refLinkFor = (code: string) => `${SITE_URL}/?ref=${code}`;

/** Yeni kayıt olan kullanıcıyı davet edene bağlar. Kayıt akışını asla bozmaz (hata yutulur). */
export async function attachReferral(newEmail: string, rawCode: string | undefined | null, source: "register" | "google") {
  try {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!REF_CODE_RE.test(code)) return;
    const db = getServiceSupabase();
    const referred = norm(newEmail);
    const { data: owner } = await db.from("partner_codes").select("user_email").eq("code", code).maybeSingle();
    if (!owner?.user_email || owner.user_email === referred) return; // geçersiz kod veya kendini davet
    await db
      .from("partner_referrals")
      .upsert({ referred_email: referred, referrer_email: owner.user_email, code, source }, { onConflict: "referred_email", ignoreDuplicates: true });
  } catch (err: any) {
    console.error("[ao-partner] attachReferral", err?.message || err);
  }
}

function orderIsValid(o: any): boolean {
  return o && o.status === "completed" && !o.cancelled_at && !o.trash_at;
}

/** Bir ortağın komisyonlarını orders tablosuna göre günceller (idempotent). */
export async function syncCommissions(referrerEmail: string) {
  const db = getServiceSupabase();
  const referrer = norm(referrerEmail);
  const { data: refs, error: rErr } = await db
    .from("partner_referrals")
    .select("referred_email, created_at")
    .eq("referrer_email", referrer);
  if (rErr) throw rErr;
  if (!refs || refs.length === 0) return;

  const { data: existing, error: cErr } = await db.from("partner_commissions").select("*").eq("referrer_email", referrer);
  if (cErr) throw cErr;
  const byReferred = new Map<string, CommissionRow>((existing || []).map((c: CommissionRow) => [c.referred_email, c]));

  const emails = refs.map((r) => r.referred_email);
  const { data: orders, error: oErr } = await db
    .from("orders")
    .select("id, username, product_slug, status, created_at, cancelled_at, trash_at")
    .in("username", emails)
    .in("product_slug", [...ELIGIBLE_SLUGS, ...A1_COURSE_SLUGS])
    .order("created_at", { ascending: true });
  if (oErr) throw oErr;
  const ordersById = new Map((orders || []).map((o: any) => [String(o.id), o]));

  // A1 canlı kurs: davet eden aylık plandaysa ödülü bedava aydır (lib/a1-course/server.ts), nakit oluşmaz.
  const { data: myCourseOrders } = await db
    .from("orders")
    .select("username, product_slug, status, created_at, cancelled_at, trash_at")
    .eq("username", referrer)
    .in("product_slug", A1_COURSE_SLUGS);
  const referrerMonthly = computeA1Plan(myCourseOrders || [], referrer).plan === "monthly";

  for (const ref of refs) {
    const current = byReferred.get(ref.referred_email);
    if (current) {
      // İptal/iade edilen sipariş: henüz talep edilmemiş komisyon düşer
      if (current.status === "active" && !orderIsValid(ordersById.get(current.order_id))) {
        await db
          .from("partner_commissions")
          .update({ status: "cancelled", cancel_reason: "Sipariş iptal veya iade edildi" })
          .eq("id", current.id)
          .eq("status", "active");
      }
      continue;
    }
    const sinceRef = (o: any) => o.username === ref.referred_email && String(o.created_at) >= String(ref.created_at).slice(0, 10);
    const first = (orders || []).find((o: any) => sinceRef(o) && orderIsValid(o));
    if (!first) continue;
    if (A1_COURSE_SLUGS.includes(first.product_slug)) {
      // A1 canlı kurs: arkadaş peşin ya da 2. ayını ödeyince sayılır; ödül sabit 1.000 TL.
      if (referrerMonthly) continue;
      const q = qualifyingCourseOrder((orders || []).filter(sinceRef));
      if (!q) continue;
      const { error: insA1 } = await db.from("partner_commissions").insert({
        referrer_email: referrer,
        referred_email: ref.referred_email,
        order_id: String(q.id),
        product_slug: q.product_slug,
        sale_amount: A1_COURSE.total,
        rate: A1_COURSE.referralReward / A1_COURSE.total,
        commission: A1_COURSE.referralReward,
        status: "active",
        eligible_at: new Date(new Date(q.created_at).getTime() + REFUND_DAYS * DAY).toISOString(),
      });
      if (insA1 && !String(insA1.message).includes("duplicate")) console.error("[ao-partner] A1 reward insert", insA1.message);
      continue;
    }
    // Satış tutarı sipariş anındaki fiyattır (kampanya dönemindeki indirimli fiyat dahil)
    const product = getPricedProduct(first.product_slug, new Date(first.created_at));
    if (!product || product.amountKurus <= 0) continue;
    const sale = Math.round(product.amountKurus / 100);
    const rate = rateAt(new Date(first.created_at).toISOString());
    if (rate <= 0) continue;
    const eligible = new Date(new Date(first.created_at).getTime() + REFUND_DAYS * DAY).toISOString();
    const { error: insErr } = await db.from("partner_commissions").insert({
      referrer_email: referrer,
      referred_email: ref.referred_email,
      order_id: String(first.id),
      product_slug: first.product_slug,
      sale_amount: sale,
      rate,
      commission: Math.round(sale * rate),
      status: "active",
      eligible_at: eligible,
    });
    if (insErr && !String(insErr.message).includes("duplicate")) console.error("[ao-partner] commission insert", insErr.message);
  }
}

function maskName(name: string | null | undefined, email: string): string {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return `${email[0]?.toUpperCase() || "?"}***`;
  const first = `${parts[0][0].toLocaleUpperCase("tr")}***`;
  return parts.length > 1 ? `${first} ${parts[parts.length - 1][0].toLocaleUpperCase("tr")}.` : first;
}

const refId = (email: string) => `R-${crypto.createHash("sha256").update(email).digest("hex").slice(0, 6).toUpperCase()}`;

function displayStatus(c: CommissionRow, now: number): Referral["status"] {
  if (c.status === "active") return new Date(c.eligible_at).getTime() > now ? "pending" : "approved";
  return c.status;
}

const pkgOf = (slug: string): Referral["pkg"] =>
  A1_COURSE_SLUGS.includes(slug) ? "a1kurs" : slug.endsWith("-master") ? "zirve" : slug.endsWith("-practice") ? "gelisim" : "baslangic";

/** Ortak paneli için kişinin kendi verileri (başkalarının kişisel bilgisi maskelenir). */
export async function getPartnerData(email: string) {
  const db = getServiceSupabase();
  const me = norm(email);
  const code = await getOrCreateCode(me);
  await syncCommissions(me);

  const [{ data: refs }, { data: comms }, { data: pays }] = await Promise.all([
    db.from("partner_referrals").select("referred_email, created_at").eq("referrer_email", me).order("created_at", { ascending: true }),
    db.from("partner_commissions").select("*").eq("referrer_email", me),
    db.from("partner_payouts").select("id, payout_no, amount, status, requested_at, processed_at, reference").eq("partner_email", me).order("requested_at", { ascending: true }),
  ]);

  const emails = (refs || []).map((r) => r.referred_email);
  const names = new Map<string, string>();
  if (emails.length) {
    const { data: users } = await db.from("users").select("email, name").in("email", emails);
    for (const u of users || []) names.set(u.email, u.name);
  }
  const commByReferred = new Map<string, CommissionRow>((comms || []).map((c: CommissionRow) => [c.referred_email, c]));
  const payNo = new Map<string, string>((pays || []).map((p: any) => [p.id, p.payout_no]));
  const now = Date.now();

  const referrals: (Referral & { commission: number; sale: number; eligibleAt?: string })[] = (refs || []).map((r) => {
    const c = commByReferred.get(r.referred_email);
    const base = { ref: refId(r.referred_email), alias: maskName(names.get(r.referred_email), r.referred_email) };
    if (!c) return { ...base, date: String(r.created_at).slice(0, 10), pkg: "baslangic" as const, status: "free" as const, commission: 0, sale: 0 };
    return {
      ...base,
      // Satış tarihi = onay tarihi − iade süresi (komisyon, sipariş tarihinden hesaplanır)
      date: new Date(new Date(c.eligible_at).getTime() - REFUND_DAYS * DAY).toISOString().slice(0, 10),
      pkg: pkgOf(c.product_slug),
      status: displayStatus(c, now),
      payoutId: c.payout_id ? payNo.get(c.payout_id) : undefined,
      commission: c.status === "cancelled" ? 0 : c.commission,
      sale: c.sale_amount,
      eligibleAt: c.eligible_at.slice(0, 10),
    };
  });

  const payouts: (Payout & { reference?: string | null })[] = (pays || []).map((p: any) => ({
    id: p.payout_no,
    date: String((p.status === "paid" ? p.processed_at : p.requested_at) || p.requested_at || "").slice(0, 10),
    amount: p.amount,
    status: p.status,
    refs: (comms || []).filter((c: CommissionRow) => c.payout_id === p.id).map((c: CommissionRow) => refId(c.referred_email)),
    reference: p.status === "paid" ? p.reference : null,
  }));

  return { code, link: refLinkFor(code), referrals, payouts };
}

/** Ödeme talebi: çekilebilir komisyonların tamamı talep edilir. */
export async function requestPayout(email: string, fullNameRaw: string, ibanRaw: string) {
  const db = getServiceSupabase();
  const me = norm(email);
  const fullName = String(fullNameRaw || "").trim().replace(/\s+/g, " ");
  const iban = String(ibanRaw || "").replace(/\s/g, "").toUpperCase();
  if (fullName.split(" ").length < 2 || fullName.length > 120) return { ok: false as const, reason: "Adınızı ve soyadınızı girin." };
  if (!isValidTrIban(iban)) return { ok: false as const, reason: "Geçerli bir TR IBAN girin." };

  await syncCommissions(me);
  const [{ data: comms }, { data: pays }] = await Promise.all([
    db.from("partner_commissions").select("*").eq("referrer_email", me),
    db.from("partner_payouts").select("id, status").eq("partner_email", me),
  ]);
  const now = Date.now();
  const list = (comms || []) as CommissionRow[];
  const approved = list.filter((c) => c.status === "active" && new Date(c.eligible_at).getTime() <= now);
  const confirmed = list.filter((c) => (c.status === "active" && new Date(c.eligible_at).getTime() <= now) || c.status === "requested" || c.status === "paid").length;
  const unlocked = confirmed >= FIRST_PAYOUT_MIN_STUDENTS || (pays || []).some((p: any) => p.status !== "rejected");
  if (!unlocked) return { ok: false as const, reason: "Ödeme talebinde bulunabilmek için en az iki ücretli öğrenci kazandırmanız gerekmektedir." };
  const amount = approved.reduce((s, c) => s + c.commission, 0);
  if (amount <= 0) return { ok: false as const, reason: "Şu anda talep edilebilecek onaylanmış komisyon yok." };

  const d = new Date();
  const payoutNo = `AOP-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
  const { data: payout, error } = await db
    .from("partner_payouts")
    .insert({ payout_no: payoutNo, partner_email: me, amount, full_name: fullName, iban, status: "requested", requested_at: new Date().toISOString() })
    .select("id")
    .single();
  if (error || !payout) throw error || new Error("Talep oluşturulamadı");
  const { error: uErr } = await db
    .from("partner_commissions")
    .update({ status: "requested", payout_id: payout.id })
    .in("id", approved.map((c) => c.id))
    .eq("status", "active");
  if (uErr) throw uErr;
  return { ok: true as const, payoutNo, amount };
}

// ── Yönetici ──────────────────────────────────────────────────────────
export async function adminOverview() {
  const db = getServiceSupabase();
  const { data: referrers } = await db.from("partner_referrals").select("referrer_email");
  const unique = Array.from(new Set((referrers || []).map((r) => r.referrer_email)));
  for (const r of unique) await syncCommissions(r);

  const [{ data: codes }, { data: refs }, { data: comms }, { data: pays }] = await Promise.all([
    db.from("partner_codes").select("user_email, code, created_at"),
    db.from("partner_referrals").select("referred_email, referrer_email, created_at, source"),
    db.from("partner_commissions").select("*").order("created_at", { ascending: false }),
    db.from("partner_payouts").select("*").order("requested_at", { ascending: false }),
  ]);
  const now = Date.now();
  const partners = (codes || []).map((c: any) => {
    const my = (comms || []).filter((x: CommissionRow) => x.referrer_email === c.user_email);
    return {
      email: c.user_email,
      code: c.code,
      referrals: (refs || []).filter((r: any) => r.referrer_email === c.user_email).length,
      paid: my.filter((x: CommissionRow) => x.status !== "cancelled").length,
      earned: my.filter((x: CommissionRow) => x.status !== "cancelled" && (x.status !== "active" || new Date(x.eligible_at).getTime() <= now)).reduce((s: number, x: CommissionRow) => s + x.commission, 0),
      pending: my.filter((x: CommissionRow) => x.status === "active" && new Date(x.eligible_at).getTime() > now).reduce((s: number, x: CommissionRow) => s + x.commission, 0),
    };
  });
  return {
    partners: partners.filter((p) => p.referrals > 0).concat(partners.filter((p) => p.referrals === 0)),
    commissions: (comms || []).map((c: CommissionRow) => ({ ...c, display: displayStatus(c, now) })),
    payouts: (pays || []) as PayoutRow[],
  };
}

export async function adminMarkPaid(payoutId: string, reference: string) {
  const db = getServiceSupabase();
  const ref = String(reference || "").trim().slice(0, 120);
  if (!ref) return { ok: false as const, reason: "İşlem / dekont numarası girin." };
  const { data, error } = await db
    .from("partner_payouts")
    .update({ status: "paid", reference: ref, processed_at: new Date().toISOString() })
    .eq("id", payoutId)
    .eq("status", "requested")
    .select("id");
  if (error) throw error;
  if (!data?.length) return { ok: false as const, reason: "Talep bulunamadı veya zaten işlenmiş." };
  await db.from("partner_commissions").update({ status: "paid" }).eq("payout_id", payoutId).eq("status", "requested");
  return { ok: true as const };
}

export async function adminReject(payoutId: string, note: string) {
  const db = getServiceSupabase();
  const { data, error } = await db
    .from("partner_payouts")
    .update({ status: "rejected", note: String(note || "").trim().slice(0, 300) || null, processed_at: new Date().toISOString() })
    .eq("id", payoutId)
    .eq("status", "requested")
    .select("id");
  if (error) throw error;
  if (!data?.length) return { ok: false as const, reason: "Talep bulunamadı veya zaten işlenmiş." };
  // Komisyonlar tekrar çekilebilir bakiyeye döner
  await db.from("partner_commissions").update({ status: "active", payout_id: null }).eq("payout_id", payoutId).eq("status", "requested");
  return { ok: true as const };
}

export async function adminCancelCommission(id: string, reason: string) {
  const db = getServiceSupabase();
  const { data, error } = await db
    .from("partner_commissions")
    .update({ status: "cancelled", cancel_reason: String(reason || "Yönetici iptali").trim().slice(0, 200) })
    .eq("id", id)
    .eq("status", "active")
    .select("id");
  if (error) throw error;
  if (!data?.length) return { ok: false as const, reason: "Yalnızca talep edilmemiş komisyonlar iptal edilebilir." };
  return { ok: true as const };
}
