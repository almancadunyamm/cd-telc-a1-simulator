// Sınav Hazırlık → ÖSD Zertifikat A1 (ZA1)
// ÖSD ZA1 Modellsatz formatı birebir örnek alınarak yazılmış ÖZGÜN alıştırmalar (resmî metinler kopyalanmadı).
//   Lesen Aufgabe 1: 5 durum (A–E) ↔ 6 ilan (1–6), bir ilan fazla
//   Lesen Aufgabe 2: 3 ilan, her biri için 2 soru, JA / NEIN
//   Lesen Aufgabe 3: 5 kısa metin / tabela (A–E) ↔ 6 resim (1–6), bir resim fazla
import type { A1Card, A1ItemsSet, A1Task } from "./a1_types";

export const OSD_A1_INSTRUCTIONS = {
  a1: {
    de: ["Situation: Sie suchen verschiedene Dinge in der Zeitung.", "Finden Sie zu jeder Situation (A–E) die passende Anzeige (1–6).", "Achtung: Eine Anzeige ist zu viel."],
    tr: "Her duruma (A–E) uyan ilanı (1–6) seçin. Bir ilan fazladır, hiçbir duruma uymaz. Her ilan yalnızca bir kez kullanılır.",
  },
  a2: {
    de: ["Situation: Sie lesen drei Anzeigen. Dazu gibt es je 2 Fragen.", "Antworten Sie mit JA oder NEIN."],
    tr: "Üç ilan var, her ilan için 2 soru. İlandaki bilgiye göre JA (evet) veya NEIN (hayır) işaretleyin.",
  },
  a3: {
    de: ["Situation: Sie lesen 5 kurze Texte (A–E). Welches Bild passt zu welchem Text?", "Achtung: Ein Bild ist zu viel."],
    tr: "Her kısa metne (tabela, duyuru) uyan resmi seçin. Bir resim fazladır.",
  },
};

const ad = (key: string, title: string, lines: string[]): A1Card & { key: string } => ({ key, type: "ad", title, lines });
const pic = (key: string, emoji: string, alt: string): A1Card & { key: string } => ({ key, type: "picture", emoji, alt });
const pick = (id: number, prompt: string, answer: string, explanation: string, card?: A1Card): A1Task => ({ id, prompt, mode: "pick", answer, explanation, card });
const jn = (id: number, prompt: string, answer: "ja" | "nein", explanation: string, card?: A1Card): A1Task => ({ id, prompt, mode: "jn", answer, explanation, card });
const adCard = (title: string, lines: string[]): A1Card => ({ type: "ad", title, lines });
const sign = (lines: string[], title?: string): A1Card => ({ type: "sign", title, lines });

// ───────────────────────── Lesen Aufgabe 1 ─────────────────────────
export const OSD_A1_A1_SETS: A1ItemsSet[] = [
  {
    id: "osd1-l1-1",
    title: "Zeitung: Kurse, Wohnung, Essen",
    shared: {
      title: "Anzeigen",
      cards: [
        ad("1", "Pizzeria Bella", ["Pizza und Pasta", "Wir liefern nach Hause!", "täglich 11–23 Uhr · Tel. 0316 44 55 66"]),
        ad("2", "Yoga für Anfänger", ["Kurs am Dienstag, 18 Uhr", "8 Wochen · 64 €", "Volkshochschule Graz"]),
        ad("3", "Zimmer frei", ["Kleines Zimmer in Studenten-WG", "300 € im Monat", "ab 1. Oktober"]),
        ad("4", "Kinderbetreuung", ["Ich passe auf Ihre Kinder auf.", "Auch am Abend und am Wochenende.", "Anna, 0664 12 34 567"]),
        ad("5", "Flohmarkt", ["Samstag, 9–14 Uhr", "Bücher, Kleidung, Spielzeug", "Parkplatz am Stadion"]),
        ad("6", "Deutsch am Abend", ["Deutschkurse A1–B1", "Mo und Mi 19–21 Uhr", "Sprachschule Wort"]),
      ],
    },
    example: pick(0, "A · Sie möchten Deutsch lernen, aber Sie arbeiten am Tag.", "6", "Örnek: Akşam Almanca kursu: 6."),
    tasks: [
      pick(1, "B · Sie haben keine Lust zu kochen und möchten Essen bestellen.", "1", "Pizzeria eve teslim ediyor: „Wir liefern nach Hause!“"),
      pick(2, "C · Sie studieren und suchen ein billiges Zimmer.", "3", "Öğrenci evinde oda, 300 €: 3."),
      pick(3, "D · Sie möchten am Samstagabend ins Kino gehen. Ihre Kinder sind 3 und 5 Jahre alt.", "4", "Akşam ve hafta sonu çocuklara bakan Anna: 4."),
      pick(4, "E · Sie möchten sich nach der Arbeit bewegen und entspannen.", "2", "Salı 18'de başlangıç yoga kursu: 2."),
    ],
  },
  {
    id: "osd1-l1-2",
    title: "Zeitung: Urlaub, Arbeit, Freizeit",
    shared: {
      title: "Anzeigen",
      cards: [
        ad("1", "Fahrradverleih", ["Räder für einen Tag: 15 €", "Am Bahnhof, ab 8 Uhr"]),
        ad("2", "Verkäuferin gesucht", ["Bäckerei Huber sucht Verkäuferin", "20 Stunden pro Woche, vormittags", "Bewerbung: huber@baeckerei.at"]),
        ad("3", "Ferienwohnung am See", ["2 Zimmer, Balkon, 5 Minuten zum Strand", "70 € pro Nacht"]),
        ad("4", "Gitarre zu verkaufen", ["Fast neu, mit Tasche", "120 € · Tel. 0699 88 77 66"]),
        ad("5", "Schwimmkurs für Kinder", ["Für Kinder ab 5 Jahren", "Samstag 10 Uhr, Hallenbad Mitte"]),
        ad("6", "Computerhilfe", ["Ihr Computer ist langsam? Wir helfen schnell.", "Auch Hausbesuche."]),
      ],
    },
    example: pick(0, "A · Sie möchten im Urlaub schwimmen und brauchen eine Wohnung.", "3", "Örnek: Gölde tatil dairesi: 3."),
    tasks: [
      pick(1, "B · Sie suchen eine Arbeit am Vormittag.", "2", "Fırın, sabahları satıcı arıyor: 2."),
      pick(2, "C · Ihr Sohn ist 6 Jahre alt und möchte schwimmen lernen.", "5", "5 yaş üstü çocuklar için yüzme kursu: 5."),
      pick(3, "D · Sie möchten Musik machen und suchen ein Instrument.", "4", "Satılık gitar: 4."),
      pick(4, "E · Sie möchten am Sonntag eine Radtour machen, haben aber kein Fahrrad.", "1", "Bisiklet kiralama: 1."),
    ],
  },
  {
    id: "osd1-l1-3",
    title: "Zeitung: Haus, Tiere, Gesundheit",
    shared: {
      title: "Anzeigen",
      cards: [
        ad("1", "Tierarzt Dr. Berger", ["Hunde, Katzen, Vögel", "Mo–Fr 8–18 Uhr, Sa 9–12 Uhr"]),
        ad("2", "Umzugshilfe", ["Zwei starke Männer helfen beim Umzug", "mit Auto · 40 € pro Stunde"]),
        ad("3", "Biomarkt Grün", ["Frisches Obst und Gemüse", "Brot aus eigener Bäckerei"]),
        ad("4", "Zahnarzt Dr. Wolf", ["Neue Patienten willkommen", "Termine auch am Abend"]),
        ad("5", "Katzen suchen ein Zuhause", ["Zwei junge Katzen, sehr lieb", "kostenlos abzugeben"]),
        ad("6", "Malerarbeiten", ["Wir streichen Ihre Wohnung", "schnell und sauber"]),
      ],
    },
    example: pick(0, "A · Sie ziehen in eine neue Wohnung und brauchen Hilfe.", "2", "Örnek: Taşınma yardımı: 2."),
    tasks: [
      pick(1, "B · Ihr Hund ist krank.", "1", "Veteriner: 1."),
      pick(2, "C · Sie haben Zahnschmerzen und arbeiten bis 17 Uhr.", "4", "Akşam randevusu olan diş hekimi: 4."),
      pick(3, "D · Die Wände in Ihrer Wohnung sind alt und grau.", "6", "Boya badana işi: 6."),
      pick(4, "E · Ihre Kinder möchten ein Haustier.", "5", "Ücretsiz verilen kediler: 5."),
    ],
  },
];

// ───────────────────────── Lesen Aufgabe 2 ─────────────────────────
export const OSD_A1_A2_SETS: A1ItemsSet[] = [
  {
    id: "osd1-l2-1",
    title: "Museum, Sprachkurs, Wohnung",
    tasks: [
      jn(1, "Ist das Museum am Montag geöffnet?", "nein", "Pazartesi kapalı (Montag geschlossen).", adCard("Stadtmuseum", ["Di–So 10–18 Uhr, Montag geschlossen", "Eintritt 8 €, Studenten 5 €", "Jeden ersten Sonntag im Monat: Eintritt frei!"])),
      jn(2, "Kann man manchmal ohne Geld ins Museum gehen?", "ja", "Her ayın ilk pazarı giriş ücretsiz."),
      jn(3, "Ist der Kurs nur für Kinder?", "nein", "Kurs yetişkinler ve gençler için: „für Erwachsene und Jugendliche ab 16“.", adCard("Englisch lernen!", ["Kurse für Erwachsene und Jugendliche ab 16", "Beginn: 4. März", "Anmeldung nur online: www.sprachtreff.at"])),
      jn(4, "Kann man sich im Büro anmelden?", "nein", "Kayıt sadece internetten: „Anmeldung nur online“."),
      jn(5, "Hat die Wohnung einen Balkon?", "ja", "„mit Balkon“.", adCard("2-Zimmer-Wohnung", ["55 m², mit Balkon, 3. Stock, kein Aufzug", "Miete: 690 € + Strom", "Besichtigung: Samstag 14 Uhr"])),
      jn(6, "Gibt es im Haus einen Aufzug?", "nein", "„kein Aufzug“: asansör yok."),
    ],
  },
  {
    id: "osd1-l2-2",
    title: "Zug, Konzert, Fitness",
    tasks: [
      jn(1, "Kann man mit dem Ticket am Sonntag fahren?", "ja", "Bilet her gün geçerli.", adCard("Tagesticket Stadt", ["gültig jeden Tag bis 24 Uhr", "für Bus, Straßenbahn und U-Bahn", "6,50 € am Automaten, 5,90 € in der App"])),
      jn(2, "Ist das Ticket in der App billiger?", "ja", "Uygulamada 5,90 €, otomatta 6,50 €."),
      jn(3, "Beginnt das Konzert um 19 Uhr?", "nein", "Kapılar 19'da açılıyor, konser 20'de başlıyor.", adCard("Sommerkonzert im Park", ["Samstag, 20 Uhr · Einlass ab 19 Uhr", "Bei Regen in der Stadthalle", "Karten: 15 €, Kinder bis 10 Jahre frei"])),
      jn(4, "Müssen Kinder unter 10 Jahren bezahlen?", "nein", "10 yaşa kadar çocuklar ücretsiz."),
      jn(5, "Kann man das Fitnessstudio eine Woche kostenlos testen?", "ja", "„Eine Woche gratis testen!“", adCard("Fit & Gesund", ["Eine Woche gratis testen!", "Danach 35 € im Monat", "geöffnet täglich 6–23 Uhr"])),
      jn(6, "Ist das Studio am Sonntag geschlossen?", "nein", "Her gün 6–23 açık."),
    ],
  },
  {
    id: "osd1-l2-3",
    title: "Kurs, Markt, Party",
    tasks: [
      jn(1, "Findet der Kochkurs am Abend statt?", "ja", "Kurs perşembe 18.30'da.", adCard("Kochkurs: Österreichische Küche", ["Donnerstag, 18.30–21.30 Uhr", "Preis: 45 € mit Essen und Getränken", "Bitte eine Schürze mitbringen."])),
      jn(2, "Muss man für die Getränke extra bezahlen?", "nein", "45 € yemek ve içecek dahil."),
      jn(3, "Kann man auf dem Markt auch Kleidung kaufen?", "nein", "Pazarda sadece meyve, sebze, peynir ve ekmek var.", adCard("Bauernmarkt", ["Jeden Freitag 7–12 Uhr", "Obst, Gemüse, Käse und Brot", "Am Hauptplatz"])),
      jn(4, "Ist der Markt am Freitagnachmittag offen?", "nein", "Pazar sadece 12'ye kadar açık."),
      jn(5, "Ist die Party für alle Nachbarn?", "ja", "„Alle Nachbarn sind eingeladen!“", adCard("Hausfest", ["Am Samstag ab 16 Uhr im Garten", "Alle Nachbarn sind eingeladen!", "Bitte bringen Sie einen Teller mit."])),
      jn(6, "Soll man etwas mitbringen?", "ja", "Bir tabak getirmeleri isteniyor."),
    ],
  },
];

// ───────────────────────── Lesen Aufgabe 3 ─────────────────────────
export const OSD_A1_A3_SETS: A1ItemsSet[] = [
  {
    id: "osd1-l3-1",
    title: "Krankenhaus, Park, Zug …",
    shared: {
      title: "Bilder",
      cards: [
        pic("1", "🚭🏢", "Bir binada sigara içmek yasak"),
        pic("2", "🐕🦮", "Tasmalı bir köpek"),
        pic("3", "🚲🅿️", "Bisiklet park yeri"),
        pic("4", "📵🏥", "Hastanede cep telefonu yasak"),
        pic("5", "🍽️🥗", "Restoranda salata ve yemek"),
        pic("6", "🚌✈️", "Havalimanı otobüsü"),
      ],
    },
    tasks: [
      pick(1, "A", "4", "Hastanede cep telefonu kullanmak yasak: resim 4.", sign(["Liebe Besucher!", "Bitte schalten Sie im Krankenhaus Ihr Handy aus."])),
      pick(2, "B", "6", "Havalimanından şehir merkezine otobüs: resim 6.", sign(["Vom Flughafen ins Zentrum:", "Der Bus fährt alle 15 Minuten."])),
      pick(3, "C", "2", "Parkta köpekler tasmalı olmalı: resim 2.", sign(["Im Park: Hunde bitte an die Leine!"])),
      pick(4, "D", "5", "Restoranda öğle menüsü: resim 5.", sign(["Gasthaus Krone", "Mittagsmenü mit Salat: 9,50 €"])),
      pick(5, "E", "3", "Bisikletler burada park edilmeli: resim 3.", sign(["Fahrräder bitte nur hier abstellen!"])),
    ],
  },
  {
    id: "osd1-l3-2",
    title: "Schule, Bad, Kino …",
    shared: {
      title: "Bilder",
      cards: [
        pic("1", "🏊‍♀️🚿", "Yüzmeden önce duş"),
        pic("2", "🍿🎬", "Sinema"),
        pic("3", "📚🤫", "Sessiz kütüphane"),
        pic("4", "🚗❌", "Araba park etmek yasak"),
        pic("5", "🧒🎒🚸", "Okul yolu, çocuklar"),
        pic("6", "☕🍰", "Kahve ve pasta"),
      ],
    },
    tasks: [
      pick(1, "A", "1", "Yüzmeden önce duş almak gerekiyor: resim 1.", sign(["Hallenbad", "Bitte vor dem Schwimmen duschen!"])),
      pick(2, "B", "3", "Kütüphanede sessiz olmak gerekiyor: resim 3.", sign(["Stadtbibliothek", "Bitte leise sein!"])),
      pick(3, "C", "5", "Dikkat, okul: çocuklar yolda: resim 5.", sign(["Achtung! Schule", "Langsam fahren!"])),
      pick(4, "D", "6", "Kafede pasta ve kahve: resim 6.", sign(["Café Sonne", "Kaffee und Kuchen nur 4,90 €"])),
      pick(5, "E", "4", "Bu kapının önüne park yasak: resim 4.", sign(["Einfahrt! Bitte nicht parken!"])),
    ],
  },
  {
    id: "osd1-l3-3",
    title: "Büro, Bahnhof, Wald …",
    shared: {
      title: "Bilder",
      cards: [
        pic("1", "🔥🌲❌", "Ormanda ateş yakmak yasak"),
        pic("2", "🧳🚆", "Tren ve bavul"),
        pic("3", "🛗❌🚶", "Asansör bozuk, merdiven"),
        pic("4", "💊🌙", "Gece nöbetçi eczane"),
        pic("5", "🍎🛒", "Süpermarkette meyve"),
        pic("6", "💻🔇", "Bilgisayar başında sessiz çalışma"),
      ],
    },
    tasks: [
      pick(1, "A", "3", "Asansör bozuk, merdiven kullanılmalı: resim 3.", sign(["Aufzug kaputt!", "Bitte die Treppe benutzen."])),
      pick(2, "B", "1", "Ormanda ateş yakmak yasak: resim 1.", sign(["Im Wald kein Feuer machen!"])),
      pick(3, "C", "4", "Gece açık eczane: resim 4.", sign(["Apotheke Nachtdienst", "heute bis 8 Uhr früh geöffnet"])),
      pick(4, "D", "2", "Tren 3. perondan kalkıyor: resim 2.", sign(["Zug nach Salzburg", "Abfahrt: Gleis 3"])),
      pick(5, "E", "5", "Bugün elma indirimli: resim 5.", sign(["Heute im Angebot:", "Äpfel 1 kg 1,49 €"])),
    ],
  },
];
