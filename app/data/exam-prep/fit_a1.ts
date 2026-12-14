// Sınav Hazırlık → Goethe-Zertifikat A1: Fit in Deutsch 1 (gençler, 10–16 yaş)
// Resmî Übungssatz 01 formatı birebir örnek alınarak yazılmış ÖZGÜN alıştırmalar (resmî metinler kopyalanmadı).
//   Lesen Teil 1: iki gazete ilanı, her biri için 3 soru (a / b / c)
//   Lesen Teil 2: gençlerin iki tanıtım metni, her biri için 3 cümle (richtig / falsch)
//   Schreiben: bir e-postaya / ilana cevap (en az 30 kelime)
//   Hören: Goethe-Institut'un resmî kaydı (Übungssatz 01) + özgün sorular
import { writeTasks, type A1Card, type A1ItemsSet, type A1Task, type A1WriteSet } from "./a1_types";
import type { HoerenOption, HoerenSet } from "./goethe_b1_hoeren";
import type { SprechenGuide } from "./sd1_a1_sprechen";

export const FIT_A1_INSTRUCTIONS = {
  l1: {
    de: ["Lies bitte die zwei Anzeigen aus der Zeitung.", "Kreuze an: a, b oder c."],
    tr: "İki ilanı okuyun. Her ilan için üç soru var: a, b veya c'yi seçin. Sorular ilandaki sırayı izler.",
  },
  l2: {
    de: ["In einer Zeitschrift findest du zwei Texte über Jugendliche.", "Was ist richtig und was ist falsch?"],
    tr: "Gençlerin kendilerini tanıttığı iki metni okuyun. Cümle metne uyuyorsa richtig, uymuyorsa falsch işaretleyin.",
  },
  s: {
    de: ["Du hast diese E-Mail bekommen.", "Antworte auf die E-Mail und die Frage am Ende. Schreibe mindestens 30 Wörter."],
    tr: "Gelen e-postayı okuyun ve cevap yazın: kendinizi tanıtın ve sondaki soruyu mutlaka cevaplayın. En az 30 kelime. Değerlendirme: içerik ve uzunluk 3 puan, dilbilgisi doğruluğu 3 puan (iki değerlendirici: toplam 12).",
  },
};

const ad = (title: string, lines: string[]): A1Card => ({ type: "ad", title, lines });
const letter = (label: string, paragraphs: string[]): A1Card => ({ type: "letter", label, paragraphs });
const abc = (id: number, prompt: string, a: string, b: string, c: string, answer: "a" | "b" | "c", explanation: string, card?: A1Card): A1Task => ({
  id,
  card,
  prompt,
  mode: "choice",
  options: [
    { key: "a", text: a },
    { key: "b", text: b },
    { key: "c", text: c },
  ],
  answer,
  explanation,
});
const rf = (id: number, prompt: string, answer: "richtig" | "falsch", explanation: string, card?: A1Card): A1Task => ({ id, card, prompt, mode: "rf", answer, explanation });

// ───────────────────────── Lesen Teil 1 ─────────────────────────
export const FIT_L1_SETS: A1ItemsSet[] = [
  {
    id: "fit-l1-1",
    title: "Sommercamp · Fahrradhelm",
    example: abc(0, "Anzeige 1 ist eine Anzeige für", "ein Camp.", "eine Schule.", "ein Hotel.", "a", "Örnek: Bir yaz kampı ilanı.", ad("Anzeige 1 · Sommercamp am See", [
      "Zwei Wochen Spaß für Jugendliche von 12 bis 16 Jahren!",
      "Schwimmen, Segeln, Klettern und am Abend Lagerfeuer.",
      "Termine: 1.–14. Juli oder 15.–28. Juli · Preis: 390 € mit Essen",
      "Anmeldung bis 31. Mai: www.camp-am-see.de",
    ])),
    tasks: [
      abc(1, "Wer kann ins Camp fahren?", "Kinder ab 8 Jahren.", "Jugendliche von 12 bis 16.", "Alle Schüler.", "b", "Kamp 12–16 yaş arası gençler için."),
      abc(2, "Wann ist das Camp?", "Im Juli.", "Im August.", "Im Mai.", "a", "İki tarih de temmuzda. Mayıs sadece kayıt son günü."),
      abc(3, "Das Essen", "muss man extra bezahlen.", "ist im Preis.", "bringt man mit.", "b", "390 € yemek dahil: „Preis: 390 € mit Essen“."),
      abc(4, "Das ist eine Anzeige für", "Fahrräder.", "Fahrradhelme.", "Fahrradtouren.", "b", "Bisiklet kaskı ilanı.", ad("Anzeige 2 · Der neue Helm „CoolHead“", [
        "Leicht, bunt und sicher – für Fahrrad, Skateboard und Inliner.",
        "In 6 Farben und 3 Größen. Nur 39,90 €!",
        "Diese Woche: Schüler bekommen 10 % Rabatt mit Schülerausweis.",
        "Erhältlich in allen Sportgeschäften.",
      ])),
      abc(5, "Wer bekommt den Helm billiger?", "Alle Kunden.", "Schüler.", "Eltern.", "b", "Bu hafta öğrenciler öğrenci kartıyla %10 indirim alıyor."),
      abc(6, "Wo kann man den Helm kaufen?", "Nur im Internet.", "In Sportgeschäften.", "In der Schule.", "b", "„Erhältlich in allen Sportgeschäften.“"),
    ],
  },
  {
    id: "fit-l1-2",
    title: "Schülerzeitung · Konzert",
    example: abc(0, "Anzeige 1 ist für", "eine Zeitung.", "einen Sportverein.", "ein Kino.", "a", "Örnek: Okul gazetesi.", ad("Anzeige 1 · Schülerzeitung „Pausenhof“ sucht dich!", [
      "Du schreibst gern oder machst gern Fotos?",
      "Wir treffen uns jeden Donnerstag um 14 Uhr in Raum 108.",
      "Für Schülerinnen und Schüler ab Klasse 6.",
      "Komm einfach vorbei!",
    ])),
    tasks: [
      abc(1, "Was kann man bei der Zeitung machen?", "Schreiben und fotografieren.", "Musik machen.", "Sport machen.", "a", "Yazmak ve fotoğraf çekmek."),
      abc(2, "Wann ist das Treffen?", "Jeden Tag.", "Am Donnerstagnachmittag.", "Am Wochenende.", "b", "Her perşembe saat 14."),
      abc(3, "Wer kann mitmachen?", "Nur Lehrer.", "Schüler ab Klasse 6.", "Alle Kinder.", "b", "6. sınıftan itibaren öğrenciler."),
      abc(4, "Das Konzert ist", "in einer Schule.", "in einem Park.", "in einem Club.", "b", "Konser şehir parkında.", ad("Anzeige 2 · Rock im Park", [
        "Samstag, 20. Juni, ab 15 Uhr im Stadtpark",
        "Fünf Schülerbands aus der Region spielen!",
        "Eintritt: 5 €, mit Schülerausweis 3 €",
        "Bei Regen in der Sporthalle der Goethe-Schule.",
      ])),
      abc(5, "Wer spielt auf dem Konzert?", "Bekannte Popstars.", "Bands von Schülern.", "Lehrer.", "b", "Bölgeden beş öğrenci grubu çalıyor."),
      abc(6, "Was passiert, wenn es regnet?", "Das Konzert fällt aus.", "Das Konzert ist in der Sporthalle.", "Das Konzert ist am Sonntag.", "b", "Yağmurda okulun spor salonunda."),
    ],
  },
  {
    id: "fit-l1-3",
    title: "Sprachreise · Tierheim",
    example: abc(0, "Anzeige 1 ist für", "eine Reise.", "einen Computer.", "ein Fest.", "a", "Örnek: Dil gezisi.", ad("Anzeige 1 · Englisch in London", [
      "Sprachreise für Jugendliche (13–17 Jahre)",
      "Vormittags Unterricht, nachmittags Ausflüge.",
      "Du wohnst bei einer Gastfamilie.",
      "Infos und Preise nur online: www.sprachreise-london.de",
    ])),
    tasks: [
      abc(1, "Was macht man am Vormittag?", "Ausflüge.", "Unterricht.", "Sport.", "b", "Sabahları ders, öğleden sonraları gezi."),
      abc(2, "Wo wohnen die Jugendlichen?", "Im Hotel.", "In einer Familie.", "In der Schule.", "b", "Bir misafir ailenin yanında (Gastfamilie)."),
      abc(3, "Den Preis findet man", "in der Zeitung.", "im Internet.", "in der Schule.", "b", "Bilgi ve fiyatlar sadece internette."),
      abc(4, "Das Tierheim sucht", "Tiere.", "junge Helfer.", "einen Tierarzt.", "b", "Hayvan barınağı genç yardımcı arıyor.", ad("Anzeige 2 · Tierheim Sonnenhof", [
        "Du liebst Tiere? Wir suchen junge Helferinnen und Helfer ab 14 Jahren!",
        "Mit den Hunden spazieren gehen, Katzen füttern …",
        "Jeden Samstag, 10–13 Uhr.",
        "Ruf an: 0341 55 66 77",
      ])),
      abc(5, "Was kann man im Tierheim machen?", "Mit Hunden spazieren gehen.", "Ein Pferd reiten.", "Tiere kaufen.", "a", "Köpekleri gezdirmek, kedileri beslemek."),
      abc(6, "Wie kann man sich melden?", "Mit einer E-Mail.", "Am Telefon.", "Mit einem Brief.", "b", "„Ruf an“: telefonla."),
    ],
  },
];

// ───────────────────────── Lesen Teil 2 ─────────────────────────
export const FIT_L2_SETS: A1ItemsSet[] = [
  {
    id: "fit-l2-1",
    title: "Tim aus Leipzig · Sofia aus Bremen",
    example: rf(0, "Tim wohnt in Leipzig.", "richtig", "Örnek: „Ich wohne in Leipzig.“", letter("Beschreibung 1", [
      "Hi, ich bin Tim und 14 Jahre alt. Ich wohne in Leipzig, zusammen mit meiner Mutter und meinem kleinen Bruder Paul. Paul ist erst sechs und spielt immer mit meinen Sachen – das nervt!",
      "In meiner Freizeit spiele ich Basketball im Verein. Wir trainieren dreimal pro Woche. Mein Lieblingsfach ist Sport, aber Englisch finde ich schwer.",
    ])),
    tasks: [
      rf(7, "Tim hat einen älteren Bruder.", "falsch", "Kardeşi Paul altı yaşında: küçük kardeş."),
      rf(8, "Tim spielt in einem Verein Basketball.", "richtig", "„Ich spiele Basketball im Verein.“"),
      rf(9, "Tim findet Englisch einfach.", "falsch", "„Englisch finde ich schwer.“"),
      rf(10, "Sofia hat einen Hund.", "richtig", "Köpeği Bruno var.", letter("Beschreibung 2", [
        "Hallo! Ich heiße Sofia, bin 16 und komme aus Italien. Seit zwei Jahren wohnen wir in Bremen, weil meine Mutter hier eine neue Arbeit hat.",
        "Am Anfang war Deutsch sehr schwer für mich, aber jetzt geht es gut. Ich habe einen Hund, Bruno. Jeden Tag nach der Schule gehe ich mit ihm an die Weser. Später möchte ich Tierärztin werden.",
      ])),
      rf(11, "Sofia wohnt schon immer in Bremen.", "falsch", "İki yıldır Bremen'de; İtalya'dan geldi."),
      rf(12, "Sofia möchte später mit Tieren arbeiten.", "richtig", "Veteriner (Tierärztin) olmak istiyor."),
    ],
  },
  {
    id: "fit-l2-2",
    title: "Lena aus Wien · Murat aus Köln",
    example: rf(0, "Lena ist 13 Jahre alt.", "richtig", "Örnek: „Ich bin 13.“", letter("Beschreibung 1", [
      "Servus! Ich bin Lena und ich bin 13. Ich wohne mit meinen Eltern in Wien, in einer Wohnung im fünften Stock. Leider haben wir keinen Garten, aber einen großen Balkon.",
      "Ich spiele seit sechs Jahren Klavier. Jeden Mittwoch habe ich Unterricht. Am Wochenende treffe ich meine Freundinnen, oft gehen wir ins Schwimmbad.",
    ])),
    tasks: [
      rf(7, "Lenas Familie hat einen Garten.", "falsch", "Bahçeleri yok, büyük bir balkonları var."),
      rf(8, "Lena hat einmal pro Woche Klavierunterricht.", "richtig", "Her çarşamba piyano dersi."),
      rf(9, "Am Wochenende geht Lena oft schwimmen.", "richtig", "Arkadaşlarıyla sık sık yüzme havuzuna gidiyor."),
      rf(10, "Murat hat zwei Schwestern.", "falsch", "Bir kız kardeşi ve bir erkek kardeşi var.", letter("Beschreibung 2", [
        "Hey, ich bin Murat. Ich bin 15 und wohne in Köln. Ich habe eine Schwester und einen Bruder. Meine Eltern haben ein kleines Restaurant, und am Samstag helfe ich manchmal in der Küche.",
        "Mein Hobby ist Programmieren. Ich mache gerade ein eigenes Computerspiel! Nach der Schule möchte ich Informatik studieren.",
      ])),
      rf(11, "Murat arbeitet manchmal im Restaurant von seinen Eltern.", "richtig", "Cumartesileri bazen mutfakta yardım ediyor."),
      rf(12, "Murat spielt gern Computerspiele von Freunden.", "falsch", "Kendi bilgisayar oyununu yapıyor; arkadaşlarının oyunundan söz yok."),
    ],
  },
  {
    id: "fit-l2-3",
    title: "Jonas aus Zürich · Mia aus Hamburg",
    example: rf(0, "Jonas wohnt in der Schweiz.", "richtig", "Örnek: Zürih İsviçre'de.", letter("Beschreibung 1", [
      "Grüezi! Ich heiße Jonas, bin 12 und wohne in Zürich. Ich gehe in die sechste Klasse. Meine Lieblingsfächer sind Mathe und Musik.",
      "Im Winter fahre ich jedes Wochenende Ski, denn wir haben ein kleines Haus in den Bergen. Im Sommer ist es mir dort zu langweilig.",
    ])),
    tasks: [
      rf(7, "Jonas geht in die sechste Klasse.", "richtig", "„Ich gehe in die sechste Klasse.“"),
      rf(8, "Jonas mag Mathe nicht.", "falsch", "Matematik en sevdiği derslerden biri."),
      rf(9, "Im Sommer ist Jonas gern in den Bergen.", "falsch", "Yazın dağlar ona çok sıkıcı geliyor."),
      rf(10, "Mia wohnt mit ihrem Vater zusammen.", "richtig", "Babası ve kedisiyle yaşıyor.", letter("Beschreibung 2", [
        "Moin! Ich bin Mia, 15 Jahre alt, und wohne mit meinem Vater und unserer Katze in Hamburg. Meine Mutter lebt in Berlin, dort bin ich in den Ferien.",
        "Ich tanze sehr gern, Hip-Hop und Modern Dance. Dreimal pro Woche gehe ich in eine Tanzschule. Nächstes Jahr möchte ich bei einem Wettbewerb mitmachen.",
      ])),
      rf(11, "Mia besucht ihre Mutter in den Ferien.", "richtig", "Annesi Berlin'de; tatillerde orada."),
      rf(12, "Mia hat schon bei einem Tanzwettbewerb mitgemacht.", "falsch", "Gelecek yıl bir yarışmaya katılmak istiyor; henüz katılmadı."),
    ],
  },
];

// ───────────────────────── Schreiben ─────────────────────────
const FIT_SCORING =
  "Fit in Deutsch 1'de metin madde madde değil, iki ölçütle puanlanır: içerik ve uzunluk (en az 30 kelime) en fazla 3 puan, dilbilgisi doğruluğu en fazla 3 puan. İki değerlendiricinin puanı toplanır (en fazla 12).";
const write = (s: Omit<A1WriteSet, "tasks">): A1WriteSet => ({ ...s, scoringNote: FIT_SCORING, tasks: writeTasks(s.points, s.pointsTr) });

export const FIT_S_SETS: A1WriteSet[] = [
  write({
    id: "fit-s-1",
    title: "Brieffreundin aus Polen",
    situation: "Du hast diese E-Mail in einem Forum für Deutschlernende gefunden. Antworte Kasia.",
    incoming: {
      from: "kasia.nowak@mail.pl",
      subject: "Brieffreunde gesucht!",
      greeting: "Hallo!",
      paragraphs: ["Ich heiße Kasia, bin 14 und wohne in Krakau. Ich lerne seit zwei Jahren Deutsch. Meine Hobbys sind Zeichnen und Volleyball.", "Wer schreibt mir? Erzähl mir von dir! Und: Was machst du gern am Wochenende?"],
      closing: ["Bis bald!", "Kasia"],
    },
    points: ["Stell dich vor (Name, Alter, Wohnort).", "Erzähl von deinen Hobbys oder deiner Familie.", "Antworte auf die Frage: Was machst du gern am Wochenende?"],
    pointsTr: ["Kendini tanıt (ad, yaş, şehir).", "Hobilerini veya aileni anlat.", "Soruya cevap ver: Hafta sonu ne yapmayı seversin?"],
    model: [
      "Hallo Kasia,",
      "ich heiße Can, bin 15 Jahre alt und wohne in Izmir in der Türkei.",
      "Ich lerne auch Deutsch, seit einem Jahr. Ich spiele gern Volleyball und ich zeichne auch gern!",
      "Am Wochenende gehe ich gern mit meinen Freunden ans Meer oder ins Kino.",
      "Schreib mir bald!",
      "Viele Grüße, Can",
    ],
  }),
  write({
    id: "fit-s-2",
    title: "Neue Mitschülerin",
    situation: "Eine neue Schülerin aus Österreich schreibt an die Klasse. Antworte Hanna.",
    incoming: {
      from: "hanna.gruber@schule.at",
      subject: "Hallo Klasse 8b!",
      greeting: "Hallo zusammen!",
      paragraphs: ["Ich bin Hanna, 13 Jahre alt, und komme ab Montag in eure Klasse. Wir sind gerade aus Graz hierher gezogen.", "Ich kenne hier noch niemanden. Was kann man in eurer Stadt am Nachmittag machen?"],
      closing: ["Liebe Grüße", "Hanna"],
    },
    points: ["Begrüße Hanna und stell dich vor.", "Erzähl etwas über deine Klasse oder Schule.", "Antworte auf die Frage: Was kann man am Nachmittag machen?"],
    pointsTr: ["Hanna'yı selamla ve kendini tanıt.", "Sınıfın veya okulun hakkında bir şey anlat.", "Soruya cevap ver: Öğleden sonra ne yapılabilir?"],
    model: [
      "Liebe Hanna,",
      "herzlich willkommen! Ich bin Ece, 13 Jahre alt, und sitze in der zweiten Reihe.",
      "Unsere Klasse ist sehr nett und unser Mathelehrer ist lustig.",
      "Am Nachmittag kann man hier ins Schwimmbad gehen oder im Park Fußball spielen. Möchtest du am Montag mitkommen?",
      "Bis Montag!",
      "Ece",
    ],
  }),
  write({
    id: "fit-s-3",
    title: "Ferien-Umfrage",
    situation: "Eine Jugendzeitschrift macht eine Umfrage zum Thema „Ferien“. Antworte Jakob von der Redaktion.",
    incoming: {
      from: "jakob@jugend-magazin.de",
      subject: "Deine Ferien",
      greeting: "Hallo!",
      paragraphs: ["Für unser nächstes Heft suchen wir Ferien-Geschichten von Jugendlichen aus der ganzen Welt.", "Schreib uns: Wer bist du? Und wo machst du am liebsten Ferien – und warum?"],
      closing: ["Danke und viele Grüße", "Jakob, Redaktion „Jugend-Magazin“"],
    },
    points: ["Stell dich kurz vor.", "Sag: Wo machst du am liebsten Ferien?", "Sag: Warum? Was machst du dort?"],
    pointsTr: ["Kısaca kendini tanıt.", "Tatili en çok nerede yaparsın?", "Neden? Orada ne yaparsın?"],
    model: [
      "Hallo Jakob,",
      "ich bin Elif, 14 Jahre alt, und komme aus Ankara.",
      "Am liebsten mache ich Ferien bei meinen Großeltern am Schwarzen Meer.",
      "Dort ist es grün und nicht so heiß. Ich gehe schwimmen und spiele mit meinen Cousins.",
      "Viele Grüße",
      "Elif",
    ],
  }),
];

// ───────────────────────── Hören ─────────────────────────
const ABC = (a: string, b: string, c: string): HoerenOption[] => [
  { key: "a", text: a },
  { key: "b", text: b },
  { key: "c", text: c },
];

export const FIT_HOEREN_SETS: HoerenSet[] = [
  {
    id: "fith-us01",
    title: "Übungssatz 01",
    minutes: 12,
    audioUrl: "https://goethemp4s.akamaized.net/resources/files/mp430/pruefungstraining_1_hoeren_a1_jugendliche.mp4",
    sourceLabel: "Goethe-Institut – Goethe-Zertifikat A1: Fit in Deutsch 1, Übungssatz 01, Modul Hören",
    sourcePage: "https://www.goethe.de/de/spr/prf/ueb/pa1.html",
    sourcePdf: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_fit/fit1_uebungssatz_01.pdf",
    examLabel: "Fit in Deutsch 1",
    copyright: "Goethe-Institut",
    playsNote: "her mesaj ve her konuşma iki kez çalınır",
    teile: [
      {
        no: 1,
        title: "Teil 1 · Nachrichten am Telefon",
        plays: 2,
        instruction: "Üç telefon mesajı dinlersin, her biri İKİ kez çalınır. Her mesaj için iki soru var: a, b veya c.",
        textLabels: { "0": "Beispiel", "1": "Nachricht 1", "3": "Nachricht 2", "5": "Nachricht 3" },
        questions: [
          { id: "0", kind: "mc", example: true, text: "Was hat Frank noch nicht?", options: ABC("Ein Geschenk.", "Eine Einladung.", "Ein Handy."), answer: "a", explanation: "Örnek: Frank, Sabine'ye ne hediye alacağını bilmiyor." },
          { id: 1, kind: "mc", text: "Julia hat eine Karte bekommen aus", options: ABC("dem Urlaub.", "der Schule.", "dem Krankenhaus."), answer: "a", explanation: "„Danke für die schöne Postkarte aus dem Urlaub!“" },
          { id: 2, kind: "mc", text: "Was macht Julia morgen?", options: ABC("Sie schreibt eine Karte.", "Sie ruft noch mal an.", "Sie kommt vorbei."), answer: "b", explanation: "„Ich rufe morgen noch mal an.“" },
          { id: 3, kind: "mc", text: "Was möchte Karl von Emma?", options: ABC("Hilfe bei den Hausaufgaben.", "Ihre Telefonnummer.", "Ein Buch."), answer: "a", explanation: "Matematik ödevini anlamıyor ve yardım istiyor." },
          { id: 4, kind: "mc", text: "Wo ist Karl gerade?", options: ABC("Bei Klaus.", "Zu Hause.", "In der Schule."), answer: "a", explanation: "„Ich bin bei Klaus.“" },
          { id: 5, kind: "mc", text: "Mit wem geht Laura ins Kino?", options: ABC("Mit Freunden aus dem Sportverein.", "Mit ihrer Familie.", "Mit Freunden aus der Schule."), answer: "a", explanation: "„mit ein paar Freunden aus dem Sportverein“." },
          { id: 6, kind: "mc", text: "Wann treffen sie sich vor dem Kino?", options: ABC("Um Viertel nach sieben.", "Um halb acht.", "Um Viertel vor acht."), answer: "a", explanation: "Buluşma 7'yi çeyrek geçe (19.15); film 19.30'da başlıyor." },
        ],
      },
      {
        no: 2,
        title: "Teil 2 · Gespräche",
        plays: 2,
        instruction: "İki konuşma dinlersin, her biri İKİ kez çalınır. Her konuşma için üç cümle: richtig mi falsch mı?",
        textLabels: { "00": "Beispiel", "7": "Gespräch 1", "10": "Gespräch 2" },
        questions: [
          { id: "00", kind: "rf", example: true, text: "Simone hat in Mathematik eine gute Note.", answer: "r", explanation: "Örnek: Matematikten 1 (en iyi not) almış." },
          { id: 7, kind: "rf", text: "Christoph war heute in der Schule.", answer: "f", explanation: "Ulla soruyor: „Warum warst du nicht in der Schule?“" },
          { id: 8, kind: "rf", text: "Christoph hat seit zwei Tagen Bauchschmerzen.", answer: "r", explanation: "„Seit zwei Tagen habe ich Bauchschmerzen.“" },
          { id: 9, kind: "rf", text: "Christoph hat etwas Schlechtes gegessen.", answer: "f", explanation: "„Nein, ich glaube, ich bin einfach krank.“" },
          { id: 10, kind: "rf", text: "Markus und Bernd lernen für eine Chemiearbeit.", answer: "r", explanation: "„Wir lernen zusammen für die Chemiearbeit.“" },
          { id: 11, kind: "rf", text: "Morgen ist Donnerstag.", answer: "f", explanation: "„Morgen ist doch Mittwoch.“" },
          { id: 12, kind: "rf", text: "Jens möchte nicht mit Markus lernen.", answer: "f", explanation: "Jens öğleden sonra birlikte çalışmayı kendisi öneriyor." },
        ],
      },
    ],
  },
];

// ───────────────────────── Sprechen ─────────────────────────
export const FIT_SPRECHEN: SprechenGuide = {
  intro:
    "Sözlü sınav grup hâlinde yapılır (en fazla 6 genç) ve yaklaşık 15 dakika sürer. Birinci bölümde kendini tanıtırsın; ikinci ve üçüncü bölümde bir arkadaşınla kısa konuşmalar yaparsın.",
  teile: [
    {
      title: "Teil 1 · Sich vorstellen",
      how: "Kartta anahtar kelimeler var: Name, Alter, Land, Wohnort, Schule, Sprachen, Hobby. Bunlarla kendini tanıtırsın. Görevli sana ek bir soru sorabilir.",
      phrases: [
        { de: "Ich heiße … und bin 14 Jahre alt.", tr: "Adım …, 14 yaşındayım." },
        { de: "Ich komme aus der Türkei und wohne in Antalya.", tr: "Türkiye'denim, Antalya'da oturuyorum." },
        { de: "Ich gehe in die 8. Klasse.", tr: "8. sınıfa gidiyorum." },
        { de: "Mein Lieblingsfach ist Englisch.", tr: "En sevdiğim ders İngilizce." },
        { de: "In meiner Freizeit spiele ich Basketball.", tr: "Boş zamanımda basketbol oynarım." },
      ],
      examples: [
        { lines: ["Hallo! Ich heiße Defne und bin 13 Jahre alt. Ich komme aus der Türkei und wohne in Antalya.", "Ich gehe in die 7. Klasse. Ich spreche Türkisch, Englisch und ein bisschen Deutsch. Mein Hobby ist Tanzen."] },
      ],
    },
    {
      title: "Teil 2 · Fragen stellen und auf Fragen antworten",
      how: "Bir konu (ör. Wohnen, Ferien, Freizeit) ve kelime kartları var. Karttaki kelimeyle bir arkadaşına soru sorarsın, o cevap verir; sonra o sana sorar.",
      phrases: [
        { de: "Wo wohnst du? In einem Haus oder in einer Wohnung?", tr: "Nerede oturuyorsun? Müstakil evde mi dairede mi?" },
        { de: "Hast du ein Haustier?", tr: "Evcil hayvanın var mı?" },
        { de: "Wohin fährst du in den Ferien?", tr: "Tatilde nereye gidiyorsun?" },
        { de: "Was liest du gern?", tr: "Ne okumayı seversin?" },
      ],
      examples: [
        { card: "Thema: Wohnen · Haustier", lines: ["A: Hast du ein Haustier?", "B: Ja, ich habe eine Katze. Sie heißt Minnoş."] },
        { card: "Thema: Ferien · Buch", lines: ["A: Liest du in den Ferien Bücher?", "B: Ja, am Strand lese ich gern Comics."] },
      ],
    },
    {
      title: "Teil 3 · Bitten formulieren und darauf reagieren",
      how: "Resimli kartlar var (ör. bir kalem, bir top, bir pencere). Resme göre arkadaşından bir şey rica edersin; o da cevap verir.",
      phrases: [
        { de: "Kannst du mir bitte deinen Bleistift geben?", tr: "Bana kurşun kalemini verebilir misin?" },
        { de: "Leihst du mir bitte dein Fahrrad?", tr: "Bisikletini bana ödünç verir misin?" },
        { de: "Klar, hier!", tr: "Tabii, al!" },
        { de: "Tut mir leid, das geht nicht.", tr: "Üzgünüm, olmaz." },
      ],
      examples: [
        { card: "Bild: Ball", lines: ["A: Spielst du mit mir Fußball?", "B: Ja, gern! Nach der Schule?"] },
        { card: "Bild: Heft", lines: ["A: Kann ich bitte dein Heft haben? Ich möchte die Hausaufgaben sehen.", "B: Klar, hier ist es."] },
      ],
      tip: "Gençler arasında „du“ kullanılır: Kannst du …? Gib mir bitte …",
    },
  ],
};
