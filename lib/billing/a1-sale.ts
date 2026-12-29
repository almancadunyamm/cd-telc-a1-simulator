import { PRICING_CATALOG } from "./pricing";

// A1 canlı kursun satıştaki ürünü (29 Aralık 2026 kararı): canlı kurs fiyat listesindeki "live-a1".
// Eski aylık / peşin ürünler (live-a1-aylik, live-a1-pesin) yeni öğrenciye satılmaz; aylık plandaki
// mevcut öğrenci kalan ayını panelinden öder. Fiyat tek yerde: lib/billing/pricing.ts.
export const A1_SALE_SLUG = "live-a1";
export const A1_SALE_PRICE = PRICING_CATALOG[A1_SALE_SLUG].amountKurus / 100;
/** Canlı kurs siparişinin erişim süresi (lib/access/level-access.ts ile aynı) */
export const A1_SALE_ACCESS_MONTHS = 6;
/** Dönem kayıt sayacına giren ürünler (eski A1 ürünlerine ek olarak) */
export const A1_SALE_SLUGS = ["live-a1", "live-a1-a2", "live-a1-a2-b1"];

/** Kayıt ve ödeme akışının okuduğu seçili paket */
export function selectA1Course() {
  localStorage.setItem("selected_product_slug", A1_SALE_SLUG);
  localStorage.setItem("selectedProductSlug", A1_SALE_SLUG);
  localStorage.setItem("pending_payment_slug", A1_SALE_SLUG);
  localStorage.setItem("product_selected_at", String(Date.now()));
}
