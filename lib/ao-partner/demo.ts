import { REFERRAL_OPEN } from "@/lib/site-flags";
import { REFUND_DAYS, FIRST_PAYOUT_MIN_STUDENTS } from "@/lib/ao-partner/config";
// AO Partner – Tavsiye ve Kazanç Programı (DEMO).
// Yalnızca doğrudan satış ortaklığı: kullanıcı, kendi bağlantısıyla gelen yeni öğrencinin
// İLK ücretli paket satın alımından komisyon alır. Alt kuşak / ekip / zincirleme kazanç YOK.
// Bu dosyadaki bütün veriler örnektir; veritabanına, referans takibine veya ödemeye bağlı değildir.

export const COMMISSION_RATE = 0.5;
export { REFUND_DAYS, FIRST_PAYOUT_MIN_STUDENTS };
export const DEMO_TODAY = "2026-12-07";
export const DEMO_REF_CODE = "AO12345";
export const DEMO_REF_LINK = `https://almancaokulum.com/?ref=${DEMO_REF_CODE}`;

export type PackageKey = "baslangic" | "gelisim" | "zirve" | "a1kurs";

export const AO_PACKAGES: Record<PackageKey, { name: string; price: number }> = {
  baslangic: { name: "Başlangıç", price: 0 },
  gelisim: { name: "Gelişim", price: 1890 },
  zirve: { name: "Zirve", price: 2490 },
  a1kurs: { name: "A1 Canlı Kurs", price: 4000 },
};

/** A1 canlı kursta davet ödülü oran değil sabit tutardır (lib/billing/a1-live-campaign.ts). */
export const A1_COURSE_REWARD = 1000;

/** Paket başına komisyon (Başlangıç ücretsiz → 0 TL). */
export function commissionFor(pkg: PackageKey, rate = COMMISSION_RATE): number {
  if (pkg === "a1kurs") return A1_COURSE_REWARD;
  return Math.round(AO_PACKAGES[pkg].price * rate);
}

export const GELISIM_COMMISSION = commissionFor("gelisim"); // 945
export const ZIRVE_COMMISSION = commissionFor("zirve"); // 1245

export type ReferralStatus = "free" | "pending" | "approved" | "requested" | "paid" | "cancelled";

export const STATUS_LABEL: Record<ReferralStatus, string> = {
  free: "Kaydoldu, ödeme yok",
  pending: "İade süresi bekleniyor",
  approved: "Onaylandı",
  requested: "Ödeme talep edildi",
  paid: "Ödendi",
  cancelled: "İptal edildi",
};

export type Referral = {
  ref: string; // anonim referans numarası
  alias: string; // maskelenmiş ad
  date: string; // kayıt / satın alma tarihi (YYYY-MM-DD)
  pkg: PackageKey;
  status: ReferralStatus;
  payoutId?: string;
};

export type PayoutStatus = "paid" | "requested" | "rejected";
export type Payout = { id: string; date: string; amount: number; status: PayoutStatus; refs: string[] };

export const PAYOUT_STATUS_LABEL: Record<PayoutStatus, string> = {
  paid: "Ödendi",
  requested: "İnceleniyor",
  rejected: "Reddedildi",
};

export function saleAmount(r: Referral): number {
  const real = (r as any).sale;
  return typeof real === "number" && real > 0 ? real : AO_PACKAGES[r.pkg].price;
}

/** İptal/iade ve ücretsiz kayıtlar komisyon oluşturmaz. Gerçek veride sunucunun hesapladığı tutar kullanılır. */
export function referralCommission(r: Referral): number {
  if (r.status === "free" || r.status === "cancelled") return 0;
  const real = (r as any).commission;
  return typeof real === "number" && real > 0 ? real : commissionFor(r.pkg);
}

export function refundEnds(date: string): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + REFUND_DAYS);
  return d.toISOString().slice(0, 10);
}

// ── Örnek veriler (anonim) ─────────────────────────────────────────────
export const DEMO_REFERRALS: Referral[] = [
  { ref: "R-1001", alias: "M*** Y.", date: "2026-09-12", pkg: "zirve", status: "paid", payoutId: "AOP-2026-0001" },
  { ref: "R-1002", alias: "E*** K.", date: "2026-09-20", pkg: "gelisim", status: "paid", payoutId: "AOP-2026-0001" },
  { ref: "R-1003", alias: "S*** D.", date: "2026-09-28", pkg: "baslangic", status: "free" },
  { ref: "R-1004", alias: "A*** T.", date: "2026-10-05", pkg: "gelisim", status: "paid", payoutId: "AOP-2026-0002" },
  { ref: "R-1005", alias: "B*** Ö.", date: "2026-10-11", pkg: "zirve", status: "paid", payoutId: "AOP-2026-0002" },
  { ref: "R-1006", alias: "C*** A.", date: "2026-10-19", pkg: "zirve", status: "cancelled" },
  { ref: "R-1007", alias: "H*** Ş.", date: "2026-10-30", pkg: "gelisim", status: "requested", payoutId: "AOP-2026-0003" },
  { ref: "R-1008", alias: "Z*** E.", date: "2026-11-08", pkg: "zirve", status: "requested", payoutId: "AOP-2026-0003" },
  { ref: "R-1009", alias: "F*** G.", date: "2026-11-14", pkg: "baslangic", status: "free" },
  { ref: "R-1010", alias: "İ*** C.", date: "2026-11-18", pkg: "gelisim", status: "approved" },
  { ref: "R-1011", alias: "O*** B.", date: "2026-11-21", pkg: "zirve", status: "approved" },
  { ref: "R-1012", alias: "D*** U.", date: "2026-11-29", pkg: "gelisim", status: "pending" },
  { ref: "R-1013", alias: "N*** P.", date: "2026-12-03", pkg: "zirve", status: "pending" },
  { ref: "R-1014", alias: "K*** L.", date: "2026-12-05", pkg: "baslangic", status: "free" },
];

export const DEMO_PAYOUTS: Payout[] = [
  { id: "AOP-2026-0001", date: "2026-10-20", amount: 2190, status: "paid", refs: ["R-1001", "R-1002"] },
  { id: "AOP-2026-0002", date: "2026-11-15", amount: 2190, status: "paid", refs: ["R-1004", "R-1005"] },
  { id: "AOP-2026-0003", date: "2026-12-02", amount: 2190, status: "requested", refs: ["R-1007", "R-1008"] },
];

// Panelde farklı aşamaları görebilmek için ek demo senaryoları
export type ScenarioKey = "active" | "two" | "one" | "new";
export const SCENARIOS: Record<ScenarioKey, { label: string; referrals: Referral[]; payouts: Payout[] }> = {
  active: { label: "Aktif ortak", referrals: DEMO_REFERRALS, payouts: DEMO_PAYOUTS },
  two: {
    label: "2/2 öğrenci",
    referrals: [
      { ref: "R-4001", alias: "Y*** K.", date: "2026-11-03", pkg: "gelisim", status: "approved" },
      { ref: "R-4002", alias: "R*** A.", date: "2026-11-12", pkg: "zirve", status: "approved" },
      { ref: "R-4003", alias: "U*** T.", date: "2026-11-30", pkg: "baslangic", status: "free" },
    ],
    payouts: [],
  },
  one: {
    label: "1/2 öğrenci",
    referrals: [
      { ref: "R-2001", alias: "T*** M.", date: "2026-11-10", pkg: "gelisim", status: "approved" },
      { ref: "R-2002", alias: "G*** R.", date: "2026-11-24", pkg: "baslangic", status: "free" },
      { ref: "R-2003", alias: "P*** S.", date: "2026-12-01", pkg: "zirve", status: "pending" },
    ],
    payouts: [],
  },
  new: {
    label: "Yeni ortak",
    referrals: [{ ref: "R-3001", alias: "L*** V.", date: "2026-12-04", pkg: "baslangic", status: "free" }],
    payouts: [],
  },
};

export type Summary = {
  totalReferred: number; // toplam kazandırılan kullanıcı (ücretsiz dahil)
  paidConverted: number; // ücretli öğrenciye dönüşen (iade/iptal hariç)
  cancelledCount: number;
  confirmedPaid: number; // iade süresi dolmuş ücretli öğrenci (onaylı/talep/ödendi)
  totalEarned: number; // hak edilmiş komisyon = onaylı + talep edilmiş + ödenmiş
  pending: number; // iade süresi bekleyen komisyon
  withdrawable: number; // çekilebilir bakiye (onaylı, henüz talep edilmemiş)
  requested: number; // ödeme talebi bekleyen tutar
  paidOut: number; // bugüne kadar alınan ödeme
  payoutUnlocked: boolean; // ilk ödeme şartı (2 onaylı ücretli öğrenci) tamamlandı mı
  canRequest: boolean;
};

export function summarize(referrals: Referral[], payouts: Payout[]): Summary {
  const sum = (st: ReferralStatus[]) =>
    referrals.filter((r) => st.includes(r.status)).reduce((s, r) => s + referralCommission(r), 0);
  const confirmedPaid = referrals.filter((r) => ["approved", "requested", "paid"].includes(r.status)).length;
  const withdrawable = sum(["approved"]);
  // Şart yalnızca ilk talep için: daha önce ödeme/talep yapılmışsa kilit kalıcı olarak açıktır.
  const payoutUnlocked = !REFERRAL_OPEN || confirmedPaid >= FIRST_PAYOUT_MIN_STUDENTS || payouts.some((p) => p.status !== "rejected");
  return {
    totalReferred: referrals.length,
    paidConverted: referrals.filter((r) => r.pkg !== "baslangic" && r.status !== "cancelled").length,
    cancelledCount: referrals.filter((r) => r.status === "cancelled").length,
    confirmedPaid,
    totalEarned: sum(["approved", "requested", "paid"]),
    pending: sum(["pending"]),
    withdrawable,
    requested: sum(["requested"]),
    paidOut: sum(["paid"]),
    payoutUnlocked,
    canRequest: payoutUnlocked && withdrawable > 0,
  };
}

/** Demo ödeme talebi: onaylı komisyonları "talep edildi"ye çeker, yeni bir talep satırı ekler. Hiçbir yere gönderilmez. */
export function applyDemoRequest(referrals: Referral[], payouts: Payout[], today = DEMO_TODAY) {
  const approved = referrals.filter((r) => r.status === "approved");
  const amount = approved.reduce((s, r) => s + referralCommission(r), 0);
  if (amount <= 0) return { referrals, payouts };
  const no = String(payouts.length + 1).padStart(4, "0");
  const id = `AOP-2026-${no}`;
  return {
    referrals: referrals.map((r) => (r.status === "approved" ? { ...r, status: "requested" as const, payoutId: id } : r)),
    payouts: [...payouts, { id, date: today, amount, status: "requested" as const, refs: approved.map((r) => r.ref) }],
  };
}

// ── Hesaplayıcı ───────────────────────────────────────────────────────
export const CALC_MAX = 10000;

export type CalcOption = "gelisim" | "zirve" | "ortalama";
export const CALC_OPTIONS: { key: CalcOption; label: string; price: number }[] = [
  { key: "gelisim", label: "Gelişim", price: AO_PACKAGES.gelisim.price },
  { key: "zirve", label: "Zirve", price: AO_PACKAGES.zirve.price },
  { key: "ortalama", label: "Ortalama", price: (AO_PACKAGES.gelisim.price + AO_PACKAGES.zirve.price) / 2 }, // 2.190 TL
];
export const calcCommission = (opt: CalcOption) =>
  Math.round(CALC_OPTIONS.find((o) => o.key === opt)!.price * COMMISSION_RATE); // 945 / 1.245 / 1.095

export function sanitizeCount(raw: string | number): number {
  const n = typeof raw === "number" ? raw : Number(String(raw).trim().replace(/\s/g, ""));
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(CALC_MAX, Math.floor(n));
}

export function calcEarnings(count: number, opt: CalcOption) {
  const n = sanitizeCount(count);
  const per = calcCommission(opt);
  return { n, per, total: n * per };
}

export const QUICK_COUNTS = [1, 2, 5, 10, 20, 50, 100];

// ── Biçimlendirme ─────────────────────────────────────────────────────
const tr0 = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });
export const tl = (n: number) => `${tr0.format(Math.round(n))} TL`;
export const num = (n: number) => tr0.format(n);
export const trDate = (iso: string) => {
  if (!/^\d{4}-\d{2}-\d{2}/.test(iso || "")) return "–";
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}.${m}.${y}`;
};

/** IBAN biçim kontrolü (yalnızca demo; TR + 24 rakam ve mod-97). */
export function isValidTrIban(raw: string): boolean {
  const s = raw.replace(/\s/g, "").toUpperCase();
  if (!/^TR\d{24}$/.test(s)) return false;
  const re = s.slice(4) + s.slice(0, 4);
  const digits = re.replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));
  let mod = 0;
  for (const ch of digits) mod = (mod * 10 + Number(ch)) % 97;
  return mod === 1;
}

export function formatIban(raw: string): string {
  return raw
    .replace(/[^0-9a-zA-Z]/g, "")
    .toUpperCase()
    .slice(0, 26)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}
