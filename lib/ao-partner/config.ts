import { REFERRAL_OPEN } from "@/lib/site-flags";

// "Davet Et, Kazan" (AO Partner) – ortak ayarlar (istemci ve sunucu).
// Kararlar (7 Aralık 2026): yalnızca Gelişim ve Zirve %50, iade süresi 7 gün, davet çerezi 30 gün.

/** true (7 Aralık 2026'dan beri): /ao-partner herkese açık ve öğrenci panelinin menüsünde "Davet Et, Kazan" görünür.
 *  false yapılırsa sayfa yeniden yalnızca yönetici şifresiyle açılır ve menüden kalkar. */
export const AO_PARTNER_PUBLIC = true;

/** Öğrenci panelindeki "Davet Et, Kazan" menüsü ve sekmesi (17 Aralık 2026: yeni A1 davet sistemiyle yeniden açık). */
export const AO_PARTNER_MENU: boolean = REFERRAL_OPEN; // kapanış: lib/site-flags.ts

/** Öğrenci paneli menüsündeki öğenin anahtarı (sekme değil, /ao-partner sayfasını açar). */
export const AO_PARTNER_MENU_KEY = "aopartner";

export const PARTNER_PAGE = "/ao-partner";
export const REF_COOKIE = "ao_ref";
export const REF_COOKIE_DAYS = 30;
export const REFUND_DAYS = 7;
export const FIRST_PAYOUT_MIN_STUDENTS = 2;

/** Komisyon oranı geçmişi: oran değişirse yeni satır eklenir; komisyon, siparişin tarihindeki orandan hesaplanır. */
// 17 Aralık 2026 18:00 (TR): Gelişim/Zirve %50 komisyonu kapandı (kullanıcı kararı); bu tarihten sonraki
// dijital paket satışları komisyon oluşturmaz, daha önce hak edilmiş komisyonlar korunur.
// Program artık A1 Canlı Online Kurs davetine dayanır: her arkadaş 1.000 TL (lib/billing/a1-live-campaign.ts).
export const RATE_HISTORY: { from: string; rate: number }[] = [
  { from: "2026-01-01T00:00:00Z", rate: 0.5 },
  { from: "2026-12-17T15:00:00.000Z", rate: 0 },
];

export function rateAt(iso: string): number {
  let r = 0;
  for (const h of RATE_HISTORY) if (iso >= h.from) r = h.rate;
  return r;
}

/** Komisyon oluşturan ürünler: dijital Gelişim (practice) ve Zirve (master). */
export const ELIGIBLE_SLUGS = ["a1-practice", "a2-practice", "b1-practice", "a1-master", "a2-master", "b1-master"];

export const REF_CODE_RE = /^AO[A-HJ-NP-Z2-9]{6}$/;
