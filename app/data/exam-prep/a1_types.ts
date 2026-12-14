// A1 Sınav Hazırlık: ortak veri tipleri (Start Deutsch 1, ÖSD ZA1, Fit in Deutsch 1).
// A1 görevleri kısa ve görseldir: kısa mektup, tabela, web sitesi kartı, küçük ilan, resim.

/** Görevin yanında gösterilen materyal */
export type A1Card =
  | { type: "letter"; label?: string; greeting?: string; paragraphs: string[]; closing?: string[] }
  | { type: "sign"; place?: string; title?: string; lines: string[] }
  | { type: "web"; url: string; title: string; lines: string[] }
  | { type: "ad"; title: string; lines: string[] }
  | { type: "picture"; emoji: string; alt: string };

export type A1Choice = { key: string; text?: string; card?: A1Card };

/**
 * mode:
 *  rf     → Richtig / Falsch
 *  jn     → Ja / Nein (ÖSD)
 *  choice → a / b (/ c) seçenekleri (seçenek kartlı olabilir: web sitesi a / b)
 *  pick   → setin ortak kartlarından (ilan / resim) birini seç
 */
export type A1Task = {
  id: number;
  card?: A1Card; // bu görevden önce gösterilen materyal (ör. mektup, tabela)
  prompt: string;
  mode: "rf" | "jn" | "choice" | "pick";
  options?: A1Choice[];
  answer: string; // rf: richtig|falsch · jn: ja|nein · choice/pick: seçenek anahtarı
  explanation: string;
};

export type A1ItemsSet = {
  id: string;
  title: string;
  /** pick görevleri için ortak kartlar (ilanlar 1–6, resimler 1–6). Biri fazladır. */
  shared?: { title: string; cards: (A1Card & { key: string })[] };
  example?: A1Task;
  tasks: A1Task[];
};

/** Schreiben Teil 1: form doldurma */
export type A1FormField =
  | { kind: "given"; label: string; value: string }
  | {
      kind: "blank";
      id: number;
      label: string;
      /** kabul edilen cevaplar (küçük/büyük harf ve noktalama önemsiz; kelimelerde küçük yazım hatası kabul) */
      accept: string[];
      /** işaretlemeli alan (ör. bar / Kreditkarte); doluysa seçim kutusu gösterilir */
      choices?: string[];
      explanation: string;
    };

export type A1FormSet = {
  id: string;
  title: string;
  situation: string[];
  formTitle: string;
  fields: A1FormField[];
  /** PracticeShell skor ve görev sayısı için: boş alanlar (otomatik üretilir) */
  tasks: { id: number; answer: string; explanation: string }[];
};

/** Schreiben Teil 2: kısa mesaj / e-posta (öğrenci yazar, sonra kontrol listesi ve örnek cevap) */
export type A1WriteSet = {
  id: string;
  title: string;
  situation: string;
  /** e-postaya cevapsa gelen e-posta */
  incoming?: { from: string; subject: string; greeting: string; paragraphs: string[]; closing: string[] };
  points: string[]; // 3 içerik noktası (Almanca)
  pointsTr: string[]; // Türkçe açıklama
  model: string[]; // örnek cevap satırları
  /** Puanlama madde başına değilse (Fit in Deutsch): kontrol listesinin altında gösterilen not */
  scoringNote?: string;
  /** skor için kontrol listesi (3 içerik + hitap/kapanış) */
  tasks: { id: number; answer: string; explanation: string; label: string }[];
};

export function formTasks(fields: A1FormField[]) {
  return fields
    .filter((f): f is Extract<A1FormField, { kind: "blank" }> => f.kind === "blank")
    .map((f) => ({ id: f.id, answer: f.accept[0], explanation: f.explanation }));
}

export function writeTasks(points: string[], pointsTr: string[]) {
  return [
    ...points.map((p, i) => ({ id: i + 1, answer: "ok", label: `${i + 1}. nokta: ${pointsTr[i]}`, explanation: p })),
    { id: points.length + 1, answer: "ok", label: "Hitap (Liebe … / Sehr geehrte …) ve kapanış (Viele Grüße …) var", explanation: "Anrede + Gruß" },
  ];
}

// ── Form cevabı kontrolü ──────────────────────────────────────────────────
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[.,;:!?"'()\-/]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function lev(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/** Sınav kuralı: yazım hatası anlamı bozmuyorsa kabul; sayılar tam doğru olmalı. */
export function formAnswerOk(value: string | undefined, accept: string[]) {
  if (!value) return false;
  const v = norm(value);
  if (!v) return false;
  return accept.some((a) => {
    const n = norm(a);
    if (v === n) return true;
    if (/\d/.test(n) || /\d/.test(v)) return v.replace(/\s/g, "") === n.replace(/\s/g, "");
    const tol = n.length >= 8 ? 2 : n.length >= 4 ? 1 : 0;
    return lev(v, n) <= tol;
  });
}
