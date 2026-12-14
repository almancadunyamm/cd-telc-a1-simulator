// A1 Sınav Hazırlık (Lesen): ortak veri tipleri (Start Deutsch 1, ÖSD ZA1, Fit in Deutsch 1).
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
