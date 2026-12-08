import type { CumleLesson } from "./types";
import { T, tip, warn, tbl, cmp, exm, sec, fill, ch, ord, trn, grp, lesson, ORDER_HINT } from "./h";

// A1 Tema 1–4 çalışma sayfaları
export const A1_LESSONS_T1_4: CumleLesson[] = [
  // ── Tema 1 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t1-s1",
    "Ben kimim?",
    "Almancaya hoş geldin! Bu ilk durakta kendini tanıtmayı öğreneceksin: adını, nereli olduğunu ve nerede oturduğunu söylemek. Bunun için sadece üç fiil yeter: **heißen, kommen, wohnen**.",
    [
      "Kendini tanıtmak: **Ich heiße … / Ich komme aus … / Ich wohne in …**",
      "Fiil çekimi: **ich** ve **du** hâlleri (-e / -st)",
      "Soru sormak: **Wie? Woher? Wo?**",
      "**sein** fiili: ich bin, du bist",
    ],
    [
      sec(
        "1. Türkçe ile karşılaştırma",
        T("Türkçede şahsı fiilin sonundaki ek gösterir: oturuyor**um**, oturuyor**sun**. Almancada da fiilin sonu değişir, ama ayrıca **ich** (ben), **du** (sen) gibi zamirler mutlaka söylenir."),
        cmp([
          ["Adım Sultan.", "Ich **heiße** Sultan.", "ich → -e"],
          ["Türkiye'denim.", "Ich **komme** aus der Türkei.", "aus = …den"],
          ["İstanbul'da oturuyorum.", "Ich **wohne** in Istanbul.", "in = …de"],
        ]),
        warn("Almancada zamir düşmez: ✗ Heiße Sultan. → ✓ **Ich** heiße Sultan."),
      ),
      sec(
        "2. ich ve du çekimi",
        T("Fiilin mastar hâli **-en** ile biter: wohn**en**. **ich** için sona **-e**, **du** için **-st** gelir."),
        tbl(
          ["Mastar", "ich (ben)", "du (sen)"],
          [["heißen (adı … olmak)", "ich heiß**e**", "du heiß**t**"], ["kommen (gelmek)", "ich komm**e**", "du komm**st**"], ["wohnen (oturmak)", "ich wohn**e**", "du wohn**st**"], ["sein (olmak)", "ich **bin**", "du **bist**"]]
        ),
        tip("heißen'de kök zaten **ß** ile bittiği için du hâli sadece **-t** alır: du heiß**t**."),
        exm([["Ich bin Student.", "Öğrenciyim.", "meslekte artikel yok"], ["Freut mich.", "Memnun oldum."]]),
      ),
      sec(
        "3. Soru sormak",
        T("Türkçede soru kelimesi genelde fiilden önce gelir: „Nerede oturuyorsun?“ Almancada da soru kelimesi en başta, **fiil hemen arkasında** (2. sırada), özne fiilden sonra gelir."),
        tbl(["Soru kelimesi", "Türkçesi", "Örnek"], [["Wie?", "Nasıl? / Ne?", "**Wie** heißt du?"], ["Woher?", "Nereden?", "**Woher** kommst du?"], ["Wo?", "Nerede?", "**Wo** wohnst du?"]]),
        warn("„Adın ne?“ → ✗ Was heißt du? → ✓ **Wie** heißt du?"),
      ),
    ],
    [
      grp(
        "A. Fiilin doğru hâlini yaz",
        undefined,
        fill("Ich ___ Ayşe. (heißen)", "heiße", "ich → -e."),
        fill("Wie ___ du? (heißen)", "heißt", "du → heißt."),
        fill("Ich ___ aus der Türkei. (kommen)", "komme", "ich → komme."),
        fill("Woher ___ du? (kommen)", "kommst", "du → -st."),
        fill("Wo ___ du? (wohnen)", "wohnst", "du → wohnst."),
        fill("Ich ___ Studentin. (sein)", "bin", "sein: ich bin."),
      ),
      grp(
        "B. Doğru soru kelimesini seç",
        undefined,
        ch("___ heißt du?", ["Wie", "Wo", "Woher"], 0, "Adın ne? → Wie heißt du?"),
        ch("___ kommst du? – Aus Ankara.", ["Wo", "Woher", "Wie"], 1, "Nereden? → Woher."),
        ch("___ wohnst du? – In Berlin.", ["Wo", "Woher", "Wie"], 0, "Nerede? → Wo."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("İstanbul'da oturuyorum.", "Ich wohne in Istanbul.", "Özne + fiil + yer.", ["Ich", "wohne", "in", "Istanbul."]),
        ord("Nerelisin?", "Woher kommst du?", "Soru kelimesi + fiil + özne.", ["Woher", "kommst", "du?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Adım Mehmet. Türkiye'denim.", ["Ich heiße Mehmet. Ich komme aus der Türkei."], "Ich heiße …, Ich komme aus der Türkei."),
        trn("Nerede oturuyorsun?", ["Wo wohnst du?"], "Wo + fiil + du."),
      ),
    ]
  ),

  // ── Tema 1 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t1-s2",
    "Selamlaşma ve hâl hatır",
    "Bu durakta selamlaşmayı, hâl hatır sormayı ve vedalaşmayı öğreneceksin. En önemli konu: Almancada **du** (sen) ve **Sie** (siz) farkı.",
    [
      "Günün saatine göre selamlaşma",
      "**du** mu **Sie** mi?",
      "Hâl hatır: **Wie geht es dir / Ihnen? – Mir geht es gut.**",
      "Olumsuz: **nicht** ve tanıştırmak: **Das ist …**",
    ],
    [
      sec(
        "1. Selamlaşma ve vedalaşma",
        tbl(
          ["Almanca", "Türkçe", "Ne zaman?"],
          [["Guten Morgen!", "Günaydın!", "sabah"], ["Guten Tag!", "İyi günler! / Merhaba", "gün içinde"], ["Guten Abend!", "İyi akşamlar!", "akşam"], ["Hallo!", "Merhaba!", "samimi"], ["Tschüss!", "Hoşça kal!", "samimi"], ["Auf Wiedersehen!", "Görüşmek üzere!", "resmî"]]
        ),
      ),
      sec(
        "2. du ve Sie",
        T("Türkçedeki „sen / siz“ farkının aynısı Almancada da var. Arkadaş, aile ve çocuklara **du**; tanımadığın yetişkinlere, öğretmene, resmî yerlerde **Sie** denir. **Sie** her zaman **büyük harfle** yazılır."),
        cmp([["Nasılsın?", "Wie geht es **dir**?", "du"], ["Nasılsınız?", "Wie geht es **Ihnen**?", "Sie"], ["Siz Bay Weber misiniz?", "**Sind Sie** Herr Weber?"]]),
        tip("Cevap: **Mir geht es gut.** (İyiyim.) Kısa hâli: **Gut, danke. Und dir? / Und Ihnen?**"),
      ),
      sec(
        "3. nicht ve tanıştırmak",
        exm([
          ["Nein, ich bin nicht Herr Weber.", "Hayır, ben Bay Weber değilim.", "nicht = değil"],
          ["Das ist mein Freund Tom.", "Bu benim arkadaşım Tom.", "Das ist … = Bu …"],
          ["Entschuldigung, sind Sie Frau Müller?", "Affedersiniz, siz Bayan Müller misiniz?", "evet/hayır sorusu: fiil başta"],
        ]),
        tip("Evet/hayır sorularında **fiil en başa** gelir: **Sind** Sie Herr Weber? Türkçedeki „mi?“ ekinin yerine geçer."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Guten ___! (sabah)", "Morgen", "Günaydın → Guten Morgen."),
        fill("Wie geht es ___? (sen)", "dir", "du → dir."),
        fill("Wie geht es ___? (siz)", "Ihnen", "Sie → Ihnen."),
        fill("___ geht es gut, danke.", "Mir", "Mir geht es gut."),
        fill("Nein, ich bin ___ Herr Weber.", "nicht", "değil → nicht."),
        fill("___ ist mein Freund Tom.", "Das", "Bu … → Das ist …"),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Öğretmenine soruyorsun: Nasılsınız?", ["Wie geht es dir?", "Wie geht es Ihnen?"], 1, "Resmî → Ihnen."),
        ch("Arkadaşına veda ediyorsun.", ["Tschüss!", "Guten Abend, Herr Müller!"], 0, "Samimi → Tschüss."),
        ch("Siz Bay Weber misiniz?", ["Sie sind Herr Weber?", "Sind Sie Herr Weber?"], 1, "Evet/hayır sorusu: fiil başta."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("İyiyim, teşekkürler.", "Mir geht es gut, danke.", "Mir geht es + sıfat.", ["Mir", "geht", "es", "gut,", "danke."]),
        ord("Bu benim arkadaşım Tom.", "Das ist mein Freund Tom.", "Das ist + kişi.", ["Das", "ist", "mein", "Freund", "Tom."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Nasılsın?", ["Wie geht es dir?", "Wie geht's dir?", "Wie geht's?"], "Wie geht es dir?"),
        trn("Affedersiniz, siz Bay Weber misiniz?", ["Entschuldigung, sind Sie Herr Weber?"], "Fiil başta: Sind Sie …?"),
      ),
    ]
  ),

  // ── Tema 1 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t1-s3",
    "Diller, meslek, yaş",
    "Bu durakta hangi dilleri konuştuğunu, kaç yaşında olduğunu ve ne iş yaptığını anlatacaksın. Yeni bir şey öğreneceksin: bazı fiiller **du** hâlinde sesli harfini değiştirir: spr**e**chen → du spr**i**chst.",
    [
      "Düzensiz fiil: **sprechen** (ich spreche, du sprichst, er spricht)",
      "Yaş: **Ich bin … Jahre alt.**",
      "Meslek: **Was machst du beruflich? – Ich arbeite als …**",
      "Anlamadığını söylemek: **Ich verstehe das nicht.**",
    ],
    [
      sec(
        "1. sprechen: sesli harf değişir",
        tbl(["Şahıs", "sprechen", "sein"], [["ich", "spreche", "bin"], ["du", "spr**i**chst", "bist"], ["er / sie", "spr**i**cht", "ist"], ["wir", "sprechen", "sind"], ["Sie", "sprechen", "sind"]]),
        exm([["Ich spreche Türkisch und ein bisschen Deutsch.", "Türkçe ve biraz Almanca konuşuyorum.", "ein bisschen = biraz"], ["Welche Sprachen sprichst du?", "Hangi dilleri konuşuyorsun?"], ["Sprichst du Deutsch?", "Almanca konuşuyor musun?", "evet/hayır: fiil başta"]]),
      ),
      sec(
        "2. Yaş: sein ile",
        T("Türkçede „30 yaşındayım“ deriz. Almancada yaş **sein** (olmak) fiiliyle söylenir: „Ben 30 yıl yaşlıyım“ gibi."),
        cmp([["Kaç yaşındasın?", "Wie alt **bist** du?"], ["30 yaşındayım.", "Ich **bin** 30 Jahre alt."]]),
        warn("Yaşta **haben** kullanılmaz: ✗ Ich habe 30 Jahre. → ✓ Ich **bin** 30 Jahre alt."),
      ),
      sec(
        "3. Meslek ve günlük sorular",
        exm([
          ["Was machst du beruflich?", "Mesleğin ne?", "beruflich = meslek olarak"],
          ["Ich arbeite als Krankenschwester.", "Hemşire olarak çalışıyorum.", "als = olarak"],
          ["Bist du verheiratet?", "Evli misin?"],
          ["Ich verstehe das nicht.", "Bunu anlamıyorum."],
          ["Was heißt „Tisch“ auf Türkisch?", "„Tisch“ Türkçede ne demek?"],
        ]),
        tip("Meslekten önce artikel kullanılmaz: Ich bin **Lehrer**. (✗ ein Lehrer)"),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich ___ Türkisch. (sprechen)", "spreche", "ich → spreche."),
        fill("___ du Deutsch? (sprechen)", "Sprichst", "du → sprichst (e → i)."),
        fill("Er ___ Englisch. (sprechen)", "spricht", "er → spricht."),
        fill("Wie alt ___ du?", "bist", "Yaş: sein → du bist."),
        fill("Ich bin 25 Jahre ___.", "alt", "… Jahre alt."),
        fill("Ich arbeite ___ Koch.", "als", "Meslek: arbeiten als."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("30 yaşındayım.", ["Ich habe 30 Jahre.", "Ich bin 30 Jahre alt."], 1, "Yaş → sein."),
        ch("Öğretmenim.", ["Ich bin ein Lehrer.", "Ich bin Lehrer."], 1, "Meslekte artikel yok."),
        ch("Bunu anlamıyorum.", ["Ich verstehe das nicht.", "Ich nicht verstehe das."], 0, "nicht sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Hangi dilleri konuşuyorsun?", "Welche Sprachen sprichst du?", "Soru kelimesi + fiil + özne.", ["Welche", "Sprachen", "sprichst", "du?"]),
        ord("30 yaşındayım.", "Ich bin 30 Jahre alt.", "sein + … Jahre alt.", ["Ich", "bin", "30", "Jahre", "alt."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Türkçe ve biraz Almanca konuşuyorum.", ["Ich spreche Türkisch und ein bisschen Deutsch.", "Ich spreche Türkisch und ein wenig Deutsch."], "ein bisschen = biraz."),
        trn("Mesleğin ne?", ["Was machst du beruflich?", "Was bist du von Beruf?"], "Was machst du beruflich?"),
      ),
    ]
  ),

  // ── Tema 2 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t2-s1",
    "Form doldurmak",
    "Bu durakta resmî bir yerde form doldururken kullanılan cümleleri öğreneceksin: adres, telefon, doğum yeri, isim kodlama. Resmî yerlerde **Sie** ve **Ihr / Ihre** kullanılır.",
    [
      "Sahiplik: **mein / meine, dein / deine, Ihr / Ihre**",
      "Sorular: **Wie ist Ihre Adresse? Wo sind Sie geboren?**",
      "Kibar rica: **Können Sie … bitte …?**",
      "Emir (Sie): **Unterschreiben Sie bitte hier.**",
    ],
    [
      sec(
        "1. mein / dein / Ihr",
        T("Türkçede iyelik ekleri kullanırız: adres**im**, adres**in**, adres**iniz**. Almancada ismin önüne bir kelime gelir. Dişil (die) isimlerde bu kelime **-e** alır."),
        tbl(["", "der / das (eril, nötr)", "die (dişil)"], [["benim", "mein Name", "mein**e** Adresse"], ["senin", "dein Name", "dein**e** Telefonnummer"], ["sizin", "**I**hr Nachname", "**I**hr**e** Adresse"]]),
        tip("Resmî „sizin“ anlamındaki **Ihr / Ihre** her zaman **büyük harfle** yazılır."),
      ),
      sec(
        "2. Form soruları",
        exm([
          ["Wie ist Ihre Adresse?", "Adresiniz nedir?", "Wie ist …? = … nedir?"],
          ["Ich wohne in der Goethestraße 5.", "Goethe Caddesi 5 numarada oturuyorum."],
          ["Wie ist Ihr Nachname?", "Soyadınız nedir?"],
          ["Wo sind Sie geboren?", "Nerede doğdunuz?", "geboren = doğmuş"],
          ["Wann hast du Geburtstag?", "Doğum günün ne zaman?"],
        ]),
        warn("„Adresiniz ne?“ → ✗ **Was** ist Ihre Adresse? → ✓ **Wie** ist Ihre Adresse? (isim, adres, numara için Wie)"),
      ),
      sec(
        "3. Kibar rica ve emir",
        exm([
          ["Können Sie Ihren Namen bitte buchstabieren?", "Adınızı lütfen kodlayabilir misiniz?", "können + mastar sonda"],
          ["Unterschreiben Sie bitte hier.", "Lütfen buraya imza atın.", "Sie emri: fiil başta"],
        ]),
        tip("Sie ile emir cümlesinde fiil başa gelir, sonra **Sie**: **Kommen Sie** bitte! Türkçedeki „-ın / -iniz“ emri gibi."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Wie ist ___ Adresse? (sizin)", "Ihre", "Dişil, resmî → Ihre."),
        fill("Wie ist ___ Telefonnummer? (senin)", "deine", "die Nummer → deine."),
        fill("___ Name ist Ali. (benim)", "Mein", "der Name → mein."),
        fill("Wo sind Sie ___? (doğmak)", "geboren", "geboren."),
        fill("Wann hast du ___? (doğum günü)", "Geburtstag", "Geburtstag haben."),
        fill("Unterschreiben ___ bitte hier.", "Sie", "Sie emri: fiil + Sie."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Adresiniz nedir?", ["Was ist Ihre Adresse?", "Wie ist Ihre Adresse?"], 1, "Wie ist …?"),
        ch("Soyadınız nedir?", ["Wie ist Ihr Nachname?", "Wie ist Ihre Nachname?"], 0, "der Nachname → Ihr."),
        ch("Lütfen buraya imza atın.", ["Sie unterschreiben bitte hier.", "Unterschreiben Sie bitte hier."], 1, "Emir: fiil başta."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Adınızı lütfen kodlayabilir misiniz?", "Können Sie Ihren Namen bitte buchstabieren?", "können başta, mastar sonda.", ["Können", "Sie", "Ihren Namen", "bitte", "buchstabieren?"]),
        ord("Nerede doğdunuz?", "Wo sind Sie geboren?", "Soru kelimesi + fiil + özne.", ["Wo", "sind", "Sie", "geboren?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Telefon numaran ne?", ["Wie ist deine Telefonnummer?", "Wie ist deine Handynummer?"], "Wie ist deine …?"),
        trn("Goethe Caddesi 5 numarada oturuyorum.", ["Ich wohne in der Goethestraße 5."], "in der … straße."),
      ),
    ]
  ),

  // ── Tema 2 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t2-s2",
    "Soru sormak",
    "Bu durakta Almancada soru sormanın iki yolunu öğreneceksin: soru kelimesiyle (**W-soruları**) ve evet / hayır soruları. En önemli kural: fiilin yeri.",
    [
      "W-soruları: **Wer? Was? Wo? Wann? Wie? Warum? Wie viele?**",
      "W-sorusunda fiil **2. sırada**",
      "Evet / hayır sorusunda fiil **en başta**",
      "Türkçedeki **mi?** ekinin karşılığı",
    ],
    [
      sec(
        "1. W-soru kelimeleri",
        tbl(
          ["Almanca", "Türkçe", "Örnek"],
          [["Wer?", "Kim?", "**Wer** ist das?"], ["Was?", "Ne?", "**Was** machst du?"], ["Wo?", "Nerede?", "**Wo** arbeitest du?"], ["Wann?", "Ne zaman?", "**Wann** beginnt der Kurs?"], ["Wie?", "Nasıl?", "**Wie** sagt man das?"], ["Warum?", "Neden?", "**Warum** kommst du nicht?"], ["Wie viele?", "Kaç tane?", "**Wie viele** Geschwister hast du?"]]
        ),
      ),
      sec(
        "2. Fiil nerede?",
        T("Türkçede soru kelimesi cümlenin ortasında da olabilir: „Sen **nerede** çalışıyorsun?“ Almancada soru kelimesi **en başta**, fiil hemen **arkasında**. Evet / hayır sorusunda soru kelimesi yoktur; **fiil başa** geçer. Bu, Türkçedeki **mi?** ekinin işini görür."),
        tbl(["Tür", "1. sıra", "2. sıra", "devamı"], [["Düz cümle", "Du", "**arbeitest**", "hier."], ["W-sorusu", "Wo", "**arbeitest**", "du?"], ["Evet/hayır", "**Arbeitest**", "du", "hier?"]]),
        warn("✗ Wo du arbeitest? → ✓ Wo **arbeitest du**?"),
      ),
      sec(
        "3. man: Bu nasıl söylenir?",
        exm([["Wie sagt man das auf Deutsch?", "Bu Almancada nasıl söylenir?", "man = insan, genel özne"], ["Wie viele Geschwister hast du?", "Kaç kardeşin var?", "Wie viele + çoğul"]]),
      ),
    ],
    [
      grp(
        "A. Soru kelimesini yaz",
        undefined,
        fill("___ ist das? – Das ist mein Bruder.", "Wer", "Kim → Wer."),
        fill("___ beginnt der Kurs? – Um neun Uhr.", "Wann", "Ne zaman → Wann."),
        fill("___ arbeitest du? – In einem Café.", "Wo", "Nerede → Wo."),
        fill("___ kommst du nicht? – Ich bin krank.", "Warum", "Neden → Warum."),
        fill("___ machst du? – Ich koche.", "Was", "Ne → Was."),
        fill("Wie ___ Geschwister hast du?", "viele", "Kaç tane → Wie viele."),
      ),
      grp(
        "B. Doğru soruyu seç",
        undefined,
        ch("Nerede çalışıyorsun?", ["Wo du arbeitest?", "Wo arbeitest du?"], 1, "W-sorusu: fiil 2. sırada."),
        ch("Burada mı çalışıyorsun?", ["Arbeitest du hier?", "Du arbeitest hier?"], 0, "Evet/hayır: fiil başta."),
        ch("Bu Almancada nasıl söylenir?", ["Wie sagt man das auf Deutsch?", "Was sagt man das auf Deutsch?"], 0, "Nasıl → Wie."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Kurs ne zaman başlıyor?", "Wann beginnt der Kurs?", "Soru kelimesi + fiil + özne.", ["Wann", "beginnt", "der Kurs?"]),
        ord("Kaç kardeşin var?", "Wie viele Geschwister hast du?", "Wie viele + isim + fiil + özne.", ["Wie viele", "Geschwister", "hast", "du?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Burada mı çalışıyorsun?", ["Arbeitest du hier?"], "Fiil başta."),
        trn("Bu kim?", ["Wer ist das?"], "Wer ist das?"),
      ),
    ]
  ),

  // ── Tema 2 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t2-s3",
    "nicht ve kein",
    "Türkçede olumsuzluk için „-ma / -me“ ekini, „değil“ ve „yok“ kelimelerini kullanırız. Almancada iki olumsuzluk kelimesi var: **nicht** ve **kein**. Bu durakta hangisini ne zaman kullanacağını öğreneceksin.",
    [
      "**kein / keine / keinen**: isimden önce (bir … yok / değil)",
      "**nicht**: fiil, sıfat, yer ve zaman için",
      "**nicht**'in cümledeki yeri",
      "**Nein, danke.**",
    ],
    [
      sec(
        "1. kein: isimlerin olumsuzu",
        T("**ein / eine** (bir) ile kullanılan ya da artikelsiz bir isim olumsuz yapılırken **kein** kullanılır. Türkçedeki „… **yok**“ ya da „bir … **değil**“ gibi düşün."),
        cmp([["Arabam yok.", "Ich habe **kein** Auto.", "das Auto"], ["Bu bir köpek değil.", "Das ist **kein** Hund.", "der Hund"], ["Kardeşim yok.", "Ich habe **keine** Geschwister.", "çoğul"], ["Kahve içmem.", "Ich trinke **keinen** Kaffee.", "der Kaffee, Akkusativ"]]),
        tbl(["", "der", "die", "das", "çoğul"], [["Nominativ", "kein", "keine", "kein", "keine"], ["Akkusativ", "**keinen**", "keine", "kein", "keine"]]),
      ),
      sec(
        "2. nicht: geri kalan her şey",
        T("Fiil, sıfat, yer, zaman ya da belirli bir isim (der / die / das ile) olumsuz yapılırken **nicht** kullanılır."),
        exm([
          ["Ich bin nicht müde.", "Yorgun değilim.", "sıfat"],
          ["Ich komme heute nicht.", "Bugün gelmiyorum.", "fiil: nicht sonda"],
          ["Ich wohne nicht in Deutschland.", "Almanya'da oturmuyorum.", "yerden önce"],
        ]),
        tip("nicht genelde cümlenin **sonuna** gider; ama sıfat, yer ve „in …, nach …“ gibi ifadelerin **önüne** geçer."),
      ),
      sec(
        "3. Hangisi?",
        tbl(["Soru", "Cevap"], [["İsmin önünde ein / eine var mı ya da artikelsiz mi?", "→ **kein**"], ["Fiil, sıfat, yer, zaman ya da der / die / das ile isim mi?", "→ **nicht**"]]),
        warn("✗ Ich habe nicht Auto. → ✓ Ich habe **kein** Auto. / ✗ Ich bin kein müde. → ✓ Ich bin **nicht** müde."),
        exm([["Nein, danke.", "Hayır, teşekkürler."]]),
      ),
    ],
    [
      grp(
        "A. nicht mi, kein mi?",
        "Boşluğa nicht, kein, keine veya keinen yaz.",
        fill("Ich habe ___ Auto. (das Auto)", "kein", "İsim, nötr → kein."),
        fill("Ich bin ___ müde.", "nicht", "Sıfat → nicht."),
        fill("Ich habe ___ Zeit. (die Zeit)", "keine", "Dişil → keine."),
        fill("Ich trinke ___ Tee. (der Tee)", "keinen", "Eril Akkusativ → keinen."),
        fill("Ich komme morgen ___.", "nicht", "Fiil → nicht sonda."),
        fill("Das ist ___ Katze. (die Katze)", "keine", "Dişil → keine."),
      ),
      grp(
        "B. Doğru cümleyi seç",
        undefined,
        ch("Arabam yok.", ["Ich habe nicht Auto.", "Ich habe kein Auto."], 1, "İsim → kein."),
        ch("Almanya'da oturmuyorum.", ["Ich wohne nicht in Deutschland.", "Ich wohne in Deutschland kein."], 0, "Yer → nicht, yerden önce."),
        ch("Kahve içmem.", ["Ich trinke keinen Kaffee.", "Ich trinke kein Kaffee."], 0, "der Kaffee, Akk. → keinen."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bugün gelmiyorum.", "Ich komme heute nicht.", "nicht cümlenin sonunda.", ["Ich", "komme", "heute", "nicht."]),
        ord("Kardeşim yok.", "Ich habe keine Geschwister.", "keine + çoğul isim.", ["Ich", "habe", "keine", "Geschwister."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Yorgun değilim.", ["Ich bin nicht müde."], "Sıfat → nicht."),
        trn("Bu bir köpek değil.", ["Das ist kein Hund."], "İsim → kein."),
      ),
    ]
  ),

  // ── Tema 3 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t3-s1",
    "Ailem",
    "Bu durakta aileni tanıtacaksın. Almancada „benim“ anlamındaki kelime ismin cinsiyetine göre değişir: **mein** Bruder ama **meine** Schwester. Ayrıca **haben** (sahip olmak) fiilini ve **einen** biçimini öğreneceksin.",
    [
      "Aile kelimeleri ve artikelleri",
      "**mein / meine**",
      "**haben** fiili ve **einen / eine / ein** (Akkusativ)",
      "Çoğul özne: **Meine Eltern sind …**",
    ],
    [
      sec(
        "1. Aile kelimeleri",
        tbl(["der (eril)", "die (dişil)", "das / çoğul"], [["der Vater (baba)", "die Mutter (anne)", "das Kind (çocuk)"], ["der Bruder (erkek kardeş)", "die Schwester (kız kardeş)", "die Eltern (anne baba)"], ["der Sohn (oğul)", "die Tochter (kız evlat)", "die Geschwister (kardeşler)"], ["der Mann (koca)", "die Frau (karı)", "die Großeltern (büyükanne-baba)"], ["der Opa (dede)", "die Oma (nine)", ""]]),
      ),
      sec(
        "2. mein ve meine",
        T("Türkçede sadece ek gelir: anne**m**, baba**m**. Almancada eril (der) ve nötr (das) isimlerde **mein**, dişil (die) ve çoğulda **meine** denir."),
        cmp([["Bu benim annem.", "Das ist **meine** Mutter.", "die Mutter"], ["Kocam doktor.", "**Mein** Mann ist Arzt.", "der Mann"], ["Ailem Türkiye'de yaşıyor.", "**Meine** Familie lebt in der Türkei.", "die Familie"]]),
      ),
      sec(
        "3. haben + einen",
        T("„Bir erkek kardeşim var“ cümlesi Almancada „Bir erkek kardeşe sahibim“ diye kurulur: **Ich habe einen Bruder.** haben'den sonra isim **Akkusativ** olur: eril **ein → einen**. Dişil ve nötr değişmez."),
        tbl(["", "der", "die", "das"], [["Nominativ", "ein Bruder", "eine Schwester", "ein Kind"], ["Akkusativ (haben'den sonra)", "**einen** Bruder", "eine Schwester", "ein Kind"]]),
        tbl(["Şahıs", "haben"], [["ich", "habe"], ["du", "hast"], ["er / sie", "hat"], ["wir / sie / Sie", "haben"]]),
        exm([["Ich habe einen Sohn und eine Tochter.", "Bir oğlum ve bir kızım var."], ["Meine Schwester ist 20 Jahre alt.", "Kız kardeşim 20 yaşında."]]),
      ),
    ],
    [
      grp(
        "A. mein mi, meine mi?",
        undefined,
        fill("Das ist ___ Vater.", "mein", "der Vater → mein."),
        fill("___ Schwester heißt Elif.", "Meine", "die Schwester → meine."),
        fill("___ Eltern wohnen in Izmir.", "Meine", "Çoğul → meine."),
        fill("Ich ___ zwei Kinder. (haben)", "habe", "ich → habe."),
        fill("Ich habe ___ Bruder.", "einen", "der Bruder, Akk. → einen."),
        fill("Hast du ___ Schwester?", "eine", "die Schwester → eine."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bir erkek kardeşim var.", ["Ich habe ein Bruder.", "Ich habe einen Bruder."], 1, "Akk. eril → einen."),
        ch("Ailem büyük.", ["Mein Familie ist groß.", "Meine Familie ist groß."], 1, "die Familie → meine."),
        ch("Annem ve babam (ebeveynlerim) nazik.", ["Meine Eltern ist nett.", "Meine Eltern sind nett."], 1, "Çoğul → sind."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bir oğlum ve bir kızım var.", "Ich habe einen Sohn und eine Tochter.", "haben + Akkusativ.", ["Ich", "habe", "einen Sohn", "und", "eine Tochter."]),
        ord("Ailem Türkiye'de yaşıyor.", "Meine Familie lebt in der Türkei.", "Özne + fiil + yer.", ["Meine Familie", "lebt", "in der Türkei."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bu benim annem.", ["Das ist meine Mutter."], "die Mutter → meine."),
        trn("Kız kardeşim 20 yaşında.", ["Meine Schwester ist 20 Jahre alt.", "Meine Schwester ist zwanzig Jahre alt."], "Yaş → sein."),
      ),
    ]
  ),

  // ── Tema 3 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t3-s2",
    "Senin ailen, onun ailesi",
    "Bu durakta başkalarının ailesinden bahsedeceksin: senin annen, onun kız kardeşi, bizim evimiz. Türkçedeki iyelik eklerinin (-in, -i, -imiz) Almancadaki karşılıklarını öğreneceksin.",
    [
      "Bütün iyelik kelimeleri: **mein, dein, sein, ihr, unser, euer, Ihr**",
      "Dişil ve çoğulda **-e**: deine, seine, ihre",
      "**sein** (onun – erkek) ve **ihr** (onun – kadın) farkı",
      "**Hast du …?** ve **Ist das …?**",
    ],
    [
      sec(
        "1. İyelik kelimeleri",
        tbl(
          ["Kişi", "Türkçe", "der / das", "die / çoğul"],
          [["ich", "benim", "mein", "meine"], ["du", "senin", "dein", "deine"], ["er", "onun (erkek)", "sein", "seine"], ["sie", "onun (kadın)", "ihr", "ihre"], ["wir", "bizim", "unser", "unsere"], ["ihr", "sizin (siz hepiniz)", "euer", "eure"], ["Sie", "sizin (resmî)", "Ihr", "Ihre"]]
        ),
      ),
      sec(
        "2. sein mi, ihr mi?",
        T("Türkçede „onun kız kardeşi“ derken o kişinin kadın mı erkek mi olduğunu söylemeyiz. Almancada söylemek gerekir: sahibi erkekse **sein**, kadınsa **ihr**. Sonra sahip olunan şeyin cinsiyetine göre **-e** eklenir."),
        cmp([["(Ali'nin) Bu onun kız kardeşi.", "Das ist **seine** Schwester.", "sahip erkek, die Schwester"], ["(Ayşe'nin) Bu onun kız kardeşi.", "Das ist **ihre** Schwester.", "sahip kadın"], ["(Ali'nin) Onun adı Mehmet.", "**Sein** Name ist Mehmet.", "der Name"]]),
        warn("Resmî **Ihr** (sizin) büyük harfle, „onun (kadın)“ anlamındaki **ihr** küçük harfle yazılır: Was macht **Ihr** Mann beruflich?"),
      ),
      sec(
        "3. Sorular",
        exm([["Wo ist deine Mutter?", "Annen nerede?"], ["Hast du Geschwister?", "Kardeşin var mı?"], ["Ist das deine Tasche?", "Bu senin çantan mı?"], ["Unser Haus ist klein.", "Bizim evimiz küçük."], ["Wo leben deine Eltern?", "Annenle baban nerede yaşıyor?"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Wo ist ___ Mutter? (senin)", "deine", "die Mutter → deine."),
        fill("Das ist ___ Bruder. (Ali'nin)", "sein", "Sahip erkek, der Bruder → sein."),
        fill("Das ist ___ Tochter. (Ayşe'nin)", "ihre", "Sahip kadın, die Tochter → ihre."),
        fill("___ Haus ist groß. (bizim)", "Unser", "das Haus → unser."),
        fill("Was macht ___ Mann beruflich? (sizin, resmî)", "Ihr", "der Mann, resmî → Ihr."),
        fill("Wo leben ___ Eltern? (senin)", "deine", "Çoğul → deine."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Ali'nin kız kardeşi", ["seine Schwester", "ihre Schwester"], 0, "Sahip erkek → seine."),
        ch("Bu senin çantan mı?", ["Ist das dein Tasche?", "Ist das deine Tasche?"], 1, "die Tasche → deine."),
        ch("Bizim evimiz küçük.", ["Unser Haus ist klein.", "Unsere Haus ist klein."], 0, "das Haus → unser."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Annenle baban nerede yaşıyor?", "Wo leben deine Eltern?", "Soru kelimesi + fiil + özne.", ["Wo", "leben", "deine", "Eltern?"]),
        ord("Kardeşin var mı?", "Hast du Geschwister?", "Evet/hayır: fiil başta.", ["Hast", "du", "Geschwister?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Annen nerede?", ["Wo ist deine Mutter?"], "die Mutter → deine."),
        trn("Onun (erkek) adı Mehmet.", ["Sein Name ist Mehmet.", "Er heißt Mehmet."], "Sahip erkek → sein."),
      ),
    ]
  ),

  // ── Tema 3 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t3-s3",
    "Birini anlatmak",
    "Bu durakta aileni ve arkadaşlarını anlatacaksın: nasıl biri, neler yapıyor. Sıfatlar **sein**'dan sonra hiç değişmez; tekil ve çoğul öznede fiilin değiştiğine dikkat edeceksin.",
    [
      "**sein** + sıfat: Mein Bruder ist groß.",
      "Tekil ve çoğul: **ist / sind**",
      "**sehr** (çok) ve **nicht sehr** (pek değil)",
      "Sık kullanılan sıfatlar ve fiiller (er / sie hâli)",
    ],
    [
      sec(
        "1. sein + sıfat",
        T("Türkçede „Kardeşim uzun **boylu**.“ Almancada sıfat **sein**'dan sonra gelir ve **ek almaz**. Özne çoğulsa fiil de çoğul olur: ist → **sind**."),
        cmp([["Kardeşim uzun boylu.", "Mein Bruder **ist** groß."], ["Annemle babam çok nazik.", "Meine Eltern **sind** sehr nett.", "çoğul → sind"], ["O çok yaşlı değil.", "Er ist **nicht sehr** alt."]]),
      ),
      sec(
        "2. Sıfatlar",
        tbl(["Sıfat", "Türkçe", "Zıttı"], [["groß", "büyük, uzun", "klein (küçük, kısa)"], ["alt", "yaşlı, eski", "jung (genç)"], ["nett", "nazik, sevimli", "unfreundlich (kaba)"], ["klug", "akıllı", "–"], ["lustig", "eğlenceli", "ernst (ciddi)"]]),
        exm([["Sie hat blonde Haare.", "Onun sarı saçları var.", "haben ile dış görünüş"], ["Meine Tochter ist sehr klug.", "Kızım çok akıllı."], ["Mein bester Freund heißt Can.", "En iyi arkadaşımın adı Can."]]),
        tip("İsimden önce gelen sıfat ek alır (blond**e** Haare, mein best**er** Freund). Bunu B1'de ayrıntılı göreceksin; şimdilik kalıp olarak öğren."),
      ),
      sec(
        "3. er / sie hâli",
        T("Birinden bahsederken fiil **er / sie** hâlinde **-t** alır."),
        tbl(["Mastar", "er / sie", "wir"], [["spielen", "spiel**t**", "spielen"], ["essen", "**isst**", "essen"], ["arbeiten", "arbeit**et**", "arbeiten"]]),
        exm([["Mein Bruder spielt Fußball.", "Kardeşim futbol oynuyor."], ["Wir essen jeden Sonntag zusammen.", "Her pazar birlikte yemek yiyoruz."]]),
      ),
    ],
    [
      grp(
        "A. ist mi, sind mi?",
        undefined,
        fill("Mein Bruder ___ groß.", "ist", "Tekil → ist."),
        fill("Meine Eltern ___ sehr nett.", "sind", "Çoğul → sind."),
        fill("Meine Kinder ___ klug.", "sind", "Çoğul → sind."),
        fill("Meine Schwester ___ Tennis. (spielen)", "spielt", "sie → spielt."),
        fill("Wir ___ jeden Sonntag zusammen. (essen)", "essen", "wir → essen."),
        fill("Er ist nicht ___ alt. (çok)", "sehr", "nicht sehr = pek değil."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Kardeşim uzun boylu.", ["Mein Bruder ist großer.", "Mein Bruder ist groß."], 1, "sein'dan sonra sıfat ek almaz."),
        ch("Annemle babam nazik.", ["Meine Eltern ist nett.", "Meine Eltern sind nett."], 1, "Çoğul → sind."),
        ch("Onun sarı saçları var.", ["Sie hat blonde Haare.", "Sie ist blonde Haare."], 0, "haben + Haare."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Her pazar birlikte yemek yiyoruz.", "Wir essen jeden Sonntag zusammen.", "Özne + fiil + zaman + zusammen.", ["Wir", "essen", "jeden Sonntag", "zusammen."]),
        ord("Kızım çok akıllı.", "Meine Tochter ist sehr klug.", "sein + sehr + sıfat.", ["Meine Tochter", "ist", "sehr", "klug."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("En iyi arkadaşımın adı Can.", ["Mein bester Freund heißt Can."], "Kalıp: mein bester Freund."),
        trn("Kardeşim futbol oynuyor.", ["Mein Bruder spielt Fußball."], "er → spielt."),
      ),
    ]
  ),

  // ── Tema 4 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t4-s1",
    "Kafede sipariş",
    "Bu durakta kafede sipariş vermeyi ve hesabı istemeyi öğreneceksin. Sipariş verirken **möchten** (istemek) ve **nehmen** (almak) kullanılır; arkasından gelen isim **Akkusativ** olur.",
    [
      "Sipariş: **Ich möchte … / Ich nehme …**",
      "Akkusativ: **einen** Kaffee, **eine** Cola, **ein** Wasser",
      "Kibar istek: **Kann ich bitte … haben?**",
      "Hesap: **Die Rechnung, bitte. / Wie viel macht das?**",
    ],
    [
      sec(
        "1. möchten ve nehmen",
        tbl(["Şahıs", "möchten (istemek)", "nehmen (almak)"], [["ich", "möchte", "nehme"], ["du", "möchtest", "n**imm**st"], ["er / sie", "möchte", "n**imm**t"], ["wir / Sie", "möchten", "nehmen"]]),
        exm([["Ich möchte einen Kaffee, bitte.", "Bir kahve istiyorum, lütfen."], ["Ich nehme ein Stück Kuchen.", "Bir dilim pasta alıyorum."], ["Was möchtest du trinken?", "Ne içmek istersin?", "möchten + mastar sonda"]]),
      ),
      sec(
        "2. einen, eine, ein",
        T("Türkçede „bir kahve **istiyorum**“ derken „kahve“ değişmez. Almancada möchten, nehmen, haben gibi fiillerden sonra isim **Akkusativ** olur ve **eril** isimlerde **ein → einen** olur."),
        tbl(["", "der (eril)", "die (dişil)", "das (nötr)"], [["Akkusativ", "**einen** Kaffee, **einen** Tee", "eine Cola, eine Suppe", "ein Wasser, ein Stück Kuchen"]]),
        warn("✗ Ich möchte ein Kaffee. → ✓ Ich möchte **einen** Kaffee. (der Kaffee)"),
      ),
      sec(
        "3. Kafede kalıplar",
        exm([
          ["Kann ich bitte die Speisekarte haben?", "Menüyü alabilir miyim lütfen?", "können + mastar sonda"],
          ["Mit oder ohne Milch?", "Sütlü mü sütsüz mü?"],
          ["Die Rechnung, bitte.", "Hesap, lütfen."],
          ["Wie viel macht das?", "Ne kadar tutuyor?"],
          ["Das ist sehr lecker!", "Bu çok lezzetli!"],
        ]),
      ),
    ],
    [
      grp(
        "A. einen, eine veya ein yaz",
        undefined,
        fill("Ich möchte ___ Kaffee. (der Kaffee)", "einen", "Eril Akk. → einen."),
        fill("Ich nehme ___ Cola. (die Cola)", "eine", "Dişil → eine."),
        fill("Ich möchte ___ Wasser. (das Wasser)", "ein", "Nötr → ein."),
        fill("Was ___ du trinken? (möchten)", "möchtest", "du → möchtest."),
        fill("Er ___ einen Tee. (nehmen)", "nimmt", "er → nimmt."),
        fill("Die ___, bitte. (hesap)", "Rechnung", "die Rechnung."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bir kahve istiyorum.", ["Ich möchte ein Kaffee.", "Ich möchte einen Kaffee."], 1, "der Kaffee → einen."),
        ch("Menüyü alabilir miyim?", ["Kann ich bitte die Speisekarte haben?", "Kann ich bitte haben die Speisekarte?"], 0, "Mastar sonda."),
        ch("Ne kadar tutuyor?", ["Wie viel macht das?", "Wie viel ist macht das?"], 0, "Wie viel macht das?"),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Ne içmek istersin?", "Was möchtest du trinken?", "möchten 2. sırada, mastar sonda.", ["Was", "möchtest", "du", "trinken?"]),
        ord("Bir dilim pasta alıyorum.", "Ich nehme ein Stück Kuchen.", "nehmen + Akkusativ.", ["Ich", "nehme", "ein Stück", "Kuchen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bir çay istiyorum, lütfen.", ["Ich möchte einen Tee, bitte.", "Einen Tee, bitte.", "Ich hätte gern einen Tee, bitte."], "der Tee → einen."),
        trn("Bu çok lezzetli!", ["Das ist sehr lecker!", "Das schmeckt sehr gut!"], "lecker = lezzetli."),
      ),
    ]
  ),

  // ── Tema 4 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t4-s2",
    "Markette",
    "Bu durakta markette alışveriş yapmayı öğreneceksin: fiyat sormak, miktar söylemek, bir ürünün yerini sormak. Fiyat sorarken tekil ve çoğul farkına dikkat: **kostet / kosten**.",
    [
      "Fiyat: **Wie viel kostet … ? / Wie viel kosten … ?**",
      "Miktar: **ein Kilo, ein Liter, eine Packung**",
      "**brauchen** ve **Haben Sie …?**",
      "Markette kısa kalıplar",
    ],
    [
      sec(
        "1. kostet mi, kosten mi?",
        T("Türkçede „Elmalar ne kadar?“ deriz, fiil değişmez. Almancada ürün **tekilse kostet**, **çoğulsa kosten** denir."),
        cmp([["Ekmek ne kadar?", "Wie viel **kostet** das Brot?", "tekil"], ["Elmalar ne kadar?", "Wie viel **kosten** die Äpfel?", "çoğul"]]),
      ),
      sec(
        "2. Miktar ve ölçü",
        T("Miktar kelimesinden sonra ürün **artikelsiz** gelir. Türkçedeki gibi: „bir kilo domates“."),
        tbl(["Almanca", "Türkçe"], [["ein Kilo Tomaten", "bir kilo domates"], ["ein Liter Milch", "bir litre süt"], ["eine Packung Reis", "bir paket pirinç"], ["eine Flasche Wasser", "bir şişe su"], ["ein Stück Käse", "bir parça peynir"]]),
        exm([["Ich möchte ein Kilo Tomaten.", "Bir kilo domates istiyorum."], ["Ich brauche Milch.", "Süte ihtiyacım var.", "brauchen = ihtiyacı olmak"]]),
      ),
      sec(
        "3. Markette kalıplar",
        exm([
          ["Haben Sie Reis?", "Pirinciniz var mı?", "Haben Sie …? = … var mı?"],
          ["Wo ist das Mehl?", "Un nerede?"],
          ["Noch etwas?", "Başka bir şey?"],
          ["Kann ich eine Tüte haben?", "Bir poşet alabilir miyim?"],
          ["Das ist sehr teuer.", "Bu çok pahalı.", "teuer ↔ billig"],
        ]),
        tip("Mağazada „… var mı?“ sorusu Almancada „… sahip misiniz?“ diye sorulur: **Haben Sie** Brot?"),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Wie viel ___ der Käse?", ["kostet"], "Tekil → kostet."),
        fill("Wie viel ___ die Bananen?", "kosten", "Çoğul → kosten."),
        fill("Ich möchte ein ___ Milch. (litre)", "Liter", "ein Liter."),
        fill("___ Sie Brot? (… var mı?)", "Haben", "Haben Sie …?"),
        fill("Ich ___ Eier. (ihtiyacım var)", "brauche", "brauchen → ich brauche."),
        fill("Noch ___? (başka bir şey)", "etwas", "Noch etwas?"),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Elmalar ne kadar?", ["Wie viel kostet die Äpfel?", "Wie viel kosten die Äpfel?"], 1, "Çoğul → kosten."),
        ch("Bir kilo domates istiyorum.", ["Ich möchte ein Kilo Tomaten.", "Ich möchte ein Kilo die Tomaten."], 0, "Miktardan sonra artikel yok."),
        ch("Pirinciniz var mı?", ["Haben Sie Reis?", "Ist Reis da Sie?"], 0, "Haben Sie …?"),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bir poşet alabilir miyim?", "Kann ich eine Tüte haben?", "können başta, mastar sonda.", ["Kann", "ich", "eine Tüte", "haben?"]),
        ord("Un nerede?", "Wo ist das Mehl?", "Soru kelimesi + fiil + özne.", ["Wo", "ist", "das Mehl?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Süte ihtiyacım var.", ["Ich brauche Milch."], "brauchen."),
        trn("Bu çok pahalı.", ["Das ist sehr teuer.", "Das ist zu teuer."], "teuer = pahalı."),
      ),
    ]
  ),

  // ── Tema 4 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t4-s3",
    "Sevdiğim yemekler",
    "Bu durakta sevdiğin ve sevmediğin yemekleri anlatacaksın. Almancada „sevmek“ için üç yol var: **gern** (severek yapmak), **lieber** (daha çok) ve **mögen** (sevmek).",
    [
      "**gern**: Ich esse gern Pizza.",
      "**lieber … als**: Ich trinke lieber Tee als Kaffee.",
      "**mögen**: ich mag, du magst",
      "**essen** fiili (du isst) ve **Ich habe Hunger.**",
    ],
    [
      sec(
        "1. gern ve lieber",
        T("Türkçede „pizza yemeyi severim“ deriz. Almancada fiilden sonra **gern** (severek) kelimesi eklenir: „Severek pizza yerim.“ Daha çok sevdiğini söylerken **lieber … als** (…den daha çok) kullanılır."),
        cmp([["Pizza yemeyi severim.", "Ich esse **gern** Pizza."], ["Çayı kahveden daha çok severim.", "Ich trinke **lieber** Tee **als** Kaffee.", "als = …den"], ["Ne yemeyi seversin?", "Was isst du **gern**?"]]),
      ),
      sec(
        "2. mögen",
        T("**mögen** doğrudan bir ismi sevmek için kullanılır. Olumsuzda **kein** gelir."),
        tbl(["Şahıs", "mögen", "essen"], [["ich", "mag", "esse"], ["du", "magst", "**isst**"], ["er / sie", "mag", "**isst**"], ["wir / Sie", "mögen", "essen"]]),
        exm([["Ich mag keinen Fisch.", "Balık sevmem.", "der Fisch → keinen"], ["Magst du Schokolade?", "Çikolata sever misin?"]]),
        warn("„Pizza yemeyi severim“ → ✗ Ich mag essen Pizza. → ✓ Ich esse **gern** Pizza."),
      ),
      sec(
        "3. Yemek kalıpları",
        exm([
          ["Mein Lieblingsessen ist Manti.", "En sevdiğim yemek mantı.", "Lieblings- = en sevilen"],
          ["Zum Frühstück esse ich Brot und Käse.", "Kahvaltıda ekmek ve peynir yerim.", "zum Frühstück başta → fiil 2."],
          ["Ich bin Vegetarier.", "Vejetaryenim."],
          ["Ich habe Hunger.", "Acıktım.", "„açlığa sahibim“"],
        ]),
        tip("Açlık ve susuzluk Almancada **haben** ile söylenir: Ich habe **Hunger** (acıktım), Ich habe **Durst** (susadım)."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich esse ___ Pizza. (severek)", "gern", "gern = severek."),
        fill("Ich trinke lieber Tee ___ Kaffee.", "als", "lieber … als."),
        fill("Ich ___ keinen Fisch. (mögen)", "mag", "ich → mag."),
        fill("Was ___ du gern? (essen)", "isst", "du → isst."),
        fill("Mein ___ ist Manti. (en sevdiğim yemek)", "Lieblingsessen", "Lieblingsessen."),
        fill("Ich habe ___. (acıktım)", "Hunger", "Hunger haben."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Pizza yemeyi severim.", ["Ich mag essen Pizza.", "Ich esse gern Pizza."], 1, "gern ile."),
        ch("Balık sevmem.", ["Ich mag keinen Fisch.", "Ich mag nicht Fisch."], 0, "İsim → kein (der Fisch → keinen)."),
        ch("Kahvaltıda ekmek yerim.", ["Zum Frühstück ich esse Brot.", "Zum Frühstück esse ich Brot."], 1, "Zaman başta → fiil 2. sırada."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Çayı kahveden daha çok severim.", "Ich trinke lieber Tee als Kaffee.", "lieber … als.", ["Ich", "trinke", "lieber", "Tee", "als", "Kaffee."]),
        ord("Kahvaltıda ekmek ve peynir yerim.", "Zum Frühstück esse ich Brot und Käse.", "Zum Frühstück başta → fiil 2. sırada.", ["Zum Frühstück", "esse", "ich", "Brot", "und", "Käse."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Ne yemeyi seversin?", ["Was isst du gern?"], "Was isst du gern?"),
        trn("Acıktım.", ["Ich habe Hunger."], "Hunger haben."),
      ),
    ]
  ),
];
