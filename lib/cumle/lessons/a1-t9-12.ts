import type { CumleLesson } from "./types";
import { T, tip, warn, tbl, cmp, exm, sec, fill, ch, ord, trn, grp, lesson, ORDER_HINT } from "./h";

// A1 Tema 9–12 çalışma sayfaları
export const A1_LESSONS_T9_12: CumleLesson[] = [
  // ── Tema 9 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t9-s1",
    "Giysiler ve renkler",
    "Bu durakta mağazada giysi aramayı, renk ve beden sormayı öğreneceksin.",
    [
      "Giysi ve renk kelimeleri",
      "Mağazada: **Ich suche … / Haben Sie das in Blau?**",
      "Beden: **Welche Größe haben Sie?**",
      "**tragen** (giymek): ich trage, du trägst",
    ],
    [
      sec(
        "1. Giysiler ve renkler",
        tbl(["der", "die", "das"], [["der Pullover (kazak)", "die Jacke (ceket, mont)", "das Hemd (gömlek)"], ["der Rock (etek)", "die Hose (pantolon)", "das Kleid (elbise)"], ["der Schuh (ayakkabı)", "die Bluse (bluz)", "das T-Shirt (tişört)"]]),
        tbl(["Renk", "Türkçe"], [["rot", "kırmızı"], ["blau", "mavi"], ["grün", "yeşil"], ["gelb", "sarı"], ["schwarz", "siyah"], ["weiß", "beyaz"], ["grau", "gri"]]),
      ),
      sec(
        "2. Mağazada",
        cmp([["Bir ceket arıyorum.", "Ich suche **eine** Jacke.", "suchen + Akk."], ["Bunun mavisi var mı?", "Haben Sie das **in Blau**?", "in + renk"], ["Hangi bedeni giyiyorsunuz?", "**Welche Größe** haben Sie?"], ["Gömlek ne kadar?", "Was kostet das Hemd?"]]),
        exm([["Ich möchte einen blauen Pullover.", "Mavi bir kazak istiyorum.", "kalıp: einen blauen"], ["Ich schaue nur, danke.", "Sadece bakıyorum, teşekkürler."]]),
        tip("Renk isimden önce gelince ek alır: einen blau**en** Pullover. Şimdilik kalıp olarak öğren; renk **sein**'dan sonra ek almaz: Der Pullover ist blau."),
      ),
      sec(
        "3. tragen: giymek",
        tbl(["Şahıs", "tragen"], [["ich", "trage"], ["du", "tr**ä**gst"], ["er / sie", "tr**ä**gt"], ["wir / Sie", "tragen"]]),
        exm([["Im Winter trage ich eine Jacke.", "Kışın mont giyerim.", "Im Winter başta → fiil 2."], ["Was ist deine Lieblingsfarbe?", "En sevdiğin renk ne?"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich suche ___ Jacke. (die Jacke)", "eine", "Dişil → eine."),
        fill("Haben Sie das ___ Blau?", "in", "in + renk."),
        fill("Welche ___ haben Sie? (beden)", "Größe", "die Größe."),
        fill("Im Winter ___ ich eine Jacke. (tragen)", "trage", "ich → trage."),
        fill("Er ___ gern Schwarz. (tragen)", "trägt", "er → trägt."),
        fill("Ich ___ nur, danke. (bakmak)", "schaue", "schauen."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Kışın mont giyerim.", ["Im Winter ich trage eine Jacke.", "Im Winter trage ich eine Jacke."], 1, "Zaman başta → fiil 2."),
        ch("Bunun mavisi var mı?", ["Haben Sie das in Blau?", "Haben Sie das mit Blau?"], 0, "in Blau."),
        ch("Kazak mavi.", ["Der Pullover ist blau.", "Der Pullover ist blauen."], 0, "sein'dan sonra ek yok."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Mavi bir kazak istiyorum.", "Ich möchte einen blauen Pullover.", "möchten + Akk.", ["Ich", "möchte", "einen", "blauen", "Pullover."]),
        ord("Hangi bedeni giyiyorsunuz?", "Welche Größe haben Sie?", "Soru kelimesi + isim + fiil + özne.", ["Welche", "Größe", "haben", "Sie?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bir ceket arıyorum.", ["Ich suche eine Jacke."], "suchen + Akk."),
        trn("Sadece bakıyorum, teşekkürler.", ["Ich schaue nur, danke.", "Ich gucke nur, danke."], "nur = sadece."),
      ),
    ]
  ),

  // ── Tema 9 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t9-s2",
    "Denemek ve beğenmek",
    "Bu durakta kıyafet denemeyi ve beğenip beğenmediğini söylemeyi öğreneceksin. Burada iki ilginç fiil var: **gefallen** (hoşuna gitmek) ve **passen** (olmak, uymak). İkisi de **Dativ** ister: **mir, dir**.",
    [
      "**gefallen** ve **passen** + mir / dir",
      "Fazlalık: **zu groß, zu klein, zu teuer**",
      "Denemek: **Kann ich das anprobieren?**",
      "Fikir: **Wie findest du …? / Das steht dir gut.**",
    ],
    [
      sec(
        "1. gefallen ve passen",
        T("Türkçede „Ceket **hoşuma gidiyor**“ deriz: ceket özne, „bana“ da var. Almanca da aynı mantıkla çalışır: **Die Jacke gefällt mir.** (Ceket bana hoş geliyor.) Burada **mir** = bana, **dir** = sana."),
        cmp([["Ceketi beğendim.", "Die Jacke **gefällt mir**.", "ceket özne"], ["Pantolon bana olmuyor.", "Die Hose **passt mir** nicht.", "passen + Dativ"], ["Bu sana çok yakışıyor.", "Das **steht dir** sehr gut.", "stehen = yakışmak"]]),
        warn("✗ Ich gefalle die Jacke. → ✓ Die Jacke gefällt **mir**. (Özne kıyafet!)"),
        tip("Çoğul kıyafette fiil çoğul olur: Die Schuhe **gefallen** mir."),
      ),
      sec(
        "2. zu: fazla",
        T("„Çok büyük“ derken bir sorun varsa **zu** kullanılır (fazla büyük). **sehr** ise sadece „çok“ demektir, sorun yoktur."),
        cmp([["Bu fazla büyük.", "Das ist **zu** groß.", "sorun var"], ["Bu çok güzel.", "Das ist **sehr** schön.", "sorun yok"]]),
        exm([["Haben Sie das eine Nummer größer?", "Bunun bir beden büyüğü var mı?"]]),
      ),
      sec(
        "3. Denemek ve fikir sormak",
        exm([
          ["Kann ich das anprobieren?", "Bunu deneyebilir miyim?", "anprobieren = denemek"],
          ["Wo sind die Umkleidekabinen?", "Soyunma kabinleri nerede?"],
          ["Wie findest du den Pullover?", "Kazağı nasıl buluyorsun?", "der → den"],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Die Jacke gefällt ___. (bana)", "mir", "bana → mir."),
        fill("Die Hose passt ___ nicht. (bana)", "mir", "passen + Dativ."),
        fill("Das steht ___ sehr gut. (sana)", "dir", "sana → dir."),
        fill("Die Schuhe ___ mir. (gefallen)", "gefallen", "Çoğul → gefallen."),
        fill("Das ist ___ teuer. (fazla)", "zu", "Fazla → zu."),
        fill("Kann ich das ___? (denemek)", "anprobieren", "anprobieren."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Ceketi beğendim.", ["Ich gefalle die Jacke.", "Die Jacke gefällt mir."], 1, "Kıyafet özne."),
        ch("Bu fazla küçük (olmuyor).", ["Das ist zu klein.", "Das ist sehr klein."], 0, "Sorun var → zu."),
        ch("Kazağı nasıl buluyorsun?", ["Wie findest du der Pullover?", "Wie findest du den Pullover?"], 1, "Akk. → den."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Pantolon bana olmuyor.", "Die Hose passt mir nicht.", "nicht sonda.", ["Die Hose", "passt", "mir", "nicht."]),
        ord("Bunun bir beden büyüğü var mı?", "Haben Sie das eine Nummer größer?", "Soru: fiil başta.", ["Haben", "Sie", "das", "eine Nummer", "größer?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bu sana çok yakışıyor.", ["Das steht dir sehr gut."], "stehen + Dativ."),
        trn("Bunu deneyebilir miyim?", ["Kann ich das anprobieren?"], "können + mastar sonda."),
      ),
    ]
  ),

  // ── Tema 9 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t9-s3",
    "Ödeme ve iade",
    "Bu durakta kasada ödeme yapmayı, indirim sormayı ve bir ürünü değiştirmeyi öğreneceksin.",
    [
      "Karar: **Ich nehme …**",
      "Ödeme: **mit Karte / bar zahlen**",
      "Değişim: **umtauschen** (ayrılabilir) ve **Kassenbon**",
      "Kibar rica: **Können Sie das bitte einpacken?**",
    ],
    [
      sec(
        "1. Karar ve ödeme",
        cmp([["Ceketi alıyorum.", "Ich **nehme** die Jacke.", "nehmen = almak (karar)"], ["Kartla ödeyebilir miyim?", "Kann ich **mit Karte** zahlen?"], ["Nakit ödüyorum.", "Ich zahle **bar**."]]),
        exm([["Gibt es einen Rabatt?", "İndirim var mı?", "der Rabatt → einen"], ["Das ist mir leider zu teuer. Danke.", "Bu benim için maalesef çok pahalı. Teşekkürler."]]),
      ),
      sec(
        "2. Değişim ve fiş",
        T("**umtauschen** (değiştirmek) ayrılabilen bir fiildir. Modal fiille birlikte kullanınca ayrılmaz, birleşik hâlde sona gider."),
        exm([["Kann ich das umtauschen?", "Bunu değiştirebilir miyim?", "modal + birleşik mastar"], ["Ich tausche die Hose um.", "Pantolonu değiştiriyorum.", "tek başına: ayrılır"], ["Haben Sie den Kassenbon?", "Fişiniz var mı?", "der Kassenbon → den"]]),
      ),
      sec(
        "3. Rica ve saat",
        exm([["Können Sie das bitte einpacken?", "Bunu paketleyebilir misiniz lütfen?", "einpacken"], ["Wann schließt das Geschäft?", "Mağaza ne zaman kapanıyor?", "schließen = kapanmak"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich ___ die Jacke. (almak, karar)", "nehme", "nehmen."),
        fill("Kann ich mit ___ zahlen? (kart)", "Karte", "mit Karte."),
        fill("Ich zahle ___. (nakit)", "bar", "bar zahlen."),
        fill("Gibt es ___ Rabatt? (der Rabatt)", "einen", "Akk. → einen."),
        fill("Kann ich das ___? (değiştirmek)", "umtauschen", "Modal + birleşik mastar."),
        fill("Ich tausche die Hose ___.", "um", "umtauschen: um sonda."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bunu değiştirebilir miyim?", ["Kann ich das tauschen um?", "Kann ich das umtauschen?"], 1, "Modal ile ayrılmaz."),
        ch("Mağaza ne zaman kapanıyor?", ["Wann schließt das Geschäft?", "Wann das Geschäft schließt?"], 0, "Soru: fiil 2. sırada."),
        ch("Fişiniz var mı?", ["Haben Sie der Kassenbon?", "Haben Sie den Kassenbon?"], 1, "Akk. → den."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bunu paketleyebilir misiniz lütfen?", "Können Sie das bitte einpacken?", "Modal başta, mastar sonda.", ["Können", "Sie", "das", "bitte", "einpacken?"]),
        ord("Kartla ödeyebilir miyim?", "Kann ich mit Karte zahlen?", "Modal başta, mastar sonda.", ["Kann", "ich", "mit Karte", "zahlen?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("İndirim var mı?", ["Gibt es einen Rabatt?"], "Gibt es + Akk."),
        trn("Ceketi alıyorum.", ["Ich nehme die Jacke."], "nehmen."),
      ),
    ]
  ),

  // ── Tema 10 · Durak 1 ───────────────────────────────────────────────
  lesson(
    "a1-cumle-t10-s1",
    "Neren ağrıyor?",
    "Bu durakta vücut bölümlerini ve ağrıları anlatmayı öğreneceksin. Almancada ağrıyı söylemenin iki yolu var: **Mein Kopf tut weh.** ve **Ich habe Kopfschmerzen.**",
    [
      "Vücut bölümleri",
      "**weh tun**: tut weh / tun weh",
      "**-schmerzen haben**: Kopfschmerzen, Bauchschmerzen",
      "Hastalık kalıpları: **Ich habe Fieber. / Mir ist schlecht.**",
    ],
    [
      sec(
        "1. Vücut",
        tbl(["der", "die", "das"], [["der Kopf (baş)", "die Hand (el)", "das Bein (bacak)"], ["der Bauch (karın)", "die Nase (burun)", "das Auge (göz)"], ["der Rücken (sırt)", "die Schulter (omuz)", "das Ohr (kulak)"], ["der Fuß (ayak)", "", "das Knie (diz)"]]),
      ),
      sec(
        "2. İki yol",
        cmp([["Başım ağrıyor.", "Mein Kopf **tut weh**.", "tekil → tut"], ["Ayaklarım ağrıyor.", "Meine Füße **tun weh**.", "çoğul → tun"], ["Baş ağrım var.", "Ich habe **Kopfschmerzen**.", "Kopf + Schmerzen"]]),
        tip("Kelime birleştirme: Kopf + Schmerzen = **Kopfschmerzen**, Bauch + Schmerzen = **Bauchschmerzen**, Zahn + Schmerzen = **Zahnschmerzen**."),
        exm([["Was tut dir weh?", "Neren ağrıyor?", "dir = sana"]]),
      ),
      sec(
        "3. Hastalık kalıpları",
        exm([
          ["Ich habe Fieber.", "Ateşim var."],
          ["Ich bin krank.", "Hastayım."],
          ["Mir ist schlecht.", "Midem bulanıyor.", "Mir ist … = bana … geliyor"],
          ["Gute Besserung!", "Geçmiş olsun!"],
        ]),
        warn("„Midem bulanıyor“ → ✗ Ich bin schlecht. (= Ben kötüyüm) → ✓ **Mir ist** schlecht."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Mein Kopf ___ weh.", "tut", "Tekil → tut."),
        fill("Meine Füße ___ weh.", "tun", "Çoğul → tun."),
        fill("Ich habe ___. (baş ağrısı)", "Kopfschmerzen", "Kopf + Schmerzen."),
        fill("Ich habe ___. (ateş)", "Fieber", "Fieber haben."),
        fill("___ ist schlecht. (bana)", "Mir", "Mir ist schlecht."),
        fill("Gute ___! (Geçmiş olsun)", "Besserung", "Gute Besserung."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Sırtım ağrıyor.", ["Mein Rücken tut weh.", "Mein Rücken tun weh."], 0, "Tekil → tut."),
        ch("Midem bulanıyor.", ["Ich bin schlecht.", "Mir ist schlecht."], 1, "Mir ist schlecht."),
        ch("Neren ağrıyor?", ["Was tut dir weh?", "Was tust du weh?"], 0, "Was tut dir weh?"),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Ayaklarım ağrıyor.", "Meine Füße tun weh.", "Çoğul özne + tun weh.", ["Meine Füße", "tun", "weh."]),
        ord("Neren ağrıyor?", "Was tut dir weh?", "Soru kelimesi + fiil + dir + weh.", ["Was", "tut", "dir", "weh?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Baş ağrım var.", ["Ich habe Kopfschmerzen.", "Mein Kopf tut weh."], "İki yol da doğru."),
        trn("Hastayım.", ["Ich bin krank."], "krank sein."),
      ),
    ]
  ),

  // ── Tema 10 · Durak 2 ───────────────────────────────────────────────
  lesson(
    "a1-cumle-t10-s2",
    "Doktorda",
    "Bu durakta doktorda konuşmayı öğreneceksin. Doktor sana ne yapman gerektiğini söyler: **müssen** (zorunda olmak) ve **dürfen** (izinli olmak) modal fiilleri burada çok kullanılır.",
    [
      "**müssen** ve **dürfen** çekimi",
      "**nicht dürfen** = yasak, …mamalısın",
      "Doktorun emirleri: **Nehmen Sie …!**",
      "**Seit wann …?** ve muayene kalıpları",
    ],
    [
      sec(
        "1. müssen ve dürfen",
        T("Türkçede „yatakta **kalmalısınız**“ deriz. Almancada **müssen** çekilir, asıl fiil sona gider. **dürfen** izin verir; **nicht dürfen** ise yasaktır: „sigara **içmemelisiniz**“."),
        tbl(["Şahıs", "müssen", "dürfen"], [["ich", "**muss**", "**darf**"], ["du", "musst", "darfst"], ["er / sie", "**muss**", "**darf**"], ["wir / Sie", "müssen", "dürfen"]]),
        cmp([["Doktora gitmem gerekiyor.", "Ich **muss** zum Arzt **gehen**."], ["Yatakta kalmalısınız.", "Sie **müssen** im Bett **bleiben**."], ["Sigara içmemelisiniz.", "Sie **dürfen** nicht **rauchen**.", "nicht dürfen = yasak"]]),
        warn("Türkçedeki „-mamalısın“ çoğu zaman **nicht dürfen** olur, „nicht müssen“ değil! „Sie müssen nicht rauchen“ = „Sigara içmek zorunda değilsiniz“."),
      ),
      sec(
        "2. Doktorun söyledikleri",
        exm([
          ["Nehmen Sie die Tabletten dreimal am Tag.", "Tabletleri günde üç kez alın.", "emir: fiil + Sie"],
          ["Ich schreibe Ihnen ein Rezept.", "Size bir reçete yazıyorum."],
          ["Seit wann haben Sie Schmerzen?", "Ne zamandan beri ağrınız var?", "seit wann = ne zamandan beri"],
          ["Kann ich bitte Ihre Versichertenkarte haben?", "Sigorta kartınızı alabilir miyim lütfen?"],
        ]),
      ),
      sec(
        "3. Senin söyleyeceklerin",
        exm([["Ich brauche eine Krankmeldung.", "Bir rapora (hastalık belgesine) ihtiyacım var."], ["Seit drei Tagen habe ich Fieber.", "Üç gündür ateşim var.", "seit + Dativ"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich ___ zum Arzt gehen. (müssen)", "muss", "ich → muss."),
        fill("Sie ___ im Bett bleiben. (müssen)", "müssen", "Sie → müssen."),
        fill("Sie ___ nicht rauchen. (dürfen)", "dürfen", "Sie → dürfen."),
        fill("Du ___ keinen Alkohol trinken. (dürfen)", "darfst", "du → darfst."),
        fill("___ Sie die Tabletten dreimal am Tag. (nehmen, emir)", "Nehmen", "Emir: Nehmen Sie."),
        fill("Seit ___ haben Sie Schmerzen?", "wann", "Seit wann?"),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Sigara içmemelisiniz (yasak).", ["Sie müssen nicht rauchen.", "Sie dürfen nicht rauchen."], 1, "Yasak → nicht dürfen."),
        ch("Yatakta kalmalısınız.", ["Sie müssen im Bett bleiben.", "Sie müssen bleiben im Bett."], 0, "Mastar sonda."),
        ch("Ne zamandan beri ağrınız var?", ["Seit wann haben Sie Schmerzen?", "Seit wann Sie haben Schmerzen?"], 0, "Soru: fiil 2. sırada."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Tabletleri günde üç kez alın.", "Nehmen Sie die Tabletten dreimal am Tag.", "Emir: fiil + Sie.", ["Nehmen", "Sie", "die Tabletten", "dreimal am Tag."]),
        ord("Doktora gitmem gerekiyor.", "Ich muss zum Arzt gehen.", "muss 2. sırada, gehen sonda.", ["Ich", "muss", "zum Arzt", "gehen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Size bir reçete yazıyorum.", ["Ich schreibe Ihnen ein Rezept."], "Ihnen = size."),
        trn("Bir rapora ihtiyacım var.", ["Ich brauche eine Krankmeldung.", "Ich brauche eine Krankschreibung."], "brauchen + Akk."),
      ),
    ]
  ),

  // ── Tema 10 · Durak 3 ───────────────────────────────────────────────
  lesson(
    "a1-cumle-t10-s3",
    "Randevu ve haber vermek",
    "Bu durakta telefonda doktordan randevu almayı, randevuyu iptal etmeyi ve hasta olduğunda işe ya da kursa haber vermeyi öğreneceksin.",
    [
      "Randevu: **Ich möchte einen Termin.**",
      "İptal: **absagen** (ayrılabilir)",
      "Haber vermek: **Ich bin krank und kann heute nicht kommen.**",
      "Acil durum: **Notfall, Notapotheke**",
    ],
    [
      sec(
        "1. Randevu almak ve iptal etmek",
        exm([
          ["Ich möchte einen Termin.", "Bir randevu istiyorum.", "der Termin → einen"],
          ["Können Sie morgen um zehn Uhr kommen?", "Yarın saat onda gelebilir misiniz?"],
          ["Ich möchte meinen Termin absagen.", "Randevumu iptal etmek istiyorum.", "absagen = iptal etmek"],
        ]),
        tip("**absagen** ayrılabilir: Ich **sage** den Termin **ab**. Modal fiille birlikte birleşik kalır: Ich möchte den Termin **absagen**."),
      ),
      sec(
        "2. Haber vermek: und ile iki cümle",
        T("**und** (ve) iki cümleyi bağlar ve **kelime sırasını değiştirmez**. Aynı özne ikinci kez söylenmeyebilir."),
        cmp([["Hastayım ve bugün gelemiyorum.", "Ich bin krank **und** kann heute nicht kommen.", "ich tekrar edilmez"]]),
        exm([["Der Arzt hat mich drei Tage krankgeschrieben.", "Doktor bana üç gün rapor verdi.", "Perfekt: hat … krankgeschrieben"], ["Jetzt geht es mir besser.", "Şimdi daha iyiyim.", "Jetzt başta → fiil 2."]]),
      ),
      sec(
        "3. Acil durum",
        exm([["Das ist ein Notfall!", "Bu acil bir durum!"], ["Wo ist die Notapotheke?", "Nöbetçi eczane nerede?"]]),
        tip("İsviçre ve Almanya'da acil numara **112**, nöbetçi eczaneye **Notapotheke** denir."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich möchte ___ Termin. (der Termin)", "einen", "Akk. → einen."),
        fill("Ich möchte meinen Termin ___. (iptal etmek)", "absagen", "absagen."),
        fill("Ich sage den Termin ___.", "ab", "absagen: ab sonda."),
        fill("Ich bin krank ___ kann heute nicht kommen.", "und", "und."),
        fill("Jetzt geht es ___ besser. (bana)", "mir", "Mir geht es …"),
        fill("Das ist ein ___! (acil durum)", "Notfall", "der Notfall."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Şimdi daha iyiyim.", ["Jetzt geht es mir besser.", "Jetzt es geht mir besser."], 0, "Jetzt başta → fiil 2."),
        ch("Randevumu iptal ediyorum.", ["Ich absage meinen Termin.", "Ich sage meinen Termin ab."], 1, "ab sonda."),
        ch("Yarın saat onda gelebilir misiniz?", ["Können Sie morgen um zehn Uhr kommen?", "Können Sie kommen morgen um zehn Uhr?"], 0, "Mastar sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Hastayım ve bugün gelemiyorum.", "Ich bin krank und kann heute nicht kommen.", "und sırayı değiştirmez; kommen sonda.", ["Ich", "bin", "krank", "und", "kann", "heute", "nicht", "kommen."]),
        ord("Randevumu iptal etmek istiyorum.", "Ich möchte meinen Termin absagen.", "möchte 2. sırada, absagen sonda.", ["Ich", "möchte", "meinen Termin", "absagen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bir randevu istiyorum.", ["Ich möchte einen Termin.", "Ich hätte gern einen Termin."], "einen Termin."),
        trn("Nöbetçi eczane nerede?", ["Wo ist die Notapotheke?"], "die Notapotheke."),
      ),
    ]
  ),

  // ── Tema 11 · Durak 1 ───────────────────────────────────────────────
  lesson(
    "a1-cumle-t11-s1",
    "Perfekt – haben",
    "Bu durakta geçmişte olanları anlatmayı öğreneceksin. Almancada konuşurken geçmiş zaman çoğunlukla **Perfekt** ile kurulur: **haben** + **Partizip II**. Türkçedeki **-di** ekinin karşılığıdır.",
    [
      "Perfekt = **haben** (2. sırada) + **Partizip II** (en sonda)",
      "Partizip II nasıl yapılır? **ge-…-t / ge-…-en**",
      "Ayrılabilen fiillerde: an**ge**rufen",
      "Soru: **Was hast du gestern gemacht?**",
    ],
    [
      sec(
        "1. Türkçe ile karşılaştırma",
        T("Türkçede fiile **-di** eklenir: yap**tım**, ye**dim**. Almancada iki parça var: **haben** çekilir ve 2. sırada durur, asıl fiil **Partizip II** hâlinde **en sona** gider."),
        cmp([["Dün çok çalıştım.", "Ich **habe** gestern viel **gearbeitet**."], ["Akşam pizza yedim.", "Am Abend **habe** ich Pizza **gegessen**.", "zaman başta → habe 2."], ["Dün ne yaptın?", "Was **hast** du gestern **gemacht**?"]]),
      ),
      sec(
        "2. Partizip II",
        T("Düzenli fiiller: **ge** + kök + **t**. Düzensiz fiiller: **ge** + (değişen) kök + **en**. Düzensizleri kelime gibi ezberlemek gerekir."),
        tbl(["Mastar", "Partizip II", "Türkçe"], [["machen", "**ge**mach**t**", "yaptım"], ["arbeiten", "**ge**arbeit**et**", "çalıştım"], ["kaufen", "**ge**kauf**t**", "aldım"], ["essen", "**ge**gess**en**", "yedim"], ["lesen", "**ge**les**en**", "okudum"], ["schlafen", "**ge**schlaf**en**", "uyudum"], ["treffen", "**ge**troff**en**", "buluştum"]]),
        tip("Ayrılabilen fiilde **ge** ortaya girer: an**ge**rufen, ein**ge**kauft. **-ieren** ile biten ve **ver-, be-** ile başlayanlar **ge** almaz: telefoniert, verloren, besucht."),
        tbl(["Şahıs", "haben"], [["ich", "habe"], ["du", "hast"], ["er / sie", "hat"], ["wir / Sie", "haben"]]),
      ),
      sec(
        "3. Örnekler",
        exm([["Ich habe ein Buch gelesen.", "Bir kitap okudum."], ["Ich habe meine Mutter angerufen.", "Annemi aradım.", "an-ge-rufen"], ["Hast du gut geschlafen?", "İyi uyudun mu?"], ["Ich habe meinen Schlüssel verloren.", "Anahtarımı kaybettim.", "ver- → ge yok"]]),
        warn("✗ Ich habe gegessen Pizza. → ✓ Ich habe Pizza **gegessen**. (Partizip en sonda)"),
      ),
    ],
    [
      grp(
        "A. Partizip II yaz",
        undefined,
        fill("Ich habe gestern viel ___. (arbeiten)", "gearbeitet", "ge-arbeit-et."),
        fill("Was hast du gestern ___? (machen)", "gemacht", "ge-mach-t."),
        fill("Am Abend habe ich Pizza ___. (essen)", "gegessen", "Düzensiz: gegessen."),
        fill("Ich habe ein Buch ___. (lesen)", "gelesen", "Düzensiz: gelesen."),
        fill("Ich habe meine Mutter ___. (anrufen)", "angerufen", "an-ge-rufen."),
        fill("Er ___ gut geschlafen. (haben)", "hat", "er → hat."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Akşam pizza yedim.", ["Am Abend ich habe Pizza gegessen.", "Am Abend habe ich Pizza gegessen."], 1, "Zaman başta → habe 2."),
        ch("Anahtarımı kaybettim.", ["Ich habe meinen Schlüssel geverloren.", "Ich habe meinen Schlüssel verloren."], 1, "ver- → ge yok."),
        ch("İyi uyudun mu?", ["Hast du gut geschlafen?", "Hast du geschlafen gut?"], 0, "Partizip sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Hafta sonu arkadaşlarımla buluştum.", "Am Wochenende habe ich meine Freunde getroffen.", "Zaman başta → habe 2., Partizip sonda.", ["Am Wochenende", "habe", "ich", "meine Freunde", "getroffen."]),
        ord("Dün ne yaptın?", "Was hast du gestern gemacht?", "Soru kelimesi + hast + du … gemacht.", ["Was", "hast", "du", "gestern", "gemacht?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bir kitap okudum.", ["Ich habe ein Buch gelesen."], "habe … gelesen."),
        trn("Dün çok çalıştım.", ["Ich habe gestern viel gearbeitet.", "Gestern habe ich viel gearbeitet."], "habe … gearbeitet."),
      ),
    ]
  ),

  // ── Tema 11 · Durak 2 ───────────────────────────────────────────────
  lesson(
    "a1-cumle-t11-s2",
    "Perfekt – sein",
    "Bazı fiiller Perfekt'te **haben** değil **sein** alır. Bunlar genelde **hareket** (gitmek, gelmek, uçmak) ya da **değişim** (kalkmak, olmak) anlatan fiillerdir. Bu durakta bu fiilleri öğreneceksin.",
    [
      "**sein** + Partizip II: Ich bin gefahren",
      "Hangi fiiller sein alır?",
      "sein'ın çekimi: bin, bist, ist, sind",
      "**schon einmal** (hiç / daha önce)",
    ],
    [
      sec(
        "1. sein ile Perfekt",
        T("Yapı aynı: yardımcı fiil 2. sırada, Partizip II en sonda. Sadece yardımcı fiil **sein** olur."),
        cmp([["Dün sinemaya gittim.", "Gestern **bin** ich ins Kino **gegangen**."], ["Hafta sonu Berlin'e gittim (arabayla/trenle).", "Am Wochenende **bin** ich nach Berlin **gefahren**."], ["Bugün saat altıda kalktım.", "Heute **bin** ich um sechs Uhr **aufgestanden**."]]),
      ),
      sec(
        "2. Hangi fiiller?",
        T("Bir yerden bir yere **hareket** ya da bir durumdan başka bir duruma **değişim** varsa → **sein**. Ayrıca **bleiben** (kalmak) ve **sein** (olmak) da sein alır."),
        tbl(["Mastar", "Perfekt", "Türkçe"], [["gehen", "ist gegangen", "gitti (yürüyerek)"], ["fahren", "ist gefahren", "gitti (taşıtla)"], ["fliegen", "ist geflogen", "uçtu"], ["kommen", "ist gekommen", "geldi"], ["aufstehen", "ist aufgestanden", "kalktı"], ["laufen", "ist gelaufen", "koştu"], ["bleiben", "ist geblieben", "kaldı"], ["sein", "ist gewesen", "oldu, bulundu"]]),
        tbl(["Şahıs", "sein"], [["ich", "bin"], ["du", "bist"], ["er / sie", "ist"], ["wir / Sie", "sind"]]),
        warn("✗ Ich habe nach Berlin gefahren. → ✓ Ich **bin** nach Berlin gefahren."),
      ),
      sec(
        "3. Sorular",
        exm([["Wann bist du gekommen?", "Ne zaman geldin?"], ["Wann bist du nach Deutschland gekommen?", "Almanya'ya ne zaman geldin?"], ["Bist du schon einmal in Paris gewesen?", "Hiç Paris'te bulundun mu?", "schon einmal = hiç, daha önce"], ["Gestern bin ich zu Hause geblieben.", "Dün evde kaldım."]]),
      ),
    ],
    [
      grp(
        "A. bin / bist / ist veya habe?",
        undefined,
        fill("Gestern ___ ich ins Kino gegangen.", "bin", "gehen → sein."),
        fill("Wann ___ du gekommen?", "bist", "du → bist."),
        fill("Er ___ nach Berlin gefahren.", "ist", "er → ist."),
        fill("Ich ___ eine Pizza gegessen.", "habe", "essen → haben."),
        fill("Heute bin ich um sechs Uhr ___. (aufstehen)", "aufgestanden", "auf-ge-standen."),
        fill("Gestern bin ich zu Hause ___. (bleiben)", "geblieben", "bleiben → geblieben."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Berlin'e gittim.", ["Ich habe nach Berlin gefahren.", "Ich bin nach Berlin gefahren."], 1, "Hareket → sein."),
        ch("Hiç Paris'te bulundun mu?", ["Bist du schon einmal in Paris gewesen?", "Hast du schon einmal in Paris gewesen?"], 0, "sein → ist gewesen."),
        ch("Sabah koştum.", ["Ich bin am Morgen gelaufen.", "Ich habe am Morgen gelauft."], 0, "laufen → bin gelaufen."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Almanya'ya ne zaman geldin?", "Wann bist du nach Deutschland gekommen?", "bist 2. sırada, gekommen sonda.", ["Wann", "bist", "du", "nach Deutschland", "gekommen?"]),
        ord("Dün evde kaldım.", "Gestern bin ich zu Hause geblieben.", "Zaman başta → bin 2. sırada.", ["Gestern", "bin", "ich", "zu Hause", "geblieben."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Dün sinemaya gittim.", ["Gestern bin ich ins Kino gegangen.", "Ich bin gestern ins Kino gegangen."], "gehen → bin gegangen."),
        trn("Ne zaman geldin?", ["Wann bist du gekommen?"], "kommen → bist gekommen."),
      ),
    ]
  ),

  // ── Tema 11 · Durak 3 ───────────────────────────────────────────────
  lesson(
    "a1-cumle-t11-s3",
    "war ve hatte",
    "Bu durakta **sein** ve **haben** fiillerinin geçmiş hâllerini öğreneceksin. Bu iki fiil konuşurken de genellikle Perfekt yerine kısa geçmiş hâliyle (**Präteritum**) kullanılır: **war** ve **hatte**. Perfekt hâli de doğrudur.",
    [
      "**war**: ich war, du warst, er war, wir waren",
      "**hatte**: ich hatte, du hattest, er hatte",
      "**Wie war …?** ile soru sormak",
      "Perfekt ile karşılaştırma",
    ],
    [
      sec(
        "1. war ve hatte çekimi",
        tbl(["Şahıs", "sein → war", "haben → hatte"], [["ich", "war", "hatte"], ["du", "warst", "hattest"], ["er / sie / es", "war", "hatte"], ["wir", "waren", "hatten"], ["Sie / sie", "waren", "hatten"]]),
        cmp([["Hafta sonun nasıldı?", "Wie **war** dein Wochenende?"], ["Çok güzeldi.", "Es **war** sehr schön."], ["Vaktim yoktu.", "Ich **hatte** keine Zeit."]]),
      ),
      sec(
        "2. Perfekt mi, war mı?",
        T("„Dün hastaydım“ cümlesini iki şekilde söyleyebilirsin. İkisi de doğru, ama **war / hatte** daha kısa ve daha sık kullanılır."),
        tbl(["Kısa (Präteritum)", "Perfekt"], [["Gestern **war** ich krank.", "Gestern **bin** ich krank **gewesen**."], ["Ich **hatte** keine Zeit.", "Ich **habe** keine Zeit **gehabt**."]]),
        tip("Diğer fiiller konuşurken Perfekt'le kullanılır: Hast du deinen Geburtstag **gefeiert**?"),
      ),
      sec(
        "3. Örnekler",
        exm([["Wo warst du?", "Neredeydin?"], ["Das Wetter war sehr schön.", "Hava çok güzeldi."], ["Als Kind hatte ich einen Hund.", "Çocukken bir köpeğim vardı.", "Als Kind = çocukken"], ["Gestern war ich krank.", "Dün hastaydım.", "zaman başta → war 2."]]),
      ),
    ],
    [
      grp(
        "A. war / warst / hatte …",
        undefined,
        fill("Wie ___ dein Wochenende? (sein)", "war", "es → war."),
        fill("Wo ___ du gestern? (sein)", "warst", "du → warst."),
        fill("Wir ___ im Urlaub. (sein)", "waren", "wir → waren."),
        fill("Ich ___ keine Zeit. (haben)", "hatte", "ich → hatte."),
        fill("___ du einen Hund? (haben)", "Hattest", "du → hattest."),
        fill("Als Kind ___ ich einen Hund. (haben)", "hatte", "ich → hatte."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Dün hastaydım.", ["Gestern war ich krank.", "Gestern ich war krank."], 0, "Zaman başta → fiil 2."),
        ch("Vaktim yoktu.", ["Ich hatte keine Zeit.", "Ich war keine Zeit."], 0, "haben → hatte."),
        ch("Hangisi de doğru? „Dün hastaydım.“", ["Gestern bin ich krank gewesen.", "Gestern habe ich krank gewesen."], 0, "sein → bin … gewesen."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Hafta sonun nasıldı?", "Wie war dein Wochenende?", "Soru kelimesi + fiil + özne.", ["Wie", "war", "dein", "Wochenende?"]),
        ord("Çocukken bir köpeğim vardı.", "Als Kind hatte ich einen Hund.", "Als Kind başta → fiil 2.", ["Als Kind", "hatte", "ich", "einen Hund."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "Perfekt hâli de doğru kabul edilir.",
        trn("Hava çok güzeldi.", ["Das Wetter war sehr schön.", "Das Wetter ist sehr schön gewesen."], "sein → war."),
        trn("Neredeydin?", ["Wo warst du?", "Wo bist du gewesen?"], "du → warst."),
      ),
    ]
  ),

  // ── Tema 12 · Durak 1 ───────────────────────────────────────────────
  lesson(
    "a1-cumle-t12-s1",
    "Hava nasıl?",
    "Bu durakta hava durumunu anlatmayı ve mevsimleri öğreneceksin. Almancada hava durumu cümlelerinde özne hep **es**'tir: **Es regnet.** (Yağmur yağıyor.)",
    [
      "**es** ile hava: Es regnet, es schneit, es ist kalt",
      "Mevsimler: **im** Frühling, Sommer, Herbst, Winter",
      "Sıcaklık: **Wie viel Grad sind es?**",
      "du ile emir: **Nimm … mit!**",
    ],
    [
      sec(
        "1. es ile hava durumu",
        T("Türkçede „yağmur yağıyor“ deriz, özne yağmurdur. Almancada özne **es** (o) olur ve fiil havayı anlatır."),
        tbl(["Almanca", "Türkçe"], [["Es regnet.", "Yağmur yağıyor."], ["Es schneit.", "Kar yağıyor."], ["Es ist warm / kalt.", "Hava sıcak / soğuk."], ["Es ist windig.", "Hava rüzgârlı."], ["Die Sonne scheint.", "Güneş parlıyor."], ["Es ist bewölkt.", "Hava bulutlu."]]),
        exm([["Wie ist das Wetter?", "Hava nasıl?"], ["Morgen regnet es.", "Yarın yağmur yağacak.", "zaman başta: regnet es"]]),
        warn("✗ Morgen es regnet. → ✓ Morgen **regnet es**."),
      ),
      sec(
        "2. Mevsimler ve sıcaklık",
        tbl(["Almanca", "Türkçe"], [["der Frühling – im Frühling", "ilkbahar – ilkbaharda"], ["der Sommer – im Sommer", "yaz – yazın"], ["der Herbst – im Herbst", "sonbahar – sonbaharda"], ["der Winter – im Winter", "kış – kışın"]]),
        exm([["Wie viel Grad sind es heute?", "Bugün hava kaç derece?"], ["Es sind zwanzig Grad.", "Yirmi derece."], ["Ich mag den Sommer.", "Yazı severim.", "mögen + Akk.: den"]]),
      ),
      sec(
        "3. du ile emir",
        T("Arkadaşına bir şey söylerken **du**'lu emir kullanılır: fiilin kökü, **du** söylenmez. Ayrılabilen fiilin ön eki sona gider."),
        exm([["Nimm deinen Regenschirm mit!", "Şemsiyeni yanına al!", "mitnehmen → Nimm … mit!"], ["Zieh eine Jacke an!", "Bir ceket giy!", "anziehen"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Es ___. (yağmur yağıyor)", "regnet", "regnen → es regnet."),
        fill("Im Winter ___ es oft. (kar yağmak)", "schneit", "schneien → schneit."),
        fill("Es ist ___. (rüzgârlı)", "windig", "windig."),
        fill("Wie viel ___ sind es heute?", "Grad", "Grad."),
        fill("Ich mag ___ Sommer. (der Sommer)", "den", "mögen + Akk. → den."),
        fill("Nimm deinen Regenschirm ___!", "mit", "mitnehmen: mit sonda."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Yarın yağmur yağacak.", ["Morgen es regnet.", "Morgen regnet es."], 1, "Zaman başta → fiil 2."),
        ch("Hava nasıl?", ["Wie ist das Wetter?", "Was ist das Wetter?"], 0, "Wie ist das Wetter?"),
        ch("Kışın", ["am Winter", "im Winter"], 1, "Mevsim → im."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bugün hava kaç derece?", "Wie viel Grad sind es heute?", "Wie viel Grad + fiil.", ["Wie viel", "Grad", "sind", "es", "heute?"]),
        ord("Şemsiyeni yanına al!", "Nimm deinen Regenschirm mit!", "Emir: fiil başta, mit sonda.", ["Nimm", "deinen", "Regenschirm", "mit!"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Hava sıcak.", ["Es ist warm."], "Es ist + sıfat."),
        trn("Yazı severim.", ["Ich mag den Sommer.", "Ich mag Sommer."], "mögen + Akk."),
      ),
    ]
  ),

  // ── Tema 12 · Durak 2 ───────────────────────────────────────────────
  lesson(
    "a1-cumle-t12-s2",
    "Tatil planı",
    "Bu durakta tatil planlarını anlatacaksın: nereye, ne zaman, kiminle, ne kadar süre. En önemli konu: bir yere giderken **nach** mı **in** mi kullanılır?",
    [
      "Şehir ve ülkelere: **nach** Italien, **nach** Berlin",
      "Artikelli ülkelere: **in die** Türkei, **in die** Schweiz",
      "Deniz ve dağ: **ans** Meer, **in die** Berge",
      "**Mit wem?** ve du ile emir",
    ],
    [
      sec(
        "1. nach mı, in mi?",
        T("Türkçede hep **-e / -a** ekini kullanırız: İtalya'**ya**, Türkiye'**ye**. Almancada çoğu ülke ve bütün şehirler için **nach**, ama adının önünde artikel olan ülkeler (die Türkei, die Schweiz) için **in die** kullanılır."),
        tbl(["Nereye?", "Edat", "Örnek"], [["şehir", "nach", "**nach** Berlin, **nach** Istanbul"], ["artikelsiz ülke", "nach", "**nach** Italien, **nach** Deutschland"], ["artikelli ülke", "in die", "**in die** Türkei, **in die** Schweiz"], ["deniz / göl", "an + das = ans", "**ans** Meer, **an den** See"], ["dağlar", "in die", "**in die** Berge"]]),
        warn("✗ nach Türkei → ✓ **in die** Türkei"),
      ),
      sec(
        "2. Plan cümleleri",
        exm([
          ["Im Sommer möchte ich nach Italien fahren.", "Yazın İtalya'ya gitmek istiyorum.", "möchte + mastar sonda"],
          ["Wir fliegen in die Türkei.", "Türkiye'ye uçuyoruz."],
          ["Ich fahre gern in die Berge.", "Dağlara gitmeyi severim."],
          ["Wann fährst du in den Urlaub?", "Ne zaman tatile gidiyorsun?", "in den Urlaub"],
          ["Wir bleiben zwei Wochen.", "İki hafta kalıyoruz."],
          ["Mit wem fährst du?", "Kiminle gidiyorsun?", "mit wem = kiminle"],
        ]),
      ),
      sec(
        "3. Tatil dilekleri",
        exm([["Vergiss deinen Pass nicht!", "Pasaportunu unutma!", "du emri: vergessen → vergiss"], ["Schönen Urlaub!", "İyi tatiller!"]]),
      ),
    ],
    [
      grp(
        "A. nach, in die veya ans",
        undefined,
        fill("Ich fahre ___ Berlin.", "nach", "Şehir → nach."),
        fill("Wir fliegen ___ Türkei.", "in die", "Artikelli ülke → in die."),
        fill("Im Sommer fahre ich ___ Italien.", "nach", "Artikelsiz ülke → nach."),
        fill("Ich fahre gern ___ Berge.", "in die", "Dağlar → in die Berge."),
        fill("Wir fahren ___ Meer.", "ans", "Deniz → ans Meer."),
        fill("Mit ___ fährst du? (kiminle)", "wem", "Mit wem?"),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("İsviçre'ye gidiyoruz.", ["Wir fahren nach Schweiz.", "Wir fahren in die Schweiz."], 1, "die Schweiz → in die."),
        ch("Yazın İtalya'ya gitmek istiyorum.", ["Im Sommer möchte ich nach Italien fahren.", "Im Sommer ich möchte nach Italien fahren."], 0, "Zaman başta → fiil 2."),
        ch("Pasaportunu unutma!", ["Vergiss deinen Pass nicht!", "Du vergisst deinen Pass nicht!"], 0, "du emri: Vergiss!"),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Ne zaman tatile gidiyorsun?", "Wann fährst du in den Urlaub?", "Soru kelimesi + fiil + özne.", ["Wann", "fährst", "du", "in den Urlaub?"]),
        ord("Yazın İtalya'ya gitmek istiyorum.", "Im Sommer möchte ich nach Italien fahren.", "möchte 2. sırada, fahren sonda.", ["Im Sommer", "möchte", "ich", "nach Italien", "fahren."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Türkiye'ye uçuyoruz.", ["Wir fliegen in die Türkei."], "in die Türkei."),
        trn("İyi tatiller!", ["Schönen Urlaub!", "Einen schönen Urlaub!"], "Schönen Urlaub!"),
      ),
    ]
  ),

  // ── Tema 12 · Durak 3 ───────────────────────────────────────────────
  lesson(
    "a1-cumle-t12-s3",
    "Otelde ve istasyonda",
    "Bu durakta otelde oda sormayı, bir sorunu bildirmeyi ve istasyonda tren bilgisi almayı öğreneceksin. Bu, A1'in son durağı: şimdiye kadar öğrendiğin yapıları birlikte kullanacaksın!",
    [
      "Otel: **Ich habe ein Zimmer reserviert. / Haben Sie ein Zimmer frei?**",
      "Fiyat: **Was kostet das Zimmer pro Nacht?**",
      "İstasyon: **Wann fährt der Zug nach …? / Von welchem Gleis?**",
      "Sorun bildirmek ve rica: **… funktioniert nicht. / Kann ich …?**",
    ],
    [
      sec(
        "1. Otelde",
        exm([
          ["Ich habe ein Zimmer reserviert.", "Bir oda rezerve ettim.", "Perfekt: -ieren → ge yok"],
          ["Haben Sie ein Zimmer frei?", "Boş odanız var mı?"],
          ["Was kostet das Zimmer pro Nacht?", "Odanın bir gecesi ne kadar?", "pro Nacht = gecelik"],
          ["Ihre Zimmernummer ist 205.", "Oda numaranız 205."],
        ]),
        tip("**reservieren** -ieren ile bittiği için Partizip'te **ge almaz**: Ich habe reserviert. (✗ gereserviert)"),
      ),
      sec(
        "2. İstasyonda",
        exm([["Wann fährt der Zug nach München?", "Münih treni ne zaman kalkıyor?", "nach + şehir"], ["Von welchem Gleis fährt der Zug?", "Tren hangi perondan kalkıyor?", "von welchem = hangisinden"]]),
        tbl(["Kelime", "Türkçe"], [["das Gleis", "peron"], ["die Fahrkarte", "bilet"], ["die Abfahrt / Ankunft", "kalkış / varış"], ["umsteigen", "aktarma yapmak"]]),
      ),
      sec(
        "3. Sorun ve rica",
        exm([["Die Klimaanlage funktioniert nicht.", "Klima çalışmıyor.", "funktionieren = çalışmak (cihaz)"], ["Kann ich meinen Koffer hier lassen?", "Valizimi burada bırakabilir miyim?", "lassen = bırakmak"]]),
        warn("Cihazlar için „çalışmak“ **arbeiten** değil **funktionieren**: ✗ Die Heizung arbeitet nicht. → ✓ Die Heizung **funktioniert** nicht."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich habe ein Zimmer ___. (reservieren)", "reserviert", "-ieren → ge yok."),
        fill("Haben Sie ein Zimmer ___? (boş)", "frei", "frei."),
        fill("Was kostet das Zimmer pro ___? (gece)", "Nacht", "pro Nacht."),
        fill("Wann fährt der Zug ___ München?", "nach", "Şehir → nach."),
        fill("Von welchem ___ fährt der Zug? (peron)", "Gleis", "das Gleis."),
        fill("Die Klimaanlage ___ nicht. (çalışmak)", "funktioniert", "Cihaz → funktionieren."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bir oda rezerve ettim.", ["Ich habe ein Zimmer gereserviert.", "Ich habe ein Zimmer reserviert."], 1, "-ieren → ge yok."),
        ch("Klima çalışmıyor.", ["Die Klimaanlage arbeitet nicht.", "Die Klimaanlage funktioniert nicht."], 1, "Cihaz → funktionieren."),
        ch("Valizimi burada bırakabilir miyim?", ["Kann ich meinen Koffer hier lassen?", "Kann ich lassen meinen Koffer hier?"], 0, "Mastar sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Tren hangi perondan kalkıyor?", "Von welchem Gleis fährt der Zug?", "Soru grubu + fiil + özne.", ["Von", "welchem", "Gleis", "fährt", "der Zug?"]),
        ord("Odanın bir gecesi ne kadar?", "Was kostet das Zimmer pro Nacht?", "Soru kelimesi + fiil + özne.", ["Was", "kostet", "das Zimmer", "pro Nacht?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Boş odanız var mı?", ["Haben Sie ein Zimmer frei?", "Haben Sie noch ein Zimmer frei?"], "Haben Sie …?"),
        trn("Münih treni ne zaman kalkıyor?", ["Wann fährt der Zug nach München?"], "Wann + fiil + özne."),
      ),
    ]
  ),
];
