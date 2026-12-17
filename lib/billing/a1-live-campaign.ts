// ── A1 Canlı Online Kurs (kullanıcı kararları, 17 Aralık 2026) ─────────────────
// Ödeme yalnızca kredi kartıyla (PayTR), havale yok:
//   • Peşin: 3.500 TL (4 ay).
//   • Aylık: 1.000 TL; her ödeme 1 ay erişim verir. Ay bitmeden panelde hatırlatma çıkar,
//     öğrenci tek tuşla sonraki ayı öder. Ödenmezse 3 gün ek süre, sonra erişim durur.
// Arkadaş daveti ("Davet Et, Kazan" kodu/linkiyle):
//   • Davet edilen: ilk ödemesinde 250 TL indirim (ilk ay 750 TL ya da peşin 3.250 TL).
//   • Davet eden aylık ödüyorsa: kursa katılan her arkadaş = 1 ay bedava (4 arkadaş = kurs bedava).
//   • Davet eden peşin ödediyse ya da kursta değilse: her arkadaş = 1.000 TL "Davet Et, Kazan" bakiyesi.
//   • Arkadaşın ödemesi 7 günlük iade süresi dolunca sayılır.
// Gerçek tutarlar sunucuda: lib/billing/pricing.ts + app/api/paytr/get-token (davet indirimi).

export const A1_MONTHLY_SLUG = "live-a1-aylik";
export const A1_PESIN_SLUG = "live-a1-pesin";
/** İlk sürümün ürünleri (havale / kart); yeni satışta kullanılmaz, eski siparişler 4 ay sayılır. */
export const A1_LEGACY_SLUGS = ["live-a1-kampanya", "live-a1-kampanya-kart"];
export const A1_COURSE_SLUGS = [A1_MONTHLY_SLUG, A1_PESIN_SLUG, ...A1_LEGACY_SLUGS];

export const A1_COURSE = {
  months: 4,
  monthly: 1000,
  total: 4000,
  pesin: 3500,
  /** Davet edilen arkadaşın ilk ödemesindeki indirim */
  friendDiscount: 250,
  /** Davet edene, kursa katılan her arkadaş için (TL ya da 1 ay) */
  referralReward: 1000,
  /** Aylık ödemede ay bitiminden sonraki ek süre */
  graceDays: 3,
  /** Ödeme hatırlatmasının çıkacağı gün sayısı (ay bitmeden) */
  remindDays: 5,
};

export const WHATSAPP_NUMBER = "905013434419";

export function isA1CourseSlug(slug: string | null | undefined): boolean {
  return A1_COURSE_SLUGS.includes(String(slug || "").toLowerCase());
}
/** Ödeme ekranında yöntem seçimini gösteren ürünler */
export const isA1CampaignSlug = isA1CourseSlug;

export function formatTL(n: number): string {
  return `${n.toLocaleString("tr-TR")} TL`;
}

export function whatsappLink(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const A1_CAMPAIGN_FACTS = [
  { label: "Kurs süresi", value: "4 ay" },
  { label: "Haftada", value: "1 gün" },
  { label: "Her derste", value: "2 × 30 dk" },
  { label: "Toplam", value: "32 canlı ders" },
];

export const A1_CAMPAIGN_FEATURES = [
  "Toplam 32 canlı ders: A1 konularının tamamı, sıfırdan ve adım adım",
  "20 derslik öğretmen rehberliğinde sınav hazırlığı",
  "A1 ders dokümanları, konu özetleri ve çalışma materyalleri",
  "A1 sınavlarında çıkmış soru tipleri ve örnek deneme sınavları",
  "Ders kayıtlarına dilediğin zaman tekrar erişim",
  "Kelime çalışmaları, online testler ve pratik uygulamalar",
  "Kurs sonunda QR kodlu, doğrulanabilir katılım sertifikası",
];

/** Arkadaşa gönderilecek hazır WhatsApp mesajı */
export function inviteMessage(link: string): string {
  return (
    `Almanca öğrenmeye başlıyorum, sen de gel birlikte öğrenelim! 🇩🇪\n` +
    `Almanca Okulum'da sıfırdan A1 canlı online kurs: 4 ay, 32 canlı ders, QR kodlu sertifika.\n` +
    `Bu linkle kaydolursan ilk ödemende ${formatTL(A1_COURSE.friendDiscount)} indirim alırsın 👇\n${link}`
  );
}

/** Davet linki doğrudan kurs sayfasına gitsin */
export function courseInviteLink(code: string, siteUrl = "https://almancaokulum.com"): string {
  return `${siteUrl.replace(/\/+$/, "")}/a1-canli-kurs?ref=${code}`;
}

// ── Aylık plan hesabı (öğrenci paneli, sunucu ve erişim hesabı aynı fonksiyonu kullanır) ──

const DAY = 86_400_000;

function addMonthsIso(iso: string, months: number): string {
  const d = new Date(iso);
  d.setMonth(d.getMonth() + months);
  return d.toISOString();
}

function validOrder(o: any): boolean {
  return ["completed", "active"].includes(o?.status) && !o?.cancelled_at && !o?.trash_at;
}

export type A1Plan = {
  plan: "monthly" | "pesin" | null;
  /** İlk kurs ödemesinin tarihi */
  startedAt: string | null;
  paidMonths: number;
  freeMonths: number;
  coveredMonths: number;
  /** Ödenmiş / bedava ayların bittiği an (ek süre hariç) */
  coveredUntil: string | null;
  /** Erişimin gerçekten kapandığı an (aylıkta ek süre dahil) */
  accessEnd: string | null;
  complete: boolean;
};

/** Öğrencinin A1 kurs siparişlerinden plan durumunu hesaplar. freeMonthsEarned: davetle kazanılan aylar. */
export function computeA1Plan(orders: any[], username: string, freeMonthsEarned = 0): A1Plan {
  const me = String(username || "").trim().toLowerCase();
  const slugOf = (o: any) => String(o.product_slug || o.productSlug || "").toLowerCase();
  const dateOf = (o: any) => String(o.created_at || o.createdAt || "");
  const mine = (orders || [])
    .filter((o) => String(o.username || "").trim().toLowerCase() === me && validOrder(o) && isA1CourseSlug(slugOf(o)))
    .sort((a, b) => dateOf(a).localeCompare(dateOf(b)));
  const empty: A1Plan = { plan: null, startedAt: null, paidMonths: 0, freeMonths: 0, coveredMonths: 0, coveredUntil: null, accessEnd: null, complete: false };
  if (!mine.length) return empty;
  const pesin = mine.find((o) => slugOf(o) !== A1_MONTHLY_SLUG);
  if (pesin) {
    const start = dateOf(pesin);
    const end = addMonthsIso(start, A1_COURSE.months);
    return { plan: "pesin", startedAt: start, paidMonths: A1_COURSE.months, freeMonths: 0, coveredMonths: A1_COURSE.months, coveredUntil: end, accessEnd: end, complete: true };
  }
  const startedAt = dateOf(mine[0]);
  const paidMonths = Math.min(A1_COURSE.months, mine.length);
  const freeMonths = Math.max(0, Math.min(A1_COURSE.months - paidMonths, freeMonthsEarned));
  const coveredMonths = paidMonths + freeMonths;
  const coveredUntil = addMonthsIso(startedAt, coveredMonths);
  const complete = coveredMonths >= A1_COURSE.months;
  const accessEnd = complete ? coveredUntil : new Date(new Date(coveredUntil).getTime() + A1_COURSE.graceDays * DAY).toISOString();
  return { plan: "monthly", startedAt, paidMonths, freeMonths, coveredMonths, coveredUntil, accessEnd, complete };
}

/** Arkadaşı "kursa katıldı" saydıran sipariş: peşin sipariş ya da 2. aylık ödeme (hangisi önce). */
export function qualifyingCourseOrder(friendOrders: any[]): any | null {
  const slugOf = (o: any) => String(o.product_slug || o.productSlug || "").toLowerCase();
  const dateOf = (o: any) => String(o.created_at || o.createdAt || "");
  const list = (friendOrders || []).filter((o) => o?.status === "completed" && !o?.cancelled_at && !o?.trash_at && isA1CourseSlug(slugOf(o)))
    .sort((a, b) => dateOf(a).localeCompare(dateOf(b)));
  const pesin = list.find((o) => slugOf(o) !== A1_MONTHLY_SLUG);
  const second = list.filter((o) => slugOf(o) === A1_MONTHLY_SLUG)[1];
  const cands = [pesin, second].filter(Boolean).sort((a, b) => dateOf(a).localeCompare(dateOf(b)));
  return cands[0] || null;
}
