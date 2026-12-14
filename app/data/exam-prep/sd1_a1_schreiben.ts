// Sınav Hazırlık → Start Deutsch 1 → Schreiben (özgün alıştırmalar, resmî formata göre)
//   Teil 1: Bir arkadaşınız için formdaki 5 eksik bilgiyi yazın (bilgiler kısa metinde).
//   Teil 2: 3 maddeye göre kısa bir mesaj / e-posta (yaklaşık 30 kelime), hitap ve selamla.
import { formTasks, writeTasks, type A1FormField, type A1FormSet, type A1WriteSet } from "./a1_types";

export const SD1_SCHREIBEN_INSTRUCTIONS = {
  teil1: {
    de: ["Ihr Freund / Ihre Freundin braucht Hilfe.", "In dem Formular fehlen fünf Informationen. Schreiben Sie die fünf fehlenden Informationen in das Formular."],
    tr: "Durumu okuyun ve formdaki 5 boş alanı doldurun. Bilgilerin hepsi metinde var. Küçük yazım hataları sınavda genelde puan kaybettirmez, ama sayılar (tarih, numara, yaş) tam doğru olmalı.",
  },
  teil2: {
    de: ["Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter).", "Schreiben Sie auch eine Anrede und einen Gruß."],
    tr: "Üç maddenin her biri için 1–2 cümle yazın (toplam yaklaşık 30 kelime). Hitap (Liebe … / Sehr geehrte …) ve kapanış (Viele Grüße) unutulmasın. Her madde 3 puan, hitap + kapanış 1 puan: toplam 10 puan.",
  },
};

const blank = (id: number, label: string, accept: string[], explanation: string, choices?: string[]): A1FormField => ({ kind: "blank", id, label, accept, explanation, choices });
const given = (label: string, value: string): A1FormField => ({ kind: "given", label, value });
const form = (s: Omit<A1FormSet, "tasks">): A1FormSet => ({ ...s, tasks: formTasks(s.fields) });
const write = (s: Omit<A1WriteSet, "tasks">): A1WriteSet => ({ ...s, tasks: writeTasks(s.points, s.pointsTr) });

export const SD1_TEIL1_SETS: A1FormSet[] = [
  form({
    id: "sd1-s1-1",
    title: "Anmeldung im Fitnessstudio",
    situation: [
      "Ihr Freund Ahmet Yıldız (geboren am 3. Mai 1995) möchte im Fitnessstudio „FitLife“ trainieren.",
      "Er wohnt in der Gartenstraße 12 in 50667 Köln. Er möchte am Abend trainieren, nach der Arbeit.",
      "Er möchte jeden Monat 29 Euro bezahlen und hat keine Kreditkarte. Er bezahlt mit Überweisung.",
    ],
    formTitle: "FitLife · Anmeldung",
    fields: [
      given("Name, Vorname", "Yıldız, Ahmet"),
      blank(1, "Geburtsdatum", ["3. Mai 1995", "03.05.1995", "3.5.1995", "3. 5. 1995", "03.05.95"], "Doğum tarihi metinde: 3 Mayıs 1995 (03.05.1995)."),
      given("Straße, Hausnummer", "Gartenstraße 12"),
      blank(2, "PLZ, Wohnort", ["50667 Köln"], "Posta kodu ve şehir: 50667 Köln."),
      blank(3, "Trainingszeit", ["abends", "am Abend", "Abend", "nach der Arbeit"], "Akşam antrenman yapmak istiyor.", ["morgens", "mittags", "abends"]),
      blank(4, "Beitrag pro Monat", ["29 Euro", "29 €", "29", "29,00 €"], "Aylık ücret 29 euro."),
      blank(5, "Zahlung", ["Überweisung"], "Kredi kartı yok, havale (Überweisung) ile ödüyor.", ["Kreditkarte", "Überweisung", "bar"]),
    ],
  }),
  form({
    id: "sd1-s1-2",
    title: "Anmeldung zum Deutschkurs",
    situation: [
      "Ihre Freundin Maria Costa kommt aus Portugal. Sie ist 27 Jahre alt und wohnt in Hamburg.",
      "Sie möchte einen Deutschkurs am Vormittag besuchen. Sie spricht Portugiesisch und Englisch.",
      "Sie hat drei Monate Deutsch gelernt. Der Kurs beginnt am 1. September.",
    ],
    formTitle: "Sprachschule Nord · Anmeldung",
    fields: [
      given("Familienname", "Costa"),
      given("Vorname", "Maria"),
      blank(1, "Alter", ["27", "27 Jahre", "siebenundzwanzig"], "Maria 27 yaşında."),
      blank(2, "Herkunftsland", ["Portugal"], "Maria Portekizli."),
      blank(3, "Sprachen", ["Portugiesisch und Englisch", "Portugiesisch, Englisch", "Englisch und Portugiesisch", "Englisch, Portugiesisch"], "Portekizce ve İngilizce konuşuyor."),
      blank(4, "Schon Deutsch gelernt? Wie lange?", ["3 Monate", "drei Monate"], "Üç ay Almanca öğrenmiş."),
      blank(5, "Kurszeit", ["vormittags", "am Vormittag", "Vormittag"], "Sabah (öğleden önce) kursu istiyor.", ["vormittags", "nachmittags", "abends"]),
    ],
  }),
  form({
    id: "sd1-s1-3",
    title: "Hotelreservierung",
    situation: [
      "Ihr Kollege Jan Novák fährt mit seiner Frau nach Wien. Sie bleiben vom 14. bis 16. Juni im Hotel „Donaublick“.",
      "Sie brauchen ein Zimmer für zwei Personen. Frühstück möchten sie nicht.",
      "Jan bezahlt mit Kreditkarte. Seine Telefonnummer ist 0172 445 89 30.",
    ],
    formTitle: "Hotel Donaublick · Reservierung",
    fields: [
      given("Name", "Novák, Jan"),
      blank(1, "Anreise", ["14. Juni", "14.06.", "14.6.", "14. 6."], "Geliş tarihi 14 Haziran."),
      blank(2, "Abreise", ["16. Juni", "16.06.", "16.6.", "16. 6."], "Ayrılış 16 Haziran."),
      blank(3, "Zimmer", ["Doppelzimmer"], "İki kişi için oda: Doppelzimmer.", ["Einzelzimmer", "Doppelzimmer"]),
      blank(4, "Frühstück", ["nein"], "Kahvaltı istemiyorlar.", ["ja", "nein"]),
      given("Zahlung", "Kreditkarte"),
      blank(5, "Telefon", ["0172 445 89 30", "01724458930", "0172 4458930"], "Telefon numarası tam yazılmalı: 0172 445 89 30."),
    ],
  }),
  form({
    id: "sd1-s1-4",
    title: "Krankmeldung beim Arzt",
    situation: [
      "Ihr Freund Lucas Martin (34 Jahre) ist krank. Er hat seit Montag Fieber und Kopfschmerzen.",
      "Er arbeitet als Busfahrer bei der Firma Stadtbus. Er ist bei der AOK versichert.",
      "Er möchte einen Termin am Morgen, weil er am Nachmittag seine Kinder abholt.",
    ],
    formTitle: "Praxis Dr. Krüger · Patientenbogen",
    fields: [
      given("Name, Vorname", "Martin, Lucas"),
      blank(1, "Alter", ["34", "34 Jahre", "vierunddreißig"], "Lucas 34 yaşında."),
      blank(2, "Beruf", ["Busfahrer"], "Mesleği otobüs şoförü."),
      blank(3, "Krankenkasse", ["AOK"], "AOK sigortalı."),
      blank(4, "Was fehlt Ihnen?", ["Fieber und Kopfschmerzen", "Fieber, Kopfschmerzen", "Kopfschmerzen und Fieber", "Fieber", "Kopfschmerzen"], "Ateşi ve baş ağrısı var."),
      blank(5, "Termin", ["morgens", "am Morgen", "vormittags"], "Sabah randevu istiyor.", ["morgens", "nachmittags"]),
    ],
  }),
];

export const SD1_TEIL2_SETS: A1WriteSet[] = [
  write({
    id: "sd1-s2-1",
    title: "An die Kollegin: Ich bin krank",
    situation: "Sie sind krank und können morgen nicht zur Arbeit kommen. Schreiben Sie Ihrer Kollegin Frau Becker eine E-Mail.",
    points: ["Warum schreiben Sie?", "Sagen Sie: Wann kommen Sie wieder?", "Bitten Sie: Termin mit Herrn Roth absagen."],
    pointsTr: ["Neden yazıyorsun? (hastasın)", "Ne zaman geri geliyorsun?", "Rica et: Herr Roth ile randevuyu iptal etsin."],
    model: [
      "Liebe Frau Becker,",
      "leider bin ich krank und kann morgen nicht ins Büro kommen. Ich habe Fieber.",
      "Ich komme am Donnerstag wieder.",
      "Können Sie bitte meinen Termin mit Herrn Roth absagen?",
      "Vielen Dank und viele Grüße",
      "Selin",
    ],
  }),
  write({
    id: "sd1-s2-2",
    title: "Einladung zum Kaffee",
    situation: "Sie möchten am Sonntag Ihre Nachbarin Frau Klein zum Kaffee einladen. Schreiben Sie ihr eine Nachricht.",
    points: ["Warum schreiben Sie?", "Sagen Sie: Wann und wo?", "Fragen Sie: Kuchen mitbringen?"],
    pointsTr: ["Neden yazıyorsun? (davet)", "Ne zaman ve nerede?", "Sor: Pasta getirebilir mi?"],
    model: [
      "Liebe Frau Klein,",
      "ich möchte Sie gern zum Kaffee einladen.",
      "Haben Sie am Sonntag um 15 Uhr Zeit? Wir trinken Kaffee bei mir, im 3. Stock.",
      "Können Sie vielleicht einen Kuchen mitbringen?",
      "Viele Grüße",
      "Ihre Nachbarin Elif",
    ],
  }),
  write({
    id: "sd1-s2-3",
    title: "An die Sprachschule",
    situation: "Sie möchten im Juli einen Deutschkurs besuchen. Schreiben Sie an die Sprachschule „Lingua“.",
    points: ["Warum schreiben Sie?", "Fragen Sie: Preis?", "Bitten Sie: Informationen über Kurszeiten."],
    pointsTr: ["Neden yazıyorsun? (kurs)", "Sor: Fiyatı ne kadar?", "Rica et: Kurs saatleri hakkında bilgi."],
    model: [
      "Sehr geehrte Damen und Herren,",
      "ich möchte im Juli einen Deutschkurs A1 bei Ihnen machen.",
      "Wie viel kostet der Kurs?",
      "Bitte schicken Sie mir auch Informationen über die Kurszeiten. Ich arbeite am Vormittag.",
      "Mit freundlichen Grüßen",
      "Omar Haddad",
    ],
  }),
  write({
    id: "sd1-s2-4",
    title: "An den Freund: Ich komme später",
    situation: "Sie sind heute Abend mit Ihrem Freund Max im Kino verabredet. Aber Sie haben ein Problem. Schreiben Sie Max eine SMS.",
    points: ["Warum schreiben Sie?", "Sagen Sie: später kommen. Wann?", "Fragen Sie: Karten kaufen?"],
    pointsTr: ["Neden yazıyorsun? (bir sorun var)", "Geç geleceğini söyle. Saat kaçta?", "Sor: Biletleri o alabilir mi?"],
    model: [
      "Hallo Max,",
      "ich muss heute länger arbeiten.",
      "Ich komme erst um 20.15 Uhr zum Kino.",
      "Kannst du bitte schon die Karten kaufen? Ich bezahle dann.",
      "Bis später!",
      "Deniz",
    ],
  }),
];
