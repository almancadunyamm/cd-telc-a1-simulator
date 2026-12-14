// Ana sayfadaki herkese açık örnek sorular. Hepsi Sınav Hazırlık'taki gerçek alıştırmalardan
// alınmıştır (her sınavın kaynak bölümü ve 1. alıştırması). Kaynak veri değişirse burası da
// güncellenmeli. Ana sayfa paketini küçük tutmak için veri dosyaları buraya içe aktarılmaz.

export type Lvl = "A1" | "A2" | "B1";

export type SampleQuestion = {
  kind: "board" | "headline" | "cloze" | "yesno";
  /** Sınav görev cümlesi (Almanca) */
  prompt: string;
  /** board: bilgi panosu */
  board?: { title: string; rows: { label: string; items: string }[] };
  /** headline / yesno: kısa metin; cloze: boşluklu cümle ("___" boşluğu gösterir) */
  text?: string;
  textMeta?: string;
  options: { key: string; text: string }[];
  answer: string;
  /** Türkçe kısa açıklama */
  explanation: string;
};

export type ExamChoice = {
  key: "telc" | "goethe" | "osd" | "fit";
  name: string;
  full: string;
  /** örnek bölümün adı (sitede gerçekten mevcut) */
  part: string;
  /** exams-config'teki bölüm sırası (panelde doğrudan açmak için) */
  teilIndex: number;
  /** herkese açık bölüm sayfası */
  href: string;
  /** cevapsız PDF çalışma sayfası */
  pdf: string;
  /** ana sayfada sınav seçilince açılan bölüm sayfası (sınavın 1. bölümü) ve adı */
  startHref: string;
  startPart: string;
  sample: SampleQuestion | null;
};

const p = (level: string, exam: string, slug: string) => ({
  href: `/sinav-hazirlik/${level}/${exam}/${slug}`,
  pdf: `/calisma-sayfalari/sinav/${level}-${exam}-${slug}.pdf`,
});

export const EXAM_CHOICES: Record<Lvl, ExamChoice[]> = {
  A1: [
    {
      key: "goethe",
      name: "Goethe / telc",
      full: "Goethe-Zertifikat A1 / telc Deutsch A1 (Start Deutsch 1)",
      part: "Lesen, Teil 3",
      teilIndex: 2,
      ...p("a1", "goethe", "lesen-teil-3"),
      startHref: "/sinav-hazirlik/a1/goethe/lesen-teil-1",
      startPart: "Lesen, Teil 1",
      sample: {
        kind: "yesno",
        prompt: "Sie können hier am Sonntagvormittag Brötchen kaufen.",
        text: "Öffnungszeiten · Mo–Sa 6.00–18.00 Uhr · So 8.00–11.00 Uhr",
        textMeta: "An der Bäckerei",
        options: [
          { key: "richtig", text: "Richtig" },
          { key: "falsch", text: "Falsch" },
        ],
        answer: "richtig",
        explanation: "Fırın pazar günü 8–11 arası açık: pazar sabahı ekmek alınabilir.",
      },
    },
    {
      key: "osd",
      name: "ÖSD",
      full: "ÖSD Zertifikat A1 (ZA1)",
      part: "Lesen, Aufgabe 2",
      teilIndex: 1,
      ...p("a1", "osd", "lesen-aufgabe-2"),
      startHref: "/sinav-hazirlik/a1/osd/lesen-aufgabe-1",
      startPart: "Lesen, Aufgabe 1",
      sample: {
        kind: "yesno",
        prompt: "Ist das Museum am Montag geöffnet?",
        text: "Stadtmuseum · Di–So 10–18 Uhr, Montag geschlossen · Eintritt 8 €",
        options: [
          { key: "ja", text: "JA" },
          { key: "nein", text: "NEIN" },
        ],
        answer: "nein",
        explanation: "Müze pazartesi kapalı (Montag geschlossen).",
      },
    },
    {
      key: "fit",
      name: "Fit in Deutsch",
      full: "Goethe-Zertifikat A1: Fit in Deutsch 1 (Jugendliche)",
      part: "Lesen, Teil 2",
      teilIndex: 1,
      ...p("a1", "fit", "lesen-teil-2"),
      startHref: "/sinav-hazirlik/a1/fit/lesen-teil-1",
      startPart: "Lesen, Teil 1",
      sample: null,
    },
  ],
  A2: [
    {
      key: "telc",
      name: "telc",
      full: "telc Deutsch A2",
      part: "Lesen, Teil 1",
      teilIndex: 0,
      ...p("a2", "telc", "lesen-teil-1"),
      startHref: "/sinav-hazirlik/a2/telc/lesen-teil-1",
      startPart: "Lesen, Teil 1",
      sample: {
        kind: "board",
        prompt: "Sie brauchen ein neues Ladekabel für Ihr Handy.",
        board: {
          title: "Einkaufszentrum City-Center",
          rows: [
            { label: "3. Stock", items: "Restaurants / Café / Toiletten / Fundbüro / Kundenservice" },
            { label: "2. Stock", items: "Elektro / Handys und Zubehör / Computer / Bücher" },
            { label: "1. Stock", items: "Damenmode / Herrenmode / Schuhe / Taschen" },
            { label: "Erdgeschoss", items: "Bäckerei / Apotheke / Blumen / Information / Post" },
            { label: "Untergeschoss", items: "Supermarkt / Getränkemarkt / Drogerie / Parkplätze" },
          ],
        },
        options: [
          { key: "a", text: "Untergeschoss" },
          { key: "b", text: "2. Stock" },
          { key: "c", text: "anderes Stockwerk" },
        ],
        answer: "b",
        explanation: "„Handys und Zubehör“ 2. katta. Ladekabel (şarj kablosu) bir aksesuardır, yani Zubehör.",
      },
    },
    {
      key: "goethe",
      name: "Goethe",
      full: "Goethe-Zertifikat A2",
      part: "Lesen, Teil 2",
      teilIndex: 1,
      ...p("a2", "goethe", "lesen-teil-2"),
      startHref: "/sinav-hazirlik/a2/goethe/lesen-teil-1",
      startPart: "Lesen, Teil 1",
      sample: {
        kind: "board",
        prompt: "Ihre Stromrechnung ist zu hoch. Sie möchten Tipps. Wohin gehen Sie?",
        board: {
          title: "Messe „Wohnen & Leben“ – Hallenplan",
          rows: [
            { label: "Halle A", items: "Küchen und Küchengeräte / Restaurant „Messeblick“" },
            { label: "Halle B", items: "Möbel für Wohn- und Schlafzimmer / Matratzen" },
            { label: "Halle C", items: "Garten und Balkon / Pflanzen / Kinderbetreuung" },
            { label: "Halle D", items: "Energie sparen zu Hause / Beratung: Strom und Heizung" },
            { label: "Halle E", items: "Bad und Sanitär / Information / Fundbüro" },
          ],
        },
        options: [
          { key: "a", text: "Halle D" },
          { key: "b", text: "Halle E" },
          { key: "c", text: "andere Halle" },
        ],
        answer: "a",
        explanation: "Elektrik faturası (Strom) için danışmanlık: „Energie sparen … Beratung: Strom“ → Halle D.",
      },
    },
    {
      key: "osd",
      name: "ÖSD",
      full: "ÖSD Zertifikat A2",
      part: "Lesen, Aufgabe 1",
      teilIndex: 0,
      ...p("a2", "osd", "lesen-aufgabe-1"),
      startHref: "/sinav-hazirlik/a2/osd/lesen-aufgabe-1",
      startPart: "Lesen, Aufgabe 1",
      sample: {
        kind: "headline",
        prompt: "Welche Überschrift passt zum Text?",
        text: "Gute Nachricht für alle Leseratten: Die Stadtbibliothek ist ab Februar nicht nur von Montag bis Freitag, sondern auch am Samstag von 9 bis 13 Uhr geöffnet. So können auch Berufstätige in Ruhe Bücher, Filme und Zeitschriften ausleihen.",
        textMeta: "aus einer österreichischen Tageszeitung",
        options: [
          { key: "A", text: "Bücherflohmarkt in der Bibliothek" },
          { key: "B", text: "Bibliothek jetzt auch am Samstag offen" },
          { key: "C", text: "Hallenbad nach Renovierung wieder geöffnet" },
        ],
        answer: "B",
        explanation: "Metin yeni açılış saatini anlatıyor: kütüphane artık cumartesi de açık. Kitap pazarından (Flohmarkt) söz edilmiyor.",
      },
    },
  ],
  B1: [
    {
      key: "telc",
      name: "telc",
      full: "telc Deutsch B1",
      part: "Sprachbausteine, Teil 1",
      teilIndex: 3,
      ...p("b1", "telc", "sprachbausteine-teil-1"),
      startHref: "/sinav-hazirlik/b1/telc/leseverstehen-teil-1",
      startPart: "Leseverstehen, Teil 1",
      sample: {
        kind: "cloze",
        prompt: "Welche Lösung ist richtig?",
        text: "Lieber Tom, vielen Dank für deine E-Mail! Entschuldige, ___ ich erst heute antworte.",
        options: [
          { key: "a", text: "weil" },
          { key: "b", text: "dass" },
          { key: "c", text: "ob" },
        ],
        answer: "b",
        explanation: "„Entschuldige, dass …“ – özür dilenen şeyi dass açar.",
      },
    },
    {
      key: "goethe",
      name: "Goethe",
      full: "Goethe-Zertifikat B1",
      part: "Lesen, Teil 4",
      teilIndex: 3,
      ...p("b1", "goethe", "lesen-teil-4"),
      startHref: "/sinav-hazirlik/b1/goethe/lesen-teil-1",
      startPart: "Lesen, Teil 1",
      sample: {
        kind: "yesno",
        prompt: "Ist die Person für ein Handyverbot an Schulen?",
        text: "Wir nutzen das Handy im Unterricht oft sinnvoll, zum Beispiel für Recherchen oder Vokabel-Apps. Statt alles zu verbieten, sollten die Lehrer uns lieber zeigen, wie man das Handy richtig benutzt. Ein Verbot ist einfach altmodisch.",
        textMeta: "Jonas, 16, Graz",
        options: [
          { key: "ja", text: "Ja" },
          { key: "nein", text: "Nein" },
        ],
        answer: "nein",
        explanation: "Jonas yasağı „altmodisch“ (modası geçmiş) buluyor; telefonun doğru kullanımının öğretilmesini istiyor.",
      },
    },
    {
      key: "osd",
      name: "ÖSD",
      full: "ÖSD Zertifikat Deutsch Österreich B1",
      part: "Sprachbausteine, Aufgabe 1",
      teilIndex: 3,
      ...p("b1", "osd", "sprachbausteine-aufgabe-1"),
      startHref: "/sinav-hazirlik/b1/osd/lesen-aufgabe-1",
      startPart: "Lesen, Aufgabe 1",
      sample: {
        kind: "cloze",
        prompt: "Welches Wort passt in die Lücke?",
        text: "Wir könnten zuerst im Prater spazieren gehen und danach in ein Kaffeehaus, ___ es die beste Sachertorte der Stadt gibt.",
        options: [
          { key: "A", text: "was" },
          { key: "B", text: "wann" },
          { key: "C", text: "wo" },
        ],
        answer: "C",
        explanation: "Yer bildiren ilgi zarfı: „ein Kaffeehaus, wo es … gibt“ (… olan bir kafe).",
      },
    },
  ],
};

export const LEVEL_LABEL: Record<Lvl, string> = { A1: "Başlangıç", A2: "Temel", B1: "Orta" };

/** Giriş / kayıt sonrası panelde aynı alıştırmayı açan adres */
export function panelDeepLink(level: Lvl, choice: Pick<ExamChoice, "key" | "teilIndex">) {
  return `/dashboard?sekme=sinav-hazirlik&seviye=${level}&sinav=${choice.key}&bolum=${choice.teilIndex}`;
}

export function registerHref(level: Lvl, next?: string) {
  return `/register?level=${level}&package=starter&free=true${next ? `&next=${encodeURIComponent(next)}` : ""}`;
}

export function loginHref(next?: string) {
  return `/login${next ? `?next=${encodeURIComponent(next)}` : ""}`;
}
