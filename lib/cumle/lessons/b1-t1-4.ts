import type { CumleLesson } from "./types";
import { T, tip, warn, tbl, cmp, exm, sec, fill, ch, ord, trn, grp, lesson, ORDER_HINT } from "./h";

// B1 Tema 1–4 çalışma sayfaları (Tema 1 Durak 1 → b1.ts)
export const B1_LESSONS_T1_4: CumleLesson[] = [
  // ── Tema 1 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t1-s2",
    "Önce ve sonra",
    "Bu durakta geçmişteki olayları sıralamayı öğreneceksin: hangisi önce oldu, hangisi sonra? Bunun için Almancada geçmişin geçmişi olan **Plusquamperfekt** ve **nachdem / bevor** bağlaçları kullanılır.",
    [
      "**Plusquamperfekt**: hatte / war + Partizip II (…mıştı, …mişti)",
      "**nachdem** (…dıktan sonra) ve **bevor** (…madan önce)",
      "**schon / noch nie** ile geçmiş deneyim anlatmak",
      "Olayları sıralamak: **zuerst, danach, dann, schließlich**",
    ],
    [
      sec(
        "1. Plusquamperfekt: geçmişten de önce",
        T("Türkçede „Gara vardığımda tren **kalkmıştı**.“ deriz. „-mıştı“ eki, geçmişteki bir olaydan **daha önce** olan olayı anlatır. Almancadaki karşılığı **Plusquamperfekt**'tir: **hatte** veya **war** + Partizip II."),
        cmp([
          ["Gara vardığımda tren çoktan **kalkmıştı**.", "Als ich am Bahnhof ankam, **war** der Zug schon **abgefahren**.", "önce: tren kalktı"],
          ["Biletleri **kaybettiğimi** fark ettim.", "Ich merkte, dass ich die Tickets **verloren hatte**.", "önce: kaybettim"],
        ]),
        tbl(
          ["Perfekt (şimdi bakış)", "Plusquamperfekt (geçmişe bakış)"],
          [
            ["ich **habe** gegessen", "ich **hatte** gegessen"],
            ["ich **bin** gekommen", "ich **war** gekommen"],
            ["wir **haben** erlebt", "wir **hatten** erlebt"],
            ["er **ist** abgefahren", "er **war** abgefahren"],
          ],
          "Perfekt'ten Plusquamperfekt'e"
        ),
        tip("Kural kolay: Perfekt'teki **haben / sein** yardımcı fiilini Präteritum yap (**hatte / war**), Partizip II aynen kalır."),
      ),
      sec(
        "2. nachdem: …dıktan sonra",
        T("**nachdem** bir yan cümle bağlacıdır, çekimli fiil sona gider. Yan cümlede önce olan olay anlatılır, bu yüzden genelde **Plusquamperfekt** kullanılır. Ana cümle ise **Präteritum** (ya da Perfekt) olur."),
        tbl(
          ["nachdem-cümlesi (önce)", "ana cümle (sonra)"],
          [
            ["Nachdem ich **gegessen hatte**,", "**ging** ich spazieren."],
            ["Nachdem ich nach Deutschland **gekommen war**,", "**begann** ich einen Sprachkurs."],
            ["Nachdem ich die Prüfung **bestanden hatte**,", "**feierten** wir eine Party."],
          ]
        ),
        warn("Yan cümle önde ise ana cümle **fiille** başlar: ✗ Nachdem ich gegessen hatte, ich ging … → ✓ …, **ging ich** spazieren."),
      ),
      sec(
        "3. bevor: …madan önce",
        T("**bevor** de yan cümle kurar ve fiil sona gider. Burada yan cümledeki olay **sonra** olur, bu yüzden Plusquamperfekt gerekmez; iki tarafta da Präteritum kullanılır."),
        exm([
          ["Bevor ich losfuhr, kontrollierte ich alle Unterlagen.", "Yola çıkmadan önce bütün belgeleri kontrol ettim."],
          ["Bevor wir umzogen, verkauften wir die alten Möbel.", "Taşınmadan önce eski mobilyaları sattık."],
        ]),
        tip("Türkçedeki „-madan önce“ olumsuz gibi görünse de Almancada **olumsuzluk yok**: ✗ Bevor ich nicht losfuhr → ✓ Bevor ich losfuhr."),
      ),
      sec(
        "4. Deneyim ve sıralama",
        exm([
          ["Ich hatte noch nie einen so kalten Winter erlebt.", "Hiç bu kadar soğuk bir kış yaşamamıştım.", "noch nie = hiç"],
          ["Der Film hatte schon angefangen.", "Film çoktan başlamıştı.", "schon = çoktan"],
          ["Zuerst arbeitete ich zwei Jahre, danach fing ich an zu studieren.", "Önce iki yıl çalıştım, ardından okumaya başladım."],
        ]),
        tbl(["Kelime", "Anlamı"], [["zuerst", "önce, ilk olarak"], ["danach / dann", "ondan sonra"], ["später", "daha sonra"], ["schließlich / am Ende", "sonunda"]]),
        tip("zuerst, danach, dann bir cümleye başlarsa fiil hemen arkasından gelir: Danach **fing** ich an zu studieren."),
      ),
    ],
    [
      grp(
        "A. Plusquamperfekt'i tamamla",
        "Boşluğa hatte veya war yaz.",
        fill("Als wir ankamen, ___ der Film schon angefangen.", "hatte", "anfangen → hat angefangen → hatte angefangen."),
        fill("Nachdem ich nach Berlin gezogen ___, suchte ich eine Arbeit.", "war", "ziehen yer değiştirme: ist gezogen → war gezogen."),
        fill("Ich ___ noch nie so viel Schnee gesehen.", "hatte", "sehen → hat gesehen → hatte gesehen."),
        fill("Der Zug ___ schon abgefahren.", "war", "abfahren → ist abgefahren → war abgefahren."),
        fill("Nachdem sie die Prüfung bestanden ___, feierte sie mit Freunden.", "hatte", "bestehen → hat bestanden → hatte bestanden."),
        fill("Ich merkte, dass ich meinen Schlüssel vergessen ___.", "hatte", "dass-cümlesinde fiil sonda: vergessen hatte."),
      ),
      grp(
        "B. nachdem mı, bevor mu?",
        undefined,
        ch("___ ich gefrühstückt hatte, ging ich zur Arbeit.", ["Nachdem", "Bevor"], 0, "Önce kahvaltı (Plusquamperfekt) → nachdem."),
        ch("___ ich ins Bett ging, putzte ich mir die Zähne.", ["Nachdem", "Bevor"], 1, "Yatmadan önce dişlerimi fırçaladım → bevor."),
        ch("___ wir umzogen, packten wir alles in Kisten.", ["Nachdem", "Bevor"], 1, "Taşınmadan önce kutulara koyduk → bevor."),
        ch("Nachdem ich angekommen war, ___", ["ich rief meine Mutter an.", "rief ich meine Mutter an."], 1, "Yan cümleden sonra ana cümle fiille başlar."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Yemek yedikten sonra yürüyüşe çıktım.", "Nachdem ich gegessen hatte, ging ich spazieren.", "nachdem-cümlesinde fiil sonda; ana cümle fiille başlar.", ["Nachdem", "ich", "gegessen", "hatte,", "ging", "ich", "spazieren."]),
        ord("Önce iki yıl çalıştım, sonra okumaya başladım.", "Zuerst arbeitete ich zwei Jahre, danach fing ich an zu studieren.", "zuerst / danach başta → fiil 2. sırada.", ["Zuerst", "arbeitete", "ich", "zwei Jahre,", "danach", "fing", "ich", "an", "zu studieren."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "Präteritum yerine Perfekt de doğru kabul edilir.",
        trn("Eve vardığımda çocuklar çoktan uyumuştu.", ["Als ich nach Hause kam, hatten die Kinder schon geschlafen.", "Als ich nach Hause kam, waren die Kinder schon eingeschlafen.", "Als ich nach Hause gekommen bin, hatten die Kinder schon geschlafen."], "Önce olan olay (uyumak) Plusquamperfekt: hatten geschlafen / waren eingeschlafen."),
        trn("Almanya'ya geldikten sonra hemen bir dil kursuna başladım.", ["Nachdem ich nach Deutschland gekommen war, begann ich sofort einen Sprachkurs.", "Nachdem ich nach Deutschland gekommen war, habe ich sofort einen Sprachkurs begonnen.", "Nachdem ich nach Deutschland gekommen war, fing ich sofort einen Sprachkurs an."], "nachdem + Plusquamperfekt (gekommen war), ana cümle fiille başlar."),
        trn("Hiç bu kadar güzel bir şehir görmemiştim.", ["Ich hatte noch nie eine so schöne Stadt gesehen.", "Ich hatte noch nie so eine schöne Stadt gesehen."], "noch nie + hatte … gesehen."),
      ),
    ]
  ),

  // ── Tema 1 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t1-s3",
    "Değişimler ve deneyimler",
    "Bu durakta hayatındaki değişimleri anlatacaksın: ne zamandan beri, ne zamana kadar, bir şey olur olmaz… Bunun için Almancada zaman bağlaçları kullanılır: **seitdem, bis, sobald, während**.",
    [
      "**seitdem** (…den beri), **bis** (…e kadar), **sobald** (…r …mez), **während** (…ken)",
      "Yan cümlede fiil sonda, ana cümle fiille başlar",
      "**sich gewöhnen an** (alışmak) ve **träumen von** (hayal etmek)",
      "Değişimi anlatan kalıplar: am Anfang, mit der Zeit",
    ],
    [
      sec(
        "1. Dört zaman bağlacı",
        T("Bu bağlaçların hepsi **yan cümle** kurar: çekimli fiil yan cümlenin **sonuna** gider. Yan cümle önde olursa ana cümle **fiille** başlar."),
        tbl(
          ["Bağlaç", "Türkçesi", "Örnek"],
          [
            ["seitdem / seit", "…den beri", "**Seitdem** ich hier **lebe**, bin ich selbstständiger."],
            ["bis", "…e kadar", "**Bis** ich die Prüfung **bestanden habe**, lerne ich jeden Tag."],
            ["sobald", "…r …mez, …dığı anda", "**Sobald** ich die Nachricht **bekomme**, rufe ich dich an."],
            ["während", "…ken, …dığı sürece", "**Während** ich **studierte**, arbeitete ich in einem Café."],
          ]
        ),
        cmp([
          ["Burada yaşadığımdan beri çok daha bağımsızım.", "Seitdem ich hier **lebe**, **bin** ich viel selbstständiger.", "lebe sonda, bin başta"],
          ["Haberi alır almaz seni ararım.", "Sobald ich die Nachricht **bekomme**, **rufe** ich dich **an**.", "ayrılan fiil: anrufen"],
        ]),
      ),
      sec(
        "2. seitdem ile zaman",
        T("Türkçede „Burada **yaşadığımdan beri**…“ derken geçmişten başlayıp **hâlâ süren** bir durumu anlatırız. Almancada bu yüzden **şimdiki zaman** kullanılır."),
        warn("✗ Seitdem ich hier **gelebt habe**, … → ✓ Seitdem ich hier **lebe**, … (durum hâlâ sürüyor)."),
        tip("**seit** + Dativ isimle: seit zwei Jahren (iki yıldır), seit dem Umzug (taşınmadan beri). Fiilli cümlede **seitdem** ya da **seit** kullanılır."),
      ),
      sec(
        "3. während ve wie früher",
        T("**während** iki olayın **aynı anda** olduğunu anlatır. Geçmişte genellikle iki tarafta da Präteritum kullanılır. Perfekt de doğrudur."),
        exm([
          ["Während ich studierte, arbeitete ich in einem Café.", "Okurken bir kafede çalışıyordum."],
          ["Während ich studiert habe, habe ich in einem Café gearbeitet.", "Aynı cümle Perfekt ile (konuşma dili).", "ikisi de doğru"],
          ["Wie früher fahren wir jeden Sommer in die Türkei.", "Eskisi gibi her yaz Türkiye'ye gidiyoruz.", "wie früher = eskisi gibi"],
        ]),
      ),
      sec(
        "4. Değişimi anlatmak",
        exm([
          ["Am Anfang hatte ich große Schwierigkeiten.", "Başta büyük zorluklar yaşadım."],
          ["Mit der Zeit habe ich mich daran gewöhnt.", "Zamanla buna alıştım.", "sich gewöhnen an + Akk."],
          ["Das Leben hier hat mir viel beigebracht.", "Buradaki hayat bana çok şey öğretti.", "beibringen = öğretmek"],
          ["Ich träume davon, eine eigene Firma zu gründen.", "Kendi şirketimi kurmayı hayal ediyorum.", "träumen von + davon … zu"],
        ]),
        tip("Edatlı fiillerde edat bir zu-cümlesine bağlanınca **da(r) + edat** olur: sich gewöhnen **an** → **daran**; träumen **von** → **davon**."),
      ),
    ],
    [
      grp(
        "A. Doğru bağlacı yaz",
        "seitdem, bis, sobald, während",
        fill("___ ich in Deutschland lebe, spreche ich jeden Tag Deutsch.", ["Seitdem", "Seit"], "…den beri, hâlâ sürüyor → seitdem."),
        fill("___ der Kurs zu Ende ist, bleibe ich in Berlin.", "Bis", "…e kadar → bis."),
        fill("___ ich zu Hause bin, schreibe ich dir.", "Sobald", "…r …mez → sobald."),
        fill("___ ich kochte, hörte ich Musik.", "Während", "Aynı anda → während."),
        fill("Am Anfang war alles schwer, aber ich habe mich ___ gewöhnt.", "daran", "sich gewöhnen an → daran."),
      ),
      grp(
        "B. Doğru cümleyi seç",
        undefined,
        ch("Burada yaşadığımdan beri…", ["Seitdem ich hier gelebt habe, …", "Seitdem ich hier lebe, …"], 1, "Süren durum → şimdiki zaman."),
        ch("Sobald ich ankomme, …", ["… ich rufe dich an.", "… rufe ich dich an."], 1, "Yan cümleden sonra ana cümle fiille başlar."),
        ch("Ich träume ___, ein Haus zu kaufen.", ["darauf", "davon", "daran"], 1, "träumen von → davon."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Haberi alır almaz seni ararım.", "Sobald ich die Nachricht bekomme, rufe ich dich an.", "sobald-cümlesinde fiil sonda; ana cümlede anrufen ayrılır.", ["Sobald", "ich", "die Nachricht", "bekomme,", "rufe", "ich", "dich", "an."]),
        ord("Zamanla buna alıştım.", "Mit der Zeit habe ich mich daran gewöhnt.", "Mit der Zeit başta → fiil (habe) 2. sırada.", ["Mit der Zeit", "habe", "ich", "mich", "daran", "gewöhnt."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "Präteritum yerine Perfekt de doğru kabul edilir.",
        trn("Okurken bir restoranda çalışıyordum.", ["Während ich studierte, arbeitete ich in einem Restaurant.", "Während ich studiert habe, habe ich in einem Restaurant gearbeitet."], "während + fiil sonda; ana cümle fiille başlar."),
        trn("Burada yaşadığımdan beri çok daha mutluyum.", ["Seitdem ich hier lebe, bin ich viel glücklicher.", "Seit ich hier lebe, bin ich viel glücklicher."], "seitdem + şimdiki zaman."),
        trn("Gelecekte kendi şirketimi kurmayı hayal ediyorum.", ["Ich träume davon, in Zukunft eine eigene Firma zu gründen.", "Ich träume davon, in der Zukunft eine eigene Firma zu gründen."], "träumen davon, … zu + mastar."),
      ),
    ]
  ),

  // ── Tema 2 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t2-s1",
    "Edatlı ilgi cümleleri",
    "Türkçede „okula **birlikte gittiğim** arkadaş“ deriz; Almancada ise önce isim gelir, sonra onu açıklayan cümle: „der Freund, **mit dem** ich zur Schule gegangen bin“. Bu durakta edatla ve sahiplikle kurulan ilgi cümlelerini öğreneceksin.",
    [
      "İlgi zamirinin **cinsiyet ve hâli** (der / den / dem / die / das / denen)",
      "Edat + ilgi zamiri: **mit dem, über das, in der, auf den**",
      "Sahiplik: **dessen** ve **deren**",
      "**alles, was** … / **nichts, was** …",
    ],
    [
      sec(
        "1. Türkçe ile karşılaştırma",
        T("Türkçede açıklayan kısım ismin **önüne** gelir ve ek alır: „geçen hafta **anlattığım** film“. Almancada açıklama ismin **arkasına** gelir, virgülle ayrılır ve fiil cümlenin **sonuna** gider."),
        cmp([
          ["Okula birlikte gittiğim arkadaş", "der Freund, **mit dem** ich zur Schule gegangen **bin**"],
          ["Sana bahsettiğim film", "der Film, **von dem** ich dir erzählt **habe**"],
          ["Yaşadığım şehir", "die Stadt, **in der** ich **lebe**"],
        ]),
      ),
      sec(
        "2. İlgi zamiri nasıl seçilir?",
        T("İki soru sor: 1) İsim hangi cinsiyette? (der / die / das / çoğul) 2) Yan cümledeki fiil ya da edat hangi hâli istiyor? (Akkusativ / Dativ)"),
        tbl(
          ["", "der (eril)", "die (dişil)", "das (nötr)", "çoğul"],
          [
            ["Nominativ", "der", "die", "das", "die"],
            ["Akkusativ", "**den**", "die", "das", "die"],
            ["Dativ", "**dem**", "**der**", "**dem**", "**denen**"],
            ["Genitiv", "**dessen**", "**deren**", "**dessen**", "**deren**"],
          ],
          "İlgi zamirleri"
        ),
        tip("mit, von, bei, zu, aus, nach → hep **Dativ**: mit **dem**, von **dem**. für, über (konu), auf (verlassen auf) → **Akkusativ**: über **das**, auf **den**."),
        exm([
          ["Die Frau, der ich geholfen habe, hat mir eine Karte geschrieben.", "Yardım ettiğim kadın bana bir kart yazdı.", "helfen + Dativ → der"],
          ["Du brauchst jemanden, auf den du dich verlassen kannst.", "Güvenebileceğin birine ihtiyacın var.", "sich verlassen auf + Akk."],
          ["Das ist das Thema, über das wir viel gesprochen haben.", "Bu, çok konuştuğumuz konu.", "sprechen über + Akk."],
        ]),
      ),
      sec(
        "3. dessen / deren: sahiplik",
        T("Türkçedeki „arabası bozuk olan komşum“ gibi sahiplik cümleleri **dessen** (der / das için) ve **deren** (die ve çoğul için) ile kurulur. Arkasından gelen isim artikelsiz kullanılır."),
        exm([
          ["Mein Nachbar, dessen Auto kaputt ist, ist mit dem Bus gekommen.", "Arabası bozuk olan komşum otobüsle geldi."],
          ["Meine Kollegin, deren Sohn in Berlin studiert, fliegt oft dorthin.", "Oğlu Berlin'de okuyan iş arkadaşım oraya sık uçuyor."],
        ]),
        warn("✗ der Mann, **dessen das** Auto … → ✓ der Mann, **dessen Auto** … (dessen'den sonra artikel yok)."),
      ),
      sec(
        "4. alles, was … ",
        T("**alles, nichts, etwas, das** gibi kelimelerden sonra ilgi zamiri olarak **was** kullanılır."),
        exm([
          ["Nicht alles, was er sagt, ist richtig.", "Onun söylediği her şey doğru değil."],
          ["Das ist alles, was ich weiß.", "Bildiğim her şey bu."],
        ]),
      ),
    ],
    [
      grp(
        "A. İlgi zamirini yaz",
        undefined,
        fill("Das ist der Kollege, mit ___ ich jeden Tag arbeite.", "dem", "mit + Dativ, der Kollege → dem."),
        fill("Die Wohnung, in ___ wir wohnen, ist sehr hell.", "der", "in (wo?) + Dativ, die Wohnung → der."),
        fill("Das Buch, von ___ ich dir erzählt habe, ist spannend.", "dem", "von + Dativ, das Buch → dem."),
        fill("Die Freunde, mit ___ ich Fußball spiele, kommen aus Italien.", "denen", "Çoğul Dativ → denen."),
        fill("Die Frau, ___ Tochter in meiner Klasse ist, heißt Ayşe.", "deren", "Dişil sahiplik → deren."),
        fill("Der Mann, ___ Hund so laut bellt, wohnt neben uns.", "dessen", "Eril sahiplik → dessen."),
        fill("Das ist alles, ___ ich gehört habe.", "was", "alles → was."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Der Film, ___ wir gesprochen haben, läuft heute.", ["über den", "über dem", "über das"], 0, "sprechen über + Akk., der Film → über den."),
        ch("Die Kollegin, ___ ich oft helfe, ist neu.", ["die", "der", "denen"], 1, "helfen + Dativ, die Kollegin → der."),
        ch("Das ist ein Freund, ___ ich mich verlassen kann.", ["auf den", "auf dem", "mit dem"], 0, "sich verlassen auf + Akk. → auf den."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Yaşadığım şehir çok güzel.", "Die Stadt, in der ich lebe, ist sehr schön.", "İlgi cümlesi ismin arkasında, fiil (lebe) sonda.", ["Die Stadt,", "in der", "ich", "lebe,", "ist", "sehr schön."]),
        ord("Bu, okula birlikte gittiğim arkadaş.", "Das ist der Freund, mit dem ich zur Schule gegangen bin.", "mit dem + yardımcı fiil (bin) en sonda.", ["Das ist", "der Freund,", "mit dem", "ich", "zur Schule", "gegangen", "bin."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Arabası bozuk olan komşum bugün otobüsle geldi.", ["Mein Nachbar, dessen Auto kaputt ist, ist heute mit dem Bus gekommen.", "Mein Nachbar, dessen Auto kaputt ist, kam heute mit dem Bus."], "dessen + isim (artikelsiz); ilgi cümlesi virgüllerle ayrılır."),
        trn("Sana bahsettiğim film bu akşam televizyonda.", ["Der Film, von dem ich dir erzählt habe, kommt heute Abend im Fernsehen.", "Der Film, von dem ich dir erzählt habe, läuft heute Abend im Fernsehen."], "erzählen von + Dativ → von dem."),
      ),
    ]
  ),

  // ── Tema 2 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t2-s2",
    "Duygular ve tartışmalar",
    "Bu durakta duygularını anlatmayı ve bir tartışmada kibarca fikrini söylemeyi öğreneceksin. Almancada duygu fiillerinin çoğu bir **edatla** kullanılır: sich ärgern **über**, sich freuen **auf**… Bu edatlar soruda **wo(r)-**, cevapta **da(r)-** olur.",
    [
      "Edatlı fiiller: **sich ärgern über, sich freuen auf/über, sprechen über, sich streiten mit**",
      "Soru: **Worüber? Worauf? Womit?** – cevap: **darüber, darauf, damit**",
      "**Je … desto** ile karşılaştırma",
      "Kibarca katılmamak ve özür dilemek",
    ],
    [
      sec(
        "1. Edatlı fiiller",
        T("Türkçede „bir şeye kızmak“, „bir şeye sevinmek“ deriz; ek fiile göre değişir. Almancada her fiilin **sabit bir edatı** vardır ve onu fiille birlikte ezberlemek gerekir."),
        tbl(
          ["Fiil", "Türkçesi", "Hâl"],
          [
            ["sich ärgern **über**", "…e kızmak", "Akk."],
            ["sich freuen **über**", "(olmuş bir şeye) sevinmek", "Akk."],
            ["sich freuen **auf**", "(gelecek bir şeyi) dört gözle beklemek", "Akk."],
            ["sprechen **über**", "…hakkında konuşmak", "Akk."],
            ["sich streiten **mit**", "…ile tartışmak", "Dat."],
            ["sich versöhnen **mit**", "…ile barışmak", "Dat."],
            ["Angst haben **vor**", "…den korkmak", "Dat."],
          ]
        ),
      ),
      sec(
        "2. Worüber? – Darüber!",
        T("Edatlı fiilde **şey** sorulurken **wo(r) + edat**, cevapta o şeyin yerine **da(r) + edat** kullanılır. Edat sesli harfle başlıyorsa araya **-r-** girer: wo**r**über, da**r**auf."),
        tbl(
          ["Edat", "Soru", "Cevap"],
          [["über", "**Worüber** ärgerst du dich?", "**Darüber** ärgere ich mich."], ["auf", "**Worauf** freust du dich?", "Ich freue mich **darauf**."], ["mit", "**Womit** fährst du?", "Ich fahre **damit**."], ["von", "**Wovon** träumst du?", "Ich träume **davon**."]]
        ),
        warn("Kişiler için wo-/da- kullanılmaz: **Über wen** ärgerst du dich? – **Über ihn**. (✗ Darüber, kişi için değil.)"),
      ),
      sec(
        "3. Je … desto: ne kadar …, o kadar …",
        T("**Je** yan cümle gibi davranır (fiil sona), **desto** + sıfat (-er) gelir ve hemen arkasından **fiil** gelir."),
        cmp([["Ne kadar çok öğrenirsem o kadar iyi konuşurum.", "**Je** mehr ich **lerne**, **desto** besser **spreche** ich."], ["Ne kadar erken başlarsan o kadar kolay olur.", "**Je** früher du **anfängst**, **desto** leichter **ist** es."]]),
        tip("desto yerine **umso** da kullanılır: Je mehr ich lerne, **umso** besser spreche ich."),
      ),
      sec(
        "4. Tartışma ve duygu kalıpları",
        exm([
          ["Ich verstehe, was du meinst, aber ich sehe das anders.", "Ne demek istediğini anlıyorum ama ben farklı düşünüyorum."],
          ["Ich wollte dich nicht verletzen, entschuldige bitte.", "Seni kırmak istemedim, lütfen kusura bakma."],
          ["Diese Situation macht mich sehr traurig.", "Bu durum beni çok üzüyor.", "machen + Akk. + sıfat"],
          ["Mit meinem Bruder streite ich mich manchmal, aber danach versöhnen wir uns schnell.", "Kardeşimle bazen tartışırım ama sonra çabuk barışırız."],
        ]),
      ),
    ],
    [
      grp(
        "A. Edatı ya da wo-/da- kelimesini yaz",
        undefined,
        fill("Ich ärgere mich ___ den Lärm.", "über", "sich ärgern über."),
        fill("Ich freue mich schon ___ den Urlaub.", "auf", "Gelecek bir şey → sich freuen auf."),
        fill("___ sprecht ihr? – Über die Arbeit.", "Worüber", "sprechen über → Worüber?"),
        fill("Freust du dich auf das Wochenende? – Ja, ich freue mich sehr ___.", "darauf", "auf → darauf."),
        fill("Ich streite mich nie ___ meiner Schwester.", "mit", "sich streiten mit + Dativ."),
        fill("Je mehr ich übe, ___ sicherer werde ich.", ["desto", "umso"], "Je …, desto/umso …"),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Ärgerst du dich über deinen Chef? – Ja, ich ärgere mich ___.", ["darüber", "über ihn"], 1, "Kişi için da- kullanılmaz → über ihn."),
        ch("Je länger ich in Deutschland lebe, ___", ["desto besser ich verstehe die Leute.", "desto besser verstehe ich die Leute."], 1, "desto + sıfat, hemen ardından fiil."),
        ch("___ hast du Angst? – Vor der Prüfung.", ["Wovor", "Worüber", "Wofür"], 0, "Angst haben vor → Wovor?"),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Ne kadar çok öğrenirsem o kadar iyi konuşurum.", "Je mehr ich lerne, desto besser spreche ich.", "Je-kısmında fiil sonda, desto-kısmında fiil hemen sıfatın arkasında.", ["Je", "mehr", "ich", "lerne,", "desto", "besser", "spreche", "ich."]),
        ord("Buna çok kızıyorum.", "Darüber ärgere ich mich sehr.", "Darüber başta → fiil 2. sırada.", ["Darüber", "ärgere", "ich", "mich", "sehr."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Ne demek istediğini anlıyorum ama ben farklı düşünüyorum.", ["Ich verstehe, was du meinst, aber ich sehe das anders.", "Ich verstehe, was du meinst, aber ich denke anders."], "was du meinst: dolaylı soru, fiil sonda."),
        trn("Neye bu kadar kızıyorsun?", ["Worüber ärgerst du dich so?", "Worüber ärgerst du dich so sehr?"], "sich ärgern über → Worüber?"),
      ),
    ]
  ),

  // ── Tema 2 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t2-s3",
    "Toplum ve kurallar",
    "Bu durakta bir ülkenin kurallarını ve geleneklerini anlatmayı, kendi kültürünle karşılaştırmayı öğreneceksin. Genel kurallar için **man**, tavsiye için **sollte**, gelenekler için **es ist üblich, dass …** kullanılır.",
    [
      "Genel özne **man** (insan, kişi)",
      "Tavsiye: **man sollte** + mastar",
      "**Es ist üblich / wichtig, dass …** ve **Es ist wichtig, … zu + mastar**",
      "Karşılaştırma: spontaner, geplanter …",
    ],
    [
      sec(
        "1. man: herkes için genel kural",
        T("Türkçede genel kuralları edilgen ya da genel bir dille anlatırız: „Almanya'da davete küçük bir hediye **götürülür**.“ Almancada bunun en doğal yolu **man**'dır. man her zaman **er/sie/es** gibi çekilir."),
        cmp([["Almanya'da davete genelde küçük bir hediye götürülür.", "In Deutschland **bringt man** zu einer Einladung meistens ein kleines Geschenk **mit**."], ["Burada pazar günleri çim biçilmez.", "Hier **mäht man** sonntags keinen Rasen."]]),
        warn("man bir kez söylendikten sonra tekrar „er“ denmez: ✗ Man muss pünktlich sein, sonst ist **er** … → ✓ … sonst ist **man** …"),
      ),
      sec(
        "2. man sollte: tavsiye",
        T("**sollte** (sollen'in Konjunktiv II hâli) kibar bir tavsiyedir: „…malı, …se iyi olur“. Mastar cümlenin sonuna gider."),
        tbl(["Şahıs", "sollte"], [["ich", "sollte"], ["du", "solltest"], ["er / sie / man", "sollte"], ["wir / sie / Sie", "sollten"]]),
        exm([["Man sollte sich mit den Nachbarn gut verstehen.", "Komşularla iyi geçinmek gerekir."], ["Du solltest mehr Deutsch sprechen.", "Daha çok Almanca konuşmalısın."]]),
      ),
      sec(
        "3. Es ist üblich, dass … / Es ist wichtig, … zu …",
        T("Gelenekleri anlatırken **es ist üblich, dass** + yan cümle (fiil sonda) kullanılır. Özne „herkes“ ise kısa yol: **es ist wichtig, … zu + mastar**."),
        exm([
          ["Bei uns ist es üblich, dass man Gästen Tee anbietet.", "Bizde misafirlere çay ikram etmek adettir.", "dass → fiil sonda"],
          ["Hier ist es sehr wichtig, pünktlich zu Terminen zu kommen.", "Burada randevulara dakik gelmek çok önemlidir.", "zu + mastar sonda"],
          ["Ich finde es wichtig, die Regeln eines neuen Landes zu lernen.", "Yeni bir ülkenin kurallarını öğrenmeyi önemli buluyorum."],
        ]),
        tip("Ayrılan fiillerde **zu** ortaya girer: an**zu**bieten, mit**zu**bringen, kennen**zu**lernen."),
      ),
      sec(
        "4. Kültürleri karşılaştırmak",
        exm([
          ["In der Türkei sind die Menschen spontaner, hier ist alles geplant.", "Türkiye'de insanlar daha spontane, burada her şey planlı.", "spontan → spontaner"],
          ["Ich arbeite ehrenamtlich in einem Verein.", "Bir dernekte gönüllü çalışıyorum."],
          ["Für die Integration ist die Sprache das Wichtigste.", "Uyum için en önemli şey dildir.", "das Wichtigste = en önemlisi"],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("In Deutschland ___ man die Schuhe in der Wohnung oft aus. (ziehen)", "zieht", "man → er/sie/es çekimi: zieht … aus."),
        fill("Man ___ immer pünktlich sein. (sollen, tavsiye)", "sollte", "Tavsiye → sollte."),
        fill("Du ___ mehr mit deinen Nachbarn sprechen. (sollen, tavsiye)", "solltest", "du → solltest."),
        fill("Es ist üblich, ___ man zum Geburtstag Kuchen mitbringt.", "dass", "Es ist üblich, dass …"),
        fill("Es ist wichtig, die Sprache ___ lernen.", "zu", "Es ist wichtig, … zu + mastar."),
        fill("Bei uns ist es üblich, Gästen Tee ___. (anbieten)", "anzubieten", "Ayrılan fiil: an-zu-bieten."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Hier ___ man sonntags nicht laut sein.", ["darf", "dürfen", "darfst"], 0, "man → 3. tekil: darf."),
        ch("Es ist üblich, dass man ein Geschenk ___.", ["mitbringt", "bringt mit", "mitzubringen"], 0, "dass-cümlesinde ayrılan fiil birleşik ve sonda."),
        ch("Ich finde es wichtig, ___.", ["pünktlich zu sein", "zu pünktlich sein", "dass pünktlich sein"], 0, "zu + mastar sonda: pünktlich zu sein."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Komşularla iyi geçinmek gerekir.", "Man sollte sich mit den Nachbarn gut verstehen.", "sollte 2. sırada, mastar en sonda.", ["Man", "sollte", "sich", "mit den Nachbarn", "gut", "verstehen."]),
        ord("Bizde misafirlere çay ikram etmek adettir.", "Bei uns ist es üblich, dass man Gästen Tee anbietet.", "dass-cümlesinde fiil sonda.", ["Bei uns", "ist", "es", "üblich,", "dass", "man", "Gästen", "Tee", "anbietet."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Almanya'da davete genelde küçük bir hediye götürülür.", ["In Deutschland bringt man zu einer Einladung meistens ein kleines Geschenk mit.", "In Deutschland bringt man meistens ein kleines Geschenk zu einer Einladung mit."], "Genel kural → man; mitbringen ayrılır."),
        trn("Uyum için en önemli şey dildir.", ["Für die Integration ist die Sprache das Wichtigste.", "Die Sprache ist für die Integration das Wichtigste."], "das Wichtigste = en önemli şey."),
      ),
    ]
  ),

  // ── Tema 3 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t3-s1",
    "Passiv: Ne yapılıyor?",
    "Bu durakta işi **kimin** yaptığı değil, **ne yapıldığı** önemli olduğunda kullanılan edilgen yapıyı, yani **Passiv**'i öğreneceksin. Türkçedeki „yapılıyor, yenileniyor, toplanır“ gibi **-l / -n** ekli fiillerin karşılığıdır.",
    [
      "**Passiv Präsens**: werden + Partizip II (yapılıyor)",
      "**Passiv Präteritum**: wurde + Partizip II (yapıldı)",
      "Modal fiille Passiv: **muss repariert werden**",
      "Kimin yaptığını söylemek: **von** + Dativ",
    ],
    [
      sec(
        "1. Türkçe ile karşılaştırma",
        T("Türkçede fiile **-l / -n / -ıl** ekleyerek edilgen yaparız: yap → yap**ıl**ıyor. Almancada **werden** yardımcı fiili çekilir, asıl fiil **Partizip II** olarak en sona gider."),
        cmp([
          ["Evimiz şu anda yenileniyor.", "Unser Haus **wird** gerade **renoviert**.", "werden + Partizip II"],
          ["Çöp her salı toplanır.", "Der Müll **wird** jeden Dienstag **abgeholt**."],
          ["Bu ev 1965'te yapıldı.", "Dieses Haus **wurde** 1965 **gebaut**.", "geçmiş: wurde"],
        ]),
      ),
      sec(
        "2. werden ve wurde çekimi",
        tbl(
          ["Şahıs", "Präsens", "Präteritum"],
          [["ich", "werde", "wurde"], ["du", "wirst", "wurdest"], ["er / sie / es", "**wird**", "**wurde**"], ["wir", "werden", "wurden"], ["ihr", "werdet", "wurdet"], ["sie / Sie", "werden", "**wurden**"]]
        ),
        exm([["Wann wird die Heizung repariert?", "Kalorifer ne zaman tamir edilecek?"], ["Wir wurden vom Vermieter informiert.", "Ev sahibi tarafından bilgilendirildik.", "von + Dativ = …tarafından"]]),
        tip("Passiv geçmişte Perfekt ile de kurulabilir: Das Haus **ist** 1965 **gebaut worden**. (worden = Passiv'e özel, ge- almaz.) Konuşmada ve yazıda en sık **wurde** kullanılır; ikisi de doğrudur."),
      ),
      sec(
        "3. Modal fiil + Passiv",
        T("„tamir **edilmeli**, yapıl**ması gerekiyor**, inşa edil**ecekmiş**“ gibi cümlelerde modal fiil çekilir, sona **Partizip II + werden** gelir."),
        cmp([["Musluğun tamir edilmesi gerekiyor.", "Der Wasserhahn **muss repariert werden**."], ["Mahallede yeni bir park yapılacakmış.", "Im Viertel **soll** ein neuer Park **gebaut werden**.", "sollen = …mış (duyum)"]]),
        warn("Sıra hep aynı: **Partizip II + werden** en sonda. ✗ muss werden repariert → ✓ muss repariert werden."),
      ),
      sec(
        "4. Yasaklar ve kurallar",
        T("Kişisiz kurallar için de Passiv kullanılır, Türkçedeki „burada sigara içilmez“ gibi."),
        exm([["Hier wird nicht geraucht.", "Burada sigara içilmez."], ["Im Haus wird nach 22 Uhr keine laute Musik gespielt.", "Binada saat 22'den sonra yüksek sesle müzik çalınmaz."]]),
      ),
    ],
    [
      grp(
        "A. werden'in doğru biçimini yaz",
        undefined,
        fill("Die Wohnung ___ gerade gestrichen.", "wird", "Präsens, tekil → wird."),
        fill("Die Fenster ___ jedes Jahr geputzt.", "werden", "Çoğul → werden."),
        fill("Das Haus ___ 1980 gebaut.", "wurde", "Geçmiş, tekil → wurde."),
        fill("Die Briefe ___ gestern verschickt.", "wurden", "Geçmiş, çoğul → wurden."),
        fill("Die Tür muss repariert ___.", "werden", "Modal + Partizip II + werden."),
        fill("Wir wurden ___ dem Vermieter informiert.", "von", "…tarafından → von + Dativ."),
      ),
      grp(
        "B. Etken cümleyi Passiv yap",
        "Doğru Passiv cümleyi seç.",
        ch("Der Hausmeister repariert die Heizung.", ["Die Heizung wird repariert.", "Die Heizung wurde repariert.", "Die Heizung repariert wird."], 0, "Präsens → wird repariert."),
        ch("Man baute das Haus 1965.", ["Das Haus wird 1965 gebaut.", "Das Haus wurde 1965 gebaut.", "Das Haus wurde 1965 gebauen."], 1, "Präteritum → wurde gebaut."),
        ch("Man muss den Müll trennen.", ["Der Müll muss getrennt werden.", "Der Müll muss werden getrennt.", "Der Müll wird getrennt müssen."], 0, "Partizip II + werden sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Çöp her salı toplanır.", "Der Müll wird jeden Dienstag abgeholt.", "wird 2. sırada, Partizip II sonda.", ["Der Müll", "wird", "jeden Dienstag", "abgeholt."]),
        ord("Mahallede yeni bir park yapılacakmış.", "Im Viertel soll ein neuer Park gebaut werden.", "soll 2. sırada; gebaut werden sonda.", ["Im Viertel", "soll", "ein neuer Park", "gebaut", "werden."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "Präteritum yerine Perfekt de doğru kabul edilir.",
        trn("Evimiz şu anda yenileniyor.", ["Unser Haus wird gerade renoviert.", "Unser Haus wird im Moment renoviert."], "Präsens Passiv: wird + renoviert."),
        trn("Bu bina 1990'da yapıldı.", ["Dieses Gebäude wurde 1990 gebaut.", "Dieses Gebäude ist 1990 gebaut worden.", "Das Gebäude wurde 1990 gebaut."], "Präteritum Passiv: wurde gebaut (Perfekt: ist gebaut worden)."),
        trn("Musluğun tamir edilmesi gerekiyor.", ["Der Wasserhahn muss repariert werden."], "muss + repariert werden."),
      ),
    ]
  ),

  // ── Tema 3 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t3-s2",
    "Şehirde mi, köyde mi?",
    "Bu durakta şehir ve köy hayatını karşılaştıracak, artıları ve eksileri anlatacaksın. Bunun için **obwohl / trotzdem** (…e rağmen), **einerseits … andererseits** (bir yandan … öte yandan) ve dilek bildiren **würde / wäre** kullanılır.",
    [
      "**obwohl** (yan cümle) ve **trotzdem** (ana cümle) farkı",
      "**einerseits … andererseits** ile iki tarafı anlatmak",
      "Avantaj / dezavantaj ve fikir kalıpları",
      "Dilek: **Wenn es möglich wäre, würde ich …**",
      "Dolaylı soru: **Ich weiß nicht, ob …**",
    ],
    [
      sec(
        "1. obwohl ve trotzdem",
        T("İkisi de Türkçedeki „…e rağmen / yine de“ anlamını verir ama cümlede farklı yer alır. **obwohl** bir yan cümle bağlacıdır: fiil sona gider. **trotzdem** ise bir zarftır: ana cümlede durur ve arkasından hemen **fiil** gelir."),
        cmp([
          ["Kira yüksek olmasına rağmen burada seve seve oturuyoruz.", "**Obwohl** die Miete hoch **ist**, **wohnen** wir gern hier.", "obwohl: fiil sonda"],
          ["Kira yüksek. Yine de burada seve seve oturuyoruz.", "Die Miete ist hoch. **Trotzdem wohnen** wir gern hier.", "trotzdem + fiil"],
        ]),
        warn("✗ Trotzdem wir wohnen gern hier. → ✓ Trotzdem **wohnen wir** gern hier."),
      ),
      sec(
        "2. einerseits … andererseits",
        T("Bir konunun iki yüzünü anlatır. Her iki kelime de cümlenin 1. sırasındadır, arkasından **fiil** gelir."),
        exm([["Einerseits ist in der Stadt alles in der Nähe, andererseits ist es sehr stressig.", "Bir yandan şehirde her şey yakın, öte yandan çok stresli."]]),
        tbl(["Kalıp", "Türkçesi"], [["Der Vorteil ist, dass …", "Avantajı şu ki …"], ["Der Nachteil ist, dass …", "Dezavantajı şu ki …"], ["Meiner Meinung nach …", "Bence …"], ["… ist besser geeignet für …", "… için daha uygundur"]]),
        tip("**Meiner Meinung nach** de 1. sırayı doldurur: Meiner Meinung nach **ist** das Land für Kinder besser geeignet."),
      ),
      sec(
        "3. Dilek: würde / wäre",
        T("Gerçek olmayan bir dileği Türkçede „mümkün **olsaydı**, … **otururdum**“ diye anlatırız. Almancada **Konjunktiv II**: wenn-cümlesinde **wäre / hätte**, ana cümlede **würde + mastar**."),
        cmp([["Mümkün olsaydı bahçeli bir evde oturmak isterdim.", "Wenn es möglich **wäre**, **würde** ich gern in einem Haus mit Garten **wohnen**."]]),
        tbl(["", "sein", "haben", "werden"], [["ich", "wäre", "hätte", "würde"], ["du", "wärst", "hättest", "würdest"], ["er / sie / es", "wäre", "hätte", "würde"], ["wir / sie", "wären", "hätten", "würden"]]),
      ),
      sec(
        "4. ob: …ıp …madığını",
        T("Evet / hayır sorusunu bir cümlenin içine koyarken **ob** kullanılır; fiil sona gider. Türkçede „açık **olup olmadığını** bilmiyorum“ deriz."),
        exm([["Ich weiß nicht, ob die Post heute geöffnet ist.", "Postanenin bugün açık olup olmadığını bilmiyorum."], ["Unser Viertel hat sich in den letzten Jahren sehr verändert.", "Mahallemiz son yıllarda çok değişti.", "sich verändern"]]),
        warn("ob ile wenn karışmasın: „…ıp …madığını“ → **ob**; „eğer“ → **wenn**."),
      ),
    ],
    [
      grp(
        "A. obwohl mı, trotzdem mi?",
        undefined,
        fill("___ es regnet, gehen wir spazieren.", "Obwohl", "Arkada fiil sonda (regnet) → obwohl."),
        fill("Es regnet. ___ gehen wir spazieren.", "Trotzdem", "Arkadan hemen fiil geliyor → trotzdem."),
        fill("Die Wohnung ist klein. ___ gefällt sie mir.", "Trotzdem", "trotzdem + fiil."),
        fill("Ich wohne gern hier, ___ es sehr laut ist.", "obwohl", "Yan cümle, fiil sonda."),
        fill("Wenn ich mehr Geld hätte, ___ ich ein Haus kaufen.", "würde", "Dilek: würde + mastar."),
        fill("Weißt du, ___ der Supermarkt sonntags geöffnet ist?", "ob", "Evet/hayır sorusu içte → ob."),
      ),
      grp(
        "B. Doğru cümleyi seç",
        undefined,
        ch("Kira yüksek. Yine de burada oturuyoruz.", ["Die Miete ist hoch. Trotzdem wir wohnen hier.", "Die Miete ist hoch. Trotzdem wohnen wir hier."], 1, "trotzdem + fiil."),
        ch("Bence köy çocuklar için daha uygun.", ["Meiner Meinung nach das Land ist besser geeignet für Kinder.", "Meiner Meinung nach ist das Land für Kinder besser geeignet."], 1, "Meiner Meinung nach 1. sırada → fiil 2. sırada."),
        ch("Mümkün olsaydı köye taşınırdım.", ["Wenn es möglich wäre, würde ich aufs Land ziehen.", "Wenn es möglich ist, ziehe ich aufs Land."], 0, "Gerçek olmayan dilek → wäre / würde."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Kira yüksek olmasına rağmen burada seve seve oturuyoruz.", "Obwohl die Miete hoch ist, wohnen wir gern hier.", "obwohl-cümlesinde fiil sonda, ana cümle fiille başlar.", ["Obwohl", "die Miete", "hoch", "ist,", "wohnen", "wir", "gern", "hier."]),
        ord("Postanenin bugün açık olup olmadığını bilmiyorum.", "Ich weiß nicht, ob die Post heute geöffnet ist.", "ob-cümlesinde fiil sonda.", ["Ich", "weiß", "nicht,", "ob", "die Post", "heute", "geöffnet", "ist."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bir yandan şehirde her şey yakın, öte yandan çok gürültülü.", ["Einerseits ist in der Stadt alles in der Nähe, andererseits ist es sehr laut.", "Einerseits ist in der Stadt alles nah, andererseits ist es sehr laut."], "einerseits / andererseits + fiil."),
        trn("Mahallemiz son yıllarda çok değişti.", ["Unser Viertel hat sich in den letzten Jahren sehr verändert.", "Unser Viertel veränderte sich in den letzten Jahren sehr."], "sich verändern → hat sich verändert."),
      ),
    ]
  ),

  // ── Tema 3 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t3-s3",
    "Ev sahibiyle yazışma",
    "Bu durakta ev sahibine ya da bir kuruma resmî bir e-posta veya mektup yazmayı öğreneceksin: bir sorunu bildirmek, kibarca rica etmek, sözleşme feshetmek. Bu kalıplar B1 sınavının yazma bölümünde de çok işine yarar.",
    [
      "Resmî mektubun yapısı: hitap, konu, istek, kapanış",
      "Rica kalıpları: **Ich möchte Sie bitten, … zu …** / **Ich wäre Ihnen dankbar, wenn …**",
      "Sorunu anlatmak: **seit** + zaman",
      "Fesih ve şikâyet kalıpları",
    ],
    [
      sec(
        "1. Resmî mektubun yapısı",
        tbl(
          ["Bölüm", "Kalıp"],
          [
            ["Hitap", "Sehr geehrter Herr Weber, / Sehr geehrte Frau Weber, / Sehr geehrte Damen und Herren,"],
            ["Giriş", "ich möchte Ihnen ein Problem mitteilen. / ich schreibe Ihnen, weil …"],
            ["Sorun", "Seit zwei Wochen funktioniert die Heizung nicht."],
            ["İstek", "Ich möchte Sie bitten, … zu … / Könnten Sie bitte …?"],
            ["Kapanış", "Vielen Dank im Voraus für Ihr Verständnis. / Mit freundlichen Grüßen"],
          ]
        ),
        tip("Hitaptan sonra virgül konur ve ilk cümle **küçük harfle** başlar: Sehr geehrter Herr Weber, **i**ch möchte …"),
        warn("Resmî yazıda **Sie, Ihnen, Ihr** her zaman büyük harfle yazılır."),
      ),
      sec(
        "2. Kibar rica kalıpları",
        T("Türkçedeki „… **rica ediyorum**“, „… **minnettar olurum**“ ifadelerinin karşılıkları:"),
        cmp([
          ["Bir teknisyen göndermenizi rica ediyorum.", "Ich möchte Sie bitten, einen Techniker **zu schicken**.", "bitten, … zu + mastar"],
          ["Ne zaman birinin geleceğini söyleyebilirseniz minnettar olurum.", "Ich wäre Ihnen dankbar, wenn Sie mir sagen **könnten**, wann jemand **kommt**.", "wäre … wenn … könnten"],
          ["Bana kısa bir cevap verebilir misiniz?", "**Könnten** Sie mir bitte kurz antworten?"],
        ]),
      ),
      sec(
        "3. Sorunu ve zamanı anlatmak",
        T("„İki haftadır kalorifer **çalışmıyor**“ cümlesinde sorun hâlâ sürüyor. Almancada **seit** + şimdiki zaman kullanılır."),
        exm([
          ["Seit zwei Wochen funktioniert die Heizung nicht.", "İki haftadır kalorifer çalışmıyor.", "seit + Dativ, şimdiki zaman"],
          ["Unter der Woche bin ich ab fünf Uhr zu Hause.", "Hafta içi saat beşten itibaren evdeyim.", "ab = …den itibaren"],
          ["Diese Situation ist für uns nicht akzeptabel.", "Bu durum bizim için kabul edilemez."],
        ]),
      ),
      sec(
        "4. Fesih",
        exm([["Ich möchte den Mietvertrag mit einer Frist von drei Monaten kündigen.", "Kira sözleşmesini üç aylık süreyle feshetmek istiyorum.", "kündigen + Akk."], ["Bitte bestätigen Sie mir die Kündigung schriftlich.", "Lütfen feshi bana yazılı olarak onaylayın."]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Sehr ___ Frau Schulz,", "geehrte", "Dişil hitap: Sehr geehrte Frau …"),
        fill("Sehr ___ Herr Weber,", "geehrter", "Eril hitap: Sehr geehrter Herr …"),
        fill("Ich möchte Sie bitten, die Heizung ___ reparieren.", "zu", "bitten, … zu + mastar."),
        fill("___ drei Tagen gibt es kein warmes Wasser.", "Seit", "Hâlâ süren durum → seit."),
        fill("Ich wäre Ihnen dankbar, ___ Sie mich anrufen könnten.", "wenn", "Ich wäre Ihnen dankbar, wenn …"),
        fill("Mit ___ Grüßen", "freundlichen", "Kapanış: Mit freundlichen Grüßen."),
      ),
      grp(
        "B. Daha resmî olanı seç",
        undefined,
        ch("Bir teknisyen göndermenizi istiyorum.", ["Schick mal einen Techniker!", "Ich möchte Sie bitten, einen Techniker zu schicken."], 1, "Resmî ve kibar: Ich möchte Sie bitten, …"),
        ch("Başlangıç", ["Hallo Herr Weber,", "Sehr geehrter Herr Weber,"], 1, "Resmî mektupta Sehr geehrter …"),
        ch("Hitaptan sonraki ilk cümle", ["…, Ich möchte Ihnen …", "…, ich möchte Ihnen …"], 1, "Virgülden sonra küçük harf."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("İki haftadır kalorifer çalışmıyor.", "Seit zwei Wochen funktioniert die Heizung nicht.", "Zaman başta → fiil 2. sırada.", ["Seit", "zwei Wochen", "funktioniert", "die Heizung", "nicht."]),
        ord("Bir teknisyen göndermenizi rica ediyorum.", "Ich möchte Sie bitten, einen Techniker zu schicken.", "zu + mastar en sonda.", ["Ich", "möchte", "Sie", "bitten,", "einen Techniker", "zu", "schicken."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Kira sözleşmesini üç aylık süreyle feshetmek istiyorum.", ["Ich möchte den Mietvertrag mit einer Frist von drei Monaten kündigen."], "kündigen sonda; mit einer Frist von …"),
        trn("Anlayışınız için şimdiden çok teşekkürler.", ["Vielen Dank im Voraus für Ihr Verständnis.", "Vielen Dank für Ihr Verständnis im Voraus."], "im Voraus = şimdiden."),
      ),
    ]
  ),

  // ── Tema 4 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t4-s1",
    "İş görüşmesi",
    "Bu durakta bir iş görüşmesinde kendini tanıtmayı, deneyimlerini anlatmayı ve amacını söylemeyi öğreneceksin. En önemli yapı amaç bildiren **um … zu** ve **damit**'tir.",
    [
      "Amaç: **um … zu** (özne aynı) ve **damit** (özne farklı)",
      "**weil** ile gerekçe",
      "Deneyim: **Erfahrung in / mit**, **Ich bin es gewohnt, … zu …**",
      "Görüşmede kibar soru sormak",
    ],
    [
      sec(
        "1. um … zu ve damit",
        T("Türkçede „…mak için“ ve „…sın diye“ deriz. Almancada iki cümlenin **öznesi aynıysa** um … zu + mastar, **farklıysa** damit + yan cümle kullanılır."),
        cmp([
          ["Mesleğimde ilerlemek için Almancamı geliştiriyorum.", "Ich verbessere mein Deutsch, **um** beruflich **weiterzukommen**.", "özne aynı: ich – ich"],
          ["İşimi daha iyi tanıyasınız diye size örnekler gösteriyorum.", "Ich zeige Ihnen Beispiele, **damit** Sie meine Arbeit besser **kennenlernen**.", "özne farklı: ich – Sie"],
        ]),
        tbl(["", "um … zu", "damit"], [["Özne", "aynı", "farklı (aynı da olabilir)"], ["Fiil", "zu + mastar, sonda", "çekimli, sonda"], ["Ayrılan fiil", "weiter**zu**kommen", "weiterkommt"]]),
        warn("um … zu cümlesinde özne yazılmaz: ✗ um ich weiterzukommen → ✓ um weiterzukommen."),
      ),
      sec(
        "2. weil: çünkü",
        T("Görüşmede „Neden başvurdunuz?“ sorusuna **weil** ile cevap verilir. weil yan cümle kurar, fiil sona gider."),
        exm([["Ich habe mich beworben, weil ich etwas Neues lernen möchte.", "Yeni bir şey öğrenmek istediğim için başvurdum.", "möchte sonda"]]),
        tip("Perfekt'te yardımcı fiil en sona gider: …, weil ich drei Jahre in Istanbul gearbeitet **habe**."),
      ),
      sec(
        "3. Deneyim ve alışkanlık",
        exm([
          ["Ich habe drei Jahre Erfahrung in der Buchhaltung.", "Muhasebede üç yıllık deneyimim var.", "Erfahrung in + Dativ (alan)"],
          ["Ich habe Erfahrung mit Kunden.", "Müşterilerle deneyimim var.", "Erfahrung mit + Dativ"],
          ["Ich bin es gewohnt, im Team zu arbeiten.", "Ekip içinde çalışmaya alışığım.", "es gewohnt sein, … zu"],
        ]),
      ),
      sec(
        "4. Görüşmede sorular",
        exm([
          ["Erzählen Sie bitte etwas über sich.", "Lütfen biraz kendinizden bahsedin."],
          ["Was sind Ihre Gehaltsvorstellungen?", "Maaş beklentiniz nedir?"],
          ["Darf ich fragen, wie groß das Team ist?", "Ekibin ne kadar büyük olduğunu sorabilir miyim?", "dolaylı soru: fiil sonda"],
        ]),
      ),
    ],
    [
      grp(
        "A. um … zu mu, damit mi?",
        "Boşluğa um veya damit yaz.",
        fill("Ich lerne Deutsch, ___ in Deutschland zu arbeiten.", "um", "Özne aynı, zu + mastar → um."),
        fill("Ich spreche langsam, ___ alle mich verstehen.", "damit", "Özne farklı → damit."),
        fill("Sie macht einen Kurs, ___ ihre Chancen zu verbessern.", "um", "um … zu."),
        fill("Der Chef erklärt alles genau, ___ keine Fehler passieren.", "damit", "Özne farklı → damit."),
        fill("Ich verbessere mein Deutsch, um beruflich ___. (weiterkommen)", "weiterzukommen", "Ayrılan fiil: weiter-zu-kommen."),
        fill("Ich bin es gewohnt, früh aufzustehen. → Ich bin es ___, im Team zu arbeiten.", "gewohnt", "es gewohnt sein = alışkın olmak."),
      ),
      grp(
        "B. Doğru cümleyi seç",
        undefined,
        ch("İş bulmak için Almanca öğreniyorum.", ["Ich lerne Deutsch, um ich eine Arbeit finde.", "Ich lerne Deutsch, um eine Arbeit zu finden."], 1, "um … zu + mastar, özne yok."),
        ch("Neden başvurdunuz?", ["Weil ich möchte etwas Neues lernen.", "Weil ich etwas Neues lernen möchte."], 1, "weil → fiil sonda."),
        ch("Ekibin ne kadar büyük olduğunu sorabilir miyim?", ["Darf ich fragen, wie groß ist das Team?", "Darf ich fragen, wie groß das Team ist?"], 1, "Dolaylı soruda fiil sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Ekip içinde çalışmaya alışığım.", "Ich bin es gewohnt, im Team zu arbeiten.", "zu + mastar sonda.", ["Ich", "bin", "es", "gewohnt,", "im Team", "zu", "arbeiten."]),
        ord("Yeni bir şey öğrenmek istediğim için başvurdum.", "Ich habe mich beworben, weil ich etwas Neues lernen möchte.", "weil-cümlesinde çekimli fiil (möchte) en sonda.", ["Ich", "habe", "mich", "beworben,", "weil", "ich", "etwas Neues", "lernen", "möchte."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Muhasebede üç yıllık deneyimim var.", ["Ich habe drei Jahre Erfahrung in der Buchhaltung.", "Ich habe drei Jahre Berufserfahrung in der Buchhaltung."], "Erfahrung in + Dativ."),
        trn("Mesleğimde ilerlemek için Almancamı geliştiriyorum.", ["Ich verbessere mein Deutsch, um beruflich weiterzukommen."], "um … weiterzukommen."),
      ),
    ]
  ),

  // ── Tema 4 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t4-s2",
    "İş yerinde",
    "İş hayatında Almanlar tek bir fiil yerine sık sık **isim + fiil** kalıpları kullanır: entscheiden yerine **eine Entscheidung treffen**. Bu durakta en önemli kalıpları ve iş yerinde kullanılan cümleleri öğreneceksin.",
    [
      "Sık kullanılan **isim–fiil kalıpları** (Nomen-Verb-Verbindungen)",
      "**bitten, … zu + mastar** (birinden bir şey rica etmek)",
      "**Es ist wichtig, … zu …**",
      "Toplantı ve proje dili",
    ],
    [
      sec(
        "1. İsim–fiil kalıpları",
        T("Bu kalıplarda anlamı asıl **isim** taşır, fiil ise yardımcıdır. Türkçede de benzerleri var: „karar **vermek**“, „haber **vermek**“. Ama Almancada fiil çoğu zaman Türkçeden farklıdır, kalıbı bütün olarak ezberle."),
        tbl(
          ["Kalıp", "Türkçesi", "Basit fiil"],
          [
            ["eine Entscheidung **treffen**", "karar vermek", "entscheiden"],
            ["Bescheid **geben**", "haber vermek", "informieren"],
            ["zur Verfügung **stehen**", "hazır olmak, emrinde olmak", "–"],
            ["in Frage **kommen**", "söz konusu olmak", "–"],
            ["Rücksicht **nehmen** auf", "dikkate almak, saygı göstermek", "berücksichtigen"],
            ["eine Frage **stellen**", "soru sormak", "fragen"],
            ["einen Termin **vereinbaren**", "randevu almak", "–"],
          ]
        ),
        warn("Türkçe „karar **vermek**“ → ✗ eine Entscheidung geben → ✓ eine Entscheidung **treffen**."),
      ),
      sec(
        "2. Kalıplar cümlede",
        exm([
          ["Wir haben noch keine Entscheidung getroffen.", "Henüz bir karar vermedik.", "treffen → getroffen"],
          ["Für Ihre Fragen stehe ich jederzeit zur Verfügung.", "Sorularınız için her zaman hazırım."],
          ["Dieser Termin kommt für uns nicht in Frage.", "Bu tarih bizim için söz konusu değil."],
          ["Wir müssen auf die Wünsche unserer Kollegen Rücksicht nehmen.", "İş arkadaşlarımızın isteklerini dikkate almalıyız."],
          ["Geben Sie mir bitte bis Freitag Bescheid.", "Lütfen cuma gününe kadar bana haber verin."],
        ]),
        tip("Olumsuz: Henüz karar vermedik → keine Entscheidung; söz konusu değil → **nicht** in Frage."),
      ),
      sec(
        "3. bitten, … zu: rica",
        T("Birinin senden bir şey istediğini anlatırken **jemanden bitten, … zu + mastar** kullanılır."),
        exm([["Mein Chef hat mich gebeten, den Bericht neu zu schreiben.", "Şefim raporu yeniden yazmamı istedi."], ["Es ist wichtig, Arbeit und Privatleben zu trennen.", "İş ve özel hayatı ayırmak önemlidir."]]),
      ),
      sec(
        "4. Proje ve toplantı",
        exm([["Wir müssen dieses Projekt rechtzeitig abschließen.", "Bu projeyi zamanında bitirmeliyiz.", "abschließen = tamamlamak"], ["In der Besprechung haben wir die neue Strategie diskutiert.", "Toplantıda yeni stratejiyi tartıştık."]]),
      ),
    ],
    [
      grp(
        "A. Doğru fiili yaz",
        undefined,
        fill("Wir müssen bald eine Entscheidung ___.", "treffen", "eine Entscheidung treffen."),
        fill("Bitte ___ Sie mir morgen Bescheid.", "geben", "Bescheid geben."),
        fill("Ich ___ Ihnen gern zur Verfügung.", "stehe", "zur Verfügung stehen."),
        fill("Dieser Vorschlag ___ nicht in Frage.", "kommt", "in Frage kommen."),
        fill("Darf ich eine Frage ___?", "stellen", "eine Frage stellen."),
        fill("Wir müssen auf die Kunden Rücksicht ___.", "nehmen", "Rücksicht nehmen auf."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Henüz bir karar vermedik.", ["Wir haben noch keine Entscheidung gegeben.", "Wir haben noch keine Entscheidung getroffen."], 1, "treffen → getroffen."),
        ch("Şefim raporu yeniden yazmamı istedi.", ["Mein Chef hat mich gebeten, den Bericht neu zu schreiben.", "Mein Chef hat mich gebeten, dass den Bericht neu schreiben."], 0, "bitten, … zu + mastar."),
        ch("Bu tarih söz konusu değil.", ["Dieser Termin kommt nicht in Frage.", "Dieser Termin steht nicht in Frage."], 0, "in Frage kommen."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Sorularınız için her zaman hazırım.", "Für Ihre Fragen stehe ich jederzeit zur Verfügung.", "Für Ihre Fragen başta → fiil 2. sırada.", ["Für Ihre Fragen", "stehe", "ich", "jederzeit", "zur Verfügung."]),
        ord("Bu projeyi zamanında bitirmeliyiz.", "Wir müssen dieses Projekt rechtzeitig abschließen.", "Modal 2. sırada, mastar sonda.", ["Wir", "müssen", "dieses Projekt", "rechtzeitig", "abschließen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("İş ve özel hayatı ayırmak önemlidir.", ["Es ist wichtig, Arbeit und Privatleben zu trennen.", "Es ist wichtig, Beruf und Privatleben zu trennen."], "Es ist wichtig, … zu + mastar."),
        trn("Toplantıda yeni stratejiyi tartıştık.", ["In der Besprechung haben wir die neue Strategie diskutiert.", "In der Besprechung diskutierten wir die neue Strategie.", "Wir haben in der Besprechung die neue Strategie diskutiert."], "Zaman/yer başta → fiil 2. sırada."),
      ),
    ]
  ),

  // ── Tema 4 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t4-s3",
    "Resmî e-posta ve telefon",
    "Bu durakta iş başvurusu ve iş yazışmalarında kullanılan resmî e-posta kalıplarını ve telefonda kibarca konuşmayı öğreneceksin. Bu kalıplar hem iş hayatında hem de B1 yazma ve konuşma sınavında doğrudan kullanılır.",
    [
      "E-posta giriş kalıpları: **Bezug nehmend auf, hiermit**",
      "Kapanış kalıpları: **Für Rückfragen stehe ich Ihnen gern zur Verfügung**",
      "Erteleme ve özür: **verschieben, sich entschuldigen für**",
      "Telefonda kibar sorular",
    ],
    [
      sec(
        "1. Giriş kalıpları",
        tbl(
          ["Kalıp", "Türkçesi"],
          [
            ["Bezug nehmend auf Ihre Anzeige …", "İlanınıza istinaden …"],
            ["Hiermit bestätige ich …", "İşbu yazıyla … onaylıyorum"],
            ["Hiermit bewerbe ich mich um die Stelle als …", "İşbu yazıyla … pozisyonuna başvuruyorum"],
            ["Ich schreibe Ihnen, weil …", "Size yazıyorum, çünkü …"],
          ]
        ),
        exm([["Bezug nehmend auf Ihre Anzeige schreibe ich Ihnen.", "İlanınıza istinaden size yazıyorum.", "kalıp 1. sırada → fiil 2."], ["Hiermit bestätige ich meine Teilnahme an der Besprechung.", "Toplantıya katılımımı onaylıyorum.", "Teilnahme an + Dativ"]]),
      ),
      sec(
        "2. Kapanış kalıpları",
        exm([
          ["Für Rückfragen stehe ich Ihnen gern zur Verfügung.", "Sorularınız için memnuniyetle hazırım."],
          ["Über eine Einladung zu einem Vorstellungsgespräch würde ich mich sehr freuen.", "Bir iş görüşmesine davet edilmekten çok memnun olurum.", "sich freuen über"],
          ["Ich freue mich auf Ihre Antwort.", "Cevabınızı bekliyorum."],
        ]),
        tip("**würde mich freuen** kibar bir dilektir (Konjunktiv II). Konu cümlenin başına gelirse fiil yine 2. sıradadır: Über eine Einladung **würde** ich mich freuen."),
      ),
      sec(
        "3. Erteleme ve özür",
        exm([["Leider muss ich den Termin verschieben.", "Maalesef randevuyu ertelemem gerekiyor.", "verschieben = ertelemek"], ["Ich entschuldige mich für die Verspätung.", "Gecikme için özür dilerim.", "sich entschuldigen für + Akk."], ["Könnten wir einen neuen Termin vereinbaren?", "Yeni bir randevu belirleyebilir miyiz?"]]),
        tip("Özür dilenen şey **für** + Akkusativ ile gelir: sich entschuldigen **für** die Verspätung. Kime özür dilendiği ise **bei** + Dativ: Ich entschuldige mich **bei Ihnen**."),
      ),
      sec(
        "4. Telefonda",
        tbl(
          ["Durum", "Kalıp"],
          [
            ["Kendini tanıtmak", "Guten Tag, hier spricht Ayşe Demir."],
            ["Birini istemek", "Ich möchte Frau Schmidt sprechen. Ist sie da?"],
            ["Tekrar istemek", "Können Sie Ihre Telefonnummer bitte wiederholen?"],
            ["Mesaj bırakmak", "Kann ich eine Nachricht hinterlassen?"],
            ["Bağlamak", "Einen Moment, ich verbinde Sie."],
          ]
        ),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Bezug ___ auf Ihre Anzeige schreibe ich Ihnen.", "nehmend", "Bezug nehmend auf."),
        fill("___ bestätige ich meine Teilnahme.", "Hiermit", "Hiermit = işbu yazıyla."),
        fill("Für Rückfragen stehe ich Ihnen gern zur ___.", "Verfügung", "zur Verfügung stehen."),
        fill("Ich entschuldige mich ___ die Verspätung.", "für", "sich entschuldigen für."),
        fill("Leider muss ich den Termin ___. (ertelemek)", "verschieben", "verschieben."),
        fill("Ich ___ mich über eine Einladung sehr freuen.", "würde", "Kibar dilek: würde … freuen."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bir iş görüşmesine davetten çok memnun olurum.", ["Über eine Einladung ich würde mich sehr freuen.", "Über eine Einladung würde ich mich sehr freuen."], 1, "Konu 1. sırada → fiil 2. sırada."),
        ch("Telefonda Bayan Schmidt'i istemek", ["Ich möchte Frau Schmidt sprechen.", "Ich möchte mit Frau Schmidt reden machen."], 0, "jemanden sprechen = biriyle görüşmek."),
        ch("Toplantıya katılımımı onaylıyorum.", ["Hiermit bestätige ich meine Teilnahme an der Besprechung.", "Hiermit ich bestätige meine Teilnahme in der Besprechung."], 0, "Hiermit + fiil; Teilnahme an."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("İlanınıza istinaden size yazıyorum.", "Bezug nehmend auf Ihre Anzeige schreibe ich Ihnen.", "Kalıp 1. sırada → fiil 2. sırada.", ["Bezug nehmend", "auf Ihre Anzeige", "schreibe", "ich", "Ihnen."]),
        ord("Telefon numaranızı lütfen tekrarlar mısınız?", "Können Sie Ihre Telefonnummer bitte wiederholen?", "Soru: modal başta, mastar sonda.", ["Können", "Sie", "Ihre Telefonnummer", "bitte", "wiederholen?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Maalesef randevuyu ertelemem gerekiyor.", ["Leider muss ich den Termin verschieben."], "Leider başta → muss 2. sırada, mastar sonda."),
        trn("Sorularınız için memnuniyetle hazırım.", ["Für Rückfragen stehe ich Ihnen gern zur Verfügung.", "Für Fragen stehe ich Ihnen gern zur Verfügung."], "zur Verfügung stehen."),
      ),
    ]
  ),
];
