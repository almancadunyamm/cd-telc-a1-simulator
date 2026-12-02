// ─────────────────────────────────────────────────────────────────────────
// "Kafede sipariş" deneme görevi — TÜM İÇERİK BU DOSYADA
//
// Tilki görselini değiştirmek için:
//   Yeni görseli public/gorevler/kafede-siparis/ klasörüne koy (png, jpg, svg
//   ya da webp olabilir) ve aşağıdaki `foxImage` satırındaki dosya adını değiştir.
//
// Ses kaydını eklemek / değiştirmek için:
//   MP3 dosyasını public/gorevler/kafede-siparis/ klasörüne koy ve `audioSrc`
//   satırına yolunu yaz, örn. "/gorevler/kafede-siparis/kafe.mp3".
//   `audioSrc` boş ("") bırakılırsa diyalog tarayıcının Almanca sesiyle okunur.
// ─────────────────────────────────────────────────────────────────────────

export type TaskOption = { id: string; text: string };

export const kafedeSiparisTask = {
  slug: "kafede-siparis",
  level: "A1" as const,
  title: "Kafede sipariş",

  foxImage: "/gorevler/kafede-siparis/tilki.svg",
  foxAlt: "Almanca Okulum tilkisi",

  audioSrc: "",

  // Tilkinin konuşma balonu (dinlemeden önce ve sonra)
  bubbleIntro: "Merhaba! Bir kafedeyiz. Garson ile misafiri dinle, sonra soruyu cevapla.",
  bubbleAfterListen: "Harika! Şimdi soruya geçelim. Emin değilsen tekrar dinleyebilirsin.",
  bubbleCorrect: "Süper! Doğru cevap. 🎉",

  // Kayıttaki diyalog. Ses dosyası yoksa bu satırlar sırayla okunur;
  // "Metni göster" düğmesinde de bu metin görünür.
  dialogue: [
    { speaker: "Kellner", text: "Guten Tag! Was möchten Sie trinken?" },
    { speaker: "Gast", text: "Einen Kaffee mit Milch, bitte." },
    { speaker: "Kellner", text: "Gerne. Und möchten Sie auch etwas essen?" },
    { speaker: "Gast", text: "Ja, ein Stück Apfelkuchen, bitte." },
    { speaker: "Kellner", text: "Das macht sechs Euro fünfzig." },
  ],

  question: "Was isst der Gast?",
  questionTr: "Misafir ne yiyor?",
  options: [
    { id: "a", text: "Ein Käsebrot" },
    { id: "b", text: "Ein Stück Apfelkuchen" },
    { id: "c", text: "Ein Stück Schokoladenkuchen" },
  ] as TaskOption[],
  correctOptionId: "b",

  // Yanlış cevapta gösterilen kısa ipucu
  hint: "İpucu: Garson „Und möchten Sie auch etwas essen?“ diye soruyor. Hemen sonraki cevaba dikkat et: „ein Stück …kuchen“. Hangi meyve?",
};
