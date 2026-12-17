// ── A1 Canlı Online Kurs (kullanıcı kararları, 17 Aralık 2026 – son hâli) ──────
// 2 ay, haftada 2 gün × 2 ders = haftada 4 ders; 32 canlı ders + 24 ders öğretmen rehberliğinde
// sınav hazırlığı = toplam 56 ders. Ödeme yalnızca kredi kartıyla (PayTR):
//   • Aylık: 2.000 TL (toplam 4.000 TL); her ödeme 1 ay erişim verir. Ay bitmeden panelde
//     hatırlatma çıkar, öğrenci tek tuşla sonraki ayı öder. Ödenmezse 3 gün ek süre, sonra erişim durur.
//   • Peşin: 3.500 TL (2 ayın tamamı).
// Arkadaş daveti ("Davet Et, Kazan" kodu/linkiyle):
//   • Davet edilen: ilk ödemesinde 500 TL indirim (ilk ay 1.500 TL ya da peşin 3.000 TL).
//   • Davet eden (herkes): kursa katılan her arkadaş için 1.000 TL "Davet Et, Kazan" bakiyesi (IBAN'a ödenir).
//   • Arkadaşın ilk kurs ödemesinden 7 gün (iade süresi) sonra kesinleşir.
// Gerçek tutarlar sunucuda: lib/billing/pricing.ts + app/api/paytr/get-token (davet indirimi).

export const A1_MONTHLY_SLUG = "live-a1-aylik";
export const A1_PESIN_SLUG = "live-a1-pesin";
/** İlk sürümün ürünleri (havale / kart); yeni satışta kullanılmaz, eski siparişler kursun tamamı sayılır. */
export const A1_LEGACY_SLUGS = ["live-a1-kampanya", "live-a1-kampanya-kart"];
export const A1_COURSE_SLUGS = [A1_MONTHLY_SLUG, A1_PESIN_SLUG, ...A1_LEGACY_SLUGS];

export const A1_COURSE = {
  months: 2,
  monthly: 2000,
  total: 4000,
  pesin: 3500,
  /** Davet edilen arkadaşın ilk ödemesindeki indirim */
  friendDiscount: 500,
  /** Davet edene, kursa katılan her arkadaş için */
  referralReward: 1000,
  /** Dönem: Ocak 2027 (ilk hafta). Kayıt sayacı bu tarihten sonraki ödemeleri sayar. */
  termLabel: "Ocak dönemi",
  termStart: "Ocak 2027'nin ilk haftası",
  enrollFrom: "2026-12-17T00:00:00+03:00",
  /** Dönemin başlaması için hedef öğrenci sayısı (sayaç) */
  seatGoal: 50,
  /** Sayaç yalnızca kalan yer bu sayıya inince "Son N kişi" gösterir; hedef (50) hiçbir yerde yazmaz (kullanıcı kararı) */
  seatShowLeft: 12,
  liveLessons: 32,
  examLessons: 24,
  totalLessons: 56,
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
  { label: "Kurs süresi", value: "2 ay" },
  { label: "Haftada", value: "2 gün" },
  { label: "Her gün", value: "2 ders" },
  { label: "Haftada toplam", value: "4 ders" },
];

export const A1_CAMPAIGN_FEATURES = [
  "Toplam 56 ders: 32 canlı ders + 24 ders öğretmen rehberliğinde sınav hazırlığı",
  "Haftada 2 gün, her gün 2 ders: haftada 4 ders, 2 ayda A1 tamam",
  "A1 konularının tamamı, sıfırdan ve adım adım",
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
    `Almanca Okulum'da sıfırdan A1 canlı online kurs: 2 ayda 56 ders, QR kodlu sertifika.\n` +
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

/** Arkadaşı "kursa katıldı" saydıran sipariş: ilk geçerli kurs ödemesi (en az 1.500 TL > 1.000 TL ödül). */
export function qualifyingCourseOrder(friendOrders: any[]): any | null {
  const slugOf = (o: any) => String(o.product_slug || o.productSlug || "").toLowerCase();
  const dateOf = (o: any) => String(o.created_at || o.createdAt || "");
  const list = (friendOrders || [])
    .filter((o) => o?.status === "completed" && !o?.cancelled_at && !o?.trash_at && isA1CourseSlug(slugOf(o)))
    .sort((a, b) => dateOf(a).localeCompare(dateOf(b)));
  return list[0] || null;
}
