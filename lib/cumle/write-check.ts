// Cümle Çalışması — yazma kontrolü
// Öğrencinin yazdığı metin, hedef cümlelerle (ve kabul edilen alternatifleriyle) kelime kelime karşılaştırılır.
// - Doğru: kelime aynen var (ä/ö/ü/ß yerine ae/oe/ue/ss kabul edilir; cümle başında büyük/küçük harf serbest)
// - Küçük hata: büyük/küçük harf yanlış (Almancada isimler büyük yazılır) ya da tek harflik yazım hatası → yarım puan
// - Eksik: kelime hiç yok
// Kelime sırası esnek tutulur; puan = doğru kelime / hedef kelime.

export type WriteWordState = "ok" | "near" | "missing";
export type WriteResult = {
  score: number;
  /** Puanlamada esas alınan doğru metin (cümle başına en uygun alternatif) */
  target: string;
  words: { word: string; state: WriteWordState; got?: string }[];
};

type Tok = { raw: string; first: boolean };

function tokens(text: string): Tok[] {
  const out: Tok[] = [];
  let first = true;
  for (const part of text.replace(/[„“"()«»]/g, " ").split(/\s+/)) {
    const raw = part.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
    if (raw) out.push({ raw, first });
    first = /[.!?]$/.test(part) || (first && !raw);
  }
  return out;
}

const fold = (w: string) =>
  w.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
const foldCase = (w: string) => w.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue").replace(/ß/g, "ss");

function lev(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

function score(target: string, typed: string): WriteResult {
  const t = tokens(target);
  const pool = tokens(typed).map((x) => ({ ...x, used: false }));
  const words = t.map((w) => {
    // 1) birebir (cümle başındaysa harf büyüklüğü serbest)
    let k = pool.findIndex((p) => !p.used && (w.first || p.first ? fold(p.raw) === fold(w.raw) : foldCase(p.raw) === foldCase(w.raw)));
    if (k >= 0) {
      pool[k].used = true;
      return { word: w.raw, state: "ok" as const };
    }
    // 2) sadece büyük/küçük harf ya da tek harf yanlış
    k = pool.findIndex((p) => !p.used && (fold(p.raw) === fold(w.raw) || (w.raw.length >= 4 && lev(fold(p.raw), fold(w.raw)) <= 1)));
    if (k >= 0) {
      pool[k].used = true;
      return { word: w.raw, state: "near" as const, got: pool[k].raw };
    }
    return { word: w.raw, state: "missing" as const };
  });
  const pts = words.reduce((n, w) => n + (w.state === "ok" ? 1 : w.state === "near" ? 0.5 : 0), 0);
  return { score: t.length ? pts / t.length : 0, target, words };
}

/** sentences: her cümle için [ana cevap, ...alternatifler] */
export function checkWriting(sentences: string[][], typed: string): WriteResult {
  // Her cümlenin alternatiflerinden en yüksek puanı veren birleşimi seç
  let combos: string[][] = [[]];
  for (const opts of sentences) {
    const next: string[][] = [];
    for (const c of combos) for (const o of opts) next.push([...c, o]);
    combos = next.slice(0, 200);
  }
  let best: WriteResult | null = null;
  for (const c of combos) {
    const r = score(c.join(" "), typed);
    if (!best || r.score > best.score) best = r;
  }
  return best!;
}

export const WRITE_PASS_RATIO = 0.85;
