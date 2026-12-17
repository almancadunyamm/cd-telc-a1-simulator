// ── Süreli fiyat kampanyaları ───────────────────────────────────────────────
// PayTR tutarı (lib/billing/pricing.ts), paket seçim ekranı, fiyat sayfası ve
// panel kampanya penceresi buradan okur. Süre bitince fiyat kendiliğinden
// eski hâline döner; kod değişikliği gerekmez.

export type PriceCampaign = {
  id: string;
  /** Türkiye saati ile başlangıç / bitiş (bitiş anı dahil değil) */
  startsAt: string;
  endsAt: string;
  percent: number;
  slugs: string[];
};

// 10 Aralık 2026: Gelişim paketlerinde %50 (Zirve dahil değil). Planlanan bitiş 25 Aralık'tı;
// kullanıcı kararıyla 17 Aralık 2026 17:45'te (TR) iptal edildi. Kayıt silinmedi: bu tarihler arasındaki
// siparişlerin fiyatı (AO Partner komisyonu dahil) doğru hesaplanmaya devam eder.
export const GELISIM_CAMPAIGN: PriceCampaign = {
  id: "gelisim-50-2026-12",
  startsAt: "2026-12-10T00:00:00+03:00",
  endsAt: "2026-12-17T17:45:00+03:00",
  percent: 50,
  slugs: ["a1-practice", "a2-practice", "b1-practice"],
};

export const PRICE_CAMPAIGNS: PriceCampaign[] = [GELISIM_CAMPAIGN];

export function isCampaignActive(c: PriceCampaign, at: Date = new Date()): boolean {
  const t = at.getTime();
  return t >= new Date(c.startsAt).getTime() && t < new Date(c.endsAt).getTime();
}

/** Bu ürün için verilen anda geçerli kampanya (yoksa null). */
export function campaignFor(slug: string, at: Date = new Date()): PriceCampaign | null {
  return PRICE_CAMPAIGNS.find((c) => c.slugs.includes(slug) && isCampaignActive(c, at)) ?? null;
}

/** Kampanyalı tutar (kuruş). Tam TL'ye yuvarlanır. */
export function applyCampaign(amountKurus: number, c: PriceCampaign | null): number {
  if (!c || amountKurus <= 0) return amountKurus;
  return Math.round((amountKurus * (100 - c.percent)) / 100 / 100) * 100;
}
