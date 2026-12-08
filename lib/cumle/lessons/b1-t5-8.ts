import type { CumleLesson } from "./types";
import { T, tip, warn, tbl, cmp, exm, sec, fill, ch, ord, trn, grp, lesson, ORDER_HINT } from "./h";

// B1 Tema 5–8 çalışma sayfaları
export const B1_LESSONS_T5_8: CumleLesson[] = [
  // ── Tema 5 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t5-s1",
    "zu + mastar",
    "Türkçede „her gün Almanca **öğrenmeye** çalışıyorum“, „ödevimi **yapmayı** unuttum“ deriz. Almancada bu „-meye, -mayı, -mak“ eklerinin karşılığı **zu + mastar**'dır ve cümlenin **sonuna** gider. Bu durakta bu yapıyı ve **statt / ohne … zu** kalıplarını öğreneceksin.",
    [
      "**zu + mastar** hangi fiil ve kalıplardan sonra gelir",
      "Ayrılan fiillerde **zu** ortaya girer: an**zu**fangen",
      "**statt … zu** (…acağına) ve **ohne … zu** (…madan)",
      "**vorhaben, versuchen, vergessen, froh sein**",
    ],
    [
      sec(
        "1. Türkçe ile karşılaştırma",
        T("zu + mastar, Türkçedeki **-mak / -meyi / -meye** eklerinin işini görür. Asıl fiil çekilir, zu + mastar virgülden sonra en sona gider."),
        cmp([
          ["Her gün Almanca haber **dinlemeye** çalışıyorum.", "Ich versuche, jeden Tag deutsche Nachrichten **zu hören**."],
          ["Ödevimi **yapmayı** unuttum.", "Ich habe vergessen, meine Hausaufgaben **zu machen**."],
          ["Her gün biraz Almanca **öğrenmek** önemli.", "Es ist wichtig, jeden Tag ein bisschen Deutsch **zu lernen**."],
        ]),
      ),
      sec(
        "2. Hangi kelimelerden sonra?",
        tbl(
          ["Grup", "Örnekler"],
          [
            ["Fiiller", "versuchen, vergessen, vorhaben, anfangen, aufhören, empfehlen, bitten, hoffen"],
            ["Es ist + sıfat", "Es ist wichtig / schwer / leicht / nie zu spät, … zu"],
            ["sıfat + sein", "froh sein, bereit sein, … zu"],
            ["isim + haben", "Lust haben, Zeit haben, die Möglichkeit haben, … zu"],
          ]
        ),
        warn("Modal fiillerden (können, müssen, wollen…) sonra **zu kullanılmaz**: ✗ Ich kann zu schwimmen → ✓ Ich kann schwimmen."),
      ),
      sec(
        "3. Ayrılan fiillerde zu",
        T("anfangen, aufstehen, einkaufen gibi fiillerde **zu** ön ek ile kök arasına girer ve tek kelime yazılır."),
        tbl(["Mastar", "zu + mastar"], [["anfangen", "an**zu**fangen"], ["aufstehen", "auf**zu**stehen"], ["einkaufen", "ein**zu**kaufen"], ["fernsehen", "fern**zu**sehen"]]),
        exm([["Ich habe vor, nächsten Monat einen B1-Kurs anzufangen.", "Gelecek ay bir B1 kursuna başlamayı planlıyorum.", "vorhaben = planlamak"]]),
      ),
      sec(
        "4. statt … zu ve ohne … zu",
        cmp([
          ["Ders çalışacağıma televizyon izledim.", "**Statt zu lernen**, habe ich ferngesehen.", "statt … zu = …acağına"],
          ["Metni sözlük kullanmadan anladım.", "Ich habe den Text verstanden, **ohne** ein Wörterbuch **zu benutzen**.", "ohne … zu = …madan"],
        ]),
        tip("Türkçedeki „-madan“ olumsuz ek taşır ama Almancada **nicht eklenmez**: ✗ ohne nicht zu benutzen."),
        exm([["Ich bin froh, die Möglichkeit zu haben, diesen Kurs zu besuchen.", "Bu kursa katılma imkânım olduğu için mutluyum.", "iki zu-cümlesi art arda"]]),
      ),
    ],
    [
      grp(
        "A. zu + mastar yaz",
        "Parantezdeki fiili zu ile yaz.",
        fill("Ich versuche, mehr Deutsch ___. (sprechen)", "zu sprechen", "versuchen, … zu + mastar."),
        fill("Ich habe vor, früher ___. (aufstehen)", "aufzustehen", "Ayrılan fiil: auf-zu-stehen."),
        fill("Es ist nie zu spät, eine Sprache ___. (lernen)", "zu lernen", "Es ist nie zu spät, … zu."),
        fill("Hast du Lust, heute Abend ___? (einkaufen)", "einzukaufen", "ein-zu-kaufen."),
        fill("Er ist gegangen, ___ sich zu verabschieden.", "ohne", "…madan → ohne … zu."),
        fill("___ zu arbeiten, hat er den ganzen Tag gespielt.", "Statt", "…acağına → statt … zu."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Ich kann gut ___.", ["schwimmen", "zu schwimmen"], 0, "Modal fiilden sonra zu yok."),
        ch("Ich habe vergessen, ___.", ["die Tür abzuschließen", "die Tür zu abschließen", "abschließe die Tür"], 0, "Ayrılan fiil: ab-zu-schließen."),
        ch("Metni sözlük kullanmadan anladım.", ["… ohne ein Wörterbuch nicht zu benutzen.", "… ohne ein Wörterbuch zu benutzen."], 1, "ohne … zu, nicht eklenmez."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Her gün biraz Almanca öğrenmek önemli.", "Es ist wichtig, jeden Tag ein bisschen Deutsch zu lernen.", "zu + mastar en sonda.", ["Es ist", "wichtig,", "jeden Tag", "ein bisschen", "Deutsch", "zu", "lernen."]),
        ord("Ders çalışacağıma televizyon izledim.", "Statt zu lernen, habe ich ferngesehen.", "statt zu … başta, ana cümle fiille başlar.", ["Statt", "zu", "lernen,", "habe", "ich", "ferngesehen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Gelecek ay bir B1 kursuna başlamayı planlıyorum.", ["Ich habe vor, nächsten Monat einen B1-Kurs anzufangen.", "Ich habe vor, im nächsten Monat einen B1-Kurs anzufangen."], "vorhaben, … anzufangen."),
        trn("Ödevimi yapmayı unuttum.", ["Ich habe vergessen, meine Hausaufgaben zu machen.", "Ich habe vergessen, die Hausaufgaben zu machen."], "vergessen, … zu machen."),
      ),
    ]
  ),

  // ── Tema 5 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t5-s2",
    "Okul ve eğitim sistemi",
    "Bu durakta eğitim sistemini anlatırken iki parçalı bağlaçları kullanacaksın: **hem … hem de, ne … ne de, sadece … değil … de, ya … ya da**. Ayrıca diplomaların tanınmasını ve okul anılarını anlatmayı öğreneceksin.",
    [
      "**sowohl … als auch** (hem … hem de)",
      "**weder … noch** (ne … ne de)",
      "**nicht nur … sondern auch** (sadece … değil, … de)",
      "**entweder … oder** (ya … ya da)",
      "**Ich möchte, dass …** ve Passiv: **anerkannt wird**",
    ],
    [
      sec(
        "1. İki parçalı bağlaçlar",
        T("Bu bağlaçlar Türkçedekilerle neredeyse birebir aynı çalışır. İki şeyi birbirine bağlarlar; kelime sırasını genellikle değiştirmezler."),
        tbl(
          ["Almanca", "Türkçe", "Örnek"],
          [
            ["sowohl … als auch", "hem … hem de", "Ich spreche **sowohl** Englisch **als auch** Deutsch."],
            ["weder … noch", "ne … ne de", "Ich habe **weder** Zeit **noch** Geld."],
            ["nicht nur … sondern auch", "sadece … değil, … de", "Die Schule vermittelt **nicht nur** Wissen, **sondern auch** Werte."],
            ["entweder … oder", "ya … ya da", "Ich mache **entweder** einen Abendkurs **oder** einen Onlinekurs."],
          ]
        ),
        warn("**weder … noch** zaten olumsuzdur, ayrıca nicht / kein kullanılmaz: ✗ Ich habe weder **keine** Zeit … → ✓ Ich habe weder Zeit noch Geld."),
        tip("entweder cümlenin başına gelirse fiil hemen arkasından gelir: **Entweder mache** ich einen Abendkurs **oder** einen Onlinekurs."),
      ),
      sec(
        "2. Eğitim sistemi",
        exm([
          ["In Deutschland kommen die Kinder mit sechs Jahren in die Schule.", "Almanya'da çocuklar altı yaşında okula başlar.", "in die Schule kommen"],
          ["In der Schule war Mathe mein Lieblingsfach.", "Okulda matematik en sevdiğim dersti.", "Lieblingsfach"],
          ["Meiner Meinung nach sollten Schulen mehr praktisches Wissen vermitteln.", "Bence okullar daha çok pratik bilgi vermeli.", "vermitteln = aktarmak"],
        ]),
        tbl(["Almanca", "Türkçe"], [["die Grundschule", "ilkokul"], ["das Gymnasium", "lise (üniversiteye hazırlayan)"], ["die Ausbildung", "mesleki eğitim, çıraklık"], ["das Studium", "üniversite eğitimi"], ["das Zeugnis", "karne, diploma belgesi"]]),
      ),
      sec(
        "3. Ich möchte, dass … + Passiv",
        T("Bir şeyin **başkası tarafından** yapılmasını istiyorsan **Ich möchte, dass …** kullanılır. Diploma tanınması gibi işlerde yapan kişi önemli olmadığı için Passiv gelir."),
        cmp([["Diplomamın burada tanınmasını istiyorum.", "Ich möchte, dass mein Diplom hier **anerkannt wird**.", "dass + Passiv, fiil sonda"]]),
      ),
    ],
    [
      grp(
        "A. Bağlacın eksik parçasını yaz",
        undefined,
        fill("Ich spreche sowohl Türkisch ___ auch Deutsch.", "als", "sowohl … als auch."),
        fill("Er hat weder ein Auto ___ ein Fahrrad.", "noch", "weder … noch."),
        fill("Sie ist nicht nur nett, ___ auch sehr klug.", "sondern", "nicht nur … sondern auch."),
        fill("Wir fahren entweder heute ___ morgen.", "oder", "entweder … oder."),
        fill("Ich möchte, ___ mein Zeugnis anerkannt wird.", "dass", "Ich möchte, dass …"),
        fill("Mein Diplom soll hier anerkannt ___.", "werden", "Modal + Partizip II + werden."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Ne vaktim ne de param var.", ["Ich habe weder keine Zeit noch kein Geld.", "Ich habe weder Zeit noch Geld."], 1, "weder … noch zaten olumsuz."),
        ch("Ya akşam kursu ya da online kurs yapacağım.", ["Entweder mache ich einen Abendkurs oder einen Onlinekurs.", "Entweder ich mache einen Abendkurs oder einen Onlinekurs."], 0, "entweder başta → fiil hemen arkasında."),
        ch("Okul sadece bilgi değil, değer de aktarır.", ["Die Schule vermittelt nicht nur Wissen, aber auch Werte.", "Die Schule vermittelt nicht nur Wissen, sondern auch Werte."], 1, "nicht nur … sondern auch."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Hem İngilizce hem de Almanca konuşuyorum.", "Ich spreche sowohl Englisch als auch Deutsch.", "sowohl … als auch iki şeyi bağlar.", ["Ich", "spreche", "sowohl", "Englisch", "als auch", "Deutsch."]),
        ord("Diplomamın burada tanınmasını istiyorum.", "Ich möchte, dass mein Diplom hier anerkannt wird.", "dass-cümlesinde fiil (wird) en sonda.", ["Ich", "möchte,", "dass", "mein Diplom", "hier", "anerkannt", "wird."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "Präteritum yerine Perfekt de doğru kabul edilir.",
        trn("Okulda matematik en sevdiğim dersti.", ["In der Schule war Mathe mein Lieblingsfach.", "Mathe war in der Schule mein Lieblingsfach."], "sein → war (Perfekt'te de genelde war kullanılır)."),
        trn("Almanya'da çocuklar altı yaşında okula başlar.", ["In Deutschland kommen die Kinder mit sechs Jahren in die Schule.", "In Deutschland kommen Kinder mit sechs Jahren in die Schule."], "mit … Jahren; in die Schule kommen."),
      ),
    ]
  ),

  // ── Tema 5 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t5-s3",
    "Öğrenme yöntemleri",
    "Bu durakta nasıl öğrendiğini anlatacak, birine tavsiye verecek ve hedefini söyleyeceksin. En önemli yapılar yöntem bildiren **indem** (…arak) ve **dadurch, dass** (…mesi sayesinde).",
    [
      "**indem** = …arak, …erek (yöntem)",
      "**dadurch, dass** = …mesi sayesinde",
      "**am besten / am meisten** (en iyi / en çok)",
      "Tavsiye ve hedef: **Ich empfehle dir, … zu …** / **Mein Ziel ist es, … zu …**",
      "Pişmanlık dileği: **Hätte ich doch …!**",
    ],
    [
      sec(
        "1. indem: …arak",
        T("Türkçede yöntemi **-arak / -erek** ile anlatırız: „Kelimeleri **yazarak** öğreniyorum.“ Almancada **indem** bir yan cümle kurar ve fiil sona gider."),
        cmp([["En iyi konuşarak öğreniyorum.", "Ich lerne am besten, **indem** ich **spreche**."], ["Kelimeleri yazarak öğreniyorum.", "Ich lerne Wörter, **indem** ich sie **aufschreibe**.", "ayrılan fiil birleşik"]]),
        warn("indem ile wenn karışmasın: „…dığında / …ken“ → **wenn**: Ich lerne am besten, **wenn** es ruhig ist. (Sessiz olduğunda.)"),
      ),
      sec(
        "2. dadurch, dass: …mesi sayesinde",
        T("Sonucu ve sebebini birlikte anlatır. dass-kısmında fiil sona gider, ana cümle fiille başlar."),
        exm([["Dadurch, dass ich jeden Tag geübt habe, habe ich schnell Fortschritte gemacht.", "Her gün çalışmam sayesinde hızla ilerledim.", "Fortschritte machen = ilerlemek"]]),
        tip("Kısa yol: **Durch** + isim. Durch tägliches Üben habe ich Fortschritte gemacht."),
      ),
      sec(
        "3. am besten / am meisten",
        tbl(["Sıfat", "Üstünlük (en …)"], [["gut", "**am besten**"], ["viel", "**am meisten**"], ["gern", "**am liebsten**"], ["schnell", "am schnellsten"]]),
        exm([["Am meisten hilft mir ein Tandempartner.", "Bana en çok bir tandem partneri yardımcı oluyor."], ["Am liebsten lerne ich mit Musik.", "En çok müzikle öğrenmeyi seviyorum."]]),
      ),
      sec(
        "4. Tavsiye, hedef ve pişmanlık",
        exm([
          ["Ich empfehle dir, einen Sprachkurs zu besuchen.", "Bir dil kursuna gitmeni tavsiye ederim.", "empfehlen, … zu"],
          ["Ich habe Schwierigkeiten, die Grammatikregeln zu verstehen.", "Gramer kurallarını anlamakta zorlanıyorum.", "Schwierigkeiten haben, … zu"],
          ["Mein Ziel ist es, dieses Jahr die B1-Prüfung zu bestehen.", "Hedefim bu yıl B1 sınavını geçmek."],
          ["Hätte ich doch früher angefangen!", "Keşke daha erken başlasaydım!", "Hätte … doch = keşke"],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich lerne neue Wörter, ___ ich sie laut wiederhole.", "indem", "…arak → indem."),
        fill("Ich lerne am besten, ___ es ruhig ist.", "wenn", "…dığında → wenn."),
        fill("___, dass ich viel lese, kenne ich viele Wörter.", "Dadurch", "…mesi sayesinde → Dadurch, dass."),
        fill("Am ___ hilft mir Fernsehen. (viel)", "meisten", "viel → am meisten."),
        fill("Ich empfehle dir, jeden Tag zu üben. Mein Ziel ist es, die Prüfung ___ bestehen.", "zu", "Mein Ziel ist es, … zu."),
        fill("___ ich doch mehr gelernt!", "Hätte", "Keşke → Hätte ich doch …"),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Konuşarak öğreniyorum.", ["Ich lerne, indem ich spreche.", "Ich lerne, indem spreche ich."], 0, "indem → fiil sonda."),
        ch("Bana en çok bir tandem partneri yardımcı oluyor.", ["Am meisten mir hilft ein Tandempartner.", "Am meisten hilft mir ein Tandempartner."], 1, "Am meisten başta → fiil 2. sırada."),
        ch("Keşke daha erken başlasaydım!", ["Hätte ich doch früher angefangen!", "Hatte ich doch früher angefangen!"], 0, "Konjunktiv II: hätte (noktalı)."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("En iyi konuşarak öğreniyorum.", "Ich lerne am besten, indem ich spreche.", "indem-cümlesinde fiil sonda.", ["Ich", "lerne", "am besten,", "indem", "ich", "spreche."]),
        ord("Hedefim bu yıl B1 sınavını geçmek.", "Mein Ziel ist es, dieses Jahr die B1-Prüfung zu bestehen.", "zu + mastar en sonda.", ["Mein Ziel", "ist", "es,", "dieses Jahr", "die B1-Prüfung", "zu", "bestehen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Gramer kurallarını anlamakta zorlanıyorum.", ["Ich habe Schwierigkeiten, die Grammatikregeln zu verstehen.", "Ich habe Probleme, die Grammatikregeln zu verstehen."], "Schwierigkeiten haben, … zu."),
        trn("Bir dil kursuna gitmeni tavsiye ederim.", ["Ich empfehle dir, einen Sprachkurs zu besuchen.", "Ich empfehle dir, einen Sprachkurs zu machen."], "empfehlen, … zu."),
      ),
    ]
  ),

  // ── Tema 6 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t6-s1",
    "Sağlıklı yaşam",
    "Bu durakta beslenme ve spor alışkanlıklarını anlatacaksın. Sağlık konusunda Almancada edatlı kalıplar çok kullanılır: **auf etwas achten** (dikkat etmek), **Wert legen auf** (önem vermek).",
    [
      "**achten auf, Wert legen auf** ve **Worauf? – darauf, dass …**",
      "**so … wie möglich** (mümkün olduğunca …)",
      "**um … zu** ile amaç ve sıklık: dreimal pro Woche",
      "**Je … desto** ile karşılaştırma",
    ],
    [
      sec(
        "1. achten auf / Wert legen auf",
        T("İkisi de **auf + Akkusativ** alır. Bir cümleye bağlanınca **darauf, dass …** olur."),
        cmp([
          ["Sağlıklı beslenmeye dikkat ediyorum.", "Ich achte **auf** eine gesunde Ernährung."],
          ["Taze ürünlere önem veriyorum.", "Ich lege Wert **auf** frische Produkte."],
          ["Yeterince uyumaya dikkat ediyorum.", "Ich achte **darauf, dass** ich genug **schlafe**.", "darauf, dass + fiil sonda"],
        ]),
        tip("Soru: **Worauf** achtest du? – Ich achte **darauf**, … "),
      ),
      sec(
        "2. so … wie möglich",
        T("Türkçedeki „mümkün olduğunca az / çok“ kalıbı: **so** + sıfat + **wie möglich**."),
        exm([["Ich versuche, so wenig Fleisch wie möglich zu essen.", "Mümkün olduğunca az et yemeye çalışıyorum."], ["Ich trinke so viel Wasser wie möglich.", "Mümkün olduğunca çok su içiyorum."]]),
      ),
      sec(
        "3. Sıklık ve amaç",
        tbl(["Almanca", "Türkçe"], [["einmal / zweimal / dreimal pro Woche", "haftada bir / iki / üç kez"], ["jeden Tag / täglich", "her gün"], ["ab und zu / manchmal", "arada bir / bazen"], ["selten / nie", "nadiren / hiç"]]),
        exm([["Ich gehe dreimal pro Woche ins Fitnessstudio.", "Haftada üç kez spor salonuna gidiyorum."], ["Um Stress abzubauen, meditiere ich.", "Stres atmak için meditasyon yapıyorum.", "um … zu önde → fiil başta"]]),
      ),
      sec(
        "4. Yargı ve karşılaştırma",
        exm([
          ["Es ist nicht immer leicht, gesund zu leben.", "Sağlıklı yaşamak her zaman kolay değil."],
          ["Fast Food ist schädlich für die Gesundheit.", "Fast food sağlığa zararlı.", "schädlich für + Akk."],
          ["Je mehr du dich bewegst, desto besser fühlst du dich.", "Ne kadar çok hareket edersen o kadar iyi hissedersin."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich achte ___ meine Gesundheit.", "auf", "achten auf."),
        fill("Ich lege großen Wert ___ Bewegung.", "auf", "Wert legen auf."),
        fill("___ achtest du beim Essen? – Auf frisches Gemüse.", "Worauf", "achten auf → Worauf?"),
        fill("Ich achte ___, dass ich genug trinke.", "darauf", "darauf, dass …"),
        fill("Ich esse so wenig Zucker ___ möglich.", "wie", "so … wie möglich."),
        fill("Um fit ___ bleiben, gehe ich joggen.", "zu", "um … zu."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Stres atmak için meditasyon yapıyorum.", ["Um Stress abzubauen, ich meditiere.", "Um Stress abzubauen, meditiere ich."], 1, "um-cümlesi önde → fiil hemen arkasında."),
        ch("Fast food sağlığa zararlı.", ["Fast Food ist schädlich für die Gesundheit.", "Fast Food ist schädlich an der Gesundheit."], 0, "schädlich für."),
        ch("Ne kadar çok hareket edersen…", ["Je mehr du dich bewegst, desto besser du fühlst dich.", "Je mehr du dich bewegst, desto besser fühlst du dich."], 1, "desto + sıfat + fiil."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Mümkün olduğunca az et yemeye çalışıyorum.", "Ich versuche, so wenig Fleisch wie möglich zu essen.", "so … wie möglich; zu + mastar sonda.", ["Ich", "versuche,", "so wenig", "Fleisch", "wie möglich", "zu", "essen."]),
        ord("Haftada üç kez spor salonuna gidiyorum.", "Ich gehe dreimal pro Woche ins Fitnessstudio.", "Önce zaman (wann), sonra yer (wohin).", ["Ich", "gehe", "dreimal pro Woche", "ins Fitnessstudio."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Sağlıklı beslenmeye dikkat ediyorum.", ["Ich achte auf eine gesunde Ernährung.", "Ich achte auf gesunde Ernährung."], "achten auf + Akk."),
        trn("Sağlıklı yaşamak her zaman kolay değil.", ["Es ist nicht immer leicht, gesund zu leben.", "Es ist nicht immer einfach, gesund zu leben."], "Es ist … , … zu + mastar."),
      ),
    ]
  ),

  // ── Tema 6 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t6-s2",
    "Pişmanlık: …malıydım",
    "„Daha erken doktora **gitmeliydim**.“ „Bilseydim **gelirdim**.“ Bu durakta geçmişteki pişmanlıkları ve gerçekleşmemiş koşulları anlatmayı öğreneceksin. Bunun için Almancada **Konjunktiv II'nin geçmiş hâli** kullanılır.",
    [
      "**hätte … sollen** = …malıydım",
      "Gerçekleşmemiş koşul: **Wenn ich … hätte / wäre, … hätte / wäre ich …**",
      "**hätte** mı **wäre** mi?",
      "**Fast hätte ich …** (az kalsın …yordum)",
    ],
    [
      sec(
        "1. hätte … sollen: …malıydım",
        T("Türkçedeki „-malıydım / -meliydin“ kalıbı Almancada **hätte** + mastar + **sollen** ile kurulur. İki mastar art arda en sona gider."),
        cmp([
          ["Daha erken doktora gitmeliydim.", "Ich **hätte** früher zum Arzt **gehen sollen**."],
          ["Bu kadar çok çalışmamalıydın.", "Du **hättest** nicht so viel **arbeiten sollen**."],
          ["Sigarayı daha erken bırakmalıydım.", "Ich **hätte** früher mit dem Rauchen **aufhören sollen**."],
        ]),
        warn("✗ Ich hätte früher zum Arzt gegangen sollen → ✓ … **gehen sollen** (iki mastar, Partizip yok)."),
      ),
      sec(
        "2. Gerçekleşmemiş koşul",
        T("Türkçede „Bunu **bilseydim**, **gelirdim**.“ Almancada iki tarafta da **hätte / wäre + Partizip II** kullanılır. Perfekt'te haben alan fiil **hätte**, sein alan fiil **wäre** alır."),
        tbl(
          ["Perfekt", "Konjunktiv II geçmiş"],
          [["ich **habe** gewusst", "ich **hätte** gewusst"], ["ich **bin** gekommen", "ich **wäre** gekommen"], ["ich **habe** mich erkältet", "ich **hätte** mich erkältet"], ["es **ist** besser gewesen", "es **wäre** besser gewesen"]]
        ),
        exm([
          ["Wenn ich das gewusst hätte, wäre ich gekommen.", "Bunu bilseydim gelirdim."],
          ["Wenn ich eine Jacke angezogen hätte, hätte ich mich nicht erkältet.", "Mont giyseydim üşütmezdim."],
        ]),
        tip("wenn-cümlesi önde ise ana cümle fiille başlar: …, **wäre ich** gekommen."),
      ),
      sec(
        "3. Az kalsın ve geriye bakış",
        exm([
          ["Fast hätte ich den Zug verpasst.", "Az kalsın treni kaçırıyordum.", "fast + hätte"],
          ["Im Nachhinein wäre es besser gewesen, wenn ich nicht so gestresst gewesen wäre.", "Sonradan bakınca bu kadar stresli olmasaydım daha iyi olurdu."],
          ["Nächstes Mal werde ich vorsichtiger sein.", "Bir dahaki sefere daha dikkatli olacağım.", "Futur: werde … sein"],
        ]),
      ),
    ],
    [
      grp(
        "A. hätte mı, wäre mi?",
        undefined,
        fill("Wenn ich mehr Zeit gehabt ___, hätte ich dich besucht.", "hätte", "haben → hätte gehabt."),
        fill("Wenn der Bus pünktlich gekommen ___, wäre ich nicht zu spät gekommen.", "wäre", "kommen sein alır → wäre gekommen."),
        fill("Ich ___ früher ins Bett gehen sollen.", "hätte", "…malıydım → hätte … sollen."),
        fill("Wenn ich das gewusst hätte, ___ ich zu Hause geblieben.", "wäre", "bleiben → wäre geblieben."),
        fill("Du ___ nicht so viel essen sollen.", "hättest", "du → hättest."),
        fill("Fast ___ ich meinen Pass vergessen.", "hätte", "Az kalsın → fast hätte."),
      ),
      grp(
        "B. Doğru cümleyi seç",
        undefined,
        ch("Daha erken doktora gitmeliydim.", ["Ich hätte früher zum Arzt gegangen sollen.", "Ich hätte früher zum Arzt gehen sollen."], 1, "İki mastar: gehen sollen."),
        ch("Bilseydim gelirdim.", ["Wenn ich das gewusst hätte, wäre ich gekommen.", "Wenn ich das wüsste, komme ich."], 0, "Geçmiş, gerçekleşmemiş → hätte / wäre + Partizip."),
        ch("Mont giyseydim üşütmezdim.", ["…, hätte ich mich nicht erkältet.", "…, wäre ich mich nicht erkältet."], 0, "sich erkälten haben alır → hätte."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Daha erken doktora gitmeliydim.", "Ich hätte früher zum Arzt gehen sollen.", "hätte 2. sırada, iki mastar en sonda.", ["Ich", "hätte", "früher", "zum Arzt", "gehen", "sollen."]),
        ord("Bunu bilseydim gelirdim.", "Wenn ich das gewusst hätte, wäre ich gekommen.", "wenn-cümlesinde hätte sonda, ana cümle wäre ile başlar.", ["Wenn", "ich", "das", "gewusst", "hätte,", "wäre", "ich", "gekommen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bu kadar çok çalışmamalıydın.", ["Du hättest nicht so viel arbeiten sollen."], "hättest … arbeiten sollen."),
        trn("Az kalsın treni kaçırıyordum.", ["Fast hätte ich den Zug verpasst.", "Ich hätte fast den Zug verpasst."], "fast + hätte … verpasst."),
      ),
    ]
  ),

  // ── Tema 6 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t6-s3",
    "Sağlık sistemi ve randevu",
    "Bu durakta doktor randevusu, sigorta ve sevk gibi sağlık sistemiyle ilgili durumları anlatacaksın. En önemli yapı **lassen**: bir işi başkasına **yaptırmak**.",
    [
      "**lassen** + mastar = yaptırmak, ettirmek",
      "**sich / mir** ile lassen: Ich lasse mich untersuchen / Ich lasse mir … ",
      "Sağlık sistemi kelimeleri: überweisen, versichert sein, Pflicht",
      "**empfehlen, … zu** ve **sich erholen**",
    ],
    [
      sec(
        "1. lassen: yaptırmak",
        T("Türkçede „muayene **ol**mak“, „aşı **yaptır**mak“, „tamir **ettir**mek“ deriz. Almancada **lassen** çekilir, asıl fiil **mastar** olarak sona gider."),
        cmp([
          ["Kızımı aşılatmak istiyorum.", "Ich möchte meine Tochter impfen **lassen**.", "modal + mastar + lassen"],
          ["Yılda bir kez check-up yaptırıyorum.", "Ich **lasse** mich einmal im Jahr **durchchecken**.", "kendime → mich"],
          ["Dişlerimi kontrol ettiriyorum.", "Ich **lasse mir** die Zähne **kontrollieren**.", "vücudumun bir parçası → mir"],
        ]),
        tip("**mich** mi **mir** mi? İşlem doğrudan sana yapılıyorsa **mich** (Ich lasse mich untersuchen). Arkada başka bir nesne varsa (die Zähne, die Haare) **mir**."),
        tbl(["Şahıs", "lassen"], [["ich", "lasse"], ["du", "lässt"], ["er / sie / es", "lässt"], ["wir / sie / Sie", "lassen"]]),
      ),
      sec(
        "2. Sağlık sistemi",
        tbl(
          ["Almanca", "Türkçe"],
          [["der Hausarzt", "aile hekimi"], ["der Facharzt", "uzman doktor"], ["jemanden an einen Facharzt überweisen", "birini uzmana sevk etmek"], ["die Krankenversicherung", "sağlık sigortası"], ["versichert sein", "sigortalı olmak"], ["die Pflicht", "zorunluluk"], ["der Termin", "randevu"]]
        ),
        exm([
          ["Mein Hausarzt hat mich an einen Facharzt überwiesen.", "Aile hekimim beni bir uzmana sevk etti.", "an + Akk."],
          ["Die Krankenversicherung ist hier Pflicht.", "Burada sağlık sigortası zorunlu."],
          ["Ich brauche dringend einen Termin.", "Acilen bir randevuya ihtiyacım var."],
          ["Das Gesundheitssystem funktioniert anders als in der Türkei.", "Sağlık sistemi Türkiye'dekinden farklı işliyor.", "anders als = …den farklı"],
        ]),
      ),
      sec(
        "3. Tavsiye ve iyileşme",
        exm([
          ["Der Arzt hat mir empfohlen, weniger zu arbeiten.", "Doktor bana daha az çalışmamı tavsiye etti.", "jemandem empfehlen, … zu"],
          ["Nach der Operation muss ich mich zwei Wochen erholen.", "Ameliyattan sonra iki hafta dinlenmem gerekiyor.", "sich erholen"],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich ___ mich morgen untersuchen.", "lasse", "ich → lasse."),
        fill("Er ___ sich die Haare schneiden.", "lässt", "er → lässt."),
        fill("Ich lasse ___ die Zähne kontrollieren.", "mir", "Nesne var (die Zähne) → mir."),
        fill("Ich möchte mein Kind impfen ___.", "lassen", "modal + mastar + lassen."),
        fill("Der Hausarzt hat mich ___ einen Facharzt überwiesen.", "an", "überweisen an + Akk."),
        fill("Der Arzt hat mir empfohlen, mehr Sport ___ machen.", "zu", "empfehlen, … zu."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Yılda bir check-up yaptırıyorum.", ["Ich lasse mich einmal im Jahr durchchecken.", "Ich lasse mir einmal im Jahr durchchecken."], 0, "Doğrudan bana → mich."),
        ch("Dişlerimi kontrol ettiriyorum.", ["Ich lasse mich die Zähne kontrollieren.", "Ich lasse mir die Zähne kontrollieren."], 1, "Nesne var → mir."),
        ch("Sağlık sistemi Türkiye'dekinden farklı.", ["… funktioniert anders wie in der Türkei.", "… funktioniert anders als in der Türkei."], 1, "anders als."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Kızımı aşılatmak istiyorum.", "Ich möchte meine Tochter impfen lassen.", "modal 2. sırada; impfen lassen sonda.", ["Ich", "möchte", "meine Tochter", "impfen", "lassen."]),
        ord("Ameliyattan sonra iki hafta dinlenmem gerekiyor.", "Nach der Operation muss ich mich zwei Wochen erholen.", "Zaman başta → muss 2. sırada.", ["Nach der Operation", "muss", "ich", "mich", "zwei Wochen", "erholen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Aile hekimim beni bir uzmana sevk etti.", ["Mein Hausarzt hat mich an einen Facharzt überwiesen.", "Mein Hausarzt überwies mich an einen Facharzt."], "überweisen an + Akk."),
        trn("Doktor bana daha az çalışmamı tavsiye etti.", ["Der Arzt hat mir empfohlen, weniger zu arbeiten.", "Die Ärztin hat mir empfohlen, weniger zu arbeiten."], "jemandem empfehlen, … zu."),
      ),
    ]
  ),

  // ── Tema 7 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t7-s1",
    "Genitiv ve sebepler",
    "Bu durakta sebep ve karşıtlık bildiren edatları öğreneceksin: **wegen** (…den dolayı), **trotz** (…e rağmen), **während** (…sırasında), **statt** (…yerine). Yazılı dilde bu edatlar **Genitiv** ister. Ayrıca aynı anlamı veren bağlaçlarla (weil, obwohl) karşılaştıracağız.",
    [
      "**wegen, trotz, während, statt** + Genitiv",
      "Genitiv artikelleri: **des / der / des / der**",
      "Edat mı bağlaç mı? **wegen ↔ weil**, **trotz ↔ obwohl**",
      "Tabelalar: **wegen Renovierung geschlossen**",
    ],
    [
      sec(
        "1. Genitiv artikelleri",
        T("Genitiv, Türkçedeki „-in, -ın“ (ilgi hâli) ekine benzer. Eril ve nötr isimler **-s / -es** eki alır."),
        tbl(
          ["", "eril", "dişil", "nötr", "çoğul"],
          [["belirli", "**des** Wetter**s**", "**der** Fahrt", "**des** Produkt**s**", "**der** Kosten"], ["belirsiz", "**eines** Brief**es**", "**einer** Störung", "**eines** Kind**es**", "–"], ["sıfatla", "des schlecht**en** Wetters", "der lang**en** Fahrt", "des defekt**en** Produkts", "der hoh**en** Kosten"]]
        ),
        tip("Genitiv'de sıfat hep **-en** alır: wegen des schlecht**en** Wetters, trotz des stark**en** Regens."),
      ),
      sec(
        "2. Dört edat",
        tbl(
          ["Edat", "Türkçesi", "Örnek"],
          [
            ["wegen", "…den dolayı, …yüzünden", "**Wegen des** schlechten Wetters wurde der Flug gestrichen."],
            ["trotz", "…e rağmen", "**Trotz des** Regens sind wir spazieren gegangen."],
            ["während", "…sırasında, …boyunca", "**Während der** Fahrt habe ich ein Buch gelesen."],
            ["statt", "…yerine", "**Statt eines** Briefes habe ich eine E-Mail geschickt."],
          ]
        ),
        tip("Konuşmada sık sık Dativ duyarsın: wegen dem Wetter. Yazılı dilde ve sınavda **Genitiv** kullan."),
        exm([["Das Geschäft ist wegen Renovierung geschlossen.", "Dükkân tadilat nedeniyle kapalı.", "tabelada artikelsiz"]]),
      ),
      sec(
        "3. Edat mı, bağlaç mı?",
        T("Aynı anlamı iki şekilde söyleyebilirsin: edatla (+ isim) ya da bağlaçla (+ yan cümle, fiil sonda)."),
        tbl(
          ["Anlam", "Edat + isim", "Bağlaç + cümle"],
          [
            ["sebep", "**wegen** der Krankheit", "**weil** ich krank **war**"],
            ["karşıtlık", "**trotz** des hohen Preises", "**obwohl** es teuer **ist**"],
            ["aynı anda", "**während** der Fahrt", "**während** ich **fuhr**"],
          ]
        ),
        exm([["Ich konnte nicht kommen, weil ich krank war.", "Hasta olduğum için gelemedim."], ["Obwohl es teuer ist, ist die Qualität schlecht.", "Pahalı olmasına rağmen kalitesi kötü."]]),
        warn("✗ wegen ich krank war → ✓ **weil** ich krank war / **wegen** meiner Krankheit."),
      ),
    ],
    [
      grp(
        "A. Genitiv artikelini yaz",
        undefined,
        fill("Wegen ___ Streiks fährt heute kein Bus. (der Streik)", "des", "Eril Genitiv → des Streiks."),
        fill("Trotz ___ Kälte sind wir draußen geblieben. (die Kälte)", "der", "Dişil Genitiv → der."),
        fill("Während ___ Films habe ich geschlafen. (der Film)", "des", "des Films."),
        fill("Statt ___ Kuchens habe ich Obst gekauft. (ein Kuchen)", "eines", "Belirsiz eril Genitiv → eines."),
        fill("Wegen des schlecht___ Wetters bleiben wir zu Hause.", "en", "Genitiv'de sıfat -en."),
      ),
      grp(
        "B. Edat mı, bağlaç mı?",
        undefined,
        ch("___ ich krank war, konnte ich nicht kommen.", ["Wegen", "Weil"], 1, "Arkada fiilli cümle → weil."),
        ch("___ des Regens sind wir spazieren gegangen.", ["Trotz", "Obwohl"], 0, "Arkada isim (Genitiv) → trotz."),
        ch("___ es teuer ist, ist die Qualität schlecht.", ["Trotz", "Obwohl"], 1, "Arkada fiilli cümle → obwohl."),
        ch("Der Flug wurde ___ des Nebels gestrichen.", ["wegen", "weil"], 0, "İsim → wegen."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Kötü hava yüzünden uçuş iptal edildi.", "Wegen des schlechten Wetters wurde der Flug gestrichen.", "Edat grubu 1. sırada → fiil (wurde) 2. sırada.", ["Wegen", "des schlechten Wetters", "wurde", "der Flug", "gestrichen."]),
        ord("Yağmura rağmen yürüyüşe çıktık.", "Trotz des Regens sind wir spazieren gegangen.", "Trotz … 1. sırada → sind 2. sırada.", ["Trotz", "des Regens", "sind", "wir", "spazieren", "gegangen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "Präteritum yerine Perfekt de doğru kabul edilir.",
        trn("Yolculuk sırasında bir kitap okudum.", ["Während der Fahrt habe ich ein Buch gelesen.", "Während der Fahrt las ich ein Buch."], "während + Genitiv (der Fahrt)."),
        trn("Hasta olduğum için gelemedim.", ["Ich konnte nicht kommen, weil ich krank war.", "Weil ich krank war, konnte ich nicht kommen."], "weil + fiil sonda."),
      ),
    ]
  ),

  // ── Tema 7 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t7-s2",
    "Şikâyet mektubu",
    "Bu durakta bozuk bir ürün veya kötü bir hizmet için resmî bir şikâyet mektubu yazmayı öğreneceksin. B1 sınavının yazma bölümünde sık çıkan bir konudur. Önemli olan: kibar ama net olmak.",
    [
      "Şikâyet mektubunun 4 adımı",
      "Hayal kırıklığını anlatmak: **enttäuscht sein von**",
      "İstek: **Ich möchte, dass Sie …** / **Ich erwarte, dass …**",
      "Süre ve uyarı: **innerhalb von**, **sich wenden an**",
    ],
    [
      sec(
        "1. Mektubun dört adımı",
        tbl(
          ["Adım", "Ne yazılır", "Örnek"],
          [
            ["1. Ne oldu?", "Ne zaman, ne aldın", "Letzte Woche habe ich in Ihrem Geschäft eine Waschmaschine gekauft."],
            ["2. Sorun", "Ne çalışmıyor, ne denedin", "Leider funktioniert die Maschine seit dem zweiten Tag nicht mehr."],
            ["3. İstek", "Değişim, iade, tamir", "Ich möchte, dass Sie das Produkt umtauschen."],
            ["4. Süre", "Ne zamana kadar", "Bitte antworten Sie mir innerhalb von zwei Wochen."],
          ]
        ),
        tip("Mektuba **Sehr geehrte Damen und Herren,** diye başla, **Mit freundlichen Grüßen** ile bitir."),
      ),
      sec(
        "2. Duygu ve gerekçe",
        exm([
          ["Ich bin von dieser Situation sehr enttäuscht.", "Bu durumdan çok hayal kırıklığına uğradım.", "enttäuscht sein von + Dativ"],
          ["Ich habe dreimal beim Kundenservice angerufen, aber niemand hat mir geholfen.", "Müşteri hizmetlerini üç kez aradım ama kimse yardım etmedi."],
          ["Leider funktioniert die Maschine seit dem zweiten Tag nicht mehr.", "Maalesef makine ikinci günden beri çalışmıyor.", "nicht mehr = artık …mıyor"],
        ]),
      ),
      sec(
        "3. İstek kalıpları",
        tbl(
          ["Kalıp", "Türkçesi"],
          [["Ich möchte, dass Sie …", "…menizi istiyorum"], ["Ich erwarte, dass …", "…mesini bekliyorum"], ["Ich bitte Sie, … zu …", "…menizi rica ediyorum"], ["umtauschen / den Kaufpreis erstatten / reparieren", "değiştirmek / ücreti iade etmek / tamir etmek"]]
        ),
        warn("Türkçedeki „…**menizi** istiyorum“ → ✗ Ich möchte Sie umtauschen → ✓ Ich möchte, **dass Sie** das Produkt **umtauschen**."),
      ),
      sec(
        "4. Süre ve son uyarı",
        exm([
          ["Bitte antworten Sie mir innerhalb von zwei Wochen.", "Lütfen bana iki hafta içinde cevap verin.", "innerhalb von + Dativ"],
          ["Wenn das Problem nicht gelöst wird, wende ich mich an die Verbraucherzentrale.", "Sorun çözülmezse tüketici merkezine başvuracağım.", "sich wenden an + Akk."],
          ["Ich hoffe auf eine schnelle Lösung.", "Hızlı bir çözüm umuyorum.", "hoffen auf + Akk."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich bin von Ihrem Service sehr ___.", "enttäuscht", "enttäuscht sein von."),
        fill("Ich möchte, ___ Sie mir das Geld zurückgeben.", "dass", "Ich möchte, dass …"),
        fill("Bitte antworten Sie mir ___ von zehn Tagen.", "innerhalb", "innerhalb von."),
        fill("Sonst wende ich mich ___ einen Anwalt.", "an", "sich wenden an."),
        fill("Ich hoffe ___ eine schnelle Antwort.", "auf", "hoffen auf."),
        fill("Leider funktioniert das Gerät nicht ___.", "mehr", "nicht mehr = artık değil."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Ürünü değiştirmenizi istiyorum.", ["Ich möchte Sie das Produkt umtauschen.", "Ich möchte, dass Sie das Produkt umtauschen."], 1, "möchte, dass Sie …"),
        ch("Sorun çözülmezse…", ["Wenn das Problem nicht gelöst wird, …", "Wenn das Problem wird nicht gelöst, …"], 0, "wenn → fiil sonda (gelöst wird)."),
        ch("Mektubun sonu", ["Viele Grüße und tschüss", "Mit freundlichen Grüßen"], 1, "Resmî kapanış."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Geçen hafta mağazanızda bir çamaşır makinesi aldım.", "Letzte Woche habe ich in Ihrem Geschäft eine Waschmaschine gekauft.", "Zaman başta → habe 2. sırada, Partizip sonda.", ["Letzte Woche", "habe", "ich", "in Ihrem Geschäft", "eine Waschmaschine", "gekauft."]),
        ord("Bu durumdan çok hayal kırıklığına uğradım.", "Ich bin von dieser Situation sehr enttäuscht.", "enttäuscht sein von + Dativ.", ["Ich", "bin", "von dieser Situation", "sehr", "enttäuscht."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Lütfen bana iki hafta içinde cevap verin.", ["Bitte antworten Sie mir innerhalb von zwei Wochen.", "Antworten Sie mir bitte innerhalb von zwei Wochen."], "innerhalb von + Dativ."),
        trn("Hızlı bir çözüm umuyorum.", ["Ich hoffe auf eine schnelle Lösung."], "hoffen auf + Akk."),
      ),
    ]
  ),

  // ── Tema 7 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t7-s3",
    "Hizmet almak",
    "Bu durakta bir hizmet almayı anlatacaksın: arabanı tamir ettirmek, saçını kestirmek, bankadan danışmanlık almak, aboneliğini iptal etmek. Burada da en önemli fiil **lassen**: bir işi **yaptırmak**.",
    [
      "**etwas machen lassen**: Ich lasse mein Auto reparieren",
      "Modal fiille: **Ich muss mir die Haare schneiden lassen**",
      "**sich beraten lassen** (danışmanlık almak)",
      "Hizmet alırken sorular: Angebot, Reparatur, kündigen",
    ],
    [
      sec(
        "1. lassen ile yaptırmak",
        T("Kendin yapmadığın, başkasına yaptırdığın işler için **lassen** + mastar kullanılır. Türkçedeki **-dır / -t** ettirgen eki gibidir: kes**tir**mek, tamir et**tir**mek."),
        cmp([
          ["Arabamı tamir ettiriyorum.", "Ich **lasse** mein Auto **reparieren**."],
          ["Arabamı tamir ediyorum.", "Ich **repariere** mein Auto.", "kendim yapıyorum"],
          ["Saçımı kestirmem gerekiyor.", "Ich muss mir die Haare **schneiden lassen**.", "modal + mastar + lassen"],
          ["Bankada danışmanlık almak istiyorum.", "Ich möchte mich bei der Bank **beraten lassen**."],
        ]),
        warn("Perfekt'te lassen'in Partizip'i **lassen** olarak kalır: Ich habe mein Auto reparieren **lassen**. (✗ gelassen)"),
      ),
      sec(
        "2. Hizmet alırken",
        exm([
          ["Wie lange dauert die Reparatur?", "Tamir ne kadar sürer?"],
          ["Kann ich ein Angebot bekommen?", "Bir fiyat teklifi alabilir miyim?", "das Angebot = teklif"],
          ["Kann ich das Paket bei meinem Nachbarn abgeben lassen?", "Paketi komşuma bıraktırabilir miyim?"],
          ["Ich möchte mein Abonnement kündigen.", "Aboneliğimi iptal etmek istiyorum."],
          ["Ich war mit Ihrem Service sehr zufrieden.", "Hizmetinizden çok memnun kaldım.", "zufrieden sein mit + Dativ"],
        ]),
        tip("Memnuniyet: zufrieden **mit** + Dativ. Hayal kırıklığı: enttäuscht **von** + Dativ."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich ___ meine Wohnung streichen. (lassen)", "lasse", "ich → lasse."),
        fill("Sie lässt sich die Haare ___. (kesmek)", "schneiden", "die Haare schneiden lassen."),
        fill("Ich möchte mich beraten ___.", "lassen", "sich beraten lassen."),
        fill("Ich habe mein Fahrrad reparieren ___.", "lassen", "Perfekt'te de lassen."),
        fill("Ich war mit dem Service sehr ___.", "zufrieden", "zufrieden sein mit."),
        fill("Ich möchte meinen Vertrag ___. (iptal etmek)", "kündigen", "kündigen."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Arabamı tamir ettiriyorum (başkasına).", ["Ich repariere mein Auto.", "Ich lasse mein Auto reparieren."], 1, "Başkasına yaptırmak → lassen."),
        ch("Saçımı kestirdim.", ["Ich habe mir die Haare schneiden gelassen.", "Ich habe mir die Haare schneiden lassen."], 1, "Mastarla birlikte Partizip: lassen."),
        ch("Hizmetinizden memnun kaldım.", ["Ich war mit Ihrem Service zufrieden.", "Ich war von Ihrem Service zufrieden."], 0, "zufrieden mit."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Saçımı kestirmem gerekiyor.", "Ich muss mir die Haare schneiden lassen.", "muss 2. sırada; schneiden lassen sonda.", ["Ich", "muss", "mir", "die Haare", "schneiden", "lassen."]),
        ord("Bankada danışmanlık almak istiyorum.", "Ich möchte mich bei der Bank beraten lassen.", "beraten lassen en sonda.", ["Ich", "möchte", "mich", "bei der Bank", "beraten", "lassen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Arabamı tamir ettiriyorum.", ["Ich lasse mein Auto reparieren.", "Ich lasse meinen Wagen reparieren."], "lassen + mastar sonda."),
        trn("Bir fiyat teklifi alabilir miyim?", ["Kann ich ein Angebot bekommen?", "Könnte ich ein Angebot bekommen?"], "das Angebot."),
      ),
    ]
  ),

  // ── Tema 8 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t8-s1",
    "Seçenekler",
    "Bu durakta bir yolculuk planlarken seçenekleri ve koşulları anlatacaksın: **ya … ya da**, **eğer … olursa**, **…e bağlı olarak**. Ayrıca dolaylı soru ve tavsiye kalıplarını tekrar edeceğiz.",
    [
      "**entweder … oder / weder … noch / nicht nur … sondern auch**",
      "**falls** = eğer, … olursa",
      "**je nachdem, wie / ob …** = …e bağlı olarak",
      "Dolaylı soru: **Ich weiß nicht, wann …**",
    ],
    [
      sec(
        "1. falls ve wenn",
        T("İkisi de koşul bildirir ve yan cümle kurar (fiil sonda). **falls** bir koşulun **olabileceğini** vurgular: „belki olur, olursa…“"),
        cmp([["Yağmur yağarsa müzeye gideriz.", "**Falls** es **regnet**, **gehen** wir ins Museum."], ["Vaktim olursa seni ararım.", "**Falls** ich Zeit **habe**, **rufe** ich dich **an**."]]),
        tip("Çoğu durumda **falls** yerine **wenn** de kullanılabilir. falls ise „ihtimal“ anlamını öne çıkarır."),
      ),
      sec(
        "2. je nachdem: …e bağlı olarak",
        T("Türkçedeki „havanın nasıl **olduğuna bağlı olarak**…“ kalıbı. je nachdem'den sonra bir soru kelimesi (wie, ob, wann…) gelir ve fiil sona gider. Ana cümle fiille başlar."),
        exm([["Je nachdem, wie das Wetter ist, fahren wir in die Berge oder an den See.", "Havanın durumuna göre dağlara ya da göle gideriz."], ["Je nachdem, ob ich Urlaub bekomme, fliegen wir im Mai oder im Juni.", "İzin alıp almamama göre mayısta ya da haziranda uçarız."]]),
      ),
      sec(
        "3. İki parçalı bağlaçlarla seçenekler",
        exm([
          ["Wir fahren entweder mit dem Zug oder mit dem Auto.", "Ya trenle ya da arabayla gideceğiz."],
          ["Es gab weder am Flughafen noch im Hotel WLAN.", "Ne havalimanında ne de otelde wifi vardı."],
          ["Das Hotel war nicht nur schön, sondern auch günstig.", "Otel sadece güzel değil, aynı zamanda ucuzdu."],
        ]),
      ),
      sec(
        "4. Dolaylı soru, tavsiye, dilek",
        exm([
          ["Ich weiß nicht, wann der nächste Zug abfährt.", "Bir sonraki trenin ne zaman kalktığını bilmiyorum.", "fiil sonda, birleşik"],
          ["Ich empfehle dir, eine Reiseversicherung abzuschließen.", "Bir seyahat sigortası yaptırmanı tavsiye ederim.", "ab-zu-schließen"],
          ["Wenn es möglich wäre, würde ich jedes Jahr in ein anderes Land reisen.", "Mümkün olsaydı her yıl başka bir ülkeye giderdim."],
        ]),
        warn("Dolaylı soruda fiil sondadır: ✗ Ich weiß nicht, wann fährt der Zug ab. → ✓ …, wann der Zug **abfährt**."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("___ es morgen schneit, bleiben wir zu Hause.", ["Falls", "Wenn"], "Koşul → falls / wenn."),
        fill("Je ___, wie viel Zeit wir haben, besuchen wir auch Wien.", "nachdem", "je nachdem."),
        fill("Wir fliegen entweder nach Rom ___ nach Paris.", "oder", "entweder … oder."),
        fill("Es gab weder Frühstück ___ Kaffee.", "noch", "weder … noch."),
        fill("Weißt du, wann der Bus ___? (abfahren)", "abfährt", "Dolaylı soru: fiil sonda, birleşik."),
        fill("Ich empfehle dir, früh ___. (losfahren)", "loszufahren", "los-zu-fahren."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Yağmur yağarsa müzeye gideriz.", ["Falls es regnet, wir gehen ins Museum.", "Falls es regnet, gehen wir ins Museum."], 1, "Yan cümle önde → ana cümle fiille başlar."),
        ch("Bir sonraki trenin ne zaman kalktığını bilmiyorum.", ["Ich weiß nicht, wann der nächste Zug abfährt.", "Ich weiß nicht, wann fährt der nächste Zug ab."], 0, "Dolaylı soru → fiil sonda."),
        ch("Otel sadece güzel değil, ucuzdu da.", ["nicht nur schön, sondern auch günstig", "nicht nur schön, aber auch günstig"], 0, "nicht nur … sondern auch."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Havanın durumuna göre dağlara ya da göle gideriz.", "Je nachdem, wie das Wetter ist, fahren wir in die Berge oder an den See.", "je nachdem-cümlesinde fiil sonda; ana cümle fiille başlar.", ["Je nachdem,", "wie", "das Wetter", "ist,", "fahren", "wir", "in die Berge", "oder", "an den See."]),
        ord("Ya trenle ya da arabayla gideceğiz.", "Wir fahren entweder mit dem Zug oder mit dem Auto.", "entweder … oder iki seçeneği bağlar.", ["Wir", "fahren", "entweder", "mit dem Zug", "oder", "mit dem Auto."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bir seyahat sigortası yaptırmanı tavsiye ederim.", ["Ich empfehle dir, eine Reiseversicherung abzuschließen."], "abschließen → abzuschließen."),
        trn("Mümkün olsaydı her yıl başka bir ülkeye giderdim.", ["Wenn es möglich wäre, würde ich jedes Jahr in ein anderes Land reisen.", "Wenn es möglich wäre, würde ich jedes Jahr in ein anderes Land fahren."], "wäre / würde + mastar."),
      ),
    ]
  ),

  // ── Tema 8 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t8-s2",
    "Trafik ve ulaşım",
    "Bu durakta tren gecikmesi, duyurular, trafik kuralları ve ulaşım hakkındaki fikirlerini anlatacaksın. Duyurularda sık kullanılan **Passiv** ve sebep bildiren **aufgrund / wegen** bu durağın temel yapılarıdır.",
    [
      "Duyuru dili: **Passiv** (wird umgeleitet, wurde gesperrt)",
      "**aufgrund / wegen** + Genitiv",
      "**nicht …, sondern …** ve **weil** ile gerekçe",
      "Kurallar: **sich halten an**",
    ],
    [
      sec(
        "1. Duyurularda Passiv",
        T("Tren istasyonu ve trafik duyurularında işi kimin yaptığı söylenmez, Passiv kullanılır."),
        exm([
          ["Der Zug wird heute umgeleitet.", "Tren bugün başka güzergâhtan gidiyor (yönlendiriliyor)."],
          ["Die Straße wurde wegen eines Unfalls gesperrt.", "Yol bir kaza nedeniyle kapatıldı."],
          ["Der Zug fällt heute aus.", "Tren bugün iptal.", "ausfallen = iptal olmak"],
        ]),
      ),
      sec(
        "2. aufgrund ve wegen",
        T("İkisi de „…nedeniyle“ demektir ve Genitiv alır. **aufgrund** daha resmîdir ve duyurularda çok kullanılır."),
        cmp([["Bir arıza nedeniyle tren yirmi dakika gecikmeli.", "**Aufgrund einer Störung** hat der Zug zwanzig Minuten Verspätung.", "Verspätung haben = gecikmek"], ["Gecikme yüzünden tazminat alabilir miyim?", "Kann ich **wegen der Verspätung** eine Entschädigung bekommen?"]]),
        tip("Bağlantı treni: der **Anschlusszug**. Kaçırmak: nicht erreichen / verpassen. Ich habe meinen Anschlusszug nicht erreicht."),
      ),
      sec(
        "3. Fikir ve gerekçe",
        exm([
          ["Meiner Meinung nach sollten öffentliche Verkehrsmittel billiger sein.", "Bence toplu taşıma daha ucuz olmalı."],
          ["Ich fahre nicht mit dem Auto, sondern mit dem Zug zur Arbeit, weil das umweltfreundlicher ist.", "İşe arabayla değil trenle gidiyorum, çünkü bu daha çevre dostu."],
        ]),
        warn("„…değil, …“ için **sondern** kullanılır, aber değil: nicht mit dem Auto, **sondern** mit dem Zug."),
      ),
      sec(
        "4. Kurallar ve olaylar",
        exm([
          ["Du musst dich an die Geschwindigkeitsbegrenzung halten.", "Hız sınırına uymalısın.", "sich halten an + Akk."],
          ["Ich habe auf der Straße einen Unfall gesehen und die Polizei gerufen.", "Yolda bir kaza gördüm ve polisi aradım."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("___ eines technischen Problems fällt der Zug aus.", ["Aufgrund", "Wegen"], "Sebep + Genitiv → aufgrund / wegen."),
        fill("Der Zug hat zehn Minuten ___.", "Verspätung", "Verspätung haben."),
        fill("Die Autobahn ___ gestern gesperrt.", "wurde", "Passiv Präteritum → wurde."),
        fill("Ich fahre nicht mit dem Bus, ___ mit dem Fahrrad.", "sondern", "nicht …, sondern …"),
        fill("Man muss sich ___ die Regeln halten.", "an", "sich halten an."),
        fill("Der Zug wird heute ___. (yönlendirmek: umleiten)", "umgeleitet", "Passiv: wird + Partizip II."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bir arıza nedeniyle…", ["Aufgrund einer Störung …", "Aufgrund eine Störung …"], 0, "Genitiv dişil → einer."),
        ch("İşe arabayla değil trenle gidiyorum.", ["Ich fahre nicht mit dem Auto, aber mit dem Zug.", "Ich fahre nicht mit dem Auto, sondern mit dem Zug."], 1, "sondern."),
        ch("Bağlantı trenimi yakalayamadım.", ["Ich habe meinen Anschlusszug nicht erreicht.", "Ich habe meinen Anschlusszug nicht gereicht."], 0, "erreichen."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bir arıza nedeniyle tren yirmi dakika gecikmeli.", "Aufgrund einer Störung hat der Zug zwanzig Minuten Verspätung.", "Sebep 1. sırada → hat 2. sırada.", ["Aufgrund", "einer Störung", "hat", "der Zug", "zwanzig Minuten", "Verspätung."]),
        ord("Hız sınırına uymalısın.", "Du musst dich an die Geschwindigkeitsbegrenzung halten.", "musst 2. sırada, halten sonda.", ["Du", "musst", "dich", "an die Geschwindigkeitsbegrenzung", "halten."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "Präteritum yerine Perfekt de doğru kabul edilir.",
        trn("Bence toplu taşıma daha ucuz olmalı.", ["Meiner Meinung nach sollten öffentliche Verkehrsmittel billiger sein.", "Meiner Meinung nach sollten die öffentlichen Verkehrsmittel billiger sein."], "Meiner Meinung nach + fiil; sollten … sein."),
        trn("Yolda bir kaza gördüm ve polisi aradım.", ["Ich habe auf der Straße einen Unfall gesehen und die Polizei gerufen.", "Ich sah auf der Straße einen Unfall und rief die Polizei."], "Perfekt: habe gesehen, (habe) gerufen."),
      ),
    ]
  ),

  // ── Tema 8 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t8-s3",
    "Seyahat deneyimi anlatmak",
    "Bu durakta yaşadığın bir seyahati baştan sona anlatacaksın: ne planlamıştın, ne oldu, neyi sevdin, kime tavsiye edersin. Hikâye anlatmada **Präteritum** ve **Plusquamperfekt** birlikte kullanılır. Präteritum yerine **Perfekt** de doğrudur.",
    [
      "Plan ve gerçek: **Eigentlich wollten wir …, aber …**",
      "Önce olanı anlatmak: **Plusquamperfekt** (hatten gebucht)",
      "Duygu kelimeleri: **zum Glück, leider, eigentlich**",
      "Değerlendirme ve tavsiye: **Der schönste Moment war, … zu …**",
    ],
    [
      sec(
        "1. eigentlich: aslında",
        T("**eigentlich** planın başka olduğunu söyler: „**Aslında** Roma'ya uçmak istiyorduk **ama** …“ Arkasından genelde **aber** ile ne olduğu anlatılır."),
        exm([["Eigentlich wollten wir nach Rom fliegen, aber der Flug wurde annulliert.", "Aslında Roma'ya uçmak istiyorduk ama uçuş iptal edildi.", "Passiv: wurde annulliert"]]),
        tip("Perfekt ile: Eigentlich wollten wir nach Rom fliegen, aber der Flug **ist annulliert worden**. Modal fiil (wollten) konuşmada da Präteritum kalır."),
      ),
      sec(
        "2. Önce olan: Plusquamperfekt",
        T("Hikâyede bir olaydan **daha önce** yapılmış olanı anlatırken Plusquamperfekt kullanılır."),
        cmp([["Oteli internetten rezerve etmiştik ama rezervasyon yoktu.", "Wir **hatten** das Hotel online **gebucht**, aber es **gab** keine Reservierung.", "önce: rezervasyon"]]),
      ),
      sec(
        "3. Hikâyeyi renklendirmek",
        tbl(["Kelime", "Türkçesi"], [["zum Glück", "neyse ki, şans eseri"], ["leider", "maalesef"], ["plötzlich", "birden"], ["am Ende / schließlich", "sonunda"], ["hilfsbereit", "yardımsever"], ["gastfreundlich", "misafirperver"]]),
        exm([["Zum Glück hat uns eine sehr hilfsbereite Frau geholfen.", "Neyse ki çok yardımsever bir kadın bize yardım etti.", "Zum Glück başta → fiil 2."], ["Die Menschen dort waren sehr gastfreundlich.", "Oradaki insanlar çok misafirperverdi."]]),
      ),
      sec(
        "4. Değerlendirme ve tavsiye",
        exm([
          ["Der schönste Moment der Reise war, den Sonnenaufgang zu sehen.", "Seyahatin en güzel anı gün doğumunu görmekti.", "war, … zu + mastar"],
          ["Diese Reise hat mir viel beigebracht.", "Bu seyahat bana çok şey öğretti."],
          ["Ich empfehle diesen Ort allen, die dorthin fahren möchten.", "Bu yeri oraya gitmek isteyen herkese tavsiye ederim.", "allen, die = … herkese"],
          ["Nächstes Mal möchten wir länger bleiben.", "Bir dahaki sefere daha uzun kalmak istiyoruz."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        "Präteritum yerine Perfekt de doğrudur.",
        fill("___ wollten wir am Strand bleiben, aber es hat geregnet.", "Eigentlich", "Plan başkaydı → eigentlich."),
        fill("Wir ___ die Tickets schon vorher gekauft.", "hatten", "Plusquamperfekt: hatten gekauft."),
        fill("Zum ___ hat uns ein Taxifahrer geholfen.", "Glück", "zum Glück."),
        fill("Der Flug ___ annulliert. (Passiv, geçmiş)", "wurde", "wurde annulliert."),
        fill("Der schönste Moment war, das Meer ___ sehen.", "zu", "war, … zu + mastar."),
        fill("Ich empfehle das Hotel allen, ___ Ruhe suchen.", "die", "allen, die …"),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Neyse ki bize bir kadın yardım etti.", ["Zum Glück eine Frau hat uns geholfen.", "Zum Glück hat uns eine Frau geholfen."], 1, "Zum Glück başta → fiil 2. sırada."),
        ch("Oteli rezerve etmiştik.", ["Wir hatten das Hotel gebucht.", "Wir haben das Hotel gebucht hatten."], 0, "hatten + Partizip II."),
        ch("Uçuş iptal edildi (Perfekt).", ["Der Flug ist annulliert worden.", "Der Flug hat annulliert geworden."], 0, "Passiv Perfekt: ist … worden."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Aslında Roma'ya uçmak istiyorduk ama uçuş iptal edildi.", "Eigentlich wollten wir nach Rom fliegen, aber der Flug wurde annulliert.", "Eigentlich başta → wollten 2. sırada; aber sonrası normal sıra.", ["Eigentlich", "wollten", "wir", "nach Rom", "fliegen,", "aber", "der Flug", "wurde", "annulliert."]),
        ord("Seyahatin en güzel anı gün doğumunu görmekti.", "Der schönste Moment der Reise war, den Sonnenaufgang zu sehen.", "zu + mastar en sonda.", ["Der schönste Moment", "der Reise", "war,", "den Sonnenaufgang", "zu", "sehen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "Präteritum yerine Perfekt de doğru kabul edilir.",
        trn("Oradaki insanlar çok misafirperverdi.", ["Die Menschen dort waren sehr gastfreundlich.", "Die Leute dort waren sehr gastfreundlich."], "sein → waren."),
        trn("Bu seyahat bana çok şey öğretti.", ["Diese Reise hat mir viel beigebracht.", "Diese Reise brachte mir viel bei."], "beibringen → hat beigebracht."),
      ),
    ]
  ),
];
