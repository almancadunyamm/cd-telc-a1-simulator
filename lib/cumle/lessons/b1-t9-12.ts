import type { CumleLesson } from "./types";
import { T, tip, warn, tbl, cmp, exm, sec, fill, ch, ord, trn, grp, lesson, ORDER_HINT } from "./h";

// B1 Tema 9–12 çalışma sayfaları
export const B1_LESSONS_T9_12: CumleLesson[] = [
  // ── Tema 9 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t9-s1",
    "Teknoloji ve günlük hayat",
    "Bu durakta teknolojinin hayatındaki yerini anlatacaksın. Konuşurken sık sık „**buna** alışkınım, **bundan** haberim yoktu, **neyi** bekliyorsun?“ gibi cümleler kurarız. Almancada bunlar **da(r)- / wo(r)- + edat** ile yapılır.",
    [
      "Edatlı fiiller: **warten auf, wissen von, träumen von, sich kümmern um**",
      "**darauf, dass …** / **davon** ile cümle bağlamak",
      "Soru: **Worauf? Wovon?** – kişiler için: **Auf wen? Von wem?**",
      "Dolaylı soru: **erklären, wie …**",
    ],
    [
      sec(
        "1. da(r)- ve wo(r)- tekrar",
        T("Edatlı bir fiilde bir **şeyden** bahsederken, o şeyin yerine **da(r) + edat** gelir. Soru **wo(r) + edat** ile sorulur. Kişiler için ise **edat + zamir** kullanılır."),
        tbl(
          ["Fiil", "Şey – soru / cevap", "Kişi – soru / cevap"],
          [
            ["warten **auf**", "**Worauf** wartest du? – **Darauf**.", "**Auf wen** wartest du? – **Auf ihn**."],
            ["wissen **von**", "**Wovon** weißt du? – **Davon**.", "**Von wem** weißt du das? – **Von ihr**."],
            ["sich kümmern **um**", "**Worum** kümmerst du dich? – **Darum**.", "**Um wen**? – **Um meine Mutter**."],
          ]
        ),
      ),
      sec(
        "2. darauf, dass …",
        T("Beklenen şey bir **cümle** ise **darauf, dass …** gelir; fiil sona gider. Türkçede „yeni telefonumun **gelmesini** bekliyorum“ deriz."),
        cmp([
          ["Yeni telefonumun gelmesini bekliyorum.", "Ich warte **darauf, dass** mein neues Handy **kommt**."],
          ["Bundan hiç haberim yoktu.", "**Davon** wusste ich nichts.", "Davon başta → fiil 2."],
        ]),
        warn("✗ Ich warte, dass mein Handy kommt. → ✓ Ich warte **darauf**, dass … (edat kaybolmaz)."),
      ),
      sec(
        "3. Teknoloji cümleleri",
        exm([
          ["Ohne mein Smartphone kann ich nicht leben.", "Akıllı telefonum olmadan yaşayamam.", "ohne + Akk."],
          ["Ich speichere meine Fotos in der Cloud.", "Fotoğraflarımı bulutta saklıyorum."],
          ["Technik macht das Leben leichter, aber sie kann auch süchtig machen.", "Teknoloji hayatı kolaylaştırır ama bağımlılık da yapabilir.", "machen + sıfat"],
          ["Ich habe meinen Eltern erklärt, wie ein Videoanruf funktioniert.", "Aileme görüntülü aramanın nasıl çalıştığını anlattım.", "dolaylı soru: fiil sonda"],
          ["Es ist wichtig zu kontrollieren, wie lange Kinder auf Bildschirme schauen.", "Çocukların ne kadar süre ekrana baktığını kontrol etmek önemli."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("___ wartest du? – Auf den Bus.", "Worauf", "warten auf → Worauf?"),
        fill("Auf ___ wartest du? – Auf meinen Bruder.", "wen", "Kişi → Auf wen?"),
        fill("Ich warte ___, dass du mich anrufst.", "darauf", "warten darauf, dass …"),
        fill("___ wusste ich nichts.", "Davon", "wissen von → davon."),
        fill("Wovon träumst du? – Ich träume ___, viel zu reisen.", "davon", "träumen von → davon."),
        fill("Kannst du mir erklären, wie das ___? (funktionieren)", "funktioniert", "Dolaylı soru: fiil sonda."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Yeni telefonumun gelmesini bekliyorum.", ["Ich warte, dass mein Handy kommt.", "Ich warte darauf, dass mein Handy kommt."], 1, "Edat kaybolmaz: darauf, dass."),
        ch("Bekliyor musun? – Evet, ona (kadına) bekliyorum.", ["Ja, ich warte darauf.", "Ja, ich warte auf sie."], 1, "Kişi → auf sie."),
        ch("Aileme görüntülü aramanın nasıl çalıştığını anlattım.", ["… erklärt, wie funktioniert ein Videoanruf.", "… erklärt, wie ein Videoanruf funktioniert."], 1, "Dolaylı soru: fiil sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Yeni telefonumun gelmesini bekliyorum.", "Ich warte darauf, dass mein neues Handy kommt.", "dass-cümlesinde fiil sonda.", ["Ich", "warte", "darauf,", "dass", "mein neues Handy", "kommt."]),
        ord("Akıllı telefonum olmadan yaşayamam.", "Ohne mein Smartphone kann ich nicht leben.", "Ohne … 1. sırada → kann 2. sırada.", ["Ohne", "mein Smartphone", "kann", "ich", "nicht", "leben."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bundan hiç haberim yoktu.", ["Davon wusste ich nichts.", "Ich wusste nichts davon."], "wissen von → davon."),
        trn("Teknoloji hayatı kolaylaştırır ama bağımlılık da yapabilir.", ["Technik macht das Leben leichter, aber sie kann auch süchtig machen.", "Die Technik macht das Leben leichter, aber sie kann auch süchtig machen."], "machen + sıfat."),
      ),
    ]
  ),

  // ── Tema 9 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t9-s2",
    "Haberler ve sosyal medya",
    "Bu durakta haberleri aktarmayı ve sosyal medya hakkında konuşmayı öğreneceksin. Haber dilinde **berichten über**, **in der Zeitung steht, dass …**, **laut** + Dativ ve **Passiv** çok kullanılır.",
    [
      "Haber aktarmak: **berichten über, es heißt, dass …, in der Zeitung steht, dass …**",
      "Kaynak belirtmek: **laut** + Dativ / Genitiv",
      "Haber dilinde **Passiv**: werden verbreitet",
      "**prüfen, ob …** ve tartışma soruları",
    ],
    [
      sec(
        "1. Haber aktarma kalıpları",
        tbl(
          ["Kalıp", "Türkçesi"],
          [["Die Zeitung berichtet über + Akk.", "Gazete … hakkında haber yapıyor"], ["In der Zeitung steht, dass …", "Gazetede … yazıyor"], ["Es heißt, dass …", "…dığı söyleniyor"], ["Es wird berichtet, dass …", "…dığı bildiriliyor"], ["Laut einer Studie …", "Bir araştırmaya göre …"]]
        ),
        exm([
          ["Die Zeitung berichtet über den Streik.", "Gazete grev hakkında haber yapıyor.", "über + Akk."],
          ["In der Zeitung steht, dass die Preise steigen werden.", "Gazetede fiyatların artacağı yazıyor.", "dass + Futur: steigen werden"],
        ]),
      ),
      sec(
        "2. laut: …e göre",
        T("Türkçedeki „bir araştırmaya **göre**“ kalıbı. **laut** isimden önce gelir ve Dativ (yazıda bazen Genitiv) alır. laut + isim 1. sırayı doldurur, arkasından **fiil** gelir."),
        cmp([["Bir araştırmaya göre gençler günde dört saat internette geçiriyor.", "**Laut einer Studie verbringen** Jugendliche täglich vier Stunden im Internet."]]),
        warn("✗ Laut einer Studie Jugendliche verbringen … → ✓ Laut einer Studie **verbringen** Jugendliche …"),
      ),
      sec(
        "3. Passiv ve ob",
        exm([
          ["In den sozialen Medien werden viele Falschnachrichten verbreitet.", "Sosyal medyada çok sayıda yalan haber yayılıyor.", "çoğul Passiv: werden"],
          ["Wir sollten immer prüfen, ob eine Nachricht stimmt.", "Bir haberin doğru olup olmadığını her zaman kontrol etmeliyiz.", "ob → fiil sonda"],
        ]),
      ),
      sec(
        "4. Tartışma",
        exm([
          ["Der Vorteil von Social Media ist, dass Menschen leicht kommunizieren können.", "Sosyal medyanın avantajı insanların kolayca iletişim kurabilmesi."],
          ["Ab welchem Alter sollten Kinder soziale Medien nutzen?", "Çocuklar kaç yaşından itibaren sosyal medya kullanmalı?", "ab + Dativ"],
          ["Die Nachrichten höre ich meistens morgens im Radio.", "Haberleri genelde sabahları radyoda dinlerim.", "nesne başta → fiil 2."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Das Fernsehen berichtet ___ die Wahlen.", "über", "berichten über."),
        fill("In der Zeitung ___, dass es morgen schneit.", "steht", "In der Zeitung steht, dass …"),
        fill("___ einer Umfrage lesen viele Menschen keine Zeitung mehr.", "Laut", "…e göre → laut."),
        fill("Im Internet ___ viele falsche Informationen verbreitet.", "werden", "Çoğul Passiv → werden."),
        fill("Man sollte prüfen, ___ die Quelle seriös ist.", "ob", "…ıp …madığını → ob."),
        fill("___ welchem Alter darf man hier Auto fahren?", "Ab", "ab + Dativ."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bir araştırmaya göre…", ["Laut einer Studie Jugendliche verbringen …", "Laut einer Studie verbringen Jugendliche …"], 1, "laut + isim 1. sırada → fiil 2."),
        ch("Gazetede fiyatların artacağı yazıyor.", ["In der Zeitung steht, dass die Preise steigen werden.", "In der Zeitung steht, dass die Preise werden steigen."], 0, "dass → çekimli fiil (werden) en sonda."),
        ch("Gazete grevden bahsediyor.", ["Die Zeitung berichtet über den Streik.", "Die Zeitung berichtet von dem Streik über."], 0, "berichten über + Akk."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Sosyal medyada çok sayıda yalan haber yayılıyor.", "In den sozialen Medien werden viele Falschnachrichten verbreitet.", "werden 2. sırada, Partizip sonda.", ["In den sozialen Medien", "werden", "viele", "Falschnachrichten", "verbreitet."]),
        ord("Bir haberin doğru olup olmadığını kontrol etmeliyiz.", "Wir sollten prüfen, ob eine Nachricht stimmt.", "ob-cümlesinde fiil sonda.", ["Wir", "sollten", "prüfen,", "ob", "eine Nachricht", "stimmt."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Haberleri genelde sabahları radyoda dinlerim.", ["Die Nachrichten höre ich meistens morgens im Radio.", "Ich höre die Nachrichten meistens morgens im Radio."], "Zaman (morgens) yerden (im Radio) önce."),
        trn("Çocuklar kaç yaşından itibaren sosyal medya kullanmalı?", ["Ab welchem Alter sollten Kinder soziale Medien nutzen?", "Ab welchem Alter sollten Kinder Social Media nutzen?"], "ab welchem Alter; sollten … nutzen."),
      ),
    ]
  ),

  // ── Tema 9 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "b1-cumle-t9-s3",
    "Fikir bildirmek ve tartışmak",
    "Bu durakta bir konuda fikrini söylemeyi, karşı çıkmayı, örnek vermeyi ve özetlemeyi öğreneceksin. B1 konuşma sınavında ve günlük tartışmalarda bu kalıplar en çok puan getiren cümlelerdir.",
    [
      "Fikir: **Ich bin der Meinung, dass … / Ich bin davon überzeugt, dass …**",
      "Karşı çıkmak: **Das sehe ich anders. / Da muss ich widersprechen.**",
      "Soru: **Was hältst du davon?**",
      "Örnek, iki yön ve özet: **Ich gebe ein Beispiel / einerseits … andererseits / zusammenfassend**",
    ],
    [
      sec(
        "1. Fikir bildirmek",
        T("Bu kalıpların çoğu **dass** ile devam eder: fiil yan cümlenin sonuna gider."),
        tbl(
          ["Kalıp", "Türkçesi", "Güç"],
          [["Ich finde, dass …", "Bence …", "normal"], ["Ich bin der Meinung, dass …", "…düşüncesindeyim", "resmî"], ["Ich bin davon überzeugt, dass …", "…dan eminim / ikna olmuş durumdayım", "güçlü"], ["Meiner Meinung nach …", "Bence … (+ fiil)", "normal"]]
        ),
        exm([["Ich bin der Meinung, dass Homeoffice das Modell der Zukunft ist.", "Evden çalışmanın geleceğin modeli olduğu düşüncesindeyim."], ["Ich bin davon überzeugt, dass Technik uns einsamer macht.", "Teknolojinin bizi daha yalnız yaptığından eminim.", "überzeugt von → davon"]]),
        warn("Meiner Meinung nach'tan sonra **dass gelmez**, doğrudan fiil gelir: Meiner Meinung nach **ist** Homeoffice …"),
      ),
      sec(
        "2. Karşı çıkmak ve soru sormak",
        tbl(
          ["Kalıp", "Türkçesi"],
          [["Das ist ein guter Punkt, aber …", "Bu iyi bir nokta ama …"], ["Das sehe ich anders.", "Ben bunu farklı görüyorum."], ["Da muss ich widersprechen.", "Burada itiraz etmeliyim."], ["Was hältst du davon?", "Bu konuda ne düşünüyorsun?"], ["Können wir uns in diesem Punkt einigen?", "Bu noktada anlaşabilir miyiz?"]]
        ),
        tip("**halten von** = …hakkında düşünmek: Was hältst du **von** Homeoffice? – Ich halte **viel / nicht viel davon**."),
      ),
      sec(
        "3. Örnek, iki yön ve özet",
        exm([
          ["Ich gebe ein Beispiel: Meine Tochter spielt jeden Tag zwei Stunden.", "Bir örnek vereyim: Kızım her gün iki saat oyun oynuyor."],
          ["Einerseits verstehe ich das, andererseits ist diese Lösung sehr teuer.", "Bir yandan bunu anlıyorum, öte yandan bu çözüm çok pahalı.", "einerseits + fiil"],
          ["Zusammenfassend finde ich, dass Grenzen für Kinder wichtig sind.", "Özetle, çocuklar için sınırların önemli olduğunu düşünüyorum.", "Zusammenfassend + fiil"],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich bin der ___, dass Kinder weniger spielen sollten.", "Meinung", "Ich bin der Meinung, dass …"),
        fill("Ich bin ___ überzeugt, dass das richtig ist.", "davon", "überzeugt von → davon."),
        fill("Was ___ du davon?", "hältst", "halten von → Was hältst du davon?"),
        fill("Das ist ein guter Punkt, ___ ich sehe das anders.", "aber", "…, aber …"),
        fill("Da muss ich ___. (itiraz etmek)", "widersprechen", "widersprechen."),
        fill("___ finde ich, dass Grenzen wichtig sind. (Özetle)", "Zusammenfassend", "Zusammenfassend + fiil."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bence evden çalışma geleceğin modeli.", ["Meiner Meinung nach dass Homeoffice die Zukunft ist.", "Meiner Meinung nach ist Homeoffice die Zukunft."], 1, "Meiner Meinung nach + fiil, dass yok."),
        ch("Teknolojinin bizi daha yalnız yaptığından eminim.", ["Ich bin davon überzeugt, dass Technik uns einsamer macht.", "Ich bin davon überzeugt, dass Technik macht uns einsamer."], 0, "dass → fiil sonda."),
        ch("Bir yandan anlıyorum…", ["Einerseits ich verstehe das, …", "Einerseits verstehe ich das, …"], 1, "einerseits + fiil."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Evden çalışmanın geleceğin modeli olduğu düşüncesindeyim.", "Ich bin der Meinung, dass Homeoffice das Modell der Zukunft ist.", "dass-cümlesinde fiil sonda.", ["Ich", "bin", "der Meinung,", "dass", "Homeoffice", "das Modell", "der Zukunft", "ist."]),
        ord("Bu iyi bir nokta ama ben bunu farklı görüyorum.", "Das ist ein guter Punkt, aber ich sehe das anders.", "aber sırayı değiştirmez.", ["Das ist", "ein guter Punkt,", "aber", "ich", "sehe", "das", "anders."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bu konuda ne düşünüyorsun?", ["Was hältst du davon?", "Was meinst du dazu?"], "halten von → davon."),
        trn("Bu noktada anlaşabilir miyiz?", ["Können wir uns in diesem Punkt einigen?", "Können wir uns bei diesem Punkt einigen?"], "sich einigen."),
      ),
    ]
  ),

  // ── Tema 10 · Durak 1 ───────────────────────────────────────────────
  lesson(
    "b1-cumle-t10-s1",
    "Çevre koruma",
    "Bu durakta çevre sorunlarını ve çözüm önerilerini anlatacaksın. Öneri için **man sollte / man könnte / es wäre besser, wenn …**, amaç için **um … zu / damit** kullanılır.",
    [
      "Öneri: **man sollte, man könnte, es wäre besser, wenn … würden**",
      "Amaç: **um … zu** (özne aynı) / **damit** (özne farklı)",
      "**eines der größten Probleme** (en büyük sorunlardan biri)",
      "Passiv: **wird abgeholt und recycelt**",
    ],
    [
      sec(
        "1. Öneri kalıpları",
        tbl(
          ["Kalıp", "Türkçesi", "Ton"],
          [["Man sollte …", "…malı", "tavsiye"], ["Man könnte …", "…ebilir(iz)", "fikir"], ["Es wäre besser, wenn …", "…se daha iyi olurdu", "kibar dilek"], ["Wir müssen …", "…malıyız", "zorunluluk"]]
        ),
        exm([
          ["Man sollte weniger Auto fahren.", "Daha az araba kullanmak gerekir."],
          ["Man könnte mehr Bäume pflanzen.", "Daha çok ağaç dikilebilir."],
          ["Es wäre besser, wenn alle den Müll trennen würden.", "Herkes çöpünü ayırsa daha iyi olurdu.", "wenn … würden"],
        ]),
      ),
      sec(
        "2. um … zu ve damit (tekrar)",
        cmp([
          ["Çevreyi korumak için bisiklete biniyorum.", "Ich fahre Fahrrad, **um** die Umwelt **zu schützen**.", "özne aynı"],
          ["Çocuklarımız temiz bir dünyada yaşasın diye bir şeyler yapmalıyız.", "Wir müssen etwas tun, **damit** unsere Kinder in einer sauberen Welt **leben**.", "özne farklı"],
        ]),
      ),
      sec(
        "3. eines der größten …",
        T("Türkçedeki „en büyük sorunlar**dan biri**“ kalıbı: **einer / eine / eines** + **der** + en üstün sıfat + çoğul isim."),
        exm([["Der Klimawandel ist eines der größten Probleme.", "İklim değişikliği en büyük sorunlardan biri.", "das Problem → eines"], ["Berlin ist eine der größten Städte Europas.", "Berlin Avrupa'nın en büyük şehirlerinden biri.", "die Stadt → eine"]]),
        tip("Cinsiyet tekil isme göre seçilir: der Fluss → **einer** der …, die Stadt → **eine** der …, das Problem → **eines** der …"),
      ),
      sec(
        "4. Geri dönüşüm ve küçük adımlar",
        exm([["Der Müll wird jede Woche abgeholt und recycelt.", "Çöp her hafta toplanır ve geri dönüştürülür.", "Passiv"], ["Auch kleine Schritte sind wichtig.", "Küçük adımlar da önemlidir."]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Man ___ mehr mit dem Bus fahren. (tavsiye)", "sollte", "Tavsiye → sollte."),
        fill("Es wäre besser, wenn alle weniger Plastik kaufen ___.", "würden", "wenn … würden."),
        fill("Ich trenne den Müll, ___ die Umwelt zu schützen.", "um", "um … zu."),
        fill("Wir sparen Energie, ___ unsere Kinder eine gute Zukunft haben.", "damit", "Özne farklı → damit."),
        fill("Das ist ___ der größten Probleme. (das Problem)", "eines", "das Problem → eines der …"),
        fill("Das Glas ___ recycelt.", "wird", "Passiv Präsens tekil → wird."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("İklim değişikliği en büyük sorunlardan biri.", ["… ist einer der größten Probleme.", "… ist eines der größten Probleme."], 1, "das Problem → eines."),
        ch("Çevreyi korumak için bisiklete biniyorum.", ["Ich fahre Fahrrad, damit die Umwelt zu schützen.", "Ich fahre Fahrrad, um die Umwelt zu schützen."], 1, "Özne aynı → um … zu."),
        ch("Herkes çöpünü ayırsa daha iyi olurdu.", ["Es wäre besser, wenn alle den Müll trennen würden.", "Es wäre besser, wenn alle würden den Müll trennen."], 0, "wenn → çekimli fiil sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Çevreyi korumak için bisiklete biniyorum.", "Ich fahre Fahrrad, um die Umwelt zu schützen.", "um … zu + mastar sonda.", ["Ich", "fahre", "Fahrrad,", "um", "die Umwelt", "zu", "schützen."]),
        ord("Çöp her hafta toplanır ve geri dönüştürülür.", "Der Müll wird jede Woche abgeholt und recycelt.", "wird 2. sırada; iki Partizip sonda.", ["Der Müll", "wird", "jede Woche", "abgeholt", "und", "recycelt."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Daha çok ağaç dikilebilir.", ["Man könnte mehr Bäume pflanzen."], "man könnte + mastar."),
        trn("Küçük adımlar da önemlidir.", ["Auch kleine Schritte sind wichtig.", "Kleine Schritte sind auch wichtig."], "auch = de/da."),
      ),
    ]
  ),

  // ── Tema 10 · Durak 2 ───────────────────────────────────────────────
  lesson(
    "b1-cumle-t10-s2",
    "Toplum ve gelecek",
    "Bu durakta geleceğe dair tahminlerde bulunacak, toplumsal sorunları ve çözümleri tartışacaksın. Tahmin için **Futur I** (werden + mastar) ve **wahrscheinlich, vermutlich, bestimmt** kelimeleri kullanılır.",
    [
      "**Futur I**: werden + mastar (…acak)",
      "Tahmin kelimeleri: **wahrscheinlich, vermutlich, bestimmt, sicher**",
      "**werden zu** + Dativ (…e dönüşmek)",
      "**Ich glaube, dass … werden** ve **damit** ile soru",
    ],
    [
      sec(
        "1. Futur I",
        T("Türkçedeki **-acak / -ecek** eki. **werden** çekilir, mastar en sona gider. Almancada kesin planlar için genelde şimdiki zaman yeterlidir; Futur daha çok **tahmin** için kullanılır."),
        cmp([
          ["Yirmi yıl sonra muhtemelen daha az çalışacağız.", "In zwanzig Jahren **werden** wir wahrscheinlich weniger **arbeiten**."],
          ["Fiyatlar tahminen artmaya devam edecek.", "Die Preise **werden** vermutlich weiter **steigen**."],
        ]),
        tbl(["Şahıs", "werden"], [["ich", "werde"], ["du", "wirst"], ["er / sie / es", "wird"], ["wir / sie / Sie", "werden"], ["ihr", "werdet"]]),
        tip("Planlanmış işlerde Präsens + zaman yeterli: Morgen **fahre** ich nach Berlin."),
      ),
      sec(
        "2. Tahmin kelimeleri",
        tbl(["Kelime", "Türkçesi", "Kesinlik"], [["vielleicht", "belki", "düşük"], ["vermutlich", "tahminen", "orta"], ["wahrscheinlich", "muhtemelen", "yüksek"], ["bestimmt / sicher", "kesinlikle", "çok yüksek"]]),
      ),
      sec(
        "3. dass + Futur, werden zu",
        T("dass-cümlesinde Futur kurarken **werden** en sona gider."),
        exm([
          ["Ich glaube, dass in Zukunft alle von zu Hause arbeiten werden.", "Gelecekte herkesin evden çalışacağına inanıyorum.", "werden sonda"],
          ["Die Pflege von älteren Menschen wird zu einem großen Problem.", "Yaşlıların bakımı büyük bir soruna dönüşüyor.", "werden zu + Dativ"],
        ]),
        warn("✗ …, dass alle werden von zu Hause arbeiten. → ✓ …, dass alle von zu Hause arbeiten **werden**."),
      ),
      sec(
        "4. Toplum ve katkı",
        exm([
          ["Die Regierung sollte mehr bezahlbare Wohnungen bauen.", "Hükümet daha çok uygun fiyatlı konut yapmalı.", "bezahlbar = uygun fiyatlı"],
          ["Was kann man tun, damit ältere Menschen nicht allein sind?", "Yaşlı insanlar yalnız kalmasın diye ne yapılabilir?"],
          ["Ich unterrichte ehrenamtlich Geflüchtete in Deutsch.", "Gönüllü olarak mültecilere Almanca öğretiyorum."],
          ["Ich bin davon überzeugt, dass jeder etwas beitragen kann.", "Herkesin bir katkı sağlayabileceğine inanıyorum.", "beitragen = katkıda bulunmak"],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Morgen ___ es wahrscheinlich regnen.", "wird", "Futur: es → wird."),
        fill("Wir ___ vermutlich im Sommer umziehen.", "werden", "wir → werden."),
        fill("Du ___ bestimmt die Prüfung bestehen.", "wirst", "du → wirst."),
        fill("Ich glaube, dass die Mieten steigen ___.", "werden", "dass + Futur: werden sonda."),
        fill("Das Problem wird ___ einer großen Herausforderung.", "zu", "werden zu + Dativ."),
        fill("Was kann man tun, ___ niemand allein ist?", "damit", "Amaç, özne farklı → damit."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Gelecekte herkesin evden çalışacağına inanıyorum.", ["Ich glaube, dass alle werden von zu Hause arbeiten.", "Ich glaube, dass alle von zu Hause arbeiten werden."], 1, "werden en sonda."),
        ch("Yirmi yıl sonra muhtemelen daha az çalışacağız.", ["In zwanzig Jahren werden wir wahrscheinlich weniger arbeiten.", "In zwanzig Jahren wir werden wahrscheinlich weniger arbeiten."], 0, "Zaman başta → werden 2. sırada."),
        ch("Hangisi en kesin?", ["vielleicht", "vermutlich", "bestimmt"], 2, "bestimmt = kesinlikle."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Fiyatlar tahminen artmaya devam edecek.", "Die Preise werden vermutlich weiter steigen.", "werden 2. sırada, mastar sonda.", ["Die Preise", "werden", "vermutlich", "weiter", "steigen."]),
        ord("Hükümet daha çok uygun fiyatlı konut yapmalı.", "Die Regierung sollte mehr bezahlbare Wohnungen bauen.", "sollte 2. sırada, bauen sonda.", ["Die Regierung", "sollte", "mehr", "bezahlbare Wohnungen", "bauen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Herkesin bir katkı sağlayabileceğine inanıyorum.", ["Ich bin davon überzeugt, dass jeder etwas beitragen kann.", "Ich glaube, dass jeder etwas beitragen kann."], "dass + modal sonda."),
        trn("Yaşlıların bakımı büyük bir soruna dönüşüyor.", ["Die Pflege von älteren Menschen wird zu einem großen Problem.", "Die Pflege älterer Menschen wird zu einem großen Problem."], "werden zu + Dativ."),
      ),
    ]
  ),

  // ── Tema 10 · Durak 3 ───────────────────────────────────────────────
  lesson(
    "b1-cumle-t10-s3",
    "Öneriler ve çözümler",
    "Bu durakta bir grup içinde öneri sunmayı, önerilere tepki vermeyi ve görev paylaşımı yapmayı öğreneceksin. Bu kalıplar B1 konuşma sınavının „birlikte plan yapma“ bölümüne de hazırlar.",
    [
      "Öneri: **Ich schlage vor, … zu … / Ich schlage vor, dass …**",
      "**Wie wäre es, wenn wir …?** ve **Wir könnten doch …**",
      "Kabul / ret: **Das ist eine gute Idee. / Das halte ich für schwierig.**",
      "Görev paylaşımı ve karar: **Wer übernimmt was? / Dann machen wir es so.**",
    ],
    [
      sec(
        "1. Öneri sunmak",
        tbl(
          ["Kalıp", "Türkçesi", "Yapı"],
          [["Ich schlage vor, … zu …", "…meyi öneriyorum", "zu + mastar sonda"], ["Ich schlage vor, dass …", "…mesini öneriyorum", "fiil sonda"], ["Wie wäre es, wenn wir …?", "…sek nasıl olur?", "fiil sonda"], ["Wir könnten doch …", "…ebiliriz aslında", "mastar sonda"], ["Lass uns … / Lasst uns …", "Hadi …elim", "mastar sonda"]]
        ),
        exm([
          ["Ich schlage vor, mit den Nachbarn einen Garten anzulegen.", "Komşularla bir bahçe yapmayı öneriyorum.", "an-zu-legen"],
          ["Ich schlage vor, dass jeder etwas mitbringt.", "Herkesin bir şey getirmesini öneriyorum."],
          ["Wie wäre es, wenn wir ein Straßenfest organisieren?", "Bir sokak şenliği düzenlesek nasıl olur?"],
        ]),
      ),
      sec(
        "2. Tepki vermek",
        tbl(["Olumlu", "Olumsuz / çekinceli"], [["Das ist eine tolle Idee!", "Das halte ich für schwierig."], ["Einverstanden!", "Ich bin nicht sicher, ob das klappt."], ["Gute Idee, fangen wir gleich an!", "Gute Idee, aber …"]]),
        tip("„Hadi hemen başlayalım!“ → **Fangen wir** gleich **an**! (fiil başta, emir/öneri)"),
      ),
      sec(
        "3. Görev paylaşımı ve karar",
        exm([
          ["Wer übernimmt was?", "Kim neyi üstleniyor?", "übernehmen = üstlenmek"],
          ["Was sollten wir als Nächstes tun?", "Bundan sonra ne yapmalıyız?", "als Nächstes = sıradaki"],
          ["Was hältst du davon: Wir fangen am Samstag um zehn Uhr an.", "Buna ne dersin: Cumartesi saat onda başlıyoruz."],
          ["Gut, dann machen wir es so.", "Tamam, o zaman böyle yapıyoruz."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich schlage vor, am Sonntag ___ grillen.", "zu", "vorschlagen, … zu + mastar."),
        fill("Ich schlage vor, ___ wir uns um acht treffen.", "dass", "vorschlagen, dass …"),
        fill("Wie ___ es, wenn wir zusammen kochen?", "wäre", "Wie wäre es, wenn …"),
        fill("Das ___ ich für schwierig.", "halte", "etwas für schwierig halten."),
        fill("Wer ___ die Getränke? (üstlenmek)", "übernimmt", "übernehmen → übernimmt."),
        fill("Ich schlage vor, einen Garten ___. (anlegen)", "anzulegen", "an-zu-legen."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bir sokak şenliği düzenlesek nasıl olur?", ["Wie wäre es, wenn wir organisieren ein Straßenfest?", "Wie wäre es, wenn wir ein Straßenfest organisieren?"], 1, "wenn → fiil sonda."),
        ch("Herkesin bir şey getirmesini öneriyorum.", ["Ich schlage vor, dass jeder etwas mitbringt.", "Ich schlage vor, dass jeder bringt etwas mit."], 0, "dass → ayrılan fiil birleşik, sonda."),
        ch("Hadi hemen başlayalım!", ["Wir fangen gleich an!", "Fangen wir gleich an!"], 1, "Öneri/emir: fiil başta."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Komşularla bir bahçe yapmayı öneriyorum.", "Ich schlage vor, mit den Nachbarn einen Garten anzulegen.", "zu + mastar en sonda.", ["Ich", "schlage", "vor,", "mit den Nachbarn", "einen Garten", "anzulegen."]),
        ord("Tamam, o zaman böyle yapıyoruz.", "Gut, dann machen wir es so.", "dann başta → fiil 2. sırada.", ["Gut,", "dann", "machen", "wir", "es", "so."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bundan sonra ne yapmalıyız?", ["Was sollten wir als Nächstes tun?", "Was sollten wir als Nächstes machen?"], "als Nächstes; sollten … tun."),
        trn("Kim neyi üstleniyor?", ["Wer übernimmt was?"], "übernehmen."),
      ),
    ]
  ),

  // ── Tema 11 · Durak 1 ───────────────────────────────────────────────
  lesson(
    "b1-cumle-t11-s1",
    "Kültür etkinlikleri",
    "Bu durakta izlediğin bir filmi, oyunu ya da gittiğin bir festivali anlatıp değerlendireceksin. İsimleri sıfatla anlatırken Almancada sıfatlar **ek alır**: ein spannend**er** Film, das best**e** Stück, frisch**es** Brot. Bu durakta sıfat çekimini öğreneceksin.",
    [
      "Sıfat çekimi: **belirli artikelle, belirsiz artikelle, artikelsiz**",
      "En üstünlük: **der beste, das schönste**",
      "**das …, das ich je gesehen habe** (gördüğüm en …)",
      "Değerlendirme: **basieren auf, empfehlen, sich vorstellen**",
    ],
    [
      sec(
        "1. Neden sıfat ek alır?",
        T("Türkçede sıfat hiç değişmez: güzel film, güzel filmi, güzel filmde. Almancada ise sıfat **isimden önce** gelince artikelin gösteremediği bilgiyi (cinsiyet, hâl) **ekle** gösterir. Sıfat yüklem olarak kullanılırsa ek almaz: Der Film war **spannend**."),
        tbl(
          ["", "Belirli (der / die / das)", "Belirsiz (ein / eine)", "Artikelsiz"],
          [
            ["eril Nom.", "der spannend**e** Film", "ein spannend**er** Film", "frisch**er** Fisch"],
            ["eril Akk.", "den spannend**en** Film", "einen spannend**en** Film", "heiß**en** Kaffee"],
            ["dişil", "die schön**e** Stadt", "eine schön**e** Stadt", "kalt**e** Milch"],
            ["nötr", "das groß**e** Festival", "ein groß**es** Festival", "frisch**es** Brot"],
            ["Dativ (hepsi)", "dem / der spannend**en** …", "einem / einer spannend**en** …", "mit frisch**em** Brot"],
          ],
          "En sık kullanılan sıfat ekleri"
        ),
        tip("Kolay kural: **Dativ ve çoğulda** artikelden sonra sıfat hep **-en** alır. Belirli artikelde Nominativ'de hep **-e**."),
      ),
      sec(
        "2. Örneklerle sıfat çekimi",
        exm([
          ["Gestern haben wir einen sehr spannenden Film gesehen.", "Dün çok heyecanlı bir film izledik.", "einen (Akk.) → -en"],
          ["In unserer Stadt gibt es jeden Sommer ein großes Musikfestival.", "Şehrimizde her yaz büyük bir müzik festivali var.", "ein (nötr) → -es"],
          ["Ich kann mir einen Morgen ohne frisches Brot und heißen Kaffee nicht vorstellen.", "Taze ekmek ve sıcak kahve olmadan bir sabah düşünemiyorum.", "artikelsiz Akk."],
          ["Das kulturelle Leben ist hier anders als in der Türkei.", "Buradaki kültürel hayat Türkiye'dekinden farklı.", "das → -e"],
        ]),
      ),
      sec(
        "3. En üstünlük ve „gördüğüm en …“",
        T("Türkçedeki „**şimdiye kadar gördüğüm en iyi** oyun“ kalıbı: **das beste …, das ich je gesehen habe**. je = şimdiye kadar, hiç."),
        exm([["Das war das beste Theaterstück, das ich je gesehen habe.", "O, şimdiye kadar izlediğim en iyi tiyatro oyunuydu.", "ilgi cümlesi, fiil sonda"]]),
        tbl(["Sıfat", "en …"], [["gut", "der / die / das **beste**"], ["schön", "der / die / das schönste"], ["interessant", "der / die / das interessanteste"]]),
      ),
      sec(
        "4. Değerlendirme kalıpları",
        exm([
          ["Die Schauspieler waren toll, aber die Geschichte war etwas langweilig.", "Oyuncular harikaydı ama hikâye biraz sıkıcıydı.", "yüklem → ek yok"],
          ["Diesen Film kann ich jedem empfehlen.", "Bu filmi herkese tavsiye edebilirim.", "nesne başta → fiil 2."],
          ["Der Film basiert auf einer wahren Geschichte.", "Film gerçek bir hikâyeye dayanıyor.", "basieren auf + Dativ"],
        ]),
      ),
    ],
    [
      grp(
        "A. Sıfat ekini yaz",
        "Sadece eki yaz (e, en, er, es, em).",
        fill("Wir haben einen spannend___ Film gesehen.", "en", "einen (eril Akk.) → -en."),
        fill("Das war ein toll___ Konzert.", "es", "ein (nötr Nom.) → -es."),
        fill("Der neu___ Film von Fatih Akın ist super.", "e", "der (Nom.) → -e."),
        fill("Ich trinke gern heiß___ Tee. (der Tee, Akk., artikelsiz)", "en", "Artikelsiz eril Akk. → -en."),
        fill("Ich esse gern frisch___ Brot. (das Brot, artikelsiz)", "es", "Artikelsiz nötr → -es."),
        fill("Wir waren in einem klein___ Kino.", "en", "Dativ → -en."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Şimdiye kadar gördüğüm en iyi oyun", ["das beste Stück, das ich je gesehen habe", "das beste Stück, das ich je habe gesehen"], 0, "İlgi cümlesinde çekimli fiil sonda."),
        ch("Film gerçek bir hikâyeye dayanıyor.", ["Der Film basiert auf einer wahren Geschichte.", "Der Film basiert von einer wahren Geschichte."], 0, "basieren auf."),
        ch("Film heyecanlıydı.", ["Der Film war spannender.", "Der Film war spannend."], 1, "Yüklem olarak sıfat ek almaz."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bu filmi herkese tavsiye edebilirim.", "Diesen Film kann ich jedem empfehlen.", "Nesne başta → kann 2. sırada.", ["Diesen Film", "kann", "ich", "jedem", "empfehlen."]),
        ord("Dün çok heyecanlı bir film izledik.", "Gestern haben wir einen sehr spannenden Film gesehen.", "Gestern başta → haben 2. sırada.", ["Gestern", "haben", "wir", "einen", "sehr", "spannenden", "Film", "gesehen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Şehrimizde her yaz büyük bir müzik festivali var.", ["In unserer Stadt gibt es jeden Sommer ein großes Musikfestival."], "ein großes (nötr) …"),
        trn("Oyuncular harikaydı ama hikâye biraz sıkıcıydı.", ["Die Schauspieler waren toll, aber die Geschichte war etwas langweilig.", "Die Schauspieler waren super, aber die Geschichte war ein bisschen langweilig."], "Yüklem sıfatlar ek almaz."),
      ),
    ]
  ),

  // ── Tema 11 · Durak 2 ───────────────────────────────────────────────
  lesson(
    "b1-cumle-t11-s2",
    "Hobiler ve dernekler",
    "Bu durakta hobilerini, dernek üyeliğini ve katıldığın etkinlikleri anlatacaksın. Uzun süredir devam eden bir şeyi anlatırken **seit + şimdiki zaman** kullanılır; ayrıca **sich anmelden für** ve **teilnehmen an** gibi edatlı fiiller önemlidir.",
    [
      "**seit** + Dativ + Präsens (…dır, …den beri)",
      "**Mitglied sein in, sich anmelden für, teilnehmen an**",
      "Dilek: **Wenn ich mehr Zeit hätte, würde ich …**",
      "Zaman geçirmek: **verbringen mit**",
    ],
    [
      sec(
        "1. seit + şimdiki zaman",
        T("Türkçede „beş **yıldır** gitar çalıyorum“ deriz ve şimdiki zaman kullanırız. Almancada da aynı: **seit** + Dativ + **Präsens**. Geçmiş zaman kullanmak yanlış olur."),
        cmp([
          ["Beş yıldır bir futbol kulübünün üyesiyim.", "Ich **bin seit** fünf Jahren Mitglied in einem Fußballverein."],
          ["Çocukluğumdan beri satranç oynuyorum.", "Ich **spiele seit** meiner Kindheit Schach.", "seit + Dativ: meiner"],
        ]),
        warn("✗ Ich habe seit fünf Jahren Gitarre gespielt. → ✓ Ich **spiele** seit fünf Jahren Gitarre."),
        tbl(["seit + Dativ", "Türkçesi"], [["seit einem Jahr", "bir yıldır"], ["seit zwei Monaten", "iki aydır"], ["seit meiner Kindheit", "çocukluğumdan beri"], ["seit dem Umzug", "taşınmadan beri"]]),
      ),
      sec(
        "2. Dernek ve kurs fiilleri",
        tbl(
          ["Fiil", "Türkçesi", "Örnek"],
          [
            ["Mitglied sein **in** + Dat.", "…in üyesi olmak", "Ich bin Mitglied **in einem** Verein."],
            ["sich anmelden **für** + Akk.", "…e kaydolmak", "Ich habe mich **für einen** Fotokurs angemeldet."],
            ["teilnehmen **an** + Dat.", "…e katılmak", "Ich nehme **an einem** Wettbewerb teil."],
            ["kennenlernen", "tanışmak", "neue Leute kennen**zu**lernen"],
          ]
        ),
        tip("teilnehmen ayrılan bir fiildir: Nächsten Monat **nehme** ich an einem Wettbewerb **teil**."),
      ),
      sec(
        "3. Hobiler ve dilekler",
        exm([
          ["Dieses Hobby entspannt mich.", "Bu hobi beni rahatlatıyor."],
          ["In einem Verein ist es leicht, neue Leute kennenzulernen.", "Bir dernekte yeni insanlarla tanışmak kolay."],
          ["Wenn ich mehr Zeit hätte, würde ich ein Instrument lernen.", "Daha çok vaktim olsaydı bir enstrüman öğrenirdim."],
          ["Den größten Teil meiner Freizeit verbringe ich mit meiner Familie.", "Boş zamanımın büyük kısmını ailemle geçiriyorum.", "verbringen mit"],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich spiele ___ drei Jahren Tennis.", "seit", "…dır → seit."),
        fill("Ich bin Mitglied ___ einem Chor.", "in", "Mitglied in."),
        fill("Ich habe mich ___ einen Tanzkurs angemeldet.", "für", "sich anmelden für."),
        fill("Am Samstag nehme ich ___ einem Lauf teil.", "an", "teilnehmen an."),
        fill("Wenn ich mehr Geld hätte, ___ ich ein Klavier kaufen.", "würde", "würde + mastar."),
        fill("Ich verbringe viel Zeit ___ meinen Freunden.", "mit", "verbringen mit."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Beş yıldır gitar çalıyorum.", ["Ich habe seit fünf Jahren Gitarre gespielt.", "Ich spiele seit fünf Jahren Gitarre."], 1, "seit + Präsens."),
        ch("Gelecek ay bir yarışmaya katılıyorum.", ["Nächsten Monat nehme ich an einem Wettbewerb teil.", "Nächsten Monat ich teilnehme an einem Wettbewerb."], 0, "Zaman başta → fiil 2.; teil sonda."),
        ch("Çocukluğumdan beri", ["seit meiner Kindheit", "seit meine Kindheit"], 0, "seit + Dativ."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bir fotoğraf kursuna kaydoldum.", "Ich habe mich für einen Fotokurs angemeldet.", "Partizip en sonda.", ["Ich", "habe", "mich", "für einen Fotokurs", "angemeldet."]),
        ord("Boş zamanımın büyük kısmını ailemle geçiriyorum.", "Den größten Teil meiner Freizeit verbringe ich mit meiner Familie.", "Nesne başta → fiil 2. sırada.", ["Den größten Teil", "meiner Freizeit", "verbringe", "ich", "mit meiner Familie."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Beş yıldır bir futbol kulübünün üyesiyim.", ["Ich bin seit fünf Jahren Mitglied in einem Fußballverein.", "Seit fünf Jahren bin ich Mitglied in einem Fußballverein."], "seit + Präsens; Mitglied in."),
        trn("Daha çok vaktim olsaydı bir enstrüman öğrenirdim.", ["Wenn ich mehr Zeit hätte, würde ich ein Instrument lernen."], "hätte / würde."),
      ),
    ]
  ),

  // ── Tema 11 · Durak 3 ───────────────────────────────────────────────
  lesson(
    "b1-cumle-t11-s3",
    "Gelenekler ve bayramlar",
    "Bu durakta kendi geleneklerini ve bayramlarını anlatacak, Almanya'daki bayramlarla karşılaştıracaksın. Çocukluk anılarında **Präteritum** kullanılır; konuşmada **Perfekt** de doğrudur.",
    [
      "**Es ist Tradition, dass …** ve **man** ile gelenek anlatmak",
      "Çocukluk anıları: **Als Kind freute ich mich auf …**",
      "**sich freuen auf** ve **vermissen**",
      "**zum ersten Mal** ve **beider Kulturen**",
    ],
    [
      sec(
        "1. Gelenekleri anlatmak",
        T("Gelenekler herkes için geçerli olduğu için **man** ile anlatılır. Kalıp: **Bei uns ist es Tradition, dass …** (fiil sonda)."),
        cmp([["Bizde bayramlarda büyüklerin elini öpmek gelenektir.", "Bei uns ist es Tradition, dass **man** an Feiertagen den Älteren die Hand **küsst**.", "dass → fiil sonda"]]),
        tbl(["Almanca", "Türkçe"], [["das Zuckerfest", "Ramazan Bayramı"], ["das Opferfest", "Kurban Bayramı"], ["Weihnachten", "Noel"], ["Ostern", "Paskalya"], ["Silvester", "yılbaşı gecesi"], ["der Feiertag", "resmî tatil, bayram günü"]]),
      ),
      sec(
        "2. Çocukluk anıları",
        T("Geçmişteki **alışkanlıkları** anlatırken Präteritum kullanılır. Türkçedeki „sevinir**dim**“ gibi. Perfekt de doğrudur."),
        exm([
          ["Als Kind freute ich mich immer auf das Fest.", "Çocukken bayramı hep dört gözle beklerdim.", "sich freuen auf"],
          ["Als Kind habe ich mich immer auf das Fest gefreut.", "Aynı cümle Perfekt ile.", "ikisi de doğru"],
          ["Letztes Weihnachten waren wir zum ersten Mal bei einer deutschen Familie.", "Geçen Noel ilk kez bir Alman ailenin yanındaydık.", "zum ersten Mal"],
        ]),
        tip("**sich freuen auf** = gelecek bir şeyi beklemek; **sich freuen über** = olmuş bir şeye sevinmek."),
      ),
      sec(
        "3. Burada ve orada",
        exm([
          ["Hier ist Weihnachten ein sehr großes Fest.", "Burada Noel çok büyük bir bayram."],
          ["Das Zuckerfest feiern wir auch hier.", "Ramazan Bayramı'nı burada da kutluyoruz.", "nesne başta"],
          ["Ich finde es schön, die Feste beider Kulturen zu feiern.", "İki kültürün bayramlarını kutlamayı güzel buluyorum.", "beider = her iki"],
          ["An Feiertagen vermisse ich meine Familie sehr.", "Bayramlarda ailemi çok özlüyorum.", "vermissen + Akk."],
          ["Welches ist das wichtigste Fest in deinem Land?", "Ülkendeki en önemli bayram hangisi?"],
        ]),
        warn("Türkçe „ailem**i** özlüyorum“ → vermissen doğrudan Akkusativ alır, edat yok: ✗ nach meiner Familie vermissen → ✓ meine Familie vermissen."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        "Präteritum yerine Perfekt de doğrudur.",
        fill("Bei uns ist es Tradition, ___ man Süßigkeiten verschenkt.", "dass", "Es ist Tradition, dass …"),
        fill("Als Kind ___ ich mich immer auf Weihnachten. (sich freuen, Präteritum)", "freute", "freuen → freute."),
        fill("Ich freue mich schon ___ das Fest.", "auf", "Gelecek → sich freuen auf."),
        fill("An Feiertagen ___ ich meine Eltern. (özlemek)", "vermisse", "vermissen."),
        fill("Wir waren zum ersten ___ in Deutschland an Silvester.", "Mal", "zum ersten Mal."),
        fill("Ich feiere die Feste ___ Kulturen. (her iki)", "beider", "beider Kulturen (Genitiv)."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bizde … gelenektir.", ["Bei uns ist es Tradition, dass man den Älteren die Hand küsst.", "Bei uns ist es Tradition, dass man küsst den Älteren die Hand."], 0, "dass → fiil sonda."),
        ch("Ailemi özlüyorum.", ["Ich vermisse meine Familie.", "Ich vermisse nach meiner Familie."], 0, "vermissen + Akk."),
        ch("Ramazan Bayramı'nı burada da kutluyoruz.", ["Das Zuckerfest feiern wir auch hier.", "Das Zuckerfest wir feiern auch hier."], 0, "Nesne başta → fiil 2."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Çocukken bayramı hep dört gözle beklerdim.", "Als Kind freute ich mich immer auf das Fest.", "Als Kind başta → fiil 2. sırada.", ["Als Kind", "freute", "ich", "mich", "immer", "auf das Fest."]),
        ord("İki kültürün bayramlarını kutlamayı güzel buluyorum.", "Ich finde es schön, die Feste beider Kulturen zu feiern.", "zu + mastar sonda.", ["Ich", "finde", "es", "schön,", "die Feste", "beider Kulturen", "zu", "feiern."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "Präteritum yerine Perfekt de doğru kabul edilir.",
        trn("Geçen Noel ilk kez bir Alman ailenin yanındaydık.", ["Letztes Weihnachten waren wir zum ersten Mal bei einer deutschen Familie.", "Letzte Weihnachten waren wir zum ersten Mal bei einer deutschen Familie."], "Zaman başta → waren 2. sırada."),
        trn("Bayramlarda ailemi çok özlüyorum.", ["An Feiertagen vermisse ich meine Familie sehr.", "Ich vermisse meine Familie an Feiertagen sehr."], "vermissen + Akk."),
      ),
    ]
  ),

  // ── Tema 12 · Durak 1 ───────────────────────────────────────────────
  lesson(
    "b1-cumle-t12-s1",
    "Yarı resmî mektup",
    "B1 yazma sınavında genellikle üç tür mektup gelir: arkadaşa, tanıdık birine (yarı resmî) ve bir kuruma (resmî). Bu durakta özellikle **yarı resmî** mektubu öğreneceksin: komşuna, öğretmenine, ev sahibine… **Sie** dersin ama ton samimidir.",
    [
      "Üç mektup türünde **hitap ve kapanış**",
      "Kibar soru: **Ich wollte Sie fragen, ob …**",
      "Gelememek ve yeni tarih önermek",
      "Haber vermek ve teşekkür etmek",
    ],
    [
      sec(
        "1. Üç mektup türü",
        tbl(
          ["Tür", "Hitap", "Hitap şekli", "Kapanış"],
          [
            ["Arkadaşa", "Liebe Anna, / Lieber Tom,", "du", "Viele Grüße / Liebe Grüße, Selin"],
            ["Yarı resmî", "Liebe Frau Meier, / Lieber Herr Meier,", "**Sie**", "Herzliche Grüße / Viele Grüße, Selin"],
            ["Resmî", "Sehr geehrte Frau Meier, / Sehr geehrte Damen und Herren,", "Sie", "Mit freundlichen Grüßen, Selin Demir"],
          ]
        ),
        warn("Hitap ve kapanış uyumlu olmalı: „Liebe Frau Meier“ ile başlayıp „du“ ile devam etmek **yanlış**. Liebe Frau … → **Sie**."),
        tip("Kadın: **Liebe** Frau Meier, erkek: **Lieber** Herr Meier. Hitaptan sonra virgül, ilk kelime küçük harf."),
      ),
      sec(
        "2. Kibar soru ve öneri",
        T("**Ich wollte Sie fragen, ob …** çok kibar bir soru kalıbıdır. Türkçede „…**ıp …madığınızı** sormak istemiştim“ gibi düşün. ob-cümlesinde fiil sona gider."),
        exm([
          ["Ich wollte Sie fragen, ob Sie nächsten Samstag Zeit haben.", "Gelecek cumartesi vaktiniz olup olmadığını sormak istemiştim."],
          ["Darf ich einen anderen Termin vorschlagen?", "Başka bir tarih önerebilir miyim?"],
          ["Leider kann ich nicht zur Versammlung kommen, weil ich einen Arzttermin habe.", "Maalesef toplantıya gelemiyorum, çünkü doktor randevum var.", "weil → fiil sonda"],
        ]),
      ),
      sec(
        "3. Haber ve teşekkür",
        exm([
          ["Liebe Frau Meier, wir haben uns lange nicht gesehen.", "Sevgili Bayan Meier, uzun zamandır görüşmedik."],
          ["Ich möchte Ihnen eine Neuigkeit mitteilen: Wir haben ein Baby bekommen!", "Size bir haber vermek istiyorum: Bebeğimiz oldu!", "mitteilen = bildirmek"],
          ["Vielen Dank für Ihre Hilfe, das werde ich nie vergessen.", "Yardımınız için çok teşekkürler, bunu asla unutmayacağım."],
          ["Ich freue mich auf Ihre Antwort.", "Cevabınızı dört gözle bekliyorum."],
        ]),
        tip("Sınavda her maddeye (Leitpunkt) en az bir-iki cümle yaz ve **weil, dass, ob** gibi bağlaçlarla cümleleri birleştir."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("___ Frau Meier, (yarı resmî)", "Liebe", "Dişil → Liebe."),
        fill("___ Herr Schulz, (yarı resmî)", "Lieber", "Eril → Lieber."),
        fill("Ich wollte Sie fragen, ___ Sie am Sonntag Zeit haben.", "ob", "…ıp …madığını → ob."),
        fill("Leider kann ich nicht kommen, ___ ich arbeiten muss.", "weil", "weil + fiil sonda."),
        fill("Ich möchte Ihnen eine Neuigkeit ___. (bildirmek)", "mitteilen", "mitteilen."),
        fill("Ich freue mich ___ Ihre Antwort.", "auf", "sich freuen auf."),
      ),
      grp(
        "B. Hangisi uyumlu?",
        undefined,
        ch("Liebe Frau Meier, …", ["… hast du am Samstag Zeit?", "… haben Sie am Samstag Zeit?"], 1, "Liebe Frau … → Sie."),
        ch("Resmî bir mektubun kapanışı", ["Liebe Grüße", "Mit freundlichen Grüßen"], 1, "Resmî → Mit freundlichen Grüßen."),
        ch("Gelecek cumartesi vaktiniz olup olmadığını sormak istemiştim.", ["Ich wollte Sie fragen, ob Sie nächsten Samstag Zeit haben.", "Ich wollte Sie fragen, ob haben Sie nächsten Samstag Zeit."], 0, "ob → fiil sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Başka bir tarih önerebilir miyim?", "Darf ich einen anderen Termin vorschlagen?", "Soru: modal başta, mastar sonda.", ["Darf", "ich", "einen anderen Termin", "vorschlagen?"]),
        ord("Maalesef toplantıya gelemiyorum, çünkü doktor randevum var.", "Leider kann ich nicht zur Versammlung kommen, weil ich einen Arzttermin habe.", "weil-cümlesinde fiil sonda.", ["Leider", "kann", "ich", "nicht", "zur Versammlung", "kommen,", "weil", "ich", "einen Arzttermin", "habe."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Yardımınız için çok teşekkürler, bunu asla unutmayacağım.", ["Vielen Dank für Ihre Hilfe, das werde ich nie vergessen.", "Vielen Dank für Ihre Hilfe, ich werde das nie vergessen."], "Futur: werde … vergessen."),
        trn("Sevgili Bayan Meier, uzun zamandır görüşmedik.", ["Liebe Frau Meier, wir haben uns lange nicht gesehen.", "Liebe Frau Meier, wir haben uns schon lange nicht gesehen."], "sich sehen → haben uns gesehen."),
      ),
    ]
  ),

  // ── Tema 12 · Durak 2 ───────────────────────────────────────────────
  lesson(
    "b1-cumle-t12-s2",
    "Sunum yapmak",
    "B1 konuşma sınavında kısa bir sunum yaparsın: konuyu tanıtır, kendi deneyimini anlatır, ülkendeki durumu karşılaştırır, artıları-eksileri ve fikrini söyler, teşekkür edersin. Bu durakta sunumun her bölümü için hazır kalıpları öğreneceksin.",
    [
      "Sunumun 5 bölümü ve geçiş kalıpları",
      "**Zuerst … / Danach … / Kommen wir nun zu … / Zum Schluss …**",
      "Fikir: **Meiner Meinung nach überwiegen die Vorteile**",
      "Partnerin sunumuna tepki ve soru sormak",
    ],
    [
      sec(
        "1. Sunumun yapısı",
        tbl(
          ["Bölüm", "Kalıp"],
          [
            ["1. Giriş", "Heute möchte ich Ihnen das Thema … präsentieren. / Meine Präsentation besteht aus vier Teilen."],
            ["2. Deneyim", "Meine eigene Erfahrung ist folgende: … / Ich persönlich …"],
            ["3. Ülkendeki durum", "In meinem Heimatland ist es so, dass …"],
            ["4. Artı / eksi + fikir", "Kommen wir nun zu den Vor- und Nachteilen. / Meiner Meinung nach …"],
            ["5. Kapanış", "Zum Schluss möchte ich mich für Ihre Aufmerksamkeit bedanken."],
          ]
        ),
        tip("Geçiş kelimeleri cümlenin 1. sırasındadır, arkasından **fiil** gelir: Zuerst **möchte** ich … / Danach **erzähle** ich … / Zum Schluss **möchte** ich …"),
      ),
      sec(
        "2. Kalıplar cümlede",
        exm([
          ["Heute möchte ich Ihnen das Thema Homeoffice präsentieren.", "Bugün size evden çalışma konusunu sunmak istiyorum."],
          ["Meine Präsentation besteht aus vier Teilen.", "Sunumum dört bölümden oluşuyor.", "bestehen aus + Dativ"],
          ["Meine eigene Erfahrung ist folgende: Ich arbeite seit zwei Jahren im Homeoffice.", "Kendi deneyimim şöyle: İki yıldır evden çalışıyorum.", "seit + Präsens"],
          ["Kommen wir nun zu den Vor- und Nachteilen.", "Şimdi avantaj ve dezavantajlara geçelim.", "fiil başta: öneri"],
          ["Meiner Meinung nach überwiegen die Vorteile.", "Bence avantajlar ağır basıyor.", "überwiegen = ağır basmak"],
          ["Zum Schluss möchte ich mich für Ihre Aufmerksamkeit bedanken.", "Son olarak ilginiz için teşekkür etmek istiyorum.", "sich bedanken für"],
        ]),
      ),
      sec(
        "3. Partnerin sunumundan sonra",
        T("Sınavda partnerinin sunumuna kısa bir geri bildirim verir ve bir soru sorarsın. Sana soru sorulduğunda anlamadıysan kibarca tekrar iste."),
        exm([["Ich fand deine Präsentation sehr interessant.", "Sunumunu çok ilginç buldum."], ["Ich habe die Frage nicht verstanden. Können Sie sie bitte wiederholen?", "Soruyu anlamadım. Lütfen tekrarlar mısınız?", "die Frage → sie"], ["Darf ich dich etwas fragen? Wie ist das in deinem Land?", "Sana bir şey sorabilir miyim? Senin ülkende nasıl?"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Heute möchte ich Ihnen das Thema „Sport“ ___.", "präsentieren", "präsentieren / vorstellen."),
        fill("Meine Präsentation besteht ___ drei Teilen.", "aus", "bestehen aus."),
        fill("___ wir nun zu den Vor- und Nachteilen.", "Kommen", "Kommen wir nun zu …"),
        fill("Meiner Meinung nach ___ die Vorteile. (ağır basmak)", "überwiegen", "überwiegen."),
        fill("Zum Schluss möchte ich mich für Ihre Aufmerksamkeit ___.", "bedanken", "sich bedanken für."),
        fill("Ich arbeite ___ zwei Jahren im Homeoffice.", "seit", "seit + Präsens."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Son olarak teşekkür etmek istiyorum.", ["Zum Schluss ich möchte mich bedanken.", "Zum Schluss möchte ich mich bedanken."], 1, "Zum Schluss + fiil."),
        ch("Sunumum dört bölümden oluşuyor.", ["Meine Präsentation besteht aus vier Teilen.", "Meine Präsentation besteht von vier Teilen."], 0, "bestehen aus."),
        ch("Soruyu anlamadım. Tekrarlar mısınız?", ["Können Sie sie bitte wiederholen?", "Können Sie ihn bitte wiederholen?"], 0, "die Frage → sie."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bugün size evden çalışma konusunu sunmak istiyorum.", "Heute möchte ich Ihnen das Thema Homeoffice präsentieren.", "Heute başta → möchte 2. sırada.", ["Heute", "möchte", "ich", "Ihnen", "das Thema", "Homeoffice", "präsentieren."]),
        ord("Şimdi avantaj ve dezavantajlara geçelim.", "Kommen wir nun zu den Vor- und Nachteilen.", "Öneri: fiil başta.", ["Kommen", "wir", "nun", "zu den Vor- und Nachteilen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Sunumunu çok ilginç buldum.", ["Ich fand deine Präsentation sehr interessant.", "Ich finde deine Präsentation sehr interessant."], "finden → fand."),
        trn("Bence avantajlar ağır basıyor.", ["Meiner Meinung nach überwiegen die Vorteile."], "Meiner Meinung nach + fiil."),
      ),
    ]
  ),

  // ── Tema 12 · Durak 3 ───────────────────────────────────────────────
  lesson(
    "b1-cumle-t12-s3",
    "Birlikte plan yapmak",
    "B1 konuşma sınavının ilk bölümünde bir partnerle birlikte bir şey planlarsın: bir parti, bir gezi, bir ziyaret… Önemli olan öneri yapmak, partnerinin önerisine tepki vermek ve sonunda **uzlaşmak**. Bu durakta bunun için gereken kalıpları öğreneceksin.",
    [
      "Öneri: **Sollen wir …? / Wollen wir …? / Lass uns …**",
      "Zaman ve yer: **Wann treffen wir uns? Passt dir …?**",
      "Tepki: **Gute Idee, aber … / Ich finde … praktischer, weil …**",
      "Görev paylaşımı ve özet: **Ich kann … / Dann fassen wir zusammen: …**",
    ],
    [
      sec(
        "1. Öneri yapmak",
        tbl(
          ["Kalıp", "Türkçesi"],
          [["Sollen wir …?", "…elim mi?"], ["Wollen wir …?", "…elim mi? (daha samimi)"], ["Lass uns … / Lasst uns …", "Hadi …elim"], ["Wie wäre es mit …?", "… nasıl olur?"], ["Ich schlage vor, …", "…öneriyorum"]]
        ),
        exm([["Sollen wir für unsere Kollegin eine Abschiedsparty organisieren?", "İş arkadaşımız için bir veda partisi düzenleyelim mi?"], ["Lass uns von allen zehn Franken für das Geschenk sammeln.", "Hediye için herkesten on frank toplayalım.", "lass uns + mastar sonda"]]),
      ),
      sec(
        "2. Zaman, tepki ve gerekçe",
        exm([
          ["Wann treffen wir uns? Passt dir Freitag?", "Ne zaman buluşuyoruz? Cuma sana uyar mı?", "passen + Dativ"],
          ["Ich finde ein Restaurant praktischer, weil dann niemand kochen muss.", "Restoranı daha pratik buluyorum, çünkü o zaman kimse yemek yapmak zorunda kalmaz."],
          ["Gute Idee, aber ich finde das zu teuer.", "İyi fikir ama bence bu çok pahalı.", "zu teuer = fazla pahalı"],
        ]),
        tip("Sınavda sadece „Ja“ deme! Gerekçe ekle: Das finde ich gut, **weil** … / Ich bin dagegen, **weil** …"),
        warn("„Cuma **sana** uyar mı?“ → passen **Dativ** alır: Passt **dir** Freitag? (✗ Passt du Freitag?)"),
      ),
      sec(
        "3. Görev paylaşımı ve uzlaşma",
        exm([
          ["Ich kann den Kuchen mitbringen. Kaufst du die Getränke?", "Ben pastayı getirebilirim. İçecekleri sen alır mısın?"],
          ["Gut, dann fassen wir zusammen: Samstag um sieben Uhr bei uns.", "Tamam, o zaman özetleyelim: Cumartesi saat yedide bizde.", "zusammenfassen"],
          ["Einverstanden!", "Anlaştık!"],
        ]),
        tbl(["Uzlaşma", "Türkçesi"], [["Einverstanden!", "Anlaştık! / Kabul!"], ["Abgemacht!", "Tamamdır!"], ["Das machen wir so.", "Böyle yapalım."], ["Dann sind wir uns einig.", "O zaman anlaştık."]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("___ wir am Samstag zusammen kochen? (…elim mi?)", ["Sollen", "Wollen"], "Öneri sorusu → Sollen / Wollen wir …?"),
        fill("Passt ___ Freitag? (sana)", "dir", "passen + Dativ → dir."),
        fill("Ich finde ein Picknick besser, ___ das Wetter schön ist.", "weil", "Gerekçe → weil."),
        fill("Gute Idee, ___ das ist zu teuer.", "aber", "…, aber …"),
        fill("___ uns zusammen ein Geschenk kaufen. (Hadi)", "Lass", "Lass uns + mastar."),
        fill("Gut, dann fassen wir ___: Sonntag um drei.", "zusammen", "zusammenfassen."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Cuma sana uyar mı?", ["Passt du Freitag?", "Passt dir Freitag?"], 1, "passen + Dativ."),
        ch("Restoranı daha pratik buluyorum, çünkü…", ["…, weil dann niemand kochen muss.", "…, weil dann muss niemand kochen."], 0, "weil → fiil sonda."),
        ch("Partnerin önerisine sınavda en iyi tepki", ["Ja.", "Gute Idee, aber ich finde das zu teuer. Wie wäre es mit …?"], 1, "Tepki + gerekçe + yeni öneri."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("İş arkadaşımız için bir veda partisi düzenleyelim mi?", "Sollen wir für unsere Kollegin eine Abschiedsparty organisieren?", "Soru: sollen başta, mastar sonda.", ["Sollen", "wir", "für unsere Kollegin", "eine Abschiedsparty", "organisieren?"]),
        ord("Hediye için herkesten on frank toplayalım.", "Lass uns von allen zehn Franken für das Geschenk sammeln.", "lass uns … mastar sonda.", ["Lass", "uns", "von allen", "zehn Franken", "für das Geschenk", "sammeln."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Ben pastayı getirebilirim. İçecekleri sen alır mısın?", ["Ich kann den Kuchen mitbringen. Kaufst du die Getränke?"], "mitbringen sonda; soru fiille başlar."),
        trn("Ne zaman buluşuyoruz? Cuma sana uyar mı?", ["Wann treffen wir uns? Passt dir Freitag?", "Wann treffen wir uns? Passt dir der Freitag?"], "sich treffen; passen + Dativ."),
      ),
    ]
  ),
];
