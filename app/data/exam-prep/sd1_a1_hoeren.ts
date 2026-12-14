// Sınav Hazırlık → Start Deutsch 1 (Goethe-Zertifikat A1 / telc Deutsch A1) → Hören
// Ses: Goethe-Institut'un resmî, herkese açık Prüfungstraining kayıtları; Goethe'nin kendi sunucusundan
// oynatılır, Almanca Okulum'a kopyalanmaz. (telc Übungstest 1 = Goethe Modellsatz, içerik aynı.)
// Sorular: Almanca Okulum'un özgün soruları; kayıttaki metinlere ve yapıya (Teil 1–3, dinleme sayısı) uyar,
// resmî kitapçıktaki sorular kopyalanmadı.
import type { HoerenOption, HoerenSet } from "./goethe_b1_hoeren";

const ABC = (a: string, b: string, c: string): HoerenOption[] => [
  { key: "a", text: a },
  { key: "b", text: b },
  { key: "c", text: c },
];

const PAGE = "https://www.goethe.de/de/spr/prf/ueb/pa1.html";
const T1 = {
  no: 1,
  title: "Teil 1 · Kurze Gespräche",
  plays: 2 as const,
  instruction: "6 kısa konuşma dinlersin, her biri İKİ kez çalınır. Her konuşma için a, b veya c'yi seç. Önce soruyu oku, sonra dinle.",
};
const T2 = {
  no: 2,
  title: "Teil 2 · Ansagen",
  plays: 1 as const,
  instruction: "4 anons (tren, havalimanı, mağaza, otobüs) dinlersin. Her anons sadece BİR kez çalınır! Cümle doğruysa Richtig, yanlışsa Falsch.",
};
const T3 = {
  no: 3,
  title: "Teil 3 · Nachrichten am Telefon",
  plays: 2 as const,
  instruction: "5 telesekreter mesajı dinlersin, her biri İKİ kez çalınır. a, b veya c'yi seç. Saat, gün ve numaralara dikkat!",
};
const EX0 = {
  id: "0",
  kind: "mc" as const,
  example: true,
  text: "In welchem Stock ist Herr Schneider?",
  options: ABC("Im ersten Stock.", "Im zweiten Stock.", "Im dritten Stock."),
  answer: "b",
  explanation: "Örnek: Oda 254, ikinci katta: „Das ist im zweiten Stock.“",
};
const EX2 = {
  id: "00",
  kind: "rf" as const,
  example: true,
  text: "Frau Gundlach kommt aus Budapest.",
  answer: "r",
  explanation: "Örnek: „Frau Katrin Gundlach, angekommen aus Budapest …“",
};

const base = {
  minutes: 0,
  examLabel: "Start Deutsch 1 (Goethe / telc A1)",
  copyright: "Goethe-Institut",
  playsNote: "Teil 1 ve Teil 3'te her metin iki kez, Teil 2'de bir kez çalınır.",
  sourcePage: PAGE,
};

export const SD1_HOEREN_SETS: HoerenSet[] = [
  {
    ...base,
    id: "sd1h-modell",
    title: "Modellsatz (= telc Übungstest 1)",
    minutes: 17,
    audioUrl: "https://goethemp4s.akamaized.net/resources/files/mp430/pruefungstraining_1_hoeren_a1_erwachsene.mp4",
    sourceLabel: "Goethe-Institut – Goethe-Zertifikat A1: Start Deutsch 1, Modellsatz, Modul Hören",
    sourcePdf: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf",
    teile: [
      {
        ...T1,
        questions: [
          EX0,
          { id: 1, kind: "mc", text: "Wie viel billiger ist der Pullover?", options: ABC("20 Prozent.", "30 Prozent.", "50 Prozent."), answer: "b", explanation: "Müşteri etiketi okuyor: „Da steht 30 Prozent billiger.“ Yeni fiyat 19,95 €." },
          { id: 2, kind: "mc", text: "Es ist gleich …", options: ABC("4 Uhr.", "5 Uhr.", "halb 5."), answer: "b", explanation: "Kadın: „Jetzt ist es gleich 5 Uhr.“ Adam da „Was, schon 5?“ diye şaşırıyor." },
          { id: 3, kind: "mc", text: "Warum nimmt der Gast keine Bratwurst?", options: ABC("Er isst kein Fleisch.", "Die Bratwurst ist aus.", "Die Bratwurst ist nicht frisch."), answer: "a", explanation: "„Ich esse kein Fleisch.“ Biten (aus) salata tabağı; sosis taze." },
          { id: 4, kind: "mc", text: "Wie alt ist der Sohn von Frau Heger?", options: ABC("8 Jahre.", "9 Jahre.", "10 Jahre."), answer: "b", explanation: "„Neun Jahre … seit gestern.“ Dün 9 yaşına girmiş." },
          { id: 5, kind: "mc", text: "Was ist kaputt?", options: ABC("Der Aufzug.", "Die Treppe.", "Die Rolltreppe."), answer: "c", explanation: "„Die Rolltreppe da vorn ist kaputt.“ Kadın asansörle çıkacak." },
          { id: 6, kind: "mc", text: "Wie lange ist Herr Albers weg?", options: ABC("Eine Woche.", "Zwei Wochen.", "Drei Wochen."), answer: "c", explanation: "„Morgen fahre ich für 3 Wochen weg.“ Polonya'daki akrabalarına gidiyor." },
        ],
      },
      {
        ...T2,
        questions: [
          EX2,
          { id: 7, kind: "rf", text: "Der Rotwein ist billiger als der Weißwein.", answer: "r", explanation: "Beyaz şarap 12,78 €, kırmızı şarap 9,68 €: kırmızı daha ucuz." },
          { id: 8, kind: "rf", text: "Die Pause an der Raststätte dauert eine Stunde.", answer: "r", explanation: "„An der nächsten Raststätte halten wir für eine Stunde.“" },
          { id: 9, kind: "rf", text: "Der Zug ist schon in Bonn – Bad Godesberg.", answer: "f", explanation: "Bu plansız bir duraklama; Bonn – Bad Godesberg'e birkaç dakika sonra varılacak." },
          { id: 10, kind: "rf", text: "Herr Janda soll zum Schalter F 17 kommen.", answer: "f", explanation: "Gişe F7, F17 değil. Sayıları dikkatle dinle." },
        ],
      },
      {
        ...T3,
        questions: [
          { id: 11, kind: "mc", text: "Was hat sich geändert?", options: ABC("Die Adresse.", "Die Telefonnummer.", "Der Name."), answer: "b", explanation: "„Die Rufnummer des Teilnehmers hat sich geändert.“ Rufnummer = telefon numarası." },
          { id: 12, kind: "mc", text: "Wo ist Boris jetzt?", options: ABC("Im Zug.", "Am Bahnhof.", "Im Taxi."), answer: "a", explanation: "„Ich bin noch im Zug.“ İstasyonda bilgi masasında bekleyecek." },
          { id: 13, kind: "mc", text: "Was macht Boris, wenn Jan nicht kommt?", options: ABC("Er nimmt ein Taxi.", "Er ruft Jan noch einmal an.", "Er nimmt den Bus."), answer: "a", explanation: "„Bis 2, dann nehme ich ein Taxi.“" },
          { id: 14, kind: "mc", text: "Was soll man machen?", options: ABC("Zurückrufen.", "Am Samstag kommen.", "Eine E-Mail schreiben."), answer: "a", explanation: "„Rufen Sie uns doch bitte zurück.“ Cumartesi gelemiyorlar." },
          { id: 15, kind: "mc", text: "Was kann Walter nicht machen?", options: ABC("Drucken.", "Telefonieren.", "Fernsehen."), answer: "a", explanation: "„Ich kann nichts drucken.“ Bilgisayarında bir hata var." },
        ],
      },
    ],
  },
  {
    ...base,
    id: "sd1h-us01",
    title: "Übungssatz 01",
    minutes: 19,
    audioUrl: "https://goethemp4s.akamaized.net/resources/files/mp430/pruefungstraining_2_hoeren_a1_erwachsene.mp4",
    sourceLabel: "Goethe-Institut – Goethe-Zertifikat A1: Start Deutsch 1, Übungssatz 01, Modul Hören",
    sourcePdf: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz01.pdf",
    teile: [
      {
        ...T1,
        questions: [
          EX0,
          { id: 1, kind: "mc", text: "Wo gibt es Spielzeug für Kinder?", options: ABC("Im 1. Stock.", "Im 2. Stock.", "Im 4. Stock."), answer: "c", explanation: "„Kinderspielzeug gibt es im vierten Stock.“ Çocuk giysileri 2. katta, kadın giysileri 1. katta." },
          { id: 2, kind: "mc", text: "Was mag die Dame nicht?", options: ABC("Fisch.", "Salat.", "Hähnchen."), answer: "a", explanation: "„Ich mag keinen Fisch.“ Sonunda salata alıyor." },
          { id: 3, kind: "mc", text: "Bis wann ist das Museum am Donnerstag geöffnet?", options: ABC("Bis 15 Uhr.", "Bis 18 Uhr.", "Bis 22 Uhr."), answer: "c", explanation: "Perşembe 22'ye kadar açık. Çarşamba 15'e, diğer günler 18'e kadar." },
          { id: 4, kind: "mc", text: "Was macht Klaus am Wochenende?", options: ABC("Er fährt Rad.", "Er spielt Fußball.", "Er läuft."), answer: "c", explanation: "Klaus: „Am Wochenende laufe ich immer eine Stunde.“ Bisiklet Tim için." },
          { id: 5, kind: "mc", text: "Wo war Familie Bauer in den letzten Jahren im Urlaub?", options: ABC("Am Meer.", "In Süddeutschland.", "Zu Hause."), answer: "a", explanation: "„Wir waren in den letzten Jahren immer am Meer.“ Bu yıl akrabalara gidiyorlar." },
          { id: 6, kind: "mc", text: "Wie lange braucht Bruno bis zum Flughafen?", options: ABC("30 Minuten.", "45 Minuten.", "50 Minuten."), answer: "b", explanation: "Havalimanına kadar 45 dakika; uçuş 50 dakika, kalkıştan önce yarım saat orada olmalı." },
        ],
      },
      {
        ...T2,
        questions: [
          EX2,
          { id: 7, kind: "rf", text: "Der Zug fährt nach Frankfurt.", answer: "r", explanation: "„ICE 987 nach Frankfurt.“ Bilgisayar sorunu yüzünden kısa duruyor." },
          { id: 8, kind: "rf", text: "Der Ausgang B 18 ist im ersten Stock.", answer: "r", explanation: "„Ausgang B 18 im ersten Stock.“ A7 ikinci katta ve dolu." },
          { id: 9, kind: "rf", text: "Die Pause dauert zwei Stunden.", answer: "f", explanation: "Mola bir saat: „eine Pause von einer Stunde“." },
          { id: 10, kind: "rf", text: "Mario wartet im Erdgeschoss.", answer: "f", explanation: "Mario 1. kattaki bilgi masasında bekliyor." },
        ],
      },
      {
        ...T3,
        questions: [
          { id: 11, kind: "mc", text: "Warum ruft das Autohaus an?", options: ABC("Das Auto ist fertig.", "Sie haben eine Frage zur Reparatur.", "Frau Krause soll heute bezahlen."), answer: "b", explanation: "„Wir haben noch eine Frage zu der Reparatur von Ihrem Wagen.“" },
          { id: 12, kind: "mc", text: "Wo gibt es den Film?", options: ABC("Im Metropolis.", "Im Apollo.", "Im Fernsehen."), answer: "a", explanation: "„Im Metropolis gibt es einen guten Film.“" },
          { id: 13, kind: "mc", text: "Was bekommt Sarah heute zurück?", options: ABC("Ihr Buch.", "Ihre CD.", "Ihr Wörterbuch."), answer: "a", explanation: "Christoph: „Ich gebe dir heute natürlich dein Buch zurück!“ Sözlük Christoph'un." },
          { id: 14, kind: "mc", text: "Wohin gehen Maria und Julia zuerst?", options: ABC("Ins Café.", "Ins Konzert.", "In die Disco."), answer: "b", explanation: "Önce konsere, saat 11 civarı diskoya gidiyorlar. Kafe dündü." },
          { id: 15, kind: "mc", text: "Bis wann hat Herr Heinze morgen einen Termin?", options: ABC("Bis 12 Uhr.", "Bis 13 Uhr.", "Bis 18 Uhr."), answer: "a", explanation: "„Morgen habe ich bis 12 Uhr einen Termin.“ Buluşma 13'te, geri arama 18'e kadar." },
        ],
      },
    ],
  },
  {
    ...base,
    id: "sd1h-us02",
    title: "Übungssatz 02",
    minutes: 19,
    audioUrl: "https://goethemp4s.akamaized.net/resources/files/mp430/pruefungstraining_3_hoeren_a1_erwachsene.mp4",
    sourceLabel: "Goethe-Institut – Goethe-Zertifikat A1: Start Deutsch 1, Übungssatz 02, Modul Hören",
    sourcePdf: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz02.pdf",
    teile: [
      {
        ...T1,
        questions: [
          EX0,
          { id: 1, kind: "mc", text: "Wo möchte Steffi feiern?", options: ABC("Im Garten.", "Im Haus.", "Am See."), answer: "c", explanation: "Steffi gölü istiyor: „Ich bin für eine Feier am See.“ Sonunda bahçede anlaşıyorlar." },
          { id: 2, kind: "mc", text: "Bis wann hat Luisa Spanischkurs?", options: ABC("Bis 19.30 Uhr.", "Bis 20.30 Uhr.", "Bis 21.00 Uhr."), answer: "a", explanation: "„Ich bin bis um halb acht im Spanisch-Kurs.“ Halb acht = 19.30." },
          { id: 3, kind: "mc", text: "Wie weit muss die Dame nach der Ecke noch gehen?", options: ABC("10 Meter.", "100 Meter.", "1 Kilometer."), answer: "b", explanation: "„Sie müssen dann noch circa 100 Meter gehen.“" },
          { id: 4, kind: "mc", text: "Wann möchte der Herr den Kurs machen?", options: ABC("Anfang Juli.", "Ende Juli.", "Im August."), answer: "a", explanation: "„Anfang Juli.“ Yaz kursları iki hafta sürüyor." },
          { id: 5, kind: "mc", text: "Wer bringt den Saft mit?", options: ABC("Johanna.", "Der Mann.", "Clara."), answer: "c", explanation: "„Ich bringe Salat mit und Clara Saft.“ Johanna iskambil getirecek." },
          { id: 6, kind: "mc", text: "Wann ruft die Dame wieder an?", options: ABC("Am Montag.", "Am Mittwoch.", "Am Freitag."), answer: "b", explanation: "Frau Horn pazartesi dönüyor, ama kadın „nächsten Mittwoch“ arayacak." },
        ],
      },
      {
        ...T2,
        questions: [
          EX2,
          { id: 7, kind: "rf", text: "Die Türen der Straßenbahn schließen nicht richtig.", answer: "r", explanation: "„Sie schließen nicht mehr richtig.“ Yolcular otobüse (Linie 19) geçiyor." },
          { id: 8, kind: "rf", text: "Die Sonderangebote sind im ersten Stock.", answer: "f", explanation: "Banyo mobilyası indirimleri üçüncü katta." },
          { id: 9, kind: "rf", text: "Die Leute sollen die Fenster öffnen.", answer: "f", explanation: "Tam tersi: kapı ve pencereleri kapatmalı ve evden çıkmamalılar." },
          { id: 10, kind: "rf", text: "Der Intercity nach Innsbruck fährt heute nicht.", answer: "r", explanation: "„Intercity nach Innsbruck … fährt heute nicht.“ Yolcular ICE 346 ile Münih'e gidip aktarma yapıyor." },
        ],
      },
      {
        ...T3,
        questions: [
          { id: 11, kind: "mc", text: "Wann soll Barbara Greta anrufen?", options: ABC("Heute Abend.", "Morgen.", "Am Montagmorgen."), answer: "a", explanation: "„Bitte ruf mich noch heute Abend an.“ Pazartesi sabahı formu almaya gidecek." },
          { id: 12, kind: "mc", text: "Warum gehen sie nicht ins Restaurant „Zwiebel“?", options: ABC("Es ist zu teuer.", "Es ist heute geschlossen.", "Es ist zu weit."), answer: "b", explanation: "„Das Restaurant Zwiebel hat heute geschlossen.“" },
          { id: 13, kind: "mc", text: "Warum kann Eva Schmitz morgen nicht kommen?", options: ABC("Sie hat einen Termin.", "Sie ist krank.", "Sie muss arbeiten."), answer: "b", explanation: "„Leider bin ich krank.“" },
          { id: 14, kind: "mc", text: "Wie ist die Adresse der Wohnung?", options: ABC("Am Achterkamp 5.", "Am Achterkamp 15.", "Achterstraße 5."), answer: "a", explanation: "„Die genaue Adresse ist Am Achterkamp 5.“" },
          { id: 15, kind: "mc", text: "Was ist kaputt?", options: ABC("Das Fahrrad.", "Das Auto.", "Die Straßenbahn."), answer: "b", explanation: "„Mein Auto ist leider kaputt.“ Bu yüzden bisikletle geliyor." },
        ],
      },
    ],
  },
];
