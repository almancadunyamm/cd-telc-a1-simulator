// Fino ile Öğren — içerik tipleri

export type FinoWord = {
  de: string;
  tr: string;
  /** İsteğe bağlı MP3 (public/ altında). Yoksa tarayıcının Almanca sesiyle okunur. */
  audio?: string;
};

export type FinoRule = {
  title: string;
  intro: string;
  rows: [string, string][];
  note?: string;
};

export type FinoExercise =
  | { type: "listen"; de: string; options: string[]; answer: string; hint: string }
  | { type: "translate"; tr: string; options: string[]; answer: string; hint: string }
  | { type: "dialog"; line: string; lineTr?: string; context?: string; options: string[]; answer: string; hint: string }
  | { type: "gap"; sentence: string; tr: string; options: string[]; answer: string; hint: string }
  | { type: "build"; tr: string; answer: string; extra: string[]; hint: string }
  | { type: "match"; pairs: [string, string][] }
  /** Sesli cevap: öğrenci cümleyi Almanca söyler, konuşma tanıma ile kontrol edilir */
  | { type: "speak"; de: string; tr: string; hint: string };

export type FinoStation = {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  intro: string;
  words: FinoWord[];
  rule?: FinoRule;
  exercises: FinoExercise[];
  outro: string;
  /** Konunun anlatıldığı A1 video dersinin numarası (Dersler sekmesinde açılır). */
  lessonNo?: number;
};

export type FinoExam = {
  id: string;
  title: string;
  intro: string;
  questions: FinoExercise[];
  passScore: number;
  /** Sonuç ekranındaki metinler (atlama sınavı gibi özel sınavlar için) */
  passText?: string;
  failText?: string;
};

export type FinoUnit = {
  id: string;
  level: "A1" | "A2" | "B1";
  no: number;
  title: string;
  stations: FinoStation[];
  exam: FinoExam;
};
