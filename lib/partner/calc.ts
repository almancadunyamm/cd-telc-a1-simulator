// AO Partner – Kazanç Hesaplayıcı (yalnızca simülasyon, gerçek komisyon altyapısı yok).
// Formül:
//   Öğrenci sayısı(k) = doğrudan × çarpan^(k−1)
//   Kuşak kazancı(k)  = öğrenci sayısı(k) × paket fiyatı × oran(k)
//   Toplam            = 7 kuşağın toplamı

export const PARTNER_RATES = [0.1, 0.07, 0.05, 0.03, 0.02, 0.02, 0.01] as const;

// Bir satıştan dağıtılabilecek toplam komisyon en fazla %30.
export const MAX_TOTAL_RATE = 0.3;

export const PARTNER_PACKAGES = [
  { key: "gelisim", name: "Gelişim Paketi", price: 1890 },
  { key: "zirve", name: "Zirve Paketi", price: 2490 },
  { key: "ortalama", name: "Ortalama paket bedeli", price: 2190 },
] as const;

export type PartnerPackageKey = (typeof PARTNER_PACKAGES)[number]["key"];

// Giriş sınırları (negatif, geçersiz ve aşırı büyük değerlere karşı)
export const DIRECT_MIN = 0;
export const DIRECT_MAX = 1000;
export const MULT_MIN = 0;
export const MULT_MAX = 10;

export type GenerationRow = {
  generation: number;
  students: number;
  rate: number;
  earning: number;
};

export type PartnerResult = {
  rows: GenerationRow[];
  directStudents: number;
  indirectStudents: number;
  totalStudents: number;
  directEarning: number;
  indirectEarning: number;
  totalEarning: number;
};

/** Metin girişini güvenli bir sayıya çevirir; geçersizse null döner. */
export function parseNumberInput(raw: string): number | null {
  const s = raw.trim().replace(/\s/g, "").replace(",", ".");
  if (s === "" || !/^\d+(\.\d+)?$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** Doğrudan öğrenci sayısı: tam sayı, 0–1000 arası. */
export function sanitizeDirect(n: number | null): number {
  if (n === null || !Number.isFinite(n)) return 0;
  return Math.min(DIRECT_MAX, Math.max(DIRECT_MIN, Math.floor(n)));
}

/** Kişi başı yeni öğrenci (ortalama): 0–10 arası, en fazla bir ondalık. */
export function sanitizeMultiplier(n: number | null): number {
  if (n === null || !Number.isFinite(n)) return 0;
  return Math.min(MULT_MAX, Math.max(MULT_MIN, Math.round(n * 10) / 10));
}

export function calculatePartner(direct: number, multiplier: number, price: number): PartnerResult {
  const d = sanitizeDirect(direct);
  const m = sanitizeMultiplier(multiplier);
  const p = Number.isFinite(price) && price > 0 ? price : 0;

  const rows: GenerationRow[] = PARTNER_RATES.map((rate, i) => {
    const students = d * Math.pow(m, i);
    return { generation: i + 1, students, rate, earning: students * p * rate };
  });

  const directStudents = rows[0].students;
  const totalStudents = rows.reduce((s, r) => s + r.students, 0);
  const directEarning = rows[0].earning;
  const totalEarning = rows.reduce((s, r) => s + r.earning, 0);

  return {
    rows,
    directStudents,
    indirectStudents: totalStudents - directStudents,
    totalStudents,
    directEarning,
    indirectEarning: totalEarning - directEarning,
    totalEarning,
  };
}

export const SCENARIO_MULTIPLIERS = [1, 2, 3, 4, 5] as const;

export function scenarioComparison(direct: number, price: number) {
  return SCENARIO_MULTIPLIERS.map((m) => {
    const r = calculatePartner(direct, m, price);
    return { multiplier: m, totalStudents: r.totalStudents, totalEarning: r.totalEarning };
  });
}

const tr0 = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });
const tr1 = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });

export const formatTL = (n: number) => `${tr0.format(Math.round(n))} TL`;
// Öğrenci sayıları ondalıklı çarpanda küsuratlı çıkabilir; ekranda tam sayıya yuvarlanır (hesap küsuratlı kalır).
export const formatCount = (n: number) => tr0.format(Math.round(n));
export const formatMult = (n: number) => tr1.format(n);
export const formatPercent = (r: number) => `%${tr0.format(Math.round(r * 100))}`;
