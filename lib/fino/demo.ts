import type { FinoStation } from "./types";

// Ana sayfadaki "Fino'yla 30 saniye dene" mini durağı (kayıt gerektirmez, ilerleme kaydedilmez).
// Akış: kelimeler → dinle ve seç → cümle kur → 🎤 sesli söyle (FinoRunner otomatik ekler: "Ich komme aus der Türkei.").
export const FINO_DEMO_STATION: FinoStation = {
  id: "demo-tanisma",
  title: "Kendini tanıt",
  subtitle: "Hallo · Ich heiße … · Ich komme aus …",
  emoji: "👋",
  intro: "Merhaba, ben Fino! 30 saniyede kendini Almanca tanıtmayı deneyelim. Kelimelere dokun ve dinle.",
  words: [
    { de: "Hallo!", tr: "Merhaba!" },
    { de: "Ich heiße Fino.", tr: "Benim adım Fino." },
    { de: "Ich komme aus der Türkei.", tr: "Türkiye'den geliyorum." },
  ],
  exercises: [
    {
      type: "listen",
      de: "Ich heiße Fino.",
      options: ["Benim adım Fino.", "Türkiye'den geliyorum.", "Hoşça kal!"],
      answer: "Benim adım Fino.",
      hint: "„heißen“ = adı … olmak.",
    },
    {
      type: "build",
      tr: "Türkiye'den geliyorum.",
      answer: "Ich komme aus der Türkei.",
      extra: ["heiße", "Hallo!"],
      hint: "Önce „Ich komme“, sonra „aus der Türkei“.",
    },
  ],
  outro: "Harika! Kendini Almanca tanıttın ve ilk cümleni söyledin. Panelde 140'tan fazla durak seni bekliyor! 🎉",
};
