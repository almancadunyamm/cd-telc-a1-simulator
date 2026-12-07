// Cümle Çalışması — içerik tipleri
//
// Seviye → tema → durak → kart. Her kartın 2–3 versiyonu (variant) vardır: aynı yapı,
// farklı kelimeler. Öğrenci durağı her açtığında her karttan bir versiyon seçilir;
// durak yanıp tekrar açıldığında mümkünse farklı versiyonlar gelir.

export type CumleLevel = "A1" | "A2" | "B1" | "B2";
export const CUMLE_LEVELS: CumleLevel[] = ["A1", "A2", "B1", "B2"];

export type CumleVariant = {
  tr: string;
  de: string;
  /** Kabul edilen diğer Almanca söyleyişler (kartın arkasında "ya da" olarak görünür) */
  alt: string[];
};

export type CumleCard = { variants: CumleVariant[] };

export type CumleStation = {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  /** Fino'nun durak başında verdiği kısa ipucu (kural / kalıp) */
  tip: string;
  cards: CumleCard[];
};

export type CumleTheme = {
  id: string;
  level: CumleLevel;
  no: number;
  title: string;
  stations: CumleStation[];
};

/**
 * Kısa yazım: her versiyon "Türkçe = Almanca ≈ alternatif ≈ alternatif".
 * Örnek: card("Benim adım Sultan. = Ich heiße Sultan. ≈ Mein Name ist Sultan.", "Benim adım Ali. = Ich heiße Ali.")
 */
export function card(...variants: string[]): CumleCard {
  return {
    variants: variants.map((v) => {
      const [tr, rest = ""] = v.split(" = ");
      const [de, ...alt] = rest.split(" ≈ ").map((s) => s.trim());
      return { tr: tr.trim(), de, alt };
    }),
  };
}

export function station(
  level: CumleLevel,
  themeNo: number,
  no: number,
  emoji: string,
  title: string,
  subtitle: string,
  tip: string,
  cards: CumleCard[]
): CumleStation {
  return { id: `${level.toLowerCase()}-cumle-t${themeNo}-s${no}`, emoji, title, subtitle, tip, cards };
}

export function theme(level: CumleLevel, no: number, title: string, stations: CumleStation[]): CumleTheme {
  return { id: `${level.toLowerCase()}-cumle-t${no}`, level, no, title, stations };
}
