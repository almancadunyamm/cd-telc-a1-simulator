// Cümle Çalışması – durak başı konu anlatımı (çalışma sayfası) veri türleri.
// Metinlerde **kalın** yazılabilir; satır sonu (\n) yeni paragraf demektir.

export type LessonBlock =
  | { kind: "text"; body: string }
  | { kind: "tip"; body: string } // 💡 ipucu kutusu
  | { kind: "warn"; body: string } // ⚠️ sık yapılan hata
  | { kind: "table"; caption?: string; head: string[]; rows: string[][] }
  | { kind: "compare"; caption?: string; rows: { tr: string; de: string; note?: string }[] } // Türkçe ↔ Almanca
  | { kind: "examples"; caption?: string; items: { de: string; tr: string; note?: string }[] }; // 🔊 ile

export type LessonSection = { heading: string; blocks: LessonBlock[] };

export type LessonExercise =
  | { kind: "choice"; q: string; options: string[]; answer: number; explain: string }
  | { kind: "fill"; q: string; answers: string[]; explain: string } // q içinde ___ boşluk
  | { kind: "order"; tr: string; words: string[]; explain: string } // words: doğru sıra
  | { kind: "translate"; tr: string; answers: string[]; explain: string }; // answers[0] ana cevap

export type LessonExerciseGroup = { heading: string; hint?: string; items: LessonExercise[] };

export type CumleLesson = {
  stationId: string;
  title: string;
  intro: string;
  goals: string[];
  sections: LessonSection[];
  exercises: LessonExerciseGroup[];
};
