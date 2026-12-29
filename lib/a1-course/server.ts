import { getServiceSupabase } from "@/lib/documents/server";
import { REFERRAL_OPEN } from "@/lib/site-flags";
import { getOrCreateCode, syncCommissions } from "@/lib/ao-partner/server";
import {
  A1_COURSE,
  A1_COURSE_SLUGS,
  computeA1Plan,
  courseInviteLink,
  type A1Plan,
} from "@/lib/billing/a1-live-campaign";

// A1 canlı online kurs: aylık plan ve arkadaş daveti (sunucu). Yeni tablo yok:
// siparişler `orders`, davet bağlantıları `partner_referrals`, ödüller `partner_commissions`
// (her arkadaş için 1.000 TL, syncCommissions in lib/ao-partner/server.ts).

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://almancaokulum.com";
const norm = (e: string) => String(e || "").trim().toLowerCase();

function valid(o: any): boolean {
  return o && o.status === "completed" && !o.cancelled_at && !o.trash_at;
}

export type FriendRow = {
  alias: string;
  joinedAt: string;
  state: "registered" | "started" | "pending" | "earned" | "requested" | "paid" | "cancelled";
  countsAt?: string;
};

function maskName(name: string | null | undefined, email: string): string {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return `${email[0]?.toUpperCase() || "?"}***`;
  const first = `${parts[0][0].toLocaleUpperCase("tr")}***`;
  return parts.length > 1 ? `${first} ${parts[parts.length - 1][0].toLocaleUpperCase("tr")}.` : first;
}

/** Davet edenin arkadaşları ve kazancı (her kursa katılan arkadaş için 1.000 TL). */
export async function friendRewards(referrerEmail: string) {
  const db = getServiceSupabase();
  const me = norm(referrerEmail);
  try {
    await syncCommissions(me);
  } catch (err: any) {
    console.error("[a1-kurs] syncCommissions", err?.message || err);
  }
  const { data: refs } = await db.from("partner_referrals").select("referred_email, created_at").eq("referrer_email", me);
  const emails = (refs || []).map((r) => r.referred_email);
  if (!emails.length) return { friends: [] as FriendRow[], earned: 0, pending: 0 };
  const [{ data: orders }, { data: comms }, { data: users }] = await Promise.all([
    db.from("orders").select("username, status, cancelled_at, trash_at").in("username", emails),
    db.from("partner_commissions").select("referred_email, status, eligible_at, commission").eq("referrer_email", me),
    db.from("users").select("email, name").in("email", emails),
  ]);
  const byFriend = new Map((comms || []).map((c: any) => [c.referred_email, c]));
  const names = new Map((users || []).map((u: any) => [u.email, u.name]));
  const now = Date.now();
  let earned = 0;
  let pending = 0;
  const friends: FriendRow[] = (refs || []).map((r) => {
    const base = { alias: maskName(names.get(r.referred_email), r.referred_email), joinedAt: String(r.created_at).slice(0, 10) };
    const c: any = byFriend.get(r.referred_email);
    if (!c) {
      const paid = (orders || []).some((o: any) => o.username === r.referred_email && valid(o));
      return { ...base, state: paid ? "started" : "registered" } as FriendRow;
    }
    if (c.status === "cancelled") return { ...base, state: "cancelled" } as FriendRow;
    if (c.status === "active" && new Date(c.eligible_at).getTime() > now) {
      pending += c.commission;
      return { ...base, state: "pending", countsAt: String(c.eligible_at).slice(0, 10) } as FriendRow;
    }
    earned += c.commission;
    return { ...base, state: c.status === "active" ? "earned" : c.status } as FriendRow;
  });
  return { friends, earned, pending };
}

/** Kişinin ilk kurs ödemesinde davet indirimi alıp alamayacağı. */
export async function friendDiscountEligible(email: string): Promise<boolean> {
  if (!REFERRAL_OPEN) return false;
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
  /** Kesinleşen davet kazancı (TL) */
  earned: number;
  /** İade süresi bekleyen davet kazancı (TL) */
  pending: number;
  /** Eski alan: bedava ay artık yok (0) */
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
  const plan = computeA1Plan(orders || [], me);
  return {
    ...plan,
    code,
    inviteLink: courseInviteLink(code, SITE_URL),
    friends: rewards.friends,
    earned: rewards.earned,
    pending: rewards.pending,
    freeMonthsEarned: 0,
    friendDiscount: discount,
    nextDueAt: plan.plan === "monthly" && !plan.complete ? plan.coveredUntil : null,
  };
}

export { A1_COURSE };
