import type { CumleLesson, LessonBlock, LessonExercise, LessonExerciseGroup, LessonSection } from "./types";

// Çalışma sayfası içeriğini kısa yazmak için yardımcılar.
export const T = (body: string): LessonBlock => ({ kind: "text", body });
export const tip = (body: string): LessonBlock => ({ kind: "tip", body });
export const warn = (body: string): LessonBlock => ({ kind: "warn", body });
export const tbl = (head: string[], rows: string[][], caption?: string): LessonBlock => ({ kind: "table", head, rows, caption });
export const cmp = (rows: [string, string, string?][], caption?: string): LessonBlock => ({
  kind: "compare",
  caption,
  rows: rows.map(([tr, de, note]) => ({ tr, de, note })),
});
export const exm = (items: [string, string, string?][], caption?: string): LessonBlock => ({
  kind: "examples",
  caption,
  items: items.map(([de, tr, note]) => ({ de, tr, note })),
});
export const sec = (heading: string, ...blocks: LessonBlock[]): LessonSection => ({ heading, blocks });

export const fill = (q: string, answers: string | string[], explain: string): LessonExercise => ({
  kind: "fill",
  q,
  answers: Array.isArray(answers) ? answers : [answers],
  explain,
});
export const ch = (q: string, options: string[], answer: number, explain: string): LessonExercise => ({ kind: "choice", q, options, answer, explain });
export const ord = (tr: string, sentence: string, explain: string, split?: string[]): LessonExercise => {
  const words = split ?? sentence.split(" ");
  if (words.join(" ") !== sentence) throw new Error(`Sıralama alıştırması uyuşmuyor: ${sentence}`);
  return { kind: "order", tr, words, explain };
};
export const trn = (tr: string, answers: string[], explain: string): LessonExercise => ({ kind: "translate", tr, answers, explain });
export const grp = (heading: string, hint: string | undefined, ...items: LessonExercise[]): LessonExerciseGroup => ({ heading, hint, items });

export const lesson = (
  stationId: string,
  title: string,
  intro: string,
  goals: string[],
  sections: LessonSection[],
  exercises: LessonExerciseGroup[]
): CumleLesson => ({ stationId, title, intro, goals, sections, exercises });

export const ORDER_HINT = "Kelimeleri doğru sıraya koy ve cümleyi çizginin üstüne yaz.";
