// Fino ile Öğren — sesli cevap: tarayıcının konuşma tanıma özelliğiyle (Web Speech API, de-DE)
// öğrencinin söylediği Almanca cümle yazıya çevrilir ve hedef cümleyle karşılaştırılır.
// Chrome (bilgisayar / Android) ve Safari (iPhone / Mac) destekler; Firefox desteklemez.

import type { FinoExercise, FinoStation } from "./types";

// ── Tanıma ─────────────────────────────────────────────────────────────
type AnyRecognition = any;

function getRecognitionCtor(): (new () => AnyRecognition) | null {
  if (typeof window === "undefined") return null;
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function speechRecognitionSupported() {
  return !!getRecognitionCtor();
}

export type ListenResult =
  | { ok: true; alternatives: string[] }
  | { ok: false; error: "unsupported" | "denied" | "no-speech" | "network" | "aborted" | "other" };

let active: AnyRecognition | null = null;

export function stopListening() {
  try {
    active?.abort();
  } catch {}
  active = null;
}

/** Bir cümle dinler (sessizlikte kendiliğinden durur). onInterim: konuşurken anlık metin. */
export function listenGerman(onInterim?: (text: string) => void): Promise<ListenResult> {
  const Ctor = getRecognitionCtor();
  if (!Ctor) return Promise.resolve({ ok: false, error: "unsupported" });
  stopListening();
  return new Promise((resolve) => {
    const rec: AnyRecognition = new Ctor();
    active = rec;
    rec.lang = "de-DE";
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 5;
    let alternatives: string[] = [];
    let settled = false;
    const done = (r: ListenResult) => {
      if (settled) return;
      settled = true;
      if (active === rec) active = null;
      resolve(r);
    };
    const timer = window.setTimeout(() => {
      try {
        rec.stop();
      } catch {}
    }, 9000);
    rec.onresult = (e: any) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) {
          alternatives = Array.from({ length: res.length }, (_, k) => String(res[k]?.transcript || "").trim()).filter(Boolean);
        } else interim += res[0]?.transcript || "";
      }
      if (interim && onInterim) onInterim(interim.trim());
      if (alternatives.length && onInterim) onInterim(alternatives[0]);
    };
    rec.onerror = (e: any) => {
      window.clearTimeout(timer);
      const code = String(e?.error || "");
      done({
        ok: false,
        error:
          code === "not-allowed" || code === "service-not-allowed"
            ? "denied"
            : code === "no-speech"
            ? "no-speech"
            : code === "network"
            ? "network"
            : code === "aborted"
            ? "aborted"
            : "other",
      });
    };
    rec.onend = () => {
      window.clearTimeout(timer);
      done(alternatives.length ? { ok: true, alternatives } : { ok: false, error: "no-speech" });
    };
    try {
      rec.start();
    } catch {
      window.clearTimeout(timer);
      done({ ok: false, error: "other" });
    }
  });
}

// ── Karşılaştırma ──────────────────────────────────────────────────────
const NUMBERS: Record<string, string> = {
  "0": "null", "1": "eins", "2": "zwei", "3": "drei", "4": "vier", "5": "fünf", "6": "sechs", "7": "sieben",
  "8": "acht", "9": "neun", "10": "zehn", "11": "elf", "12": "zwölf", "13": "dreizehn", "14": "vierzehn",
  "15": "fünfzehn", "16": "sechzehn", "17": "siebzehn", "18": "achtzehn", "19": "neunzehn", "20": "zwanzig",
  "30": "dreißig", "100": "hundert",
};

function normWord(w: string) {
  let x = w.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}]/gu, "");
  if (NUMBERS[x]) x = NUMBERS[x];
  return x.replace(/ß/g, "ss").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue");
}
export function speechWords(s: string) {
  return s
    .replace(/\(.*?\)/g, " ")
    .replace(/[…/]/g, " ")
    .split(/\s+/)
    .map((w) => ({ raw: w.replace(/^[„“"'(]+|[.,!?;:“”"')]+$/g, ""), n: normWord(w) }))
    .filter((w) => w.n);
}

function lev(a: string, b: string) {
  const m = a.length,
    n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
const close = (a: string, b: string) => a === b || (b.length >= 5 && lev(a, b) <= 1) || (b.length >= 9 && lev(a, b) <= 2);

export type SpeechCheck = { score: number; words: { word: string; ok: boolean }[]; heard: string };

/** Hedef cümlenin kelimelerinden kaçı (sırası esnek, küçük telaffuz farklarına toleranslı) duyuldu */
export function checkSpeech(target: string, alternatives: string[]): SpeechCheck {
  const t = speechWords(target);
  let best: SpeechCheck = { score: 0, words: t.map((w) => ({ word: w.raw, ok: false })), heard: alternatives[0] || "" };
  for (const alt of alternatives) {
    const pool = speechWords(alt).map((w) => w.n);
    const words = t.map((w) => {
      const k = pool.findIndex((p) => close(p, w.n));
      if (k >= 0) pool.splice(k, 1);
      return { word: w.raw, ok: k >= 0 };
    });
    const score = t.length ? words.filter((w) => w.ok).length / t.length : 0;
    if (score > best.score) best = { score, words, heard: alt };
  }
  return best;
}

/** Geçme eşiği: kısa cümlede hepsi; uzunda %80. Üç denemeden sonra biraz esner. */
export function speechPassed(check: SpeechCheck, attempts: number) {
  const n = check.words.length;
  const need = n <= 3 ? 1 : attempts >= 3 ? 0.7 : 0.8;
  return check.score >= need - 1e-9;
}

// ── Duraklara sesli görev ──────────────────────────────────────────────
/** Her durağın sonuna, durağın kendi cümlelerinden biri sesli görev olarak eklenir. */
export function speakExerciseFor(station: FinoStation): Extract<FinoExercise, { type: "speak" }> | null {
  const ok = (s: string) => {
    const n = speechWords(s).length;
    return n >= 2 && n <= 8 && !/___|[/…]/.test(s);
  };
  const cands: { de: string; tr: string }[] = [];
  for (const e of station.exercises) {
    if (e.type === "build") cands.push({ de: e.answer, tr: e.tr });
    if (e.type === "gap") cands.push({ de: e.sentence.replace("___", e.answer), tr: e.tr });
    if (e.type === "dialog") cands.push({ de: e.answer, tr: "" });
  }
  for (const w of station.words) cands.push({ de: w.de, tr: w.tr });
  const pick = cands.find((c) => ok(c.de)) || (station.words[0] ? { de: station.words[0].de, tr: station.words[0].tr } : null);
  if (!pick) return null;
  return {
    type: "speak",
    de: pick.de.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim(),
    tr: pick.tr,
    hint: "Önce 🔊 ile dinle, sonra yavaş ve net söyle.",
  };
}
