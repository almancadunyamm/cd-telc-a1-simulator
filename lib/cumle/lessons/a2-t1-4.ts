import type { CumleLesson } from "./types";
import { T, tip, warn, tbl, cmp, exm, sec, fill, ch, ord, trn, grp, lesson, ORDER_HINT } from "./h";

// A2 Tema 1–4 çalışma sayfaları
export const A2_LESSONS_T1_4: CumleLesson[] = [
  // ── Tema 1 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t1-s1",
    "Kendimi anlatıyorum",
    "A2'ye hoş geldin! Bu durakta kendini daha ayrıntılı anlatacaksın: ne zamandan beri bir yerde yaşadığını, neden Almanca öğrendiğini, boş zamanında neler yaptığını. Yeni yapılar: **seit** ve **weil**.",
    [
      "**seit** + Präsens: üç yıldır …, … den beri",
      "**Seit wann …?** sorusu",
      "**weil** ile sebep: fiil sona gider",
      "**schon / noch nicht / aber** ile cümleleri zenginleştirmek",
    ],
    [
      sec(
        "1. seit: hâlâ süren durum",
        T("Türkçede „üç **yıldır** Basel'de **oturuyorum**“ deriz ve şimdiki zaman kullanırız. Almancada da aynısı: **seit** + Dativ + **Präsens**. Geçmiş zaman kullanmak yanlıştır."),
        cmp([["Üç yıldır Basel'de oturuyorum.", "Ich wohne **seit** drei Jahren in Basel.", "seit + Dativ çoğul: -n"], ["Ne zamandan beri Almanca öğreniyorsun?", "**Seit wann** lernst du Deutsch?"], ["Altı aydır Almanca öğreniyorum.", "Ich lerne **seit** sechs Monaten Deutsch."]]),
        warn("✗ Ich habe seit drei Jahren in Basel gewohnt. → ✓ Ich **wohne** seit drei Jahren in Basel."),
        tbl(["seit + Dativ", "Türkçe"], [["seit einem Jahr", "bir yıldır"], ["seit zwei Jahren", "iki yıldır"], ["seit sechs Monaten", "altı aydır"], ["seit einer Woche", "bir haftadır"]]),
      ),
      sec(
        "2. weil: çünkü",
        T("Türkçede sebebi „…**dığım için**“ ya da „**çünkü** …“ ile söyleriz. Almancada **weil** bir yan cümle kurar ve **çekimli fiil en sona** gider."),
        cmp([["Burada çalıştığım için Almanca öğreniyorum.", "Ich lerne Deutsch, **weil** ich hier **arbeite**.", "arbeite sonda"]]),
        warn("✗ …, weil ich arbeite hier. → ✓ …, weil ich hier **arbeite**."),
      ),
      sec(
        "3. Kendini anlatma kalıpları",
        exm([
          ["Ich komme ursprünglich aus Ankara, aber jetzt lebe ich in Bern.", "Aslen Ankaralıyım ama şimdi Bern'de yaşıyorum.", "aber sırayı değiştirmez"],
          ["Ich habe zwei Kinder; eins geht schon zur Schule.", "İki çocuğum var; biri artık okula gidiyor.", "schon = artık, zaten"],
          ["In meiner Freizeit lese ich viel und gehe wandern.", "Boş zamanımda çok okurum ve yürüyüşe giderim."],
          ["Mein Deutsch ist noch nicht so gut, aber ich lerne jeden Tag.", "Almancam henüz o kadar iyi değil ama her gün çalışıyorum.", "noch nicht = henüz değil"],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich wohne ___ drei Jahren in Zürich.", "seit", "…dır → seit."),
        fill("___ wann lernst du Deutsch?", "Seit", "Seit wann?"),
        fill("Ich lerne seit sechs ___ Deutsch. (ay, çoğul)", "Monaten", "seit + Dativ çoğul: Monaten."),
        fill("Ich lerne Deutsch, ___ ich hier arbeite.", "weil", "Sebep + fiil sonda → weil."),
        fill("Ich lerne Deutsch, weil ich in Deutschland ___. (leben)", "lebe", "weil → fiil sonda."),
        fill("Mein Deutsch ist ___ nicht so gut. (henüz)", "noch", "noch nicht."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Üç yıldır burada oturuyorum.", ["Ich habe seit drei Jahren hier gewohnt.", "Ich wohne seit drei Jahren hier."], 1, "seit + Präsens."),
        ch("Burada çalıştığım için…", ["…, weil ich arbeite hier.", "…, weil ich hier arbeite."], 1, "weil → fiil sonda."),
        ch("Aslen Ankaralıyım ama şimdi Bern'de yaşıyorum.", ["…, aber jetzt lebe ich in Bern.", "…, aber jetzt ich lebe in Bern."], 0, "jetzt başta → fiil 2."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Burada çalıştığım için Almanca öğreniyorum.", "Ich lerne Deutsch, weil ich hier arbeite.", "weil-cümlesinde fiil sonda.", ["Ich", "lerne", "Deutsch,", "weil", "ich", "hier", "arbeite."]),
        ord("Boş zamanımda çok okurum.", "In meiner Freizeit lese ich viel.", "In meiner Freizeit başta → fiil 2.", ["In meiner Freizeit", "lese", "ich", "viel."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Altı aydır Almanca öğreniyorum.", ["Ich lerne seit sechs Monaten Deutsch.", "Seit sechs Monaten lerne ich Deutsch."], "seit + Präsens."),
        trn("Ne zamandan beri Almanca öğreniyorsun?", ["Seit wann lernst du Deutsch?"], "Seit wann + fiil."),
      ),
    ]
  ),

  // ── Tema 1 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t1-s2",
    "Geçmişimi anlatıyorum",
    "Bu durakta geçmişini anlatacaksın: ne zaman taşındın, nerede okudun, nerede çalıştın. Konuşmada geçmiş zaman **Perfekt**'tir. A1'de temellerini öğrendin; burada **vor** (önce), ayrılabilen fiiller ve **sein / haben** seçimini pekiştireceksin.",
    [
      "Perfekt tekrar: **haben / sein** + Partizip II",
      "**vor** + Dativ: iki yıl önce",
      "Ayrılabilen fiiller: an**ge**fangen, um**ge**zogen, kennen**ge**lernt",
      "Sıralama: **zuerst … dann …**",
    ],
    [
      sec(
        "1. haben mı sein mı?",
        T("Çoğu fiil **haben** alır. Yer değiştirme (ziehen, fahren, kommen) ya da durum değişikliği anlatan fiiller **sein** alır."),
        tbl(["haben", "sein"], [["habe studiert (okudum)", "bin gezogen (taşındım)"], ["habe gearbeitet (çalıştım)", "bin gefahren (gittim)"], ["habe geheiratet (evlendim)", "bin umgezogen (taşındım)"], ["habe kennengelernt (tanıştım)", "bin gekommen (geldim)"]]),
        exm([["Ich bin vor zwei Jahren nach Deutschland gezogen.", "İki yıl önce Almanya'ya taşındım."], ["Ich habe in der Türkei an der Universität studiert.", "Türkiye'de üniversitede okudum.", "-ieren → ge yok"]]),
      ),
      sec(
        "2. vor: … önce",
        T("Türkçede „iki yıl **önce**“ deriz, „önce“ sonda. Almancada **vor** başta gelir ve Dativ alır: **vor** zwei Jahr**en**."),
        cmp([["Sekiz yıl önce kocamla tanıştım.", "Ich habe meinen Mann **vor** acht Jahren **kennengelernt**."], ["Bir buçuk yıl önce Almanca kursuna başladım.", "Ich habe **vor** anderthalb Jahren mit dem Deutschkurs **angefangen**.", "anfangen mit"]]),
        tip("Yıl söylerken edat yok: Wir haben **2019** geheiratet. (✗ in 2019)"),
      ),
      sec(
        "3. Ayrılabilen fiillerde Partizip",
        tbl(["Mastar", "Partizip II"], [["anfangen", "an**ge**fangen"], ["umziehen", "um**ge**zogen"], ["kennenlernen", "kennen**ge**lernt"], ["einkaufen", "ein**ge**kauft"]]),
        exm([["Zuerst habe ich in einem Café gearbeitet, dann in einem Hotel.", "Önce bir kafede çalıştım, sonra bir otelde."], ["Als Kind habe ich viel Fußball gespielt.", "Çocukken çok futbol oynadım."], ["Die ersten Monate waren schwer, aber jetzt fühle ich mich wohl.", "İlk aylar zordu ama şimdi kendimi iyi hissediyorum.", "sein → waren"]]),
      ),
    ],
    [
      grp(
        "A. Partizip II veya yardımcı fiil",
        undefined,
        fill("Ich ___ vor zwei Jahren nach Deutschland gezogen.", "bin", "ziehen → sein."),
        fill("Ich ___ an der Universität studiert.", "habe", "studieren → haben."),
        fill("Ich habe vor einem Jahr mit dem Kurs ___. (anfangen)", "angefangen", "an-ge-fangen."),
        fill("Ich habe meinen Mann 2015 ___. (kennenlernen)", "kennengelernt", "kennen-ge-lernt."),
        fill("Wir sind letztes Jahr ___. (umziehen)", "umgezogen", "um-ge-zogen."),
        fill("Ich habe ___ acht Jahren geheiratet. (… önce)", "vor", "vor + Dativ."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("İki yıl önce", ["vor zwei Jahren", "zwei Jahre vor"], 0, "vor başta, Dativ."),
        ch("2019'da evlendik.", ["Wir haben in 2019 geheiratet.", "Wir haben 2019 geheiratet."], 1, "Yılda edat yok."),
        ch("Almanya'ya taşındım.", ["Ich habe nach Deutschland gezogen.", "Ich bin nach Deutschland gezogen."], 1, "Yer değiştirme → sein."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("İki yıl önce Almanya'ya taşındım.", "Ich bin vor zwei Jahren nach Deutschland gezogen.", "Önce zaman, sonra yer; Partizip sonda.", ["Ich", "bin", "vor zwei Jahren", "nach Deutschland", "gezogen."]),
        ord("Çocukken çok futbol oynadım.", "Als Kind habe ich viel Fußball gespielt.", "Als Kind başta → habe 2.", ["Als Kind", "habe", "ich", "viel", "Fußball", "gespielt."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Önce bir kafede çalıştım, sonra bir otelde.", ["Zuerst habe ich in einem Café gearbeitet, dann in einem Hotel."], "Zuerst + fiil 2."),
        trn("İlk aylar zordu.", ["Die ersten Monate waren schwer.", "Die ersten Monate sind schwer gewesen."], "sein → waren."),
      ),
    ]
  ),

  // ── Tema 1 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t1-s3",
    "Eskiden ve şimdi",
    "Bu durakta eskiden ve şimdi hayatını karşılaştıracaksın. **sein, haben** ve modal fiiller (können, müssen, wollen) geçmişte genellikle kısa geçmiş hâliyle (**Präteritum**) kullanılır: war, hatte, konnte, musste, wollte. war ve hatte için Perfekt hâli de doğrudur.",
    [
      "Präteritum: **war, hatte, konnte, musste, wollte**",
      "**früher … heute …** ile karşılaştırma",
      "**nicht mehr** (artık değil) ve **gar kein** (hiç)",
      "Karşılaştırma: **glücklicher als**",
    ],
    [
      sec(
        "1. Präteritum çekimi",
        T("Bu fiillerin hepsinde **ich** ve **er/sie** hâli aynıdır. Modal fiillerde Präteritum'da **noktalar düşer**: k**ö**nnen → k**o**nnte."),
        tbl(["", "sein", "haben", "können", "müssen", "wollen"], [["ich", "war", "hatte", "konnte", "musste", "wollte"], ["du", "warst", "hattest", "konntest", "musstest", "wolltest"], ["er / sie", "war", "hatte", "konnte", "musste", "wollte"], ["wir / sie", "waren", "hatten", "konnten", "mussten", "wollten"]]),
        exm([["Früher hatte ich kein Auto.", "Eskiden arabam yoktu."], ["Als Kind war ich sehr schüchtern.", "Çocukken çok utangaçtım."], ["Gestern musste ich sehr lange arbeiten.", "Dün çok uzun çalışmak zorunda kaldım."], ["Als Kind wollte ich Pilot werden.", "Çocukken pilot olmak istiyordum."]]),
        tip("war / hatte için Perfekt de doğrudur: Früher **habe** ich kein Auto **gehabt**. Als Kind **bin** ich schüchtern **gewesen**."),
      ),
      sec(
        "2. früher … heute",
        T("Türkçede „Eskiden sigara içerdim, bugün artık içmiyorum.“ Almancada **früher** ve **heute** cümlenin başına gelir, fiil hemen arkasından. „artık …mıyor“ = **nicht mehr**."),
        cmp([["Eskiden sigara içerdim, bugün artık içmiyorum.", "**Früher habe** ich geraucht, **heute rauche** ich **nicht mehr**.", "nicht mehr = artık değil"], ["Eskiden hiç Almanca konuşamıyordum.", "Früher **konnte** ich **gar kein** Deutsch sprechen.", "gar kein = hiç"]]),
      ),
      sec(
        "3. Karşılaştırma: -er als",
        T("Türkçede „bugünden **daha mutlu**“ deriz. Almancada sıfata **-er** eklenir, „-den“ yerine **als** gelir."),
        exm([["Früher war ich glücklicher als heute.", "Eskiden bugünkünden daha mutluydum.", "glücklich → glücklicher als"], ["Heute macht man alles im Internet.", "Bugün her şey internette yapılıyor.", "man = genel özne"]]),
        warn("„-den daha“ → **als**, wie değil: ✗ glücklicher wie heute → ✓ glücklicher **als** heute."),
      ),
    ],
    [
      grp(
        "A. Präteritum yaz",
        undefined,
        fill("Früher ___ ich kein Auto. (haben)", "hatte", "haben → hatte."),
        fill("Als Kind ___ ich sehr schüchtern. (sein)", "war", "sein → war."),
        fill("Früher ___ ich kein Deutsch sprechen. (können)", "konnte", "können → konnte."),
        fill("Gestern ___ ich lange arbeiten. (müssen)", "musste", "müssen → musste."),
        fill("Als Kind ___ ich Pilot werden. (wollen)", "wollte", "wollen → wollte."),
        fill("Heute rauche ich nicht ___. (artık)", "mehr", "nicht mehr."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Eskiden daha mutluydum.", ["Früher war ich glücklicher als heute.", "Früher war ich glücklicher wie heute."], 0, "-er als."),
        ch("Dün uzun çalışmak zorunda kaldım.", ["Gestern musste ich lange arbeiten.", "Gestern ich musste lange arbeiten."], 0, "Zaman başta → fiil 2."),
        ch("„Eskiden arabam yoktu“ — hangisi de doğru?", ["Früher habe ich kein Auto gehabt.", "Früher bin ich kein Auto gehabt."], 0, "haben → habe … gehabt."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Eskiden hiç Almanca konuşamıyordum.", "Früher konnte ich gar kein Deutsch sprechen.", "Früher başta → konnte 2., mastar sonda.", ["Früher", "konnte", "ich", "gar kein", "Deutsch", "sprechen."]),
        ord("Bugün her şey internette yapılıyor.", "Heute macht man alles im Internet.", "Heute başta → fiil 2.", ["Heute", "macht", "man", "alles", "im Internet."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "war / hatte yerine Perfekt de doğru kabul edilir.",
        trn("Çocukken çok utangaçtım.", ["Als Kind war ich sehr schüchtern.", "Als Kind bin ich sehr schüchtern gewesen."], "sein → war."),
        trn("Çocukken pilot olmak istiyordum.", ["Als Kind wollte ich Pilot werden."], "wollen → wollte; meslekte artikel yok."),
      ),
    ]
  ),

  // ── Tema 2 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t2-s1",
    "Kime? Neyi?",
    "Bu durakta iki nesne alan fiilleri öğreneceksin: **kime** bir şey veriyorsun, **neyi** veriyorsun? Türkçedeki **-e / -a** (kime) ekinin karşılığı **Dativ**, **-i / -ı** (neyi) ekinin karşılığı **Akkusativ**'tir.",
    [
      "**Dativ** (kime?) ve **Akkusativ** (neyi?)",
      "Dativ artikelleri ve zamirleri: **dem, der, den …n / mir, dir, ihm, ihr**",
      "İki nesneli fiiller: **schenken, geben, zeigen, schreiben**",
      "Sadece Dativ alan fiiller: **helfen, danken, gehören**",
    ],
    [
      sec(
        "1. Türkçe ile karşılaştırma",
        cmp([["Anne**me** çiçek hediye ediyorum.", "Ich schenke **meiner Mutter** Blumen.", "kime → Dativ"], ["Arkadaşı**ma** bir mektup yazıyorum.", "Ich schreibe **meinem Freund** einen Brief.", "neyi → Akkusativ"], ["Sana dairemi gösteriyorum.", "Ich zeige **dir** meine Wohnung."]]),
        tip("Sıra: genelde önce **kime** (Dativ), sonra **neyi** (Akkusativ): Ich gebe **dem Kind** **einen Apfel**."),
      ),
      sec(
        "2. Dativ biçimleri",
        tbl(["", "der", "die", "das", "çoğul"], [["belirli", "**dem** Mann", "**der** Frau", "**dem** Kind", "**den** Kinder**n**"], ["mein / ein", "mein**em** Freund", "mein**er** Mutter", "mein**em** Kind", "mein**en** Eltern"]]),
        tbl(["Kişi", "Dativ", "Türkçe"], [["ich", "mir", "bana"], ["du", "dir", "sana"], ["er", "ihm", "ona (erkek)"], ["sie", "ihr", "ona (kadın)"], ["wir", "uns", "bize"], ["sie / Sie", "ihnen / Ihnen", "onlara / size"]]),
      ),
      sec(
        "3. Sadece Dativ alan fiiller",
        T("Bazı fiiller Türkçede „-i“ (neyi) ile kurulsa da Almancada **Dativ** alır. Bunları ezberle."),
        exm([["Ich helfe meiner Nachbarin jeden Tag.", "Komşuma her gün yardım ediyorum.", "helfen + Dativ"], ["Ich danke dir für das Geschenk.", "Hediye için sana teşekkür ederim.", "danken + Dativ"], ["Die Jacke gehört mir nicht.", "Ceket benim değil.", "gehören + Dativ = …e ait olmak"], ["Kannst du mir bitte das Salz geben?", "Bana tuzu verebilir misin lütfen?"]]),
        warn("✗ Ich helfe meine Nachbarin. → ✓ Ich helfe **meiner** Nachbarin."),
      ),
    ],
    [
      grp(
        "A. Dativ biçimini yaz",
        undefined,
        fill("Ich schenke ___ Mutter Blumen. (meine)", "meiner", "die Mutter → meiner."),
        fill("Ich schreibe ___ Freund einen Brief. (mein)", "meinem", "der Freund → meinem."),
        fill("Was schenkst du ___? (ona, erkek)", "ihm", "er → ihm."),
        fill("Kannst du ___ bitte helfen? (bana)", "mir", "ich → mir."),
        fill("Ich danke ___ für das Geschenk. (sana)", "dir", "du → dir."),
        fill("Die Tasche gehört ___. (ona, kadın)", "ihr", "sie → ihr."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Komşuma yardım ediyorum.", ["Ich helfe meine Nachbarin.", "Ich helfe meiner Nachbarin."], 1, "helfen + Dativ."),
        ch("Sana dairemi gösteriyorum.", ["Ich zeige dich meine Wohnung.", "Ich zeige dir meine Wohnung."], 1, "kime → dir."),
        ch("Çocuklara bir hediye veriyorum.", ["Ich gebe den Kindern ein Geschenk.", "Ich gebe die Kinder ein Geschenk."], 0, "Dativ çoğul: den Kindern."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Anneme çiçek hediye ediyorum.", "Ich schenke meiner Mutter Blumen.", "Önce kime, sonra ne.", ["Ich", "schenke", "meiner Mutter", "Blumen."]),
        ord("Bana tuzu verebilir misin lütfen?", "Kannst du mir bitte das Salz geben?", "Modal başta, geben sonda.", ["Kannst", "du", "mir", "bitte", "das Salz", "geben?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Ceket benim değil.", ["Die Jacke gehört mir nicht."], "gehören + Dativ."),
        trn("Ona (erkek) ne hediye ediyorsun?", ["Was schenkst du ihm?"], "ihm = ona (erkek)."),
      ),
    ]
  ),

  // ── Tema 2 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t2-s2",
    "Duygular ve beğeni",
    "Bu durakta beğenini ve duygularını anlatacaksın. Bazı fiillerde Türkçedeki „ben“ Almancada **Dativ** olur: „Film hoşuma gidiyor“ → **Der Film gefällt mir.** Bu fiilleri birlikte öğreneceğiz.",
    [
      "Dativ fiilleri: **gefallen, schmecken, passen, fehlen**",
      "Çoğulda fiil de çoğul: Die Schuhe **gefallen** mir",
      "**Wie geht es …?** ile Dativ",
      "**sich freuen für** ve **Das ist mir wichtig.**",
    ],
    [
      sec(
        "1. Türkçe ile karşılaştırma",
        T("Türkçede „Yeni dairen **hoşuma gidiyor**“ cümlesinde özne „daire“dir, ben „bana“ olarak geçerim. Almanca da tam olarak böyle düşünür: özne **şey**, kişi **Dativ**."),
        cmp([["Yeni dairen hoşuma gidiyor.", "Deine neue Wohnung **gefällt mir**."], ["Ailemi çok özlüyorum. (Ailem bana çok eksik.)", "Meine Familie **fehlt mir** sehr.", "fehlen"], ["Pazartesi bana uyar.", "Montag **passt mir** gut."], ["Yemek nasıl? (Sana nasıl tat veriyor?)", "Wie **schmeckt dir** das Essen?"]]),
      ),
      sec(
        "2. Tekil ve çoğul",
        T("Fiil, **beğenilen şeye** göre çekilir, kişiye göre değil."),
        tbl(["Tekil", "Çoğul"], [["Der Schuh gefällt mir.", "Die Schuhe **gefallen** mir."], ["Das Essen schmeckt mir.", "Die Kekse **schmecken** mir."], ["Mein Bruder fehlt mir.", "Meine Eltern **fehlen** mir."]]),
        warn("✗ Ich gefalle die Schuhe. → ✓ Die Schuhe gefallen **mir**."),
      ),
      sec(
        "3. Diğer duygu kalıpları",
        exm([["Wie geht es deinen Eltern?", "Annen baban nasıl?", "Dativ çoğul: deinen Eltern"], ["Ich freue mich sehr für dich.", "Senin adına çok sevindim.", "sich freuen für"], ["Das ist mir wichtig.", "Bu benim için önemli."]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Deine Wohnung gefällt ___. (bana)", "mir", "gefallen + Dativ."),
        fill("Die Schuhe ___ mir nicht. (gefallen)", "gefallen", "Çoğul → gefallen."),
        fill("Wie schmeckt ___ das Essen? (sana)", "dir", "schmecken + Dativ."),
        fill("Meine Familie ___ mir sehr. (özlemek)", "fehlt", "fehlen → fehlt."),
        fill("Montag ___ mir gut. (uymak)", "passt", "passen."),
        fill("Ich freue mich sehr ___ dich.", "für", "sich freuen für."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Ayakkabıları beğenmedim.", ["Die Schuhe gefallen mir nicht.", "Ich gefalle die Schuhe nicht."], 0, "Şey özne."),
        ch("Annemle babamı özlüyorum.", ["Meine Eltern fehlt mir.", "Meine Eltern fehlen mir."], 1, "Çoğul → fehlen."),
        ch("Annen baban nasıl?", ["Wie geht es deine Eltern?", "Wie geht es deinen Eltern?"], 1, "Dativ çoğul → deinen."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Yemek sana nasıl geliyor?", "Wie schmeckt dir das Essen?", "Soru kelimesi + fiil + Dativ + özne.", ["Wie", "schmeckt", "dir", "das Essen?"]),
        ord("Ailemi çok özlüyorum.", "Meine Familie fehlt mir sehr.", "Özne şey, kişi Dativ.", ["Meine Familie", "fehlt", "mir", "sehr."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Yeni dairen hoşuma gidiyor.", ["Deine neue Wohnung gefällt mir."], "gefallen + Dativ."),
        trn("Bu benim için önemli.", ["Das ist mir wichtig.", "Das ist für mich wichtig."], "Das ist mir wichtig."),
      ),
    ]
  ),

  // ── Tema 2 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t2-s3",
    "Birini anlatmak ve fikir bildirmek",
    "Bu durakta birini anlatacak ve fikrini söyleyeceksin. Fikir bildirirken Almancada çok sık **dass** (…dığını) yan cümlesi kullanılır: **Ich finde, dass …** / **Ich glaube, dass …**",
    [
      "**dass**-cümlesi: çekimli fiil en sona",
      "Fikir fiilleri: **finden, glauben, meinen**",
      "**Ich finde es gut / nicht gut, dass …**",
      "Kişiyi anlatmak ve **sich verstehen mit**",
    ],
    [
      sec(
        "1. dass: …dığını",
        T("Türkçede „Onun çok nazik **olduğunu** düşünüyorum“ deriz: fiil isimleşir. Almancada **dass** bir yan cümle kurar ve **çekimli fiil en sona** gider."),
        cmp([["Bence o çok nazik. (Çok nazik olduğunu düşünüyorum.)", "Ich finde, **dass** er sehr nett **ist**."], ["Bugün gelmeyeceğini sanıyorum.", "Ich glaube, **dass** er heute nicht **kommt**."], ["Dostluğun çok önemli olduğunu düşünüyorum.", "Ich finde, **dass** Freundschaft sehr wichtig **ist**."]]),
        warn("✗ Ich glaube, dass er kommt heute nicht. → ✓ …, dass er heute nicht **kommt**."),
      ),
      sec(
        "2. Ich finde es …, dass",
        T("Bir şeyi değerlendirirken **Ich finde es** + sıfat + **dass** kullanılır."),
        exm([["Ich finde es nicht gut, dass du so viel arbeitest.", "Bu kadar çok çalışmanı doğru bulmuyorum."], ["Ich finde es toll, dass du Deutsch lernst.", "Almanca öğrenmeni harika buluyorum."]]),
        tip("Kısa cevaplar: **Da hast du recht.** (Haklısın.) / **Das finde ich auch.** (Ben de öyle düşünüyorum.)"),
      ),
      sec(
        "3. Birini anlatmak",
        exm([["Wie ist deine neue Kollegin?", "Yeni iş arkadaşın nasıl biri?"], ["Sie ist ein bisschen ruhig, aber sehr ehrlich.", "Biraz sessiz ama çok dürüst."], ["Ich verstehe mich gut mit ihm.", "Onunla iyi anlaşıyorum.", "sich verstehen mit + Dativ"]]),
        tbl(["Sıfat", "Türkçe"], [["ehrlich", "dürüst"], ["ruhig", "sakin, sessiz"], ["hilfsbereit", "yardımsever"], ["lustig", "eğlenceli"], ["zuverlässig", "güvenilir"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich finde, ___ er sehr nett ist.", "dass", "Fikir → dass."),
        fill("Ich glaube, dass er heute nicht ___. (kommen)", "kommt", "dass → fiil sonda."),
        fill("Ich finde ___ nicht gut, dass du so viel arbeitest.", "es", "Ich finde es … , dass."),
        fill("Ich verstehe mich gut ___ ihm.", "mit", "sich verstehen mit."),
        fill("Da hast du ___. (haklısın)", "recht", "recht haben."),
        fill("Ich finde, dass Freundschaft wichtig ___. (sein)", "ist", "dass → ist sonda."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Onun nazik olduğunu düşünüyorum.", ["Ich finde, dass er ist nett.", "Ich finde, dass er nett ist."], 1, "dass → fiil sonda."),
        ch("Onunla iyi anlaşıyorum.", ["Ich verstehe mich gut mit ihm.", "Ich verstehe gut ihn."], 0, "sich verstehen mit."),
        ch("Yeni iş arkadaşın nasıl biri?", ["Wie ist deine neue Kollegin?", "Was ist deine neue Kollegin?"], 0, "Wie ist …?"),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bugün gelmeyeceğini sanıyorum.", "Ich glaube, dass er heute nicht kommt.", "dass-cümlesinde fiil sonda.", ["Ich", "glaube,", "dass", "er", "heute", "nicht", "kommt."]),
        ord("Bu kadar çok çalışmanı doğru bulmuyorum.", "Ich finde es nicht gut, dass du so viel arbeitest.", "dass-cümlesinde fiil sonda.", ["Ich", "finde", "es", "nicht gut,", "dass", "du", "so viel", "arbeitest."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Biraz sessiz ama çok dürüst.", ["Sie ist ein bisschen ruhig, aber sehr ehrlich.", "Er ist ein bisschen ruhig, aber sehr ehrlich."], "aber sırayı değiştirmez."),
        trn("Dostluğun çok önemli olduğunu düşünüyorum.", ["Ich finde, dass Freundschaft sehr wichtig ist.", "Ich glaube, dass Freundschaft sehr wichtig ist."], "dass → ist sonda."),
      ),
    ]
  ),

  // ── Tema 3 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t3-s1",
    "Nereye koyuyorum?",
    "Bu durakta eşyaları bir yere koymayı anlatacaksın: lambayı kanepenin yanına koyuyorum, kitabı masaya bırakıyorum. Türkçedeki **-e / -a** (nereye?) ekinin karşılığı: yer edatı + **Akkusativ**.",
    [
      "**Wohin?** (nereye?) → **Akkusativ**",
      "Yön fiilleri: **stellen, legen, hängen** (koymak, bırakmak, asmak)",
      "Edatlar: **auf, in, an, neben, unter, hinter, vor, über, zwischen**",
      "Kısaltma: **ins** (in das)",
    ],
    [
      sec(
        "1. Wohin? → Akkusativ",
        T("Bir şeyi bir yere **hareket ettiriyorsan** (nereye?) edattan sonra **Akkusativ** gelir. Türkçedeki **-e** ekine benzer: masa**ya**, duvar**a**."),
        cmp([["Lambayı kanepenin yanına koyuyorum.", "Ich stelle die Lampe neben **das** Sofa."], ["Kitabı masaya koyuyorum.", "Ich lege das Buch auf **den** Tisch.", "der → den"], ["Resmi duvara asıyorum.", "Ich hänge das Bild an **die** Wand."]]),
        tbl(["", "der", "die", "das"], [["Wohin? (Akkusativ)", "auf **den** Tisch", "an **die** Wand", "neben **das** Sofa / **ins** Zimmer"]]),
      ),
      sec(
        "2. stellen, legen, hängen",
        T("Türkçede hep „koymak“ deriz. Almancada eşyanın **nasıl duracağına** göre fiil seçilir."),
        tbl(["Fiil", "Ne zaman?", "Örnek"], [["stellen", "dik koymak", "Ich **stelle** die Gläser in den Schrank."], ["legen", "yatay koymak", "Ich **lege** das Handy in die Tasche."], ["hängen", "asmak", "Ich **hänge** die Jacke an die Tür."]]),
        exm([["Wohin stellen wir das Sofa?", "Kanepeyi nereye koyalım?"], ["Stell bitte die Gläser in den Schrank.", "Bardakları lütfen dolaba koy.", "du emri"], ["Wir stellen den Fernseher ins Wohnzimmer.", "Televizyonu oturma odasına koyuyoruz.", "in das → ins"]]),
      ),
      sec(
        "3. Perfekt",
        exm([["Ich habe meinen Koffer unter das Bett gestellt.", "Valizimi yatağın altına koydum.", "stellen → hat gestellt"], ["Ich habe das Buch auf den Tisch gelegt.", "Kitabı masaya koydum.", "legen → hat gelegt"]]),
        tip("stellen, legen, hängen (koymak) **düzenli** fiillerdir: gestellt, gelegt, gehängt."),
      ),
    ],
    [
      grp(
        "A. Akkusativ artikelini yaz",
        undefined,
        fill("Ich lege das Buch auf ___ Tisch. (der Tisch)", "den", "Wohin? der → den."),
        fill("Ich hänge das Bild an ___ Wand. (die Wand)", "die", "die → die."),
        fill("Ich stelle die Lampe neben ___ Sofa. (das Sofa)", "das", "das → das."),
        fill("Wir stellen den Tisch ___ Wohnzimmer. (in das)", "ins", "in das → ins."),
        fill("Leg dein Handy in ___ Tasche. (die Tasche)", "die", "Akk. dişil → die."),
        fill("Ich habe den Koffer unter das Bett ___. (stellen)", "gestellt", "stellen → gestellt."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Kitabı masaya koyuyorum.", ["Ich lege das Buch auf den Tisch.", "Ich lege das Buch auf dem Tisch."], 0, "Wohin? → Akkusativ."),
        ch("Bardakları dolaba koy (dik).", ["Leg die Gläser in den Schrank.", "Stell die Gläser in den Schrank."], 1, "Dik → stellen."),
        ch("Resmi duvara asıyorum.", ["Ich hänge das Bild an die Wand.", "Ich hänge das Bild an der Wand."], 0, "Wohin? → an die Wand."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Televizyonu oturma odasına koyuyoruz.", "Wir stellen den Fernseher ins Wohnzimmer.", "Önce ne, sonra nereye.", ["Wir", "stellen", "den Fernseher", "ins Wohnzimmer."]),
        ord("Kanepeyi nereye koyalım?", "Wohin stellen wir das Sofa?", "Wohin + fiil + özne.", ["Wohin", "stellen", "wir", "das Sofa?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Lambayı kanepenin yanına koyuyorum.", ["Ich stelle die Lampe neben das Sofa."], "neben + Akk."),
        trn("Valizimi yatağın altına koydum.", ["Ich habe meinen Koffer unter das Bett gestellt.", "Ich habe meinen Koffer unters Bett gestellt."], "unter das Bett."),
      ),
    ]
  ),

  // ── Tema 3 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t3-s2",
    "Nerede duruyor?",
    "Bir önceki durakta eşyaları bir yere **koydun** (nereye? → Akkusativ). Bu durakta eşyaların **nerede durduğunu** anlatacaksın (nerede? → **Dativ**). Bu iki durak birlikte Almancanın en önemli konularından biridir: **Wechselpräpositionen**.",
    [
      "**Wo?** (nerede?) → **Dativ**",
      "Yer fiilleri: **stehen, liegen, hängen**",
      "Wohin? ↔ Wo? karşılaştırması",
      "Kısaltma: **im** (in dem), **am** (an dem)",
    ],
    [
      sec(
        "1. Wo? → Dativ",
        cmp([["Lamba kanepenin yanında duruyor.", "Die Lampe steht neben **dem** Sofa."], ["Kitap masanın üstünde.", "Das Buch liegt auf **dem** Tisch."], ["Resim duvarda asılı.", "Das Bild hängt an **der** Wand."]]),
        tbl(["", "der", "die", "das", "çoğul"], [["Wo? (Dativ)", "auf **dem** Tisch", "an **der** Wand", "neben **dem** Sofa / **im** Zimmer", "in **den** Regal**en**"]]),
      ),
      sec(
        "2. Wohin? ↔ Wo?",
        T("Hareket varsa (koymak) → **Akkusativ**, sonuç / durum varsa (durmak) → **Dativ**. Fiil çiftleri de farklıdır: koyma fiilleri düzenli, durma fiilleri düzensiz."),
        tbl(["Wohin? (Akkusativ)", "Wo? (Dativ)"], [["Ich **stelle** die Lampe neben **das** Sofa.", "Die Lampe **steht** neben **dem** Sofa."], ["Ich **lege** das Buch auf **den** Tisch.", "Das Buch **liegt** auf **dem** Tisch."], ["Ich **hänge** das Bild an **die** Wand.", "Das Bild **hängt** an **der** Wand."]]),
        tip("Türkçedeki ekleri hatırla: masa**ya** (-e) → Akkusativ, masa**da** (-de) → Dativ."),
      ),
      sec(
        "3. Örnekler",
        exm([["Wo ist meine Brille? Liegt sie auf dem Tisch?", "Gözlüğüm nerede? Masanın üstünde mi?"], ["Das Auto steht in der Garage.", "Araba garajda."], ["Meine Wohnung liegt neben einem Park.", "Dairem bir parkın yanında.", "einem = Dativ"], ["Die Kinder spielen im Garten.", "Çocuklar bahçede oynuyor.", "im = in dem"], ["Die Bücher stehen jetzt im Regal.", "Kitaplar şimdi rafta."]]),
      ),
    ],
    [
      grp(
        "A. Dativ artikelini yaz",
        undefined,
        fill("Das Buch liegt auf ___ Tisch. (der Tisch)", "dem", "Wo? der → dem."),
        fill("Das Bild hängt an ___ Wand. (die Wand)", "der", "Wo? die → der."),
        fill("Das Auto steht in ___ Garage. (die Garage)", "der", "die → der."),
        fill("Die Kinder spielen ___ Garten. (in dem)", "im", "in dem → im."),
        fill("Meine Wohnung liegt neben ___ Park. (ein Park)", "einem", "ein → einem."),
        fill("Die Lampe ___ neben dem Sofa. (dik durmak)", "steht", "stehen."),
      ),
      grp(
        "B. Wo mu, wohin mi?",
        undefined,
        ch("Ich lege das Buch auf ___ Tisch.", ["den", "dem"], 0, "legen = hareket → Akk."),
        ch("Das Buch liegt auf ___ Tisch.", ["den", "dem"], 1, "liegen = durum → Dativ."),
        ch("Gözlüğün masada.", ["Deine Brille liegt auf dem Tisch.", "Deine Brille legt auf dem Tisch."], 0, "Durum → liegen."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Dairem bir parkın yanında.", "Meine Wohnung liegt neben einem Park.", "liegen + neben + Dativ.", ["Meine Wohnung", "liegt", "neben", "einem Park."]),
        ord("Kitaplar şimdi rafta.", "Die Bücher stehen jetzt im Regal.", "Özne + fiil + zaman + yer.", ["Die Bücher", "stehen", "jetzt", "im Regal."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Çocuklar bahçede oynuyor.", ["Die Kinder spielen im Garten."], "im = in dem."),
        trn("Araba garajda.", ["Das Auto steht in der Garage.", "Das Auto ist in der Garage."], "in der Garage."),
      ),
    ]
  ),

  // ── Tema 3 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t3-s3",
    "Taşınma ve komşular",
    "Bu durakta taşınmayı, ev bakmayı ve yeni komşularınla tanışmayı anlatacaksın. Yeni yapı: dolaylı evet / hayır sorusu için **ob** (…ıp …madığını).",
    [
      "**umziehen**: Wir ziehen um. / Wir sind umgezogen.",
      "Dolaylı soru: **Ich möchte wissen, ob …**",
      "Ev bakmak: **besichtigen, Miete, inklusive**",
      "Komşuluk ve ev kuralları: **Hausordnung**",
    ],
    [
      sec(
        "1. umziehen",
        tbl(["Zaman", "Örnek"], [["Präsens", "Wir **ziehen** nächsten Monat **um**."], ["Perfekt", "Wir **sind** letztes Jahr **umgezogen**."], ["Modal ile", "Wir wollen bald **umziehen**."]]),
        tip("**der Umzug** = taşınma: Kannst du uns **beim Umzug** helfen? (bei + dem = beim)"),
      ),
      sec(
        "2. ob: …ıp …madığını",
        T("Türkçede „Dairenin hâlâ boş **olup olmadığını** öğrenmek istiyorum“ deriz. Almancada evet / hayır sorusu bir cümlenin içine girince **ob** kullanılır ve **fiil sona** gider."),
        cmp([["Daire hâlâ boş mu?", "**Ist** die Wohnung noch frei?", "düz soru"], ["Dairenin hâlâ boş olup olmadığını öğrenmek istiyorum.", "Ich möchte wissen, **ob** die Wohnung noch frei **ist**.", "dolaylı: ob + fiil sonda"]]),
        warn("ob ile wenn karışmasın: „…ıp …madığını“ → **ob**, „eğer“ → **wenn**."),
      ),
      sec(
        "3. Ev bakmak ve komşular",
        exm([
          ["Sind Heizung und Strom in der Miete inklusive?", "Isınma ve elektrik kiraya dahil mi?"],
          ["Wann kann ich die Wohnung besichtigen?", "Daireyi ne zaman görebilirim?", "besichtigen = gezip görmek"],
          ["Hallo, ich bin Ihre neue Nachbarin.", "Merhaba, ben yeni komşunuzum."],
          ["Nach zehn Uhr darf die Musik nicht zu laut sein.", "Saat ondan sonra müzik çok yüksek olmamalı.", "nicht dürfen = yasak"],
          ["Meine Nachbarn sind sehr hilfsbereit.", "Komşularım çok yardımsever."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Wir ziehen nächsten Monat ___.", "um", "umziehen: um sonda."),
        fill("Wir sind letztes Jahr ___. (umziehen)", "umgezogen", "um-ge-zogen."),
        fill("Ich möchte wissen, ___ die Wohnung noch frei ist.", "ob", "…ıp …madığını → ob."),
        fill("Ich möchte wissen, ob die Miete hoch ___. (sein)", "ist", "ob → fiil sonda."),
        fill("Kannst du uns ___ Umzug helfen? (bei dem)", "beim", "bei dem → beim."),
        fill("Wann kann ich die Wohnung ___? (gezip görmek)", "besichtigen", "besichtigen."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Dairenin hâlâ boş olup olmadığını…", ["…, ob die Wohnung noch frei ist.", "…, ob ist die Wohnung noch frei."], 0, "ob → fiil sonda."),
        ch("Taşındık.", ["Wir haben umgezogen.", "Wir sind umgezogen."], 1, "Yer değiştirme → sein."),
        ch("Saat ondan sonra müzik yüksek olmamalı.", ["Nach zehn Uhr darf die Musik nicht zu laut sein.", "Nach zehn Uhr die Musik darf nicht zu laut sein."], 0, "Zaman başta → fiil 2."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Dairenin hâlâ boş olup olmadığını öğrenmek istiyorum.", "Ich möchte wissen, ob die Wohnung noch frei ist.", "ob-cümlesinde fiil sonda.", ["Ich", "möchte", "wissen,", "ob", "die Wohnung", "noch", "frei", "ist."]),
        ord("Taşınmada bize yardım edebilir misin?", "Kannst du uns beim Umzug helfen?", "Modal başta, helfen sonda.", ["Kannst", "du", "uns", "beim Umzug", "helfen?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Merhaba, ben yeni komşunuzum.", ["Hallo, ich bin Ihre neue Nachbarin.", "Hallo, ich bin Ihr neuer Nachbar."], "Ihre neue Nachbarin / Ihr neuer Nachbar."),
        trn("Komşularım çok yardımsever.", ["Meine Nachbarn sind sehr hilfsbereit."], "Çoğul → sind."),
      ),
    ]
  ),

  // ── Tema 4 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t4-s1",
    "İşimi anlatıyorum",
    "Bu durakta işini anlatacaksın: ne iş yapıyorsun, çalışma saatlerin, neden seviyorsun. Sebep bildirmenin iki yolunu karşılaştıracağız: **weil** (fiil sona) ve **denn** (normal sıra).",
    [
      "Meslek: **Ich arbeite als …**",
      "Sebep: **weil** ↔ **denn**",
      "Perfekt'li weil-cümlesi: yardımcı fiil en sonda",
      "**Meine Aufgabe ist es, … zu …** ve **Das Schönste an …**",
    ],
    [
      sec(
        "1. weil ve denn",
        T("İkisi de „çünkü“ demektir. **weil** yan cümle kurar: **fiil sona** gider. **denn** ise sırayı değiştirmez: arkasından normal cümle gelir."),
        tbl(["", "Örnek"], [["weil", "Ich arbeite gern hier, **weil** meine Kollegen sehr nett **sind**."], ["denn", "Ich arbeite gern hier, **denn** meine Kollegen **sind** sehr nett."]]),
        warn("✗ …, weil meine Kollegen sind nett. → ✓ …, weil meine Kollegen nett **sind**."),
      ),
      sec(
        "2. weil + Perfekt",
        T("weil-cümlesi Perfekt ise **yardımcı fiil (habe / bin) en sona** gider, Partizip ondan hemen önce gelir."),
        cmp([["Dün geç yattığım için işe yorgun geldim.", "Ich bin müde zur Arbeit gekommen, **weil** ich gestern spät ins Bett **gegangen bin**.", "gegangen bin en sonda"]]),
      ),
      sec(
        "3. İşi anlatma kalıpları",
        exm([
          ["Ich arbeite als Krankenpfleger in einem Krankenhaus.", "Bir hastanede hemşire olarak çalışıyorum.", "als + meslek, artikel yok"],
          ["Ich arbeite vierzig Stunden pro Woche.", "Haftada kırk saat çalışıyorum."],
          ["Ich fange um sieben Uhr an und höre um vier Uhr auf.", "Saat yedide başlayıp dörtte bitiriyorum.", "anfangen / aufhören"],
          ["Meine Aufgabe ist es, Kunden zu beraten.", "Görevim müşterilere danışmanlık yapmak.", "zu + mastar sonda"],
          ["Meine Chefin ist sehr verständnisvoll.", "Şefim çok anlayışlı."],
          ["Das Schönste an meiner Arbeit ist die Arbeit mit Menschen.", "İşimin en güzel yanı insanlarla çalışmak."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich arbeite ___ Verkäuferin.", "als", "als + meslek."),
        fill("Ich arbeite gern hier, weil die Kollegen nett ___.", "sind", "weil → fiil sonda."),
        fill("Ich arbeite gern hier, ___ die Kollegen sind nett.", "denn", "Normal sıra → denn."),
        fill("Ich fange um sieben Uhr ___.", "an", "anfangen: an sonda."),
        fill("Meine Aufgabe ist es, Kunden ___ beraten.", "zu", "zu + mastar."),
        fill("Ich bin müde, weil ich spät ins Bett gegangen ___.", "bin", "Yardımcı fiil en sonda."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("…çünkü meslektaşlarım nazik.", ["…, weil meine Kollegen sind nett.", "…, weil meine Kollegen nett sind."], 1, "weil → fiil sonda."),
        ch("…çünkü meslektaşlarım nazik. (denn)", ["…, denn meine Kollegen sind nett.", "…, denn meine Kollegen nett sind."], 0, "denn → normal sıra."),
        ch("Dördte bitiriyorum.", ["Ich höre um vier Uhr auf.", "Ich aufhöre um vier Uhr."], 0, "auf sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Meslektaşlarım çok nazik olduğu için burada seve seve çalışıyorum.", "Ich arbeite gern hier, weil meine Kollegen sehr nett sind.", "weil-cümlesinde fiil sonda.", ["Ich", "arbeite", "gern", "hier,", "weil", "meine Kollegen", "sehr nett", "sind."]),
        ord("Görevim müşterilere danışmanlık yapmak.", "Meine Aufgabe ist es, Kunden zu beraten.", "zu + mastar en sonda.", ["Meine Aufgabe", "ist", "es,", "Kunden", "zu", "beraten."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Haftada kırk saat çalışıyorum.", ["Ich arbeite vierzig Stunden pro Woche.", "Ich arbeite 40 Stunden pro Woche."], "pro Woche."),
        trn("Şefim çok anlayışlı.", ["Meine Chefin ist sehr verständnisvoll.", "Mein Chef ist sehr verständnisvoll."], "verständnisvoll."),
      ),
    ]
  ),

  // ── Tema 4 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t4-s2",
    "İş arıyorum",
    "Bu durakta iş aramayı ve kısa bir başvuru yapmayı öğreneceksin. Önemli kalıplar: **sich bewerben um** (başvurmak) ve **Erfahrung haben in** (deneyimi olmak).",
    [
      "**sich bewerben um / bei**",
      "Deneyim: **Ich habe … Jahre Erfahrung im / in der …**",
      "**dass** ile kendini anlatmak",
      "Başvuru ve görüşme cümleleri",
    ],
    [
      sec(
        "1. sich bewerben",
        T("„Bir işe **başvurmak**“ Almancada dönüşlü bir fiildir: **sich bewerben**. Pozisyon **um** ile, firma **bei** ile söylenir."),
        tbl(["Şahıs", "sich bewerben"], [["ich", "bewerbe mich"], ["du", "bewirbst dich"], ["er / sie", "bewirbt sich"], ["wir / Sie", "bewerben uns / sich"]]),
        exm([["Ich möchte mich um diese Stelle bewerben.", "Bu pozisyona başvurmak istiyorum.", "um + Akk."], ["Ich bewerbe mich bei Ihrer Firma.", "Firmanıza başvuruyorum.", "bei + Dativ"], ["Ich suche eine neue Stelle.", "Yeni bir iş arıyorum.", "die Stelle = pozisyon, iş"]]),
      ),
      sec(
        "2. Deneyim ve beceri",
        exm([
          ["Ich habe fünf Jahre Erfahrung im Verkauf.", "Satışta beş yıllık deneyimim var.", "im = in dem"],
          ["Ich habe Ihre Anzeige im Internet gelesen.", "İlanınızı internette okudum."],
          ["Ich denke, dass ich gut Deutsch und Englisch spreche.", "İyi Almanca ve İngilizce konuştuğumu düşünüyorum.", "dass → fiil sonda"],
          ["Ich habe einen Führerschein.", "Ehliyetim var."],
        ]),
      ),
      sec(
        "3. Görüşme",
        exm([["Wann können Sie anfangen?", "Ne zaman başlayabilirsiniz?"], ["Ich kann ab dem ersten März anfangen.", "Bir Mart'tan itibaren başlayabilirim.", "ab = …den itibaren"], ["Ich freue mich auf Ihre Antwort.", "Cevabınızı bekliyorum.", "sich freuen auf"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich möchte mich ___ diese Stelle bewerben.", "um", "sich bewerben um."),
        fill("Ich ___ mich bei Ihrer Firma. (bewerben)", "bewerbe", "ich bewerbe mich."),
        fill("Ich habe drei Jahre ___ im Verkauf. (deneyim)", "Erfahrung", "die Erfahrung."),
        fill("Ich denke, dass ich gut Englisch ___. (sprechen)", "spreche", "dass → fiil sonda."),
        fill("Wann können Sie ___? (başlamak)", "anfangen", "anfangen."),
        fill("Ich freue mich ___ Ihre Antwort.", "auf", "sich freuen auf."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bu pozisyona başvurmak istiyorum.", ["Ich möchte diese Stelle bewerben.", "Ich möchte mich um diese Stelle bewerben."], 1, "sich bewerben um."),
        ch("İyi Almanca konuştuğumu düşünüyorum.", ["Ich denke, dass ich spreche gut Deutsch.", "Ich denke, dass ich gut Deutsch spreche."], 1, "dass → fiil sonda."),
        ch("Satışta deneyimim var.", ["Ich habe Erfahrung im Verkauf.", "Ich habe Erfahrung mit dem Verkauf machen."], 0, "Erfahrung im …"),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("İlanınızı internette okudum.", "Ich habe Ihre Anzeige im Internet gelesen.", "Partizip sonda.", ["Ich", "habe", "Ihre Anzeige", "im Internet", "gelesen."]),
        ord("Bu pozisyona başvurmak istiyorum.", "Ich möchte mich um diese Stelle bewerben.", "möchte 2., bewerben sonda.", ["Ich", "möchte", "mich", "um diese Stelle", "bewerben."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Yeni bir iş arıyorum.", ["Ich suche eine neue Stelle.", "Ich suche eine neue Arbeit."], "suchen + Akk."),
        trn("Ne zaman başlayabilirsiniz?", ["Wann können Sie anfangen?"], "können + anfangen."),
      ),
    ]
  ),

  // ── Tema 4 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t4-s3",
    "İş yerinde iletişim",
    "Bu durakta iş yerinde kibarca rica etmeyi, birine haber vermeyi, izin istemeyi ve hasta olduğunu bildirmeyi öğreneceksin. Kibar rica için **Konjunktiv II** kullanılır: **Könnten Sie …?**",
    [
      "Kibar rica: **Könnten Sie …? / Würden Sie bitte …?**",
      "Haber vermek: **Bescheid sagen**",
      "Ayrılabilen fiiller: **anfangen, freinehmen**",
      "Görev ve süre: **bis Freitag erledigen**",
    ],
    [
      sec(
        "1. Kibarlık dereceleri",
        T("Türkçede „Yardım eder misiniz?“ yerine „Yardım **edebilir miydiniz**?“ daha kibardır. Almancada da **kann** yerine **könnte** (Konjunktiv II) daha kibar duyulur."),
        tbl(["Kibarlık", "Örnek"], [["normal", "**Können** Sie mir helfen?"], ["kibar", "**Könnten** Sie mir helfen?"], ["çok kibar", "**Könnten** Sie mir **bitte** dabei helfen?"], ["alternatif", "**Würden** Sie mir bitte helfen?"]]),
        exm([["Könnten Sie mir dabei helfen?", "Bana bu konuda yardım edebilir misiniz?", "dabei = bu konuda"], ["Kann ich bitte mit Frau Meier sprechen?", "Bayan Meier'la görüşebilir miyim lütfen?", "sprechen mit"]]),
      ),
      sec(
        "2. Haber vermek ve izin",
        exm([
          ["Sagst du mir bitte Bescheid?", "Bana haber verir misin lütfen?", "Bescheid sagen"],
          ["Sie ist leider gerade in einer Besprechung.", "Kendisi maalesef şu an toplantıda."],
          ["Wann fängt die Besprechung an?", "Toplantı ne zaman başlıyor?", "anfangen"],
          ["Ich möchte morgen freinehmen.", "Yarın izin almak istiyorum.", "freinehmen = izin almak"],
        ]),
      ),
      sec(
        "3. Hastalık ve görevler",
        exm([["Ich bin heute krank und kann leider nicht kommen.", "Bugün hastayım ve maalesef gelemiyorum.", "und sırayı değiştirmez"], ["Ich muss diese Aufgabe bis Freitag erledigen.", "Bu görevi cumaya kadar bitirmem gerekiyor.", "bis = …e kadar"]]),
        tip("**erledigen** = (bir işi) halletmek, bitirmek. İş yerinde çok sık kullanılır."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("___ Sie mir bitte helfen? (kibar)", "Könnten", "Kibar → Könnten."),
        fill("Sagst du mir bitte ___? (haber)", "Bescheid", "Bescheid sagen."),
        fill("Wann fängt die Besprechung ___?", "an", "anfangen: an sonda."),
        fill("Ich möchte morgen ___. (izin almak)", "freinehmen", "freinehmen."),
        fill("Ich muss die Aufgabe ___ Freitag erledigen.", "bis", "…e kadar → bis."),
        fill("Kann ich bitte ___ Frau Meier sprechen?", "mit", "sprechen mit."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("En kibar olanı seç.", ["Hilf mir!", "Können Sie mir helfen?", "Könnten Sie mir bitte helfen?"], 2, "Könnten + bitte."),
        ch("Toplantı ne zaman başlıyor?", ["Wann fängt die Besprechung an?", "Wann anfängt die Besprechung?"], 0, "an sonda."),
        ch("Bugün hastayım ve gelemiyorum.", ["Ich bin krank und kann heute nicht kommen.", "Ich bin krank und heute kann nicht kommen."], 0, "und sırayı değiştirmez."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bu görevi cumaya kadar bitirmem gerekiyor.", "Ich muss diese Aufgabe bis Freitag erledigen.", "muss 2., erledigen sonda.", ["Ich", "muss", "diese Aufgabe", "bis Freitag", "erledigen."]),
        ord("Kendisi maalesef şu an toplantıda.", "Sie ist leider gerade in einer Besprechung.", "Özne + fiil + leider + gerade + yer.", ["Sie", "ist", "leider", "gerade", "in einer Besprechung."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bana bu konuda yardım edebilir misiniz?", ["Könnten Sie mir dabei helfen?", "Können Sie mir dabei helfen?"], "Könnten Sie …?"),
        trn("Yarın izin almak istiyorum.", ["Ich möchte morgen freinehmen.", "Ich möchte morgen frei nehmen."], "freinehmen."),
      ),
    ]
  ),
];
