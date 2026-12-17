import { getServiceSupabase } from "@/lib/documents/server";
import { REFUND_DAYS } from "@/lib/ao-partner/config";
import { getOrCreateCode } from "@/lib/ao-partner/server";
import {
  A1_COURSE,
  A1_COURSE_SLUGS,
  computeA1Plan,
  qualifyingCourseOrder,
  courseInviteLink,
  type A1Plan,
} from "@/lib/billing/a1-live-campaign";

// A1 canlı online kurs: aylık plan ve arkadaş daveti (sunucu). Yeni tablo yok:
// siparişler `orders`, davet bağlantıları `partner_referrals`, nakit ödüller `partner_commissions`.
//
// Arkadaşın "kursa katıldı" sayılması (kötüye kullanıma karşı): peşin ödemesi ya da 2. aylık ödemesi.
// Ödül, bu ödemeden REFUND_DAYS gün sonra kesinleşir.
//   • Davet eden aylık plandaysa → 1 ay bedava (nakit ödül oluşmaz).
//   • Diğer herkes → 1.000 TL "Davet Et, Kazan" bakiyesi (syncCommissions, lib/ao-partner/server.ts).

const DAY = 86_400_000;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://almancaokulum.com";
const norm = (e: string) => String(e || "").trim().toLowerCase();

function valid(o: any): boolean {
  return o && o.status === "completed" && !o.cancelled_at && !o.trash_at;
}

export type FriendRow = {
  alias: string;
  joinedAt: string;
  state: "registered" | "started" | "pending" | "earned" | "cash" | "cancelled";
  countsAt?: string;
};

function maskName(name: string | null | undefined, email: string): string {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return `${email[0]?.toUpperCase() || "?"}***`;
  const first = `${parts[0][0].toLocaleUpperCase("tr")}***`;
  return parts.length > 1 ? `${first} ${parts[parts.length - 1][0].toLocaleUpperCase("tr")}.` : first;
}

/** Davet edenin arkadaşları ve kazanılan bedava ay sayısı. */
export async function friendRewards(referrerEmail: string) {
  const db = getServiceSupabase();
  const me = norm(referrerEmail);
  const { data: refs } = await db.from("partner_referrals").select("referred_email, created_at").eq("referrer_email", me);
  const emails = (refs || []).map((r) => r.referred_email);
  if (!emails.length) return { friends: [] as FriendRow[], freeMonthsEarned: 0 };
  const [{ data: orders }, { data: comms }, { data: users }] = await Promise.all([
    db
      .from("orders")
      .select("id, username, product_slug, status, created_at, cancelled_at, trash_at")
      .in("username", emails)
      .in("product_slug", A1_COURSE_SLUGS),
    db.from("partner_commissions").select("referred_email, status").eq("referrer_email", me),
    db.from("users").select("email, name").in("email", emails),
  ]);
  const cash = new Map((comms || []).map((c: any) => [c.referred_email, c.status]));
  const names = new Map((users || []).map((u: any) => [u.email, u.name]));
  const now = Date.now();
  let freeMonthsEarned = 0;
  const friends: FriendRow[] = (refs || []).map((r) => {
    const mine = (orders || []).filter((o: any) => o.username === r.referred_email && String(o.created_at) >= String(r.created_at).slice(0, 10));
    const q = qualifyingCourseOrder(mine);
    const base = { alias: maskName(names.get(r.referred_email), r.referred_email), joinedAt: String(r.created_at).slice(0, 10) };
    if (cash.has(r.referred_email)) {
      return { ...base, state: cash.get(r.referred_email) === "cancelled" ? "cancelled" : "cash" } as FriendRow;
    }
    if (!q) return { ...base, state: mine.some(valid) ? "started" : "registered" } as FriendRow;
    const countsAt = new Date(new Date(q.created_at).getTime() + REFUND_DAYS * DAY).toISOString();
    if (new Date(countsAt).getTime() > now) return { ...base, state: "pending", countsAt: countsAt.slice(0, 10) } as FriendRow;
    freeMonthsEarned += 1;
    return { ...base, state: "earned", countsAt: countsAt.slice(0, 10) } as FriendRow;
  });
  return { friends, freeMonthsEarned };
}

/** Kişinin ilk kurs ödemesinde davet indirimi alıp alamayacağı. */
export async function friendDiscountEligible(email: string): Promise<boolean> {
  const db = getServiceSupabase();
  const me = norm(email);
  const [{ data: ref }, { data: prior }] = await Promise.all([
    db.from("partner_referrals").select("referrer_email").eq("referred_email", me).maybeSingle(),
    db.from("orders").select("id, status, cancelled_at, trash_at").eq("username", me).in("product_slug", A1_COURSE_SLUGS),
  ]);
  if (!ref?.referrer_email) return false;
  return !(prior || []).some(valid);
}

export type A1Status = A1Plan & {
  code: string;
  inviteLink: string;
  friends: FriendRow[];
  freeMonthsEarned: number;
  friendDiscount: boolean;
  /** Bir sonraki aylık ödemenin günü (aylık plan, tamamlanmadıysa) */
  nextDueAt: string | null;
};

export async function getA1Status(email: string): Promise<A1Status> {
  const db = getServiceSupabase();
  const me = norm(email);
  const [{ data: orders }, rewards, code, discount] = await Promise.all([
    db
      .from("orders")
      .select("username, product_slug, status, created_at, cancelled_at, trash_at")
      .eq("username", me)
      .in("product_slug", A1_COURSE_SLUGS),
    friendRewards(me),
    getOrCreateCode(me),
    friendDiscountEligible(me),
  ]);
  const plan = computeA1Plan(orders || [], me, rewards.freeMonthsEarned);
  return {
    ...plan,
    code,
    inviteLink: courseInviteLink(code, SITE_URL),
    friends: rewards.friends,
    freeMonthsEarned: rewards.freeMonthsEarned,
    friendDiscount: discount,
    nextDueAt: plan.plan === "monthly" && !plan.complete ? plan.coveredUntil : null,
  };
}

export { A1_COURSE };
