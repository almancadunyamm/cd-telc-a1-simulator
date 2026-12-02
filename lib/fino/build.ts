import type { FinoExercise, FinoWord } from "./types";

// İçerik yazmayı kısaltan yardımcılar. İlk seçenek her zaman doğru cevaptır;
// oynatıcı seçenekleri karıştırarak gösterir.

/** Kelime listesi: [Almanca, Türkçe] çiftleri */
export const W = (...pairs: [string, string][]): FinoWord[] => pairs.map(([de, tr]) => ({ de, tr }));

/** Dinle → anlamını seç */
export const listen = (de: string, answer: string, w1: string, w2: string, hint: string): FinoExercise => ({
  type: "listen",
  de,
  options: [answer, w1, w2],
  answer,
  hint,
});

/** Türkçesi verilir → Almancasını seç */
export const tr = (trText: string, answer: string, w1: string, w2: string, hint: string): FinoExercise => ({
  type: "translate",
  tr: trText,
  options: [answer, w1, w2],
  answer,
  hint,
});

/** Diyalog: karşı tarafın cümlesine uygun cevabı seç */
export const dlg = (
  line: string,
  lineTr: string,
  answer: string,
  w1: string,
  w2: string,
  hint: string,
  context?: string
): FinoExercise => ({ type: "dialog", line, lineTr, context, options: [answer, w1, w2], answer, hint });

/** Boşluk doldurma ("___" boşluğu gösterir) */
export const gap = (sentence: string, trText: string, answer: string, w1: string, w2: string, hint: string): FinoExercise => ({
  type: "gap",
  sentence,
  tr: trText,
  options: [answer, w1, w2],
  answer,
  hint,
});

/** Kelimelerden cümle kurma */
export const bld = (trText: string, answer: string, extra: string[], hint: string): FinoExercise => ({
  type: "build",
  tr: trText,
  answer,
  extra,
  hint,
});

/** Eşleştirme */
export const mt = (...pairs: [string, string][]): FinoExercise => ({ type: "match", pairs });
