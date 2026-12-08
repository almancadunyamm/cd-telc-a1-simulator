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
  /** Kabul edilen diğer Almanca söyleyişler (kartın arkasında açıklamasıyla görünür) */
  alt: string[];
  /** Kartın arkasında gösterilen açıklama (ör. alternatif neden doğru) */
  note?: string;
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
 * Kısa yazım: her versiyon "Türkçe = Almanca ≈ alternatif ≈ alternatif § açıklama".
 * Örnek: card("Benim adım Sultan. = Ich heiße Sultan. ≈ Mein Name ist Sultan.", "Benim adım Ali. = Ich heiße Ali.")
 */
export function card(...variants: string[]): CumleCard {
  return {
    variants: variants.map((v) => {
      const [body, note] = v.split(" § ");
      const [tr, rest = ""] = body.split(" = ");
      const [de, ...alt] = rest.split(" ≈ ").map((s) => s.trim());
      return note ? { tr: tr.trim(), de, alt, note: note.trim() } : { tr: tr.trim(), de, alt };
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

// ── Alternatif söyleyişlerin otomatik etiketi ───────────────────────────
const GENDER_WORDS = new Set(
  "ein eine einen einem einer guter gute guten mein meine meinen meinem meiner dein deine deinen deinem deiner unser unsere unseren unserem ihr ihre ihm er sie der die dem den neuer neue neuen besten beste mann frau krankenpfleger krankenschwester jugendlicher jugendliche kein keine dieser diese dieses da das".split(" ")
);
const plain = (w: string) => w.replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u");
const words = (x: string) =>
  x
    .toLowerCase()
    .replace(/[^\p{L}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);

const AUX = new Set(["habe", "hast", "hat", "haben", "habt", "bin", "bist", "ist", "sind", "seid"]);
/** Kelime grubunda Perfekt yapısı (haben/sein + Partizip II) var mı? */
function isPerfekt(ws: string[]): boolean {
  const part = (w: string) => /^\p{L}*ge\p{L}{2,}(t|en)$/u.test(w) || /\p{L}{3,}iert$/u.test(w) || w === "worden" || w === "begonnen";
  return ws.some((w) => AUX.has(w)) && ws.some(part);
}

/** Bir alternatifin ana cevaba göre ne olduğunu kısaca söyler */
export function altLabel(main: string, alt: string): string {
  const m = words(main),
    a = words(alt);
  if ([...a].sort().join(" ") === [...m].sort().join(" ")) return "farklı kelime sırası";
  const onlyA = a.filter((w) => !m.includes(w));
  const onlyM = m.filter((w) => !a.includes(w));
  if (isPerfekt(onlyA) && !isPerfekt(onlyM) && onlyM.length <= 3) return "Perfekt hâli";
  if (isPerfekt(onlyM) && !isPerfekt(onlyA) && onlyA.length <= 2) return "Präteritum hâli";
  if (onlyA.length === 0) return "kısa söyleyiş";
  const genderish = (w: string, others: string[]) =>
    GENDER_WORDS.has(w) ||
    others.some((o) => {
      const x = plain(w),
        y = plain(o);
      return x.length >= 4 && y.length >= 4 && x.slice(0, 4) === y.slice(0, 4) && (x.endsWith("in") || y.endsWith("in"));
    });
  if (onlyA.length <= 3 && onlyA.every((w) => genderish(w, onlyM)) && onlyM.every((w) => genderish(w, onlyA))) return "kadın / erkek hâli";
  return "bu da doğru";
}
