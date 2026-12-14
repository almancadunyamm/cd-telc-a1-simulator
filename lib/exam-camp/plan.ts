// ── Sınav Kampı: plan verisi ──────────────────────────────────────────────
// Öğrenci seviye + sınav + gün sayısı (20/30/40/50) seçer; plan "kapılara" bölünür.
// Her kapı: o günün görevleri + 10 soruluk kapı sınavı (7 doğru = geçti).
// ÖRNEK SÜRÜM: yalnızca A2 · 30 gün · 1. kapının içeriği hazır; diğer kapıların başlığı plandan üretilir.

export type CampLevel = "A1" | "A2" | "B1";
export type CampDays = 20 | 30 | 40 | 50;
export const CAMP_DAY_OPTIONS: CampDays[] = [20, 30, 40, 50];
export const CAMP_PASS = 7; // 10 sorudan
export const CAMP_DOORS_PER_DAY = 2; // aynı gün en fazla iki kapı
export const CAMP_STARTER_DOORS = 3; // Başlangıç öğrencisi ilk 3 kapı

export type CampExam = "telc" | "goethe" | "osd";
export const CAMP_EXAMS: { key: CampExam; label: string }[] = [
  { key: "telc", label: "telc" },
  { key: "goethe", label: "Goethe" },
  { key: "osd", label: "ÖSD" },
];

/** Görevin açtığı panel bölümü */
export type CampTarget =
  | { tab: "lessons"; lessons: number[] }
  | { tab: "materials"; pdf: string }
  | { tab: "cumle"; station: string }
  | { tab: "fino"; unit: number }
  | { tab: "vocabulary"; theme: number }
  | { tab: "wordgame"; theme: number }
  | { tab: "examprep"; exam: CampExam; part: number }
  | { tab: "speaking" }
  | { tab: "exams" };

export type CampTask = {
  id: string;
  icon: string;
  title: string;
  detail: string;
  minutes: number;
  target: CampTarget;
};

export type CampQuestion = { q: string; options: string[]; answer: number; explain: string; topic: string };

export type CampPhase = 1 | 2 | 3;
export const PHASE_INFO: Record<CampPhase, { name: string; color: string }> = {
  1: { name: "Genel tekrar", color: "sky" },
  2: { name: "Sınav pratiği", color: "violet" },
  3: { name: "Deneme ve son tekrar", color: "amber" },
};

export type CampDoor = {
  day: number;
  phase: CampPhase;
  title: string;
  /** İçeriği hazır mı (örnek sürümde yalnızca 1. kapı) */
  tasks?: CampTask[];
  quiz?: CampQuestion[];
};

// Gün sayısına göre evre dağılımı (genel tekrar / sınav pratiği / deneme)
const PHASE_SPLIT: Record<CampDays, [number, number, number]> = {
  20: [12, 5, 3],
  30: [18, 8, 4],
  40: [24, 11, 5],
  50: [30, 14, 6],
};

// A2 12 tema (Ustalık / ders sırası)
const A2_THEMES = [
  "Kişisel bilgiler",
  "Günlük hayat",
  "Yemek ve sağlık",
  "Ev ve taşınma",
  "Alışveriş",
  "Ulaşım",
  "İş hayatı",
  "Boş zaman",
  "Hava ve çevre",
  "Sosyal ilişkiler",
  "Medya",
  "Yazma ve konuşma",
];

const EXAM_PRACTICE_TITLES = [
  "Lesen Teil 1",
  "Lesen Teil 2",
  "Lesen Teil 3",
  "Schreiben: kısa mesaj",
  "Sprechen: kendini tanıtma",
  "Sprachbausteine ve dilbilgisi",
  "Schreiben: resmî e-posta",
  "Sprechen: birlikte plan yapma",
  "Lesen karışık",
  "Hören ve Lesen karışık",
  "Schreiben + Sprechen tekrarı",
  "Zayıf bölümler",
  "Hız çalışması",
  "Sınav stratejileri",
];

/** Kapı başlıkları (genel tekrarda temalar günlere eşit yayılır) */
export function buildDoors(level: CampLevel, days: CampDays): CampDoor[] {
  const [p1, p2, p3] = PHASE_SPLIT[days];
  const themes = A2_THEMES; // örnek: A2
  const doors: CampDoor[] = [];
  for (let d = 1; d <= p1; d++) {
    const from = Math.floor(((d - 1) * themes.length) / p1);
    const to = Math.max(from, Math.ceil((d * themes.length) / p1) - 1);
    const names = themes.slice(from, to + 1);
    doors.push({ day: d, phase: 1, title: names.length > 1 ? `Tema ${from + 1}–${to + 1}: ${names.join(" + ")}` : `Tema ${from + 1}: ${names[0]}` });
  }
  for (let i = 0; i < p2; i++) doors.push({ day: p1 + i + 1, phase: 2, title: EXAM_PRACTICE_TITLES[i % EXAM_PRACTICE_TITLES.length] });
  for (let i = 0; i < p3; i++) {
    const last = i === p3 - 1;
    doors.push({ day: p1 + p2 + i + 1, phase: 3, title: last ? "Büyük deneme + Sınava hazır mısın?" : i === 0 ? "Deneme sınavı 1" : `Zayıf konuların tekrarı ${i}` });
  }
  // Örnek içerik: A2 · 1. kapı (gün sayısından bağımsız aynı)
  if (level === "A2") Object.assign(doors[0], A2_DOOR_1);
  return doors;
}

// ── A2 · 1. kapı: Kişisel bilgiler (seit, vor, geboren, weil) ─────────────
const A2_DOOR_1: Pick<CampDoor, "tasks" | "quiz"> = {
  tasks: [
    {
      id: "video",
      icon: "🎬",
      title: "Ders 1'i izle",
      detail: "Kendini daha ayrıntılı tanıtma: medenî durum, seit, vor, geboren. İzlerken örnek cümleleri yüksek sesle tekrar et.",
      minutes: 15,
      target: { tab: "lessons", lessons: [1] },
    },
    {
      id: "fino",
      icon: "🦊",
      title: "Fino ile Öğren: Ünite 1, Durak 1",
      detail: "„Kendimi tanıtıyorum“: verheiratet, ledig, seit. Dinle, söyle, kur.",
      minutes: 10,
      target: { tab: "fino", unit: 1 },
    },
    {
      id: "pdf",
      icon: "📘",
      title: "Konu anlatımı: Kendimi anlatıyorum",
      detail: "seit + şimdiki zaman ve weil (fiil sona) kurallarını oku, alıştırmaları çöz ve cevap anahtarından kontrol et.",
      minutes: 10,
      target: { tab: "materials", pdf: "/calisma-sayfalari/cumle/a2-cumle-t1-s1.pdf" },
    },
    {
      id: "cumle",
      icon: "✍️",
      title: "Cümle Çalışması: Tema 1, Durak 1",
      detail: "Türkçe cümleleri Almanca söyle. En az %80 ile durağı geç.",
      minutes: 10,
      target: { tab: "cumle", station: "a2-cumle-t1-s1" },
    },
    {
      id: "kelime",
      icon: "🎮",
      title: "Kelime Arenası: Tema 1",
      detail: "Kişisel bilgiler ve tanışma kelimeleri (der Vorname, geboren, ledig, verheiratet …).",
      minutes: 5,
      target: { tab: "wordgame", theme: 1 },
    },
    {
      id: "sinav",
      icon: "🎯",
      title: "Sınav ısınması: Lesen Teil 1, 1 set",
      detail: "Sınavdaki gerçek görev biçimiyle tanış. Süre tutmadan çöz, yanlışlarının açıklamasını oku.",
      minutes: 10,
      target: { tab: "examprep", exam: "telc", part: 0 },
    },
  ],
  quiz: [
    {
      topic: "seit",
      q: "„Üç yıldır Zürih'te oturuyorum.“",
      options: ["Ich wohne seit drei Jahren in Zürich.", "Ich habe seit drei Jahren in Zürich gewohnt.", "Ich wohne vor drei Jahren in Zürich."],
      answer: 0,
      explain: "Hâlâ süren durum: seit + şimdiki zaman (wohne).",
    },
    {
      topic: "vor",
      q: "„İki yıl önce Almanya'ya geldim.“",
      options: ["Ich bin seit zwei Jahren nach Deutschland gekommen.", "Ich bin vor zwei Jahren nach Deutschland gekommen.", "Ich bin zwei Jahre vor nach Deutschland gekommen."],
      answer: 1,
      explain: "„… önce“ → vor + Dativ (vor zwei Jahren), Almancada başta gelir.",
    },
    {
      topic: "weil",
      q: "Ich lerne Deutsch, weil ich hier ___ .",
      options: ["arbeite", "arbeiten", "arbeite ich"],
      answer: 0,
      explain: "weil-cümlesinde çekimli fiil en sona gider: weil ich hier arbeite.",
    },
    {
      topic: "weil",
      q: "Hangisi doğru?",
      options: ["…, weil ich habe Kinder.", "…, weil ich Kinder habe.", "…, weil habe ich Kinder."],
      answer: 1,
      explain: "weil → fiil sonda: weil ich Kinder habe.",
    },
    {
      topic: "geboren",
      q: "„Nerede doğdunuz?“",
      options: ["Wo sind Sie geboren?", "Wo haben Sie geboren?", "Wo bist Sie geboren?"],
      answer: 0,
      explain: "Doğum yeri: sein + geboren → Wo sind Sie geboren?",
    },
    {
      topic: "Yıl",
      q: "„1990'da doğdum.“",
      options: ["Ich bin in 1990 geboren.", "Ich bin 1990 geboren.", "Ich bin am 1990 geboren."],
      answer: 1,
      explain: "Yıldan önce edat kullanılmaz: Ich bin 1990 geboren.",
    },
    {
      topic: "Seit wann?",
      q: "„Ne zamandan beri Almanca öğreniyorsun?“",
      options: ["Wie lange lernst du Deutsch seit?", "Seit wann lernst du Deutsch?", "Seit wann du lernst Deutsch?"],
      answer: 1,
      explain: "Seit wann + fiil + özne.",
    },
    {
      topic: "Kelime",
      q: "„ledig“ ne demek?",
      options: ["evli", "bekâr", "boşanmış"],
      answer: 1,
      explain: "ledig = bekâr, verheiratet = evli, geschieden = boşanmış.",
    },
    {
      topic: "Kelime",
      q: "„der Familienname“ ne demek?",
      options: ["soyadı", "ad", "aile adresi"],
      answer: 0,
      explain: "der Familienname / der Nachname = soyadı, der Vorname = ad.",
    },
    {
      topic: "Kelime sırası",
      q: "„Boş zamanımda çok okurum.“",
      options: ["In meiner Freizeit ich lese viel.", "In meiner Freizeit lese ich viel.", "Ich in meiner Freizeit lese viel."],
      answer: 1,
      explain: "Cümle bir zaman ifadesiyle başlarsa fiil 2. sırada, özne fiilden sonra gelir.",
    },
  ],
};

/** Görevin hangi bölümü açtığını söyleyen kısa metin (önizleme için) */
export function targetLabel(t: CampTarget): string {
  switch (t.tab) {
    case "lessons":
      return `Dersler → Ders ${t.lessons.join(", ")}`;
    case "materials":
      return "Çalışma Sayfaları → Konu anlatımları (PDF)";
    case "cumle":
      return "Cümle Çalışması → ilgili durak";
    case "fino":
      return `Fino ile Öğren → Ünite ${t.unit}`;
    case "vocabulary":
      return `Ustalık → Tema ${t.theme}`;
    case "wordgame":
      return `Kelime Arenası → Tema ${t.theme}`;
    case "examprep":
      return `Sınav Hazırlık → ${t.exam} · Bölüm ${t.part + 1}`;
    case "speaking":
      return "Konuşma Kulübü";
    case "exams":
      return "Deneme Sınavları";
  }
}
