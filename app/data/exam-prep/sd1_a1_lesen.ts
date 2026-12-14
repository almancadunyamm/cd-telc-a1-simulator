// Sınav Hazırlık → Goethe-Zertifikat A1 / telc Deutsch A1 (Start Deutsch 1) → Lesen
// Resmî Modellsatz ve Übungssatz 01–02 formatı birebir örnek alınarak yazılmış ÖZGÜN alıştırmalar
// (resmî metinler kopyalanmadı).
//   Teil 1: iki kısa mektup / e-posta + 5 cümle, Richtig / Falsch
//   Teil 2: 5 durum, her biri için iki web sitesi (a / b): Bilgiyi nerede bulursunuz?
//   Teil 3: 5 tabela / duyuru + cümle, Richtig / Falsch
import type { A1Card, A1ItemsSet, A1Task } from "./a1_types";

export const SD1_LESEN_INSTRUCTIONS = {
  teil1: {
    de: ["Lesen Sie die beiden Texte und die Aufgaben 1 bis 5.", "Kreuzen Sie an: Richtig oder Falsch."],
    tr: "İki kısa metni (mektup, e-posta, not) okuyun. Cümle metindeki bilgiyle aynıysa Richtig, değilse Falsch işaretleyin. İlk iki cümle 1. metinle, son üç cümle 2. metinle ilgilidir.",
  },
  teil2: {
    de: ["Lesen Sie die Texte und die Aufgaben 6 bis 10.", "Wo finden Sie Informationen? Kreuzen Sie an: a oder b."],
    tr: "Her durumda iki internet sayfası (a ve b) var. Aradığınız bilgiyi hangi sayfada bulursunuz? Konu iki sayfada da geçebilir; durumdaki her detayı (yer, zaman, kimin için) kontrol edin.",
  },
  teil3: {
    de: ["Lesen Sie die Texte und die Aufgaben 11 bis 15.", "Kreuzen Sie an: Richtig oder Falsch."],
    tr: "Tabela, duyuru ve kısa notları okuyun. Altındaki cümle tabeladaki bilgiyle uyuyorsa Richtig, uymuyorsa Falsch işaretleyin. Saatlere, günlere ve yasaklara dikkat!",
  },
};

const rf = (id: number, prompt: string, answer: "richtig" | "falsch", explanation: string, card?: A1Card): A1Task => ({
  id,
  card,
  prompt,
  mode: "rf",
  answer,
  explanation,
});

const web = (url: string, title: string, lines: string[]): A1Card => ({ type: "web", url, title, lines });
const ab = (id: number, prompt: string, a: A1Card, b: A1Card, answer: "a" | "b", explanation: string): A1Task => ({
  id,
  prompt,
  mode: "choice",
  options: [
    { key: "a", card: a },
    { key: "b", card: b },
  ],
  answer,
  explanation,
});
const sign = (place: string, lines: string[], title?: string): A1Card => ({ type: "sign", place, title, lines });

// ───────────────────────── Teil 1 ─────────────────────────
export const SD1_TEIL1_SETS: A1ItemsSet[] = [
  {
    id: "sd1-l1-1",
    title: "Treffen am Bahnhof · Einladung zum Grillen",
    example: rf(0, "Tom kommt am Freitag nach München.", "richtig", "Örnek: Tom cuma günü Münih'e geliyor.", {
      type: "letter",
      label: "Text 1 · SMS",
      greeting: "Hallo Mia,",
      paragraphs: [
        "ich komme am Freitag nach München! Mein Zug kommt um 15.20 Uhr an. Kannst du mich abholen? Ich warte am Gleis 12.",
        "Ich habe leider kein Handy-Guthaben mehr. Bitte schreib mir eine E-Mail.",
      ],
      closing: ["Bis Freitag!", "Tom"],
    }),
    tasks: [
      rf(1, "Tom wartet am Bahnhof auf Mia.", "richtig", "Tom peronda (Gleis 12) bekliyor: „Ich warte am Gleis 12.“"),
      rf(2, "Mia soll Tom anrufen.", "falsch", "Tom'un telefonunda kontör yok; Mia ona e-posta yazmalı, aramamalı."),
      rf(3, "Die Party ist am Samstag.", "falsch", "Parti pazar günü: „am Sonntag ab 17 Uhr“.", {
        type: "letter",
        label: "Text 2 · E-Mail",
        greeting: "Liebe Nachbarn,",
        paragraphs: [
          "am Sonntag ab 17 Uhr grillen wir im Hof hinter dem Haus. Alle Nachbarn sind herzlich eingeladen!",
          "Fleisch, Würstchen und Getränke kaufen wir. Bitte bringen Sie einen Salat oder Brot mit.",
          "Bei Regen feiern wir im Keller. Bitte sagen Sie uns bis Freitag Bescheid: Kommen Sie?",
        ],
        closing: ["Viele Grüße", "Familie Novak, 2. Stock"],
      }),
      rf(4, "Die Gäste müssen kein Fleisch mitbringen.", "richtig", "Et, sosis ve içecekleri Novak ailesi alıyor; misafirler salata veya ekmek getirmeli."),
      rf(5, "Wenn es regnet, gibt es keine Party.", "falsch", "Yağmur yağarsa parti bodrumda yapılıyor: „Bei Regen feiern wir im Keller.“"),
    ],
  },
  {
    id: "sd1-l1-2",
    title: "Krank im Kurs · Neue Wohnung",
    example: rf(0, "Ana ist krank.", "richtig", "Örnek: Ana hasta ve evde kalıyor.", {
      type: "letter",
      label: "Text 1 · E-Mail",
      greeting: "Liebe Frau Weber,",
      paragraphs: [
        "ich bin leider krank und kann heute und morgen nicht in den Deutschkurs kommen. Ich bin beim Arzt gewesen und bleibe bis Donnerstag zu Hause.",
        "Können Sie mir bitte die Hausaufgaben schicken? Am Freitag bin ich wieder im Kurs.",
      ],
      closing: ["Viele Grüße", "Ana Silva"],
    }),
    tasks: [
      rf(1, "Ana kommt am Freitag wieder in den Kurs.", "richtig", "„Am Freitag bin ich wieder im Kurs.“"),
      rf(2, "Ana möchte zum Arzt gehen.", "falsch", "Ana doktora zaten gitti: „Ich bin beim Arzt gewesen.“ Gitmek istemiyor, gitmiş."),
      rf(3, "Paul hat jetzt eine größere Wohnung.", "richtig", "Yeni evi üç odalı, eskisi tek odaydı: daha büyük.", {
        type: "letter",
        label: "Text 2 · E-Mail",
        greeting: "Hallo Lena,",
        paragraphs: [
          "ich habe endlich eine neue Wohnung! Sie hat drei Zimmer, eine Küche und einen Balkon. Meine alte Wohnung hatte nur ein Zimmer.",
          "Die Wohnung ist im Zentrum, aber nicht laut. Am Samstag ziehe ich um. Hast du Zeit und kannst du mir helfen? Mein Bruder kommt auch.",
        ],
        closing: ["Liebe Grüße", "Paul"],
      }),
      rf(4, "Die neue Wohnung ist sehr laut.", "falsch", "Ev merkezde ama gürültülü değil: „aber nicht laut“."),
      rf(5, "Paul braucht am Samstag Hilfe.", "richtig", "Cumartesi taşınıyor ve Lena'dan yardım istiyor."),
    ],
  },
  {
    id: "sd1-l1-3",
    title: "Termin beim Friseur · Notiz für die Kinder",
    example: rf(0, "Der Termin ist beim Friseur.", "richtig", "Örnek: Kuaför salonundan bir mesaj.", {
      type: "letter",
      label: "Text 1 · SMS",
      greeting: "Guten Tag Herr Kaya,",
      paragraphs: [
        "hier ist Salon Haarmonie. Ihr Termin am Dienstag um 10 Uhr geht leider nicht. Unsere Friseurin ist krank.",
        "Können Sie am Mittwoch um 10 Uhr kommen? Bitte antworten Sie mit Ja oder Nein.",
      ],
      closing: ["Ihr Team vom Salon Haarmonie"],
    }),
    tasks: [
      rf(1, "Herr Kaya soll am Dienstag zum Friseur kommen.", "falsch", "Salı randevusu iptal; yeni öneri çarşamba saat 10."),
      rf(2, "Der neue Termin ist zur gleichen Uhrzeit.", "richtig", "Eski de yeni de saat 10: sadece gün değişiyor."),
      rf(3, "Die Mutter ist am Nachmittag nicht zu Hause.", "richtig", "Annenin saat 18'e kadar işi var.", {
        type: "letter",
        label: "Text 2 · Notiz",
        greeting: "Hallo ihr zwei,",
        paragraphs: [
          "ich muss heute bis 18 Uhr arbeiten. Im Kühlschrank ist Nudelsalat. Bitte esst nicht so viel Schokolade!",
          "Lisa, du hast um 16 Uhr Fußball. Max, bitte mach zuerst deine Hausaufgaben, dann kannst du spielen.",
        ],
        closing: ["Kuss, Mama"],
      }),
      rf(4, "Das Essen ist im Kühlschrank.", "richtig", "„Im Kühlschrank ist Nudelsalat.“"),
      rf(5, "Max hat um 16 Uhr Fußball.", "falsch", "Saat 16'da futbolu olan Lisa; Max önce ödevini yapmalı."),
    ],
  },
  {
    id: "sd1-l1-4",
    title: "Urlaubsgruß · Nachricht von der Kollegin",
    example: rf(0, "Sara ist im Urlaub.", "richtig", "Örnek: Sara tatilde, Hamburg'dan yazıyor.", {
      type: "letter",
      label: "Text 1 · Postkarte",
      greeting: "Liebe Oma,",
      paragraphs: [
        "viele Grüße aus Hamburg! Wir sind schon fünf Tage hier. Das Wetter ist nicht so gut, es regnet oft. Aber wir haben viel gesehen: den Hafen, die Elbe und ein tolles Museum.",
        "Am Sonntag fahren wir wieder nach Hause. Dann besuchen wir dich!",
      ],
      closing: ["Deine Sara"],
    }),
    tasks: [
      rf(1, "In Hamburg scheint immer die Sonne.", "falsch", "Hava pek iyi değil, sık sık yağmur yağıyor."),
      rf(2, "Sara besucht ihre Oma nach dem Urlaub.", "richtig", "„Am Sonntag fahren wir wieder nach Hause. Dann besuchen wir dich!“"),
      rf(3, "Frau Braun ist morgen nicht im Büro.", "richtig", "Yarın bütün gün eğitimde (Fortbildung).", {
        type: "letter",
        label: "Text 2 · E-Mail",
        greeting: "Hallo Herr Petrov,",
        paragraphs: [
          "morgen bin ich den ganzen Tag auf einer Fortbildung in Köln. Bitte rufen Sie Herrn Schulz an. Er wartet auf die Preise für das neue Projekt.",
          "Die Unterlagen liegen auf meinem Schreibtisch. Am Donnerstag bin ich wieder da.",
        ],
        closing: ["Viele Grüße", "Karin Braun"],
      }),
      rf(4, "Herr Petrov soll Herrn Schulz eine E-Mail schreiben.", "falsch", "Herr Schulz'u telefonla aramalı: „Bitte rufen Sie Herrn Schulz an.“"),
      rf(5, "Die Unterlagen sind auf dem Schreibtisch von Frau Braun.", "richtig", "„Die Unterlagen liegen auf meinem Schreibtisch.“"),
    ],
  },
];

// ───────────────────────── Teil 2 ─────────────────────────
export const SD1_TEIL2_SETS: A1ItemsSet[] = [
  {
    id: "sd1-l2-1",
    title: "Kurs, Arzt, Kino, Bus, Möbel",
    example: ab(
      0,
      "Sie möchten wissen: Wie wird das Wetter am Wochenende?",
      web("www.wetter-heute.de", "Wetter heute", ["Wetter für morgen und das Wochenende", "Regen · Sonne · Temperatur", "Ihre Stadt suchen"]),
      web("www.sonne-reisen.de", "Sonne Reisen", ["Urlaub in der Sonne", "Spanien · Türkei · Griechenland", "Angebote ab 299 €"]),
      "a",
      "Örnek: Hava durumu „wetter-heute.de“ sitesinde."
    ),
    tasks: [
      ab(
        6,
        "Sie möchten am Abend einen Deutschkurs machen.",
        web("www.vhs-sprachen.de", "Volkshochschule – Sprachen", ["Deutsch A1 bis C1", "Kurse am Vormittag", "Montag bis Freitag, 9–12 Uhr"]),
        web("www.lernzentrum-abc.de", "Lernzentrum ABC", ["Deutsch für Berufstätige", "Kurse von 18 bis 21 Uhr", "auch online"]),
        "b",
        "Akşam kursu b'de: 18–21 arası. a'daki kurslar sadece sabah."
      ),
      ab(
        7,
        "Ihr Kind ist krank. Sie suchen einen Arzt für Kinder.",
        web("www.praxis-dr-lang.de", "Praxis Dr. Lang", ["Kinderärztin", "Sprechstunde Mo–Fr 8–12 Uhr", "Termine online"]),
        web("www.zahnarzt-mitte.de", "Zahnarzt Mitte", ["Zähne für Groß und Klein", "Termine auch am Samstag"]),
        "a",
        "Dr. Lang çocuk doktoru (Kinderärztin). b diş hekimi."
      ),
      ab(
        8,
        "Sie möchten heute Abend einen Film sehen.",
        web("www.cinema-star.de", "Cinema Star", ["Heute: 18.00 · 20.30 · 22.45 Uhr", "Tickets online kaufen"]),
        web("www.film-dvd-shop.de", "Film & DVD Shop", ["DVDs und Blu-rays", "Neue Filme jeden Monat", "Lieferung in 3 Tagen"]),
        "a",
        "Bu akşam sinemada film: a. b'de DVD satılıyor, teslimat 3 gün sürüyor."
      ),
      ab(
        9,
        "Sie möchten mit dem Bus zum Flughafen fahren.",
        web("www.stadtbus.de", "Stadtbus", ["Linie 7: Zentrum – Flughafen", "alle 20 Minuten", "Fahrpläne und Preise"]),
        web("www.taxi-schnell.de", "Taxi Schnell", ["24 Stunden für Sie da", "Flughafen-Fahrten zum Festpreis"]),
        "a",
        "Otobüs hattı 7 havalimanına gidiyor: a. b taksi firması."
      ),
      ab(
        10,
        "Sie brauchen einen neuen Tisch für die Küche. Er soll nicht teuer sein.",
        web("www.moebel-luxus.de", "Möbel Luxus", ["Designermöbel aus Italien", "Tische ab 1.200 €"]),
        web("www.gebraucht-und-gut.de", "Gebraucht & gut", ["Gebrauchte Möbel", "Küchentische ab 40 €", "Abholung am Samstag"]),
        "b",
        "Ucuz mutfak masası b'de: 40 €'dan başlıyor. a pahalı tasarım mobilya."
      ),
    ],
  },
  {
    id: "sd1-l2-2",
    title: "Schwimmen, Zug, Konzert, Wohnung, Essen",
    example: ab(
      0,
      "Sie möchten wissen: Wie spät ist es in New York?",
      web("www.weltuhr.de", "Weltuhr", ["Uhrzeit in allen Städten", "New York · Tokio · Sydney"]),
      web("www.usa-reisen.de", "USA Reisen", ["Flüge nach New York", "Hotels und Mietwagen"]),
      "a",
      "Örnek: Dünya saatleri a'da."
    ),
    tasks: [
      ab(
        6,
        "Sie möchten am Sonntag schwimmen gehen.",
        web("www.hallenbad-nord.de", "Hallenbad Nord", ["Öffnungszeiten:", "Mo–Sa 7–21 Uhr", "Sonntag geschlossen"]),
        web("www.freizeitbad-sonnenland.de", "Freizeitbad Sonnenland", ["täglich 9–22 Uhr geöffnet", "auch am Wochenende", "Sauna und Kinderbecken"]),
        "b",
        "Pazar günü açık olan havuz b: her gün açık. a pazar kapalı."
      ),
      ab(
        7,
        "Sie möchten eine Zugfahrkarte nach Berlin kaufen.",
        web("www.bahn-tickets.de", "Bahn-Tickets", ["Fahrkarten für ganz Deutschland", "Sparpreise", "Platz reservieren"]),
        web("www.berlin-tourismus.de", "Berlin Tourismus", ["Sehenswürdigkeiten", "Hotels in Berlin", "Stadtführungen"]),
        "a",
        "Tren bileti a'da satılıyor. b Berlin'i tanıtıyor; bilet yok."
      ),
      ab(
        8,
        "Sie möchten Karten für ein Rockkonzert kaufen.",
        web("www.musikschule-klang.de", "Musikschule Klang", ["Gitarre · Klavier · Schlagzeug", "Kurse für Kinder und Erwachsene"]),
        web("www.ticket-welt.de", "Ticket-Welt", ["Konzerte · Theater · Sport", "Karten online bestellen"]),
        "b",
        "Konser bileti b'de. a müzik okulu; ders veriyor, bilet satmıyor."
      ),
      ab(
        9,
        "Sie suchen eine Wohnung in Köln. Sie möchten sie mieten, nicht kaufen.",
        web("www.koeln-immo.de", "Köln Immobilien", ["Wohnungen und Häuser kaufen", "Preise ab 250.000 €"]),
        web("www.wohnen-in-koeln.de", "Wohnen in Köln", ["Mietwohnungen", "1 bis 4 Zimmer", "ab 550 € im Monat"]),
        "b",
        "Kiralık daire b'de (Mietwohnungen). a satılık evler."
      ),
      ab(
        10,
        "Sie möchten Essen bestellen. Es soll nach Hause kommen.",
        web("www.pizza-blitz.de", "Pizza Blitz", ["Pizza, Pasta, Salate", "Lieferung in 30 Minuten", "bis 23 Uhr"]),
        web("www.restaurant-adler.de", "Restaurant Adler", ["Deutsche Küche", "Tisch reservieren", "Mittagsmenü 9,90 €"]),
        "a",
        "Eve teslim (Lieferung) a'da. b'de sadece masa ayırtılıyor."
      ),
    ],
  },
  {
    id: "sd1-l2-3",
    title: "Fahrrad, Ausflug, Handy, Bibliothek, Kinder",
    example: ab(
      0,
      "Sie möchten wissen: Wann fährt der nächste Zug?",
      web("www.bahn-auskunft.de", "Bahn-Auskunft", ["Fahrplan · Verbindungen · Verspätungen"]),
      web("www.auto-mieten.de", "Auto mieten", ["Mietwagen ab 29 € pro Tag"]),
      "a",
      "Örnek: Tren saatleri a'da."
    ),
    tasks: [
      ab(
        6,
        "Ihr Fahrrad ist kaputt. Sie möchten es reparieren lassen.",
        web("www.rad-doktor.de", "Rad-Doktor", ["Fahrradwerkstatt", "Reparatur in 24 Stunden", "Mo–Fr 9–18 Uhr"]),
        web("www.radtouren-bayern.de", "Radtouren Bayern", ["Schöne Fahrradtouren", "Karten und Tipps"]),
        "a",
        "Bisiklet tamiri a'da (Werkstatt, Reparatur). b bisiklet turları."
      ),
      ab(
        7,
        "Sie möchten am Wochenende mit Ihrer Familie einen Ausflug in die Berge machen.",
        web("www.alpen-ausfluege.de", "Alpen-Ausflüge", ["Wanderungen für Familien", "Samstag und Sonntag", "Busfahrt inklusive"]),
        web("www.berg-sport.de", "Berg-Sport", ["Schuhe, Jacken, Rucksäcke", "20 % Rabatt"]),
        "a",
        "Hafta sonu aile gezisi a'da. b dağ malzemesi mağazası."
      ),
      ab(
        8,
        "Sie möchten ein neues Handy kaufen.",
        web("www.handy-hilfe.de", "Handy-Hilfe", ["Ihr Handy ist kaputt?", "Wir reparieren alle Marken"]),
        web("www.phone-markt.de", "Phone-Markt", ["Neue Smartphones", "Angebote der Woche"]),
        "b",
        "Yeni telefon b'de satılıyor. a sadece tamir yapıyor."
      ),
      ab(
        9,
        "Sie möchten Bücher leihen, nicht kaufen.",
        web("www.buchhandlung-mueller.de", "Buchhandlung Müller", ["Romane · Kinderbücher · Kochbücher", "Bestellung online"]),
        web("www.stadtbibliothek.de", "Stadtbibliothek", ["Bücher, Filme, Zeitschriften ausleihen", "Ausweis 10 € im Jahr"]),
        "b",
        "Ödünç almak (ausleihen) kütüphanede: b. a kitapçı, satıyor."
      ),
      ab(
        10,
        "Ihre Tochter ist 6 Jahre alt. Sie möchte malen lernen.",
        web("www.kunstkurse-kinder.de", "Kunstkurse für Kinder", ["Malen und Basteln", "für Kinder von 5 bis 10 Jahren", "jeden Mittwoch"]),
        web("www.kunst-akademie.de", "Kunstakademie", ["Studium Malerei", "ab 18 Jahren"]),
        "a",
        "5–10 yaş çocuklar için resim kursu a'da. b 18 yaş üstü."
      ),
    ],
  },
  {
    id: "sd1-l2-4",
    title: "Hotel, Sport, Arbeit, Markt, Deutschprüfung",
    example: ab(
      0,
      "Sie möchten wissen: Wo ist die nächste Apotheke?",
      web("www.apotheken-finder.de", "Apotheken-Finder", ["Apotheken in Ihrer Nähe", "Notdienst heute"]),
      web("www.gesund-leben.de", "Gesund leben", ["Tipps für Sport und Essen"]),
      "a",
      "Örnek: En yakın eczane a'da."
    ),
    tasks: [
      ab(
        6,
        "Sie brauchen für eine Nacht ein Hotelzimmer in Frankfurt.",
        web("www.hotel-am-main.de", "Hotel am Main", ["Frankfurt Zentrum", "Zimmer ab 79 € pro Nacht", "Frühstück inklusive"]),
        web("www.ferienhaus-see.de", "Ferienhaus am See", ["Ferienhäuser am Bodensee", "Mindestens 7 Nächte"]),
        "a",
        "Frankfurt'ta bir gece: a. b en az 7 gece ve Bodensee'de."
      ),
      ab(
        7,
        "Sie möchten Fußball in einem Verein spielen.",
        web("www.sv-blau-weiss.de", "SV Blau-Weiß", ["Fußball für Erwachsene", "Training: Di und Do 19 Uhr", "Neue Spieler willkommen!"]),
        web("www.sport-tv.de", "Sport-TV", ["Fußball live im Fernsehen", "Alle Spiele, alle Ligen"]),
        "a",
        "Kulüpte oynamak: a. b sadece televizyonda maç izletiyor."
      ),
      ab(
        8,
        "Sie suchen eine Arbeit als Koch.",
        web("www.kochrezepte.de", "Kochrezepte", ["1000 Rezepte", "schnell und einfach"]),
        web("www.jobs-gastro.de", "Jobs Gastro", ["Stellen in Restaurants und Hotels", "Koch, Kellner, Küchenhilfe"]),
        "b",
        "Aşçı olarak iş: b (Stellen = iş ilanları). a yemek tarifleri."
      ),
      ab(
        9,
        "Sie möchten frisches Obst und Gemüse direkt vom Bauern kaufen.",
        web("www.bauernmarkt-altstadt.de", "Bauernmarkt Altstadt", ["Jeden Samstag 7–13 Uhr", "Obst, Gemüse, Käse von Bauern aus der Region"]),
        web("www.supermarkt-24.de", "Supermarkt 24", ["Angebote der Woche", "Lieferung nach Hause"]),
        "a",
        "Doğrudan çiftçiden alışveriş a'daki pazarda. b süpermarket."
      ),
      ab(
        10,
        "Sie möchten eine Deutschprüfung A1 machen.",
        web("www.sprachschule-sonne.de", "Sprachschule Sonne", ["Prüfungen: A1, A2, B1", "Nächster Termin: 15. März", "Anmeldung online"]),
        web("www.deutsch-lernen-app.de", "Deutsch-lernen-App", ["Vokabeln lernen mit dem Handy", "kostenlos"]),
        "a",
        "A1 sınavı a'da yapılıyor (Prüfungen, Anmeldung). b kelime uygulaması."
      ),
    ],
  },
];

// ───────────────────────── Teil 3 ─────────────────────────
export const SD1_TEIL3_SETS: A1ItemsSet[] = [
  {
    id: "sd1-l3-1",
    title: "Bäckerei, Schwimmbad, Arzt, Park, Bus",
    example: rf(0, "Der Deutschkurs ist jetzt in Raum 12.", "richtig", "Örnek: Kurs 12 numaralı odaya taşındı.", sign("An der Tür von Raum 5", ["Deutschkurs A1", "Heute in Raum 12!"])),
    tasks: [
      rf(11, "Sie können hier am Sonntagvormittag Brötchen kaufen.", "richtig", "Pazar 8–11 arası açık: pazar sabahı ekmek alınabilir.", sign("An der Bäckerei", ["Öffnungszeiten", "Mo–Sa 6.00–18.00 Uhr", "So 8.00–11.00 Uhr"])),
      rf(12, "Kinder unter 6 Jahren bezahlen nichts.", "richtig", "6 yaş altı ücretsiz (frei).", sign("Im Schwimmbad", ["Eintritt", "Erwachsene 5,00 €", "Kinder (6–14 Jahre) 2,50 €", "Kinder unter 6 Jahren: frei"])),
      rf(13, "Die Praxis ist im August geöffnet.", "falsch", "1–21 Ağustos arası muayenehane kapalı (Urlaub).", sign("An der Arztpraxis", ["Liebe Patienten,", "unsere Praxis ist vom 1. bis 21. August geschlossen.", "Vertretung: Dr. Neumann, Hauptstraße 5"])),
      rf(14, "Sie dürfen hier mit dem Fahrrad fahren.", "falsch", "Parkta bisiklet sürmek yasak: „Radfahren verboten!“", sign("Im Park", ["Bitte keine Hunde auf der Wiese!", "Radfahren verboten!"])),
      rf(15, "Heute fährt die Linie 5 nicht zum Bahnhof.", "richtig", "Bugün 5 numaralı hat sadece Marktplatz'a kadar gidiyor; tren istasyonuna 8 numaralı hat.", sign("An der Haltestelle", ["Heute wegen Bauarbeiten:", "Linie 5 fährt nur bis zum Marktplatz.", "Zum Bahnhof: bitte Linie 8 nehmen."])),
    ],
  },
  {
    id: "sd1-l3-2",
    title: "Supermarkt, Hotel, Schule, Museum, Kino",
    example: rf(0, "Sie können im Supermarkt mit Karte bezahlen.", "richtig", "Örnek: Kartla ödeme mümkün.", sign("An der Kasse", ["Kartenzahlung möglich"])),
    tasks: [
      rf(11, "Heute ist das Brot billiger.", "richtig", "Bugün tüm ekmekler %20 indirimli.", sign("Im Supermarkt", ["Nur heute:", "Alle Brote 20 % billiger!"])),
      rf(12, "Das Frühstück gibt es bis 11 Uhr.", "falsch", "Kahvaltı 6.30–10.00 arası; hafta sonu 10.30'a kadar. 11 değil.", sign("Im Hotel", ["Frühstück", "Mo–Fr 6.30–10.00 Uhr", "Sa und So 7.30–10.30 Uhr", "im Restaurant, Erdgeschoss"])),
      rf(13, "Die Eltern sollen am Donnerstag in die Schule kommen.", "richtig", "Veli toplantısı perşembe saat 19'da.", sign("An der Schultür", ["Elternabend Klasse 3b", "Donnerstag, 19.00 Uhr", "Raum 104"])),
      rf(14, "Sie dürfen im Museum fotografieren.", "falsch", "Müzede fotoğraf çekmek yasak.", sign("Im Museum", ["Bitte nicht fotografieren!", "Taschen bitte an der Garderobe abgeben."])),
      rf(15, "Am Dienstag ist der Film billiger.", "richtig", "Salı „Kinotag“: tüm filmler 6 €.", sign("Am Kino", ["Dienstag ist Kinotag:", "Alle Filme nur 6 €!", "Sonst: 9,50 €"])),
    ],
  },
  {
    id: "sd1-l3-3",
    title: "Post, Bahnhof, Bücherei, Restaurant, Haus",
    example: rf(0, "Der Aufzug funktioniert nicht.", "richtig", "Örnek: Asansör bozuk.", sign("Im Haus", ["Aufzug kaputt!", "Bitte die Treppe benutzen."])),
    tasks: [
      rf(11, "Pakete können Sie am Schalter 3 abgeben.", "falsch", "Paketler 1 numaralı gişeye; 3 numaralı gişe sadece pul (Briefmarken).", sign("In der Post", ["Schalter 1: Pakete", "Schalter 2: Bank", "Schalter 3: nur Briefmarken"])),
      rf(12, "Der Zug nach Hamburg kommt später.", "richtig", "Hamburg treni yaklaşık 20 dakika rötarlı.", sign("Am Gleis 4", ["ICE 578 nach Hamburg", "heute ca. 20 Minuten später"])),
      rf(13, "In der Bücherei können Sie etwas trinken.", "falsch", "Kütüphanede yiyecek ve içecek yasak.", sign("In der Stadtbücherei", ["Bitte leise sein!", "Essen und Trinken verboten."])),
      rf(14, "Das Restaurant ist am Montag geschlossen.", "richtig", "Pazartesi dinlenme günü (Ruhetag).", sign("Am Restaurant „Zur Linde“", ["Di–So 11.30–22.00 Uhr", "Montag Ruhetag"])),
      rf(15, "Der Müll wird am Freitag abgeholt.", "falsch", "Çöp perşembe günü alınıyor; çöp kovaları çarşamba akşamı dışarı.", sign("Im Hausflur", ["Liebe Mieter,", "die Müllabfuhr kommt jetzt am Donnerstag.", "Bitte die Tonnen am Mittwochabend an die Straße stellen."])),
    ],
  },
  {
    id: "sd1-l3-4",
    title: "Apotheke, Bank, Zoo, Firma, Parkplatz",
    example: rf(0, "Hier gibt es Medikamente.", "richtig", "Örnek: Eczane tabelası.", sign("An der Tür", ["Apotheke", "Mo–Fr 8–19 Uhr"])),
    tasks: [
      rf(11, "Am Samstagabend ist diese Apotheke offen.", "richtig", "Bu hafta sonu nöbetçi eczane: cumartesi 8'den pazar 8'e kadar açık.", sign("An der Apotheke", ["Notdienst an diesem Wochenende:", "Samstag 8 Uhr bis Sonntag 8 Uhr"])),
      rf(12, "Sie können Geld nur am Vormittag abheben.", "falsch", "Para çekme makinesi her gün 6–24 arası çalışıyor; sadece banka gişesi öğleden önce açık.", sign("An der Bank", ["Schalter: Mo–Fr 9–12 Uhr", "Geldautomat: täglich 6–24 Uhr"])),
      rf(13, "Sie dürfen die Tiere füttern.", "falsch", "Hayvanları beslemek yasak.", sign("Im Zoo", ["Bitte die Tiere nicht füttern!"])),
      rf(14, "Besucher sollen sich am Empfang melden.", "richtig", "Ziyaretçiler resepsiyona başvurmalı.", sign("In der Firma", ["Besucher bitte am Empfang melden.", "Erdgeschoss, links"])),
      rf(15, "Hier können Sie zwei Stunden kostenlos parken.", "falsch", "Sadece 1 saat ücretsiz; sonrası saati 2 €.", sign("Am Parkplatz", ["Die erste Stunde kostenlos", "jede weitere Stunde 2 €"])),
    ],
  },
];
