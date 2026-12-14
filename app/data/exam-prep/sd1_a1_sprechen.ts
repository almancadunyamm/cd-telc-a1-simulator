// Sınav Hazırlık → Start Deutsch 1 → Sprechen (bilgi + kalıplar + örnekler; puanlanmaz)
// Resmî Modellsatz / Übungssatz / telc Übungstest 1 "Hinweise zur mündlichen Prüfung" bölümüne göre özetlendi;
// örnek cümleler ve kartlar Almanca Okulum'a aittir.

export type SprechenTeil = {
  title: string;
  minutes?: string;
  points?: string;
  how: string; // Türkçe: sınavda ne olur
  phrases: { de: string; tr: string }[];
  examples: { card?: string; lines: string[] }[];
  tip?: string;
};
export type SprechenGuide = { intro: string; teile: SprechenTeil[] };

export const SD1_SPRECHEN: SprechenGuide = {
  intro:
    "Sözlü sınav grup hâlinde yapılır (en fazla 4 aday) ve yaklaşık 15 dakika sürer. İki sınav görevlisi vardır: biri konuşmayı yönetir, diğeri puan verir. Hazırlık süresi yoktur. Üç bölüm toplam 15 puan.",
  teile: [
    {
      title: "Teil 1 · Sich vorstellen (kendini tanıt)",
      minutes: "~3 dakika",
      points: "3 puan: tanıtım, harf harf söyleme, numara",
      how: "Masada anahtar kelimeler vardır: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby. Sırayla kendini tanıtırsın. Sonra görevli senden bir şeyi harf harf söylemeni (adın, sokağın) ve bir numara (telefon, ev numarası) söylemeni ister.",
      phrases: [
        { de: "Mein Name ist … / Ich heiße …", tr: "Adım …" },
        { de: "Ich bin … Jahre alt.", tr: "… yaşındayım." },
        { de: "Ich komme aus der Türkei.", tr: "Türkiye'denim." },
        { de: "Ich wohne in … / Ich lebe in …", tr: "…'de oturuyorum / yaşıyorum." },
        { de: "Ich spreche Türkisch, Englisch und ein bisschen Deutsch.", tr: "Türkçe, İngilizce ve biraz Almanca konuşuyorum." },
        { de: "Ich bin … von Beruf. / Ich arbeite als …", tr: "Mesleğim … / … olarak çalışıyorum." },
        { de: "Mein Hobby ist … / Meine Hobbys sind …", tr: "Hobim …" },
      ],
      examples: [
        {
          lines: [
            "Mein Name ist Ayşe Demir. Ich bin 32 Jahre alt. Ich komme aus der Türkei, aus Bursa. Jetzt wohne ich in Stuttgart.",
            "Ich spreche Türkisch, Englisch und ein bisschen Deutsch. Ich bin Friseurin von Beruf. Meine Hobbys sind Kochen und Lesen.",
            "Prüfer: Können Sie bitte Ihren Familiennamen buchstabieren? – D – E – M – I – R.",
            "Prüfer: Wie ist Ihre Telefonnummer? – 0176 23 45 89 1.",
          ],
        },
      ],
      tip: "Alfabeyi Almanca harf harf söylemeyi çalış (A = a, E = e, I = i, J = jott, V = fau, W = we, Y = üpsilon, Z = tset, ß = es-tset). Telefon numarasını rakam rakam ya da ikişer söyleyebilirsin.",
    },
    {
      title: "Teil 2 · Um Informationen bitten und Informationen geben (soru sor, cevap ver)",
      minutes: "~4 dakika",
      points: "6 puan: 2 soru × 2 puan + 2 cevap × 1 puan",
      how: "Bir konu verilir (ör. Essen und Trinken, Einkaufen, Wochenende, Schule). Her aday bir kart çeker; kartta konu ve tek bir kelime yazar (ör. Frühstück). Bu kelimeyle bir soru kurup yanındaki adaya sorarsın; o cevap verir ve kendi sorusunu bir sonrakine sorar. İki konu ile iki tur yapılır.",
      phrases: [
        { de: "Was …? Wann …? Wo …? Wie viel …?", tr: "W-soruları: ne, ne zaman, nerede, ne kadar" },
        { de: "Was isst du gern zum Frühstück?", tr: "Kahvaltıda ne yemeyi seversin?" },
        { de: "Wo kaufst du Obst?", tr: "Meyveyi nereden alırsın?" },
        { de: "Was machst du am Sonntag?", tr: "Pazar günü ne yaparsın?" },
        { de: "Hast du …? / Magst du …? / Trinkst du gern …?", tr: "Evet/hayır soruları: Fiil başa gelir." },
      ],
      examples: [
        { card: "Thema: Essen und Trinken · Frühstück", lines: ["A: Was isst du zum Frühstück?", "B: Ich esse Brot mit Käse und trinke Tee."] },
        { card: "Thema: Einkaufen · Schuhe", lines: ["A: Wo kaufst du deine Schuhe?", "B: Im Kaufhaus im Zentrum. Manchmal auch im Internet."] },
        { card: "Thema: Wochenende · Sport", lines: ["A: Machst du am Wochenende Sport?", "B: Ja, am Samstag spiele ich Fußball."] },
      ],
      tip: "Soru konuyla ilgili olmalı. Karttaki kelimeyi mutlaka sorunda kullan. Cevap verirken tam bir cümle kur; tek kelime yarım puan getirir.",
    },
    {
      title: "Teil 3 · Bitten formulieren und darauf reagieren (rica et, cevap ver)",
      minutes: "~4 dakika",
      points: "6 puan: 2 rica × 2 puan + 2 cevap × 1 puan",
      how: "Her aday iki resim kartı çeker (ör. bir pencere, bir kalem, bir saat). Resme göre yanındakinden kibarca bir şey ister; o da tepki verir: verir, yardım eder ya da kibarca reddeder.",
      phrases: [
        { de: "Können Sie / Kannst du bitte das Fenster öffnen?", tr: "Lütfen pencereyi açabilir misiniz / misin?" },
        { de: "Gib mir bitte den Kuli! / Geben Sie mir bitte …", tr: "Bana lütfen tükenmez kalemi ver(in)!" },
        { de: "Ich möchte bitte ein Glas Wasser.", tr: "Bir bardak su istiyorum, lütfen." },
        { de: "Ja, gern. / Hier, bitte. / Natürlich.", tr: "Tabii. / Buyur. / Elbette." },
        { de: "Tut mir leid, ich habe keinen Kuli.", tr: "Üzgünüm, kalemim yok." },
      ],
      examples: [
        { card: "Bild: Fenster", lines: ["A: Kannst du bitte das Fenster zumachen? Mir ist kalt.", "B: Ja, natürlich."] },
        { card: "Bild: Uhr", lines: ["A: Entschuldigung, wie spät ist es?", "B: Es ist halb elf."] },
        { card: "Bild: Handy", lines: ["A: Kann ich bitte kurz dein Handy benutzen?", "B: Tut mir leid, mein Akku ist leer."] },
      ],
      tip: "„bitte“ kelimesini unutma. Emir kipi (Gib mir bitte …) veya Können/Kannst … soruları en kolay ve güvenli yoldur.",
    },
  ],
};
