// ── A1 Canlı Online Kurs kampanyası (Aralık 2026) ───────────────────────────
// Ana sayfa butonu → /a1-canli-kurs bilgi sayfası → kayıt → ödeme yöntemi seçimi.
//   • Peşin (banka havalesi): 2.500 TL. IBAN gösterilir, öğrenci dekontu WhatsApp'tan gönderir,
//     yönetici "Sipariş aktifleştir" ekranından açar.
//   • Kredi kartı: 3.000 TL (PayTR). PayTR'de taksit açıksa ödeme sayfasında seçilir; değilse öğrenci
//     ödemeden sonra kendi bankasıyla (mobil bankacılık) taksitlendirir. 4 taksit = aylık 750 TL.
// Gerçek tutarlar lib/billing/pricing.ts'te (sunucu tarafı); buradaki sayılar yalnızca gösterim içindir.

export const A1_CAMPAIGN_SLUG = "live-a1-kampanya"; // peşin / havale
export const A1_CAMPAIGN_CARD_SLUG = "live-a1-kampanya-kart"; // kredi kartı

export const A1_CAMPAIGN_PRICES = {
  card: 3000, // kredi kartı (kursun normal ücreti)
  pesin: 2500, // peşin ödeme, banka havalesi
  installments: 4,
  /** 4 taksitte aylık karşılık */
  monthly: 750,
};

// Havale bilgileri. IBAN boş kaldığı sürece ödeme ekranında
// "Banka bilgilerini WhatsApp'tan iste" butonu gösterilir.
export const BANK_TRANSFER = {
  recipient: "Sultan Sağlam",
  bank: "Türkiye İş Bankası",
  iban: "TR71 0006 4000 0011 2890 3810 63",
};

export const WHATSAPP_NUMBER = "905013434419";

export function isA1CampaignSlug(slug: string | null | undefined): boolean {
  const s = String(slug || "").toLowerCase();
  return s === A1_CAMPAIGN_SLUG || s === A1_CAMPAIGN_CARD_SLUG;
}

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
