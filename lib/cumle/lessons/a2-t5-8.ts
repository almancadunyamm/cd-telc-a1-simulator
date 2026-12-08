import type { CumleLesson } from "./types";
import { T, tip, warn, tbl, cmp, exm, sec, fill, ch, ord, trn, grp, lesson, ORDER_HINT } from "./h";

// A2 Tema 5–8 çalışma sayfaları
export const A2_LESSONS_T5_8: CumleLesson[] = [
  // ── Tema 5 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t5-s1",
    "Sabah rutinim",
    "Bu durakta günlük rutinini anlatırken **dönüşlü fiilleri** kullanacaksın. Türkçede „yıka**n**mak, giyi**n**mek“ gibi fiillerde **-n** eki kişinin kendisine yaptığını gösterir. Almancada bunun yerine **mich, dich, sich** gibi bir zamir kullanılır.",
    [
      "Dönüşlü zamirler: **mich, dich, sich, uns, euch**",
      "Nesne varsa Dativ: Ich putze **mir** die Zähne",
      "Dönüşlü fiillerle emir: **Beeil dich!**",
      "Perfekt: Ich **habe mich** beeilt",
    ],
    [
      sec(
        "1. Türkçe ile karşılaştırma",
        cmp([["Giyiniyorum.", "Ich ziehe **mich** an.", "giy-in-mek → sich anziehen"], ["Çocuklar kendi kendine giyiniyor.", "Die Kinder ziehen **sich** selbst an."], ["Bugün kendimi çok yorgun hissediyorum.", "Heute fühle ich **mich** sehr müde.", "sich fühlen"], ["Akşamları kanepede dinleniyorum.", "Abends ruhe ich **mich** auf dem Sofa aus.", "sich ausruhen"]]),
        tbl(["Özne", "Akkusativ", "Dativ"], [["ich", "mich", "mir"], ["du", "dich", "dir"], ["er / sie / es", "sich", "sich"], ["wir", "uns", "uns"], ["ihr", "euch", "euch"], ["sie / Sie", "sich", "sich"]]),
      ),
      sec(
        "2. mich mi, mir mi?",
        T("Cümlede başka bir nesne yoksa **mich / dich** (Akkusativ). Vücudun bir parçası gibi başka bir nesne varsa zamir **mir / dir** (Dativ) olur."),
        cmp([["Yıkanıyorum.", "Ich wasche **mich**.", "başka nesne yok"], ["Ellerimi yıkıyorum.", "Ich wasche **mir** die Hände.", "nesne: die Hände"], ["Dişlerimi fırçalıyorum.", "Ich putze **mir** die Zähne."]]),
        tip("„Dişlerimi fırçalıyorum“ Almancada en doğal hâliyle „kendime dişleri fırçalıyorum“ diye söylenir: Ich putze **mir** die Zähne."),
      ),
      sec(
        "3. Emir ve Perfekt",
        exm([
          ["Beeil dich, wir kommen zu spät!", "Acele et, geç kalıyoruz!", "du emri: Beeil dich!"],
          ["Morgens dusche ich zuerst, dann ziehe ich mich an.", "Sabahları önce duş alırım, sonra giyinirim."],
          ["Heute Morgen bin ich spät aufgewacht und musste mich beeilen.", "Bu sabah geç uyandım ve acele etmek zorunda kaldım."],
          ["Jeden Morgen mache ich das Gleiche.", "Her sabah aynı şeyi yaparım."],
        ]),
        tip("Dönüşlü fiiller Perfekt'te **haben** alır: Ich **habe mich** beeilt. Ich **habe mich** angezogen."),
      ),
    ],
    [
      grp(
        "A. Dönüşlü zamiri yaz",
        undefined,
        fill("Ich ziehe ___ an.", "mich", "ich → mich."),
        fill("Beeil ___, wir kommen zu spät!", "dich", "du → dich."),
        fill("Die Kinder ziehen ___ selbst an.", "sich", "sie (çoğul) → sich."),
        fill("Ich putze ___ die Zähne.", "mir", "Nesne var → mir."),
        fill("Wir ruhen ___ am Wochenende aus.", "uns", "wir → uns."),
        fill("Heute fühle ich ___ sehr müde.", "mich", "sich fühlen → mich."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Ellerimi yıkıyorum.", ["Ich wasche mich die Hände.", "Ich wasche mir die Hände."], 1, "Nesne var → mir."),
        ch("Acele et!", ["Beeil dich!", "Beeil dir!"], 0, "Akkusativ → dich."),
        ch("Sabahları önce duş alırım, sonra giyinirim.", ["…, dann ziehe ich mich an.", "…, dann ich ziehe mich an."], 0, "dann + fiil."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Akşamları kanepede dinleniyorum.", "Abends ruhe ich mich auf dem Sofa aus.", "Abends başta → fiil 2.; aus sonda.", ["Abends", "ruhe", "ich", "mich", "auf dem Sofa", "aus."]),
        ord("Dişlerimi fırçalıyorum.", "Ich putze mir die Zähne.", "mir + nesne.", ["Ich", "putze", "mir", "die Zähne."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bugün kendimi çok yorgun hissediyorum.", ["Heute fühle ich mich sehr müde.", "Ich fühle mich heute sehr müde."], "sich fühlen."),
        trn("Çocuklar kendi kendine giyiniyor.", ["Die Kinder ziehen sich selbst an.", "Die Kinder ziehen sich alleine an."], "sich anziehen."),
      ),
    ]
  ),

  // ── Tema 5 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t5-s2",
    "Buluşmak ve ilgilenmek",
    "Bu durakta ilgi alanlarını ve duygularını anlatacaksın. Bazı dönüşlü fiiller sabit bir **edatla** kullanılır: sich interessieren **für**, sich freuen **auf**, sich erinnern **an**… Bu edatları fiille birlikte ezberlemek gerekir.",
    [
      "**sich treffen mit**",
      "Edatlı dönüşlü fiiller: **für, auf, über, an, um**",
      "**sich freuen auf** (gelecek) ↔ **sich freuen über** (olmuş)",
      "Soru: **Wofür? Worauf? Worüber?**",
    ],
    [
      sec(
        "1. Edatlı dönüşlü fiiller",
        tbl(["Fiil", "Türkçe", "Örnek"], [["sich treffen **mit**", "…ile buluşmak", "Ich treffe mich **mit** meinen Freunden."], ["sich interessieren **für**", "…e ilgi duymak", "Ich interessiere mich **für** Fotografie."], ["sich freuen **auf**", "(gelecek) …i dört gözle beklemek", "Ich freue mich **auf** den Urlaub."], ["sich freuen **über**", "(olmuş) …e sevinmek", "Ich habe mich **über** dein Geschenk gefreut."], ["sich ärgern **über**", "…e kızmak", "Ich ärgere mich **über** den Lärm."], ["sich erinnern **an**", "…i hatırlamak", "Ich erinnere mich **an** unseren Urlaub."], ["sich kümmern **um**", "…ile ilgilenmek", "Ich kümmere mich **um** die Kinder."]]),
        tip("Bu edatların hepsi burada **Akkusativ** alır (mit hariç → Dativ)."),
      ),
      sec(
        "2. auf mı über mi?",
        T("Türkçede ikisine de „sevinmek“ deriz. Almancada henüz olmamış, **beklenen** bir şey için **auf**; **olmuş** bir şey için **über** kullanılır."),
        cmp([["Tatili dört gözle bekliyorum.", "Ich freue mich **auf** den Urlaub.", "gelecek"], ["Hediyene çok sevindim.", "Ich habe mich sehr **über** dein Geschenk gefreut.", "olmuş"]]),
      ),
      sec(
        "3. Wo(r) + edat ile soru",
        tbl(["Edat", "Soru"], [["für", "**Wofür** interessierst du dich?"], ["auf", "**Worauf** freust du dich?"], ["über", "**Worüber** ärgerst du dich?"], ["an", "**Woran** erinnerst du dich?"]]),
        exm([["Wo treffen wir uns?", "Nerede buluşuyoruz?"], ["Am Samstag treffe ich mich mit meinen Freunden.", "Cumartesi arkadaşlarımla buluşuyorum."]]),
      ),
    ],
    [
      grp(
        "A. Edatı yaz",
        undefined,
        fill("Ich interessiere mich ___ Musik.", "für", "sich interessieren für."),
        fill("Ich freue mich ___ das Wochenende. (gelecek)", "auf", "Gelecek → auf."),
        fill("Ich habe mich ___ deinen Besuch gefreut. (olmuş)", "über", "Olmuş → über."),
        fill("Ich erinnere mich gut ___ meine Kindheit.", "an", "sich erinnern an."),
        fill("Abends kümmere ich mich ___ die Kinder.", "um", "sich kümmern um."),
        fill("Ich treffe mich ___ meinen Freunden.", "mit", "sich treffen mit."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Tatili dört gözle bekliyorum.", ["Ich freue mich über den Urlaub.", "Ich freue mich auf den Urlaub."], 1, "Gelecek → auf."),
        ch("Neye ilgi duyuyorsun?", ["Wofür interessierst du dich?", "Was interessierst du dich?"], 0, "für → Wofür?"),
        ch("Gürültüye çok kızıyorum.", ["Ich ärgere mich sehr über den Lärm.", "Ich ärgere mich sehr auf den Lärm."], 0, "sich ärgern über."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Cumartesi arkadaşlarımla buluşuyorum.", "Am Samstag treffe ich mich mit meinen Freunden.", "Zaman başta → fiil 2.", ["Am Samstag", "treffe", "ich", "mich", "mit meinen Freunden."]),
        ord("Hediyene çok sevindim.", "Ich habe mich sehr über dein Geschenk gefreut.", "Perfekt: habe … gefreut.", ["Ich", "habe", "mich", "sehr", "über dein Geschenk", "gefreut."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Fotoğrafçılığa ilgi duyuyorum.", ["Ich interessiere mich für Fotografie.", "Ich interessiere mich für Fotografieren."], "sich interessieren für."),
        trn("Nerede buluşuyoruz?", ["Wo treffen wir uns?"], "sich treffen."),
      ),
    ]
  ),

  // ── Tema 5 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t5-s3",
    "Zaman ve sıralama",
    "Bu durakta günün akışını sıralı anlatmayı öğreneceksin. Zaman bağlaçları **bevor** (…madan önce), **während** (…ken), **wenn** (…ınca) birer yan cümle kurar ve fiil sona gider.",
    [
      "Sıralama: **zuerst, dann, danach, zum Schluss**",
      "**bevor, während, wenn**: fiil sonda",
      "Yan cümle önde → ana cümle fiille başlar",
      "Sıklık ve süre: **normalerweise, unter der Woche, wie lange**",
    ],
    [
      sec(
        "1. Sıralama kelimeleri",
        T("Bu kelimeler cümlenin 1. sırasındadır, arkasından **fiil** gelir."),
        exm([["Zuerst kaufe ich ein, dann koche ich.", "Önce alışveriş yapıyorum, sonra yemek pişiriyorum."], ["Danach räume ich auf.", "Ondan sonra topluyorum."], ["Zum Schluss gehe ich ins Bett.", "En sonunda yatağa gidiyorum."]]),
      ),
      sec(
        "2. bevor, während, wenn",
        tbl(["Bağlaç", "Türkçe", "Örnek"], [["bevor", "…madan önce", "**Bevor** ich zur Arbeit **gehe**, trinke ich einen Kaffee."], ["während", "…ken", "**Während** ich **koche**, höre ich Musik."], ["wenn", "…ınca, …dığında", "**Wenn** du deine Hausaufgaben fertig **hast**, darfst du rausgehen."]]),
        T("Yan cümle önde ise ana cümle **fiille** başlar: …, **trinke ich** einen Kaffee. Yani iki fiil virgülün iki yanında yan yana durur."),
        warn("✗ Bevor ich gehe zur Arbeit, ich trinke … → ✓ Bevor ich zur Arbeit **gehe**, **trinke** ich …"),
      ),
      sec(
        "3. Sıklık ve süre",
        exm([
          ["Normalerweise essen wir um sieben Uhr zu Abend.", "Normalde saat yedide akşam yemeği yeriz.", "zu Abend essen"],
          ["Unter der Woche habe ich sehr wenig Freizeit.", "Hafta içi çok az boş vaktim var."],
          ["Wie lange wartest du schon?", "Ne zamandır bekliyorsun?", "schon + Präsens"],
          ["Ich mache zweimal pro Woche Sport.", "Haftada iki kez spor yapıyorum."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("___ ich zur Arbeit gehe, trinke ich Kaffee. (…madan önce)", "Bevor", "…madan önce → bevor."),
        fill("___ ich koche, höre ich Musik. (…ken)", "Während", "…ken → während."),
        fill("Bevor ich schlafe, ___ ich ein Buch. (lesen)", "lese", "Ana cümle fiille başlar."),
        fill("___ kaufe ich ein, dann koche ich. (önce)", "Zuerst", "zuerst."),
        fill("Normalerweise essen wir um sieben Uhr zu ___.", "Abend", "zu Abend essen."),
        fill("Wie lange wartest du ___?", "schon", "Wie lange … schon?"),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("İşe gitmeden önce kahve içerim.", ["Bevor ich zur Arbeit gehe, trinke ich Kaffee.", "Bevor ich gehe zur Arbeit, ich trinke Kaffee."], 0, "Yan cümlede fiil sonda, ana cümle fiille başlar."),
        ch("Yemek pişirirken müzik dinlerim.", ["Während ich koche, ich höre Musik.", "Während ich koche, höre ich Musik."], 1, "Ana cümle fiille başlar."),
        ch("Hafta içi çok az boş vaktim var.", ["Unter der Woche habe ich wenig Freizeit.", "Unter der Woche ich habe wenig Freizeit."], 0, "Zaman başta → fiil 2."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Yemek pişirirken müzik dinlerim.", "Während ich koche, höre ich Musik.", "Virgülün iki yanında iki fiil.", ["Während", "ich", "koche,", "höre", "ich", "Musik."]),
        ord("Önce alışveriş yapıyorum, sonra yemek pişiriyorum.", "Zuerst kaufe ich ein, dann koche ich.", "zuerst / dann + fiil.", ["Zuerst", "kaufe", "ich", "ein,", "dann", "koche", "ich."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Normalde saat yedide akşam yemeği yeriz.", ["Normalerweise essen wir um sieben Uhr zu Abend."], "Normalerweise + fiil."),
        trn("Ne zamandır bekliyorsun?", ["Wie lange wartest du schon?"], "Wie lange … schon?"),
      ),
    ]
  ),

  // ── Tema 6 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t6-s1",
    "Daha … / en …",
    "Bu durakta şeyleri karşılaştırmayı öğreneceksin: daha pahalı, aynı derecede güzel, en ucuz. Türkçede „daha“ ve „en“ kelimelerini sıfatın önüne koyarız; Almancada ise sıfata **ek** gelir.",
    [
      "Komparativ: sıfat + **-er** + **als** (…den daha)",
      "Eşitlik: **so … wie** (… kadar)",
      "Superlativ: **am -sten** / **der, die, das -ste**",
      "Düzensizler: **gut – besser – am besten**",
    ],
    [
      sec(
        "1. -er als: daha …",
        T("Türkçede „öbüründen **daha pahalı**“ deriz. Almancada sıfata **-er** eklenir, „-den“ yerine **als** gelir. Tek heceli sıfatların çoğunda sesli harf noktalanır: gr**o**ß → gr**ö**ßer."),
        cmp([["Bu ceket öbüründen daha pahalı.", "Diese Jacke ist teur**er als** die andere.", "teuer → teurer"], ["Bu daire eskisinden daha büyük.", "Diese Wohnung ist gr**ö**ß**er als** die alte."], ["Trenle arabayla olduğundan daha hızlı gidilir.", "Mit dem Zug ist man schnell**er als** mit dem Auto."]]),
        warn("„-den daha“ → **als**: ✗ teurer wie → ✓ teurer **als**."),
      ),
      sec(
        "2. so … wie: … kadar",
        cmp([["Mavi pantolon siyah kadar güzel.", "Die blaue Hose ist **so** schön **wie** die schwarze.", "sıfat ek almaz"]]),
        tip("Eşitlikte **wie**, üstünlükte **als**: so groß **wie** / größer **als**."),
      ),
      sec(
        "3. En …",
        tbl(["Sıfat", "daha", "en"], [["billig", "billiger", "am billigsten"], ["teuer", "teurer", "am teuersten"], ["groß", "größer", "am größten"], ["gut", "**besser**", "**am besten**"], ["viel", "**mehr**", "**am meisten**"], ["gern", "**lieber**", "**am liebsten**"]]),
        exm([["Das ist das billigste Modell.", "Bu en ucuz model.", "isimden önce: das billigste"], ["Die rote gefällt mir am besten.", "En çok kırmızıyı beğendim.", "am besten"], ["Ich trinke lieber Kaffee als Tee.", "Kahveyi çaydan daha çok severim."], ["In der Schweiz ist alles teurer als in der Türkei.", "İsviçre'de her şey Türkiye'den daha pahalı."]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Diese Jacke ist teurer ___ die andere.", "als", "-er als."),
        fill("Die blaue Hose ist so schön ___ die schwarze.", "wie", "so … wie."),
        fill("Diese Wohnung ist ___ als die alte. (groß)", "größer", "groß → größer."),
        fill("Die rote gefällt mir am ___. (gut)", "besten", "gut → am besten."),
        fill("Ich trinke ___ Kaffee als Tee. (gern)", "lieber", "gern → lieber."),
        fill("Das ist das ___ Modell. (billig, en)", "billigste", "das billigste."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Bu daha pahalı.", ["Das ist mehr teuer.", "Das ist teurer."], 1, "-er eki."),
        ch("Trenle daha hızlı.", ["Mit dem Zug ist man schneller als mit dem Auto.", "Mit dem Zug ist man schneller wie mit dem Auto."], 0, "als."),
        ch("En iyi", ["am gutesten", "am besten"], 1, "Düzensiz: am besten."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bu daire eskisinden daha büyük ama daha pahalı da.", "Diese Wohnung ist größer als die alte, aber auch teurer.", "größer als …, aber auch …", ["Diese Wohnung", "ist", "größer", "als", "die alte,", "aber", "auch", "teurer."]),
        ord("En çok kırmızıyı beğendim.", "Die rote gefällt mir am besten.", "am besten sonda.", ["Die rote", "gefällt", "mir", "am besten."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("İsviçre'de her şey Türkiye'den daha pahalı.", ["In der Schweiz ist alles teurer als in der Türkei."], "teurer als."),
        trn("Kahveyi çaydan daha çok severim.", ["Ich trinke lieber Kaffee als Tee."], "lieber … als."),
      ),
    ]
  ),

  // ── Tema 6 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t6-s2",
    "Hangisi? Bu mu, şu mu?",
    "Bu durakta alışverişte seçim yaparken **welcher / dieser** kelimelerini ve belirli artikelden sonra sıfatların aldığı ekleri öğreneceksin: **der blaue** Pullover, **den blauen** Pullover.",
    [
      "**welcher / welche / welches** (hangi) ve **dieser** (bu)",
      "Belirli artikelden sonra sıfat: **-e** veya **-en**",
      "Akkusativ erkek: **den blauen**",
      "Artikelsiz çoğulda sıfat: **mit langen Ärmeln**",
    ],
    [
      sec(
        "1. welcher ve dieser",
        T("**welch-** (hangi) ve **dies-** (bu) belirli artikel gibi çekilir: der → welch**er** / dies**er**, die → welch**e** / dies**e**, das → welch**es** / dies**es**."),
        exm([["Welcher Pullover gefällt dir?", "Hangi kazak hoşuna gidiyor?", "der Pullover → welcher"], ["Dieser hier oder der da?", "Bu mu, yoksa şu mu?"], ["Welche Farbe magst du?", "Hangi rengi seversin?", "die Farbe → welche"]]),
      ),
      sec(
        "2. Belirli artikel + sıfat",
        T("der / die / das'tan sonra sıfat genelde **-e** alır. Akkusativ erkekte, Dativ'de ve çoğulda **-en** alır."),
        tbl(["", "der", "die", "das", "çoğul"], [["Nominativ", "der blau**e** Pullover", "die schwarz**e** Jacke", "das weiß**e** Hemd", "die neu**en** Schuhe"], ["Akkusativ", "**den** blau**en** Pullover", "die schwarz**e** Jacke", "das weiß**e** Hemd", "die neu**en** Schuhe"]]),
        cmp([["Mavi kazak hoşuma gidiyor.", "**Der** blau**e** Pullover gefällt mir.", "Nominativ"], ["Mavi kazağı alıyorum.", "Ich nehme **den** blau**en** Pullover.", "Akkusativ"], ["Yeni ayakkabıları nasıl buluyorsun?", "Wie findest du die neu**en** Schuhe?", "çoğul → -en"]]),
        tip("Sıfat **sein**'dan sonra ek almaz: Der Pullover ist **blau**."),
      ),
      sec(
        "3. Diğer örnekler",
        exm([["Ich möchte das graue Sofa neben dem Fenster.", "Pencerenin yanındaki gri kanepeyi istiyorum."], ["Ich suche ein Hemd mit langen Ärmeln.", "Uzun kollu bir gömlek arıyorum.", "artikelsiz çoğul Dativ → -en"], ["Ich verkaufe mein altes Handy.", "Eski telefonumu satıyorum.", "mein + nötr → -es"]]),
      ),
    ],
    [
      grp(
        "A. Sıfat ekini yaz",
        "Sadece eki yaz (e / en / es).",
        fill("Der blau___ Pullover gefällt mir.", "e", "der … Nom. → -e."),
        fill("Ich nehme den blau___ Pullover.", "en", "den … Akk. → -en."),
        fill("Die schwarz___ Jacke ist schön.", "e", "die → -e."),
        fill("Wie findest du die neu___ Schuhe?", "en", "Çoğul → -en."),
        fill("Ich möchte das grau___ Sofa.", "e", "das → -e."),
        fill("___ Pullover gefällt dir? (hangi, der)", "Welcher", "der → welcher."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Mavi kazağı alıyorum.", ["Ich nehme der blaue Pullover.", "Ich nehme den blauen Pullover."], 1, "Akk. → den blauen."),
        ch("Kazak mavi.", ["Der Pullover ist blau.", "Der Pullover ist blaue."], 0, "sein'dan sonra ek yok."),
        ch("Hangi rengi seversin?", ["Welcher Farbe magst du?", "Welche Farbe magst du?"], 1, "die Farbe → welche."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Uzun kollu bir gömlek arıyorum.", "Ich suche ein Hemd mit langen Ärmeln.", "mit + Dativ çoğul.", ["Ich", "suche", "ein Hemd", "mit", "langen", "Ärmeln."]),
        ord("Mavi kazak hoşuma gidiyor.", "Der blaue Pullover gefällt mir.", "Özne + gefällt + mir.", ["Der", "blaue", "Pullover", "gefällt", "mir."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Eski telefonumu satıyorum.", ["Ich verkaufe mein altes Handy."], "mein altes (nötr Akk.)."),
        trn("Yeni ayakkabıları nasıl buluyorsun?", ["Wie findest du die neuen Schuhe?"], "Çoğul → neuen."),
      ),
    ]
  ),

  // ── Tema 6 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t6-s3",
    "Online alışveriş ve şikâyet",
    "Bu durakta internetten sipariş vermeyi, bir sorunu bildirmeyi ve ürünü geri göndermeyi öğreneceksin. Belirsiz artikelden (ein / eine) sonra sıfat eklerini de göreceksin.",
    [
      "Belirsiz artikel + sıfat: **ein neuer, eine neue, ein neues**",
      "Akkusativ erkek: **einen neuen**",
      "Perfekt: bestellt, angekommen, gefunden",
      "Şikâyet: **Leider ist … kaputt. / Ich möchte … zurückschicken.**",
    ],
    [
      sec(
        "1. ein + sıfat",
        T("Belirsiz artikelden sonra sıfat ekleri **cinsiyeti gösterir**, çünkü ein'in kendisi göstermez."),
        tbl(["", "der", "die", "das"], [["Nominativ", "ein neu**er** Laptop", "eine neu**e** Jacke", "ein neu**es** Handy"], ["Akkusativ", "**einen** neu**en** Laptop", "eine neu**e** Jacke", "ein neu**es** Handy"]]),
        exm([["Ich habe online einen neuen Laptop bestellt.", "İnternetten yeni bir dizüstü bilgisayar sipariş ettim.", "einen neuen (Akk.)"], ["Ich habe ein besseres Angebot gefunden.", "Daha iyi bir teklif buldum.", "ein besseres (nötr)"]]),
        tip("mein, dein, kein de ein gibi çekilir: mein neu**er** Laptop, kein gut**es** Angebot."),
      ),
      sec(
        "2. Sorun bildirmek",
        exm([
          ["Das Paket ist noch nicht angekommen.", "Paket henüz gelmedi.", "ankommen → ist angekommen"],
          ["Leider ist der Bildschirm kaputt.", "Maalesef ekran bozuk.", "Leider + fiil"],
          ["Ich möchte den Artikel zurückschicken.", "Ürünü geri göndermek istiyorum.", "zurückschicken"],
          ["Gibt es eine Garantie?", "Garantisi var mı?"],
        ]),
      ),
      sec(
        "3. Rica ve kapanış",
        exm([["Kann ich die Rechnung per E-Mail bekommen?", "Faturayı e-postayla alabilir miyim?", "per E-Mail"], ["Ich freue mich auf eine kurze Antwort.", "Kısa bir cevap bekliyorum."]]),
      ),
    ],
    [
      grp(
        "A. Sıfat ekini yaz",
        "Sadece eki yaz.",
        fill("Ich habe einen neu___ Laptop bestellt.", "en", "einen … Akk. → -en."),
        fill("Das ist ein neu___ Handy.", "es", "ein (nötr) → -es."),
        fill("Ich suche eine warm___ Jacke.", "e", "eine → -e."),
        fill("Das ist ein gut___ Preis. (der Preis)", "er", "ein (eril Nom.) → -er."),
        fill("Das Paket ist noch nicht ___. (ankommen)", "angekommen", "an-ge-kommen."),
        fill("Ich möchte den Artikel ___. (geri göndermek)", "zurückschicken", "zurückschicken."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Yeni bir dizüstü sipariş ettim.", ["Ich habe ein neuer Laptop bestellt.", "Ich habe einen neuen Laptop bestellt."], 1, "Akk. eril → einen neuen."),
        ch("Paket henüz gelmedi.", ["Das Paket hat noch nicht angekommen.", "Das Paket ist noch nicht angekommen."], 1, "ankommen → sein."),
        ch("Maalesef ekran bozuk.", ["Leider ist der Bildschirm kaputt.", "Leider der Bildschirm ist kaputt."], 0, "Leider + fiil."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Faturayı e-postayla alabilir miyim?", "Kann ich die Rechnung per E-Mail bekommen?", "Modal başta, mastar sonda.", ["Kann", "ich", "die Rechnung", "per E-Mail", "bekommen?"]),
        ord("Daha iyi bir teklif buldum.", "Ich habe ein besseres Angebot gefunden.", "Partizip sonda.", ["Ich", "habe", "ein", "besseres", "Angebot", "gefunden."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Ürünü geri göndermek istiyorum.", ["Ich möchte den Artikel zurückschicken."], "zurückschicken."),
        trn("Garantisi var mı?", ["Gibt es eine Garantie?"], "Gibt es …?"),
      ),
    ]
  ),

  // ── Tema 7 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t7-s1",
    "Restoranda",
    "Bu durakta restoranda masa ayırtmayı, kibarca sipariş vermeyi, bir sorunu söylemeyi ve hesabı istemeyi öğreneceksin. Kibar sipariş için **Ich hätte gern …** kullanılır.",
    [
      "Kibar sipariş: **Ich hätte gern … / Ich würde gern … nehmen**",
      "Artikelsiz ve belirsiz artikelle sıfat: **einen großen Salat, ein kaltes Wasser**",
      "Kibar rica: **Könnten Sie …?**",
      "Davet: **Ich lade dich zum Essen ein.**",
    ],
    [
      sec(
        "1. Kibar sipariş",
        tbl(["Kibarlık", "Örnek"], [["normal", "Ich **möchte** einen Salat."], ["kibar", "Ich **hätte gern** einen großen Salat."], ["kibar", "Ich **würde gern** die Suppe **nehmen**."]]),
        exm([["Ich möchte einen Tisch für vier Personen reservieren.", "Dört kişilik bir masa ayırtmak istiyorum."], ["Was empfehlen Sie?", "Ne tavsiye edersiniz?"], ["Könnten Sie mir noch etwas Brot bringen?", "Bana biraz daha ekmek getirebilir misiniz?", "Könnten = kibar"]]),
      ),
      sec(
        "2. Sıfatlı siparişler",
        tbl(["Artikel", "Örnek"], [["einen (der, Akk.)", "einen groß**en** Salat, einen heiß**en** Tee"], ["eine (die)", "eine heiß**e** Suppe"], ["ein (das)", "ein kalt**es** Wasser, ein klein**es** Bier"]]),
        warn("✗ Ich hätte gern ein großer Salat. → ✓ Ich hätte gern **einen großen** Salat. (Akkusativ)"),
      ),
      sec(
        "3. Sorun, hesap ve davet",
        exm([
          ["Das Fleisch ist nicht durch.", "Et iyi pişmemiş.", "durch = iyi pişmiş"],
          ["Das Essen war sehr lecker, danke.", "Yemek çok lezzetliydi, teşekkürler."],
          ["Können wir bitte die Rechnung haben?", "Hesabı alabilir miyiz lütfen?"],
          ["Heute Abend lade ich dich zum Essen ein.", "Bu akşam seni yemeğe davet ediyorum.", "einladen; zum = zu dem"],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich ___ gern einen großen Salat. (kibar sipariş)", "hätte", "Ich hätte gern …"),
        fill("Ich hätte gern einen groß___ Salat.", "en", "einen … Akk. → -en."),
        fill("Ich hätte gern ein kalt___ Wasser.", "es", "ein (nötr) → -es."),
        fill("___ Sie mir noch etwas Brot bringen? (kibar)", "Könnten", "Könnten Sie …?"),
        fill("Was ___ Sie? (tavsiye etmek)", "empfehlen", "empfehlen."),
        fill("Heute lade ich dich zum Essen ___.", "ein", "einladen: ein sonda."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Büyük bir salata rica ediyorum.", ["Ich hätte gern ein großer Salat.", "Ich hätte gern einen großen Salat."], 1, "Akk. → einen großen."),
        ch("Dört kişilik bir masa ayırtmak istiyorum.", ["Ich möchte einen Tisch für vier Personen reservieren.", "Ich möchte reservieren einen Tisch für vier Personen."], 0, "Mastar sonda."),
        ch("Yemek lezzetliydi.", ["Das Essen war sehr lecker.", "Das Essen hat sehr lecker."], 0, "sein → war."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bana biraz daha ekmek getirebilir misiniz?", "Könnten Sie mir noch etwas Brot bringen?", "Könnten başta, bringen sonda.", ["Könnten", "Sie", "mir", "noch etwas", "Brot", "bringen?"]),
        ord("Bu akşam seni yemeğe davet ediyorum.", "Heute Abend lade ich dich zum Essen ein.", "Zaman başta → fiil 2.; ein sonda.", ["Heute Abend", "lade", "ich", "dich", "zum Essen", "ein."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Ne tavsiye edersiniz?", ["Was empfehlen Sie?", "Was können Sie empfehlen?"], "empfehlen."),
        trn("Hesabı alabilir miyiz lütfen?", ["Können wir bitte die Rechnung haben?", "Die Rechnung, bitte."], "Können wir …?"),
      ),
    ]
  ),

  // ── Tema 7 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t7-s2",
    "Davet ve kutlama",
    "Bu durakta birini davet etmeyi, daveti kabul etmeyi ve tebrik etmeyi öğreneceksin. **zu** edatı her zaman **Dativ** alır: **zum** Geburtstag, **zur** Hochzeit.",
    [
      "**zu** + Dativ: **zum / zur**",
      "Davet: **Ich lade dich zu … ein.**",
      "Tebrik: **Herzlichen Glückwunsch zum …! / Alles Gute!**",
      "Geçmiş kutlamayı anlatmak: **war, hatten**",
    ],
    [
      sec(
        "1. zum ve zur",
        T("Türkçede „doğum günü**ne** davet“, „düğün**e** gitmek“ deriz. Almancada **zu** + Dativ: zu dem → **zum**, zu der → **zur**."),
        tbl(["İsim", "zu + Dativ"], [["der Geburtstag", "**zum** Geburtstag"], ["das Essen", "**zum** Essen"], ["die Hochzeit", "**zur** Hochzeit"], ["die Party", "**zur** Party"], ["meine Party", "zu **meiner** Party"]]),
        exm([["Ich lade dich zu meiner Geburtstagsparty ein.", "Seni doğum günü partime davet ediyorum.", "zu meiner (Dativ)"], ["Herzlichen Glückwunsch zum Geburtstag!", "Doğum günün kutlu olsun!"]]),
      ),
      sec(
        "2. Daveti kabul etmek",
        exm([
          ["Vielen Dank für die Einladung, ich komme gern.", "Davet için çok teşekkürler, memnuniyetle gelirim."],
          ["Was soll ich mitbringen?", "Ne getireyim?", "sollen = …eyim mi?"],
          ["Die Party fängt um sieben Uhr an.", "Parti saat yedide başlıyor."],
          ["Was schenken wir ihr?", "Ona (kadına) ne hediye edelim?", "ihr = Dativ"],
        ]),
        tip("**Was soll ich …?** Türkçedeki „ne …eyim?“ sorusunun karşılığıdır: Was soll ich anziehen? (Ne giyeyim?)"),
      ),
      sec(
        "3. Bayram ve geçmiş kutlama",
        exm([["An Feiertagen kommt die ganze Familie zusammen.", "Bayramlarda bütün aile bir araya gelir.", "zusammenkommen"], ["Die Party war super, wir hatten viel Spaß.", "Parti harikaydı, çok eğlendik.", "Spaß haben = eğlenmek"]]),
        tip("Geçmişte war / hatten yerine Perfekt de doğrudur: Die Party **ist** super **gewesen**, wir **haben** viel Spaß **gehabt**."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Herzlichen Glückwunsch ___ Geburtstag!", "zum", "der Geburtstag → zum."),
        fill("Wir gehen ___ Hochzeit. (die Hochzeit)", "zur", "die → zur."),
        fill("Ich lade dich zu ___ Party ein. (meine)", "meiner", "Dativ dişil → meiner."),
        fill("Was ___ ich mitbringen? (…eyim?)", "soll", "Was soll ich …?"),
        fill("Die Party fängt um sieben Uhr ___.", "an", "anfangen."),
        fill("Wir hatten viel ___. (eğlence)", "Spaß", "Spaß haben."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Doğum günün kutlu olsun!", ["Herzlichen Glückwunsch zum Geburtstag!", "Herzlichen Glückwunsch für den Geburtstag!"], 0, "zum Geburtstag."),
        ch("Seni partime davet ediyorum.", ["Ich lade dich zu meine Party ein.", "Ich lade dich zu meiner Party ein."], 1, "zu + Dativ."),
        ch("Bayramlarda bütün aile bir araya gelir.", ["An Feiertagen kommt die ganze Familie zusammen.", "An Feiertagen die ganze Familie kommt zusammen."], 0, "Zaman başta → fiil 2."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Seni doğum günü partime davet ediyorum.", "Ich lade dich zu meiner Geburtstagsparty ein.", "ein en sonda.", ["Ich", "lade", "dich", "zu meiner", "Geburtstagsparty", "ein."]),
        ord("Ne getireyim?", "Was soll ich mitbringen?", "soll 2., mastar sonda.", ["Was", "soll", "ich", "mitbringen?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "war / hatten yerine Perfekt de doğru kabul edilir.",
        trn("Davet için çok teşekkürler, memnuniyetle gelirim.", ["Vielen Dank für die Einladung, ich komme gern.", "Danke für die Einladung, ich komme gern."], "Danke für …"),
        trn("Parti harikaydı.", ["Die Party war super.", "Die Party ist super gewesen.", "Die Party war toll."], "sein → war."),
      ),
    ]
  ),

  // ── Tema 7 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t7-s3",
    "Yemek yapmak ve tarif",
    "Bu durakta bir yemek tarifini anlatacaksın. Tariflerde iki yol vardır: **man** ile genel anlatım (Zuerst schneidet man …) ya da **emir kipi** (Schneide …!). Ayrıca miktar ifadelerini öğreneceksin.",
    [
      "**man** ile tarif: Zuerst schneidet man die Zwiebeln.",
      "du ile emir: **Gib … dazu! / Lass es kochen!**",
      "Sıralama: **zuerst, dann, danach, zum Schluss**",
      "Miktarlar: **ein Esslöffel, eine Prise, 200 Gramm**",
    ],
    [
      sec(
        "1. man ile tarif",
        T("Türkçede tarifleri genelde edilgen ya da emirle yazarız: „Önce soğanlar **doğranır**.“ Almancada en doğal yol **man** (er gibi çekilir)."),
        cmp([["Önce soğanlar doğranır.", "Zuerst **schneidet man** die Zwiebeln.", "zuerst başta → fiil 2."], ["Sonra et tavaya konur.", "Dann **gibt man** das Fleisch in die Pfanne."], ["Fırını önceden ısıtmak gerekir.", "**Man muss** den Ofen **vorheizen**."]]),
      ),
      sec(
        "2. du ile emir",
        T("du emrinde fiilin kökü kullanılır, **du** söylenmez. e → i değişen fiiller emirde de değişir: geben → **gib**, nehmen → **nimm**."),
        tbl(["Mastar", "du emri"], [["schneiden", "Schneide / Schneid …!"], ["geben", "**Gib** … dazu!"], ["lassen", "**Lass** es kochen!"], ["nehmen", "**Nimm** …!"]]),
        exm([["Lass es zehn Minuten kochen.", "On dakika kaynamaya bırak."], ["Gib ein bisschen Salz und Pfeffer dazu.", "Biraz tuz ve biber ekle.", "dazugeben"]]),
      ),
      sec(
        "3. Miktar ve sorular",
        tbl(["Almanca", "Türkçe"], [["ein Esslöffel Öl", "bir yemek kaşığı yağ"], ["ein Teelöffel Salz", "bir çay kaşığı tuz"], ["eine Prise Pfeffer", "bir tutam biber"], ["200 Gramm Linsen", "200 gram mercimek"], ["eine Tasse Wasser", "bir su bardağı su"]]),
        exm([["Was brauche ich für dieses Gericht?", "Bu yemek için neye ihtiyacım var?"], ["Wie macht man Linsensuppe?", "Mercimek çorbası nasıl yapılır?"], ["Ich koche sehr gern, besonders türkisches Essen.", "Yemek yapmayı çok severim, özellikle Türk yemeği."]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Zuerst ___ man die Zwiebeln. (schneiden)", "schneidet", "man → schneidet."),
        fill("Dann ___ man das Fleisch in die Pfanne. (geben)", "gibt", "man → gibt."),
        fill("___ ein bisschen Salz dazu! (geben, du)", "Gib", "du emri: Gib."),
        fill("___ es zehn Minuten kochen! (lassen, du)", "Lass", "du emri: Lass."),
        fill("Man ___ den Ofen vorheizen. (müssen)", "muss", "man → muss."),
        fill("Wie ___ man Linsensuppe? (machen)", "macht", "man → macht."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Önce soğanlar doğranır.", ["Zuerst man schneidet die Zwiebeln.", "Zuerst schneidet man die Zwiebeln."], 1, "Zuerst + fiil."),
        ch("Biraz tuz ekle! (du)", ["Gib ein bisschen Salz dazu!", "Gebst ein bisschen Salz dazu!"], 0, "geben → gib."),
        ch("Mercimek çorbası nasıl yapılır?", ["Wie macht man Linsensuppe?", "Wie man macht Linsensuppe?"], 0, "Soru: fiil 2."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Sonra et tavaya konur.", "Dann gibt man das Fleisch in die Pfanne.", "Dann + fiil + man.", ["Dann", "gibt", "man", "das Fleisch", "in die Pfanne."]),
        ord("Bu yemek için neye ihtiyacım var?", "Was brauche ich für dieses Gericht?", "Soru kelimesi + fiil + özne.", ["Was", "brauche", "ich", "für dieses Gericht?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Fırını önceden ısıtmak gerekir.", ["Man muss den Ofen vorheizen."], "man muss + mastar."),
        trn("Yemek yapmayı çok severim, özellikle Türk yemeği.", ["Ich koche sehr gern, besonders türkisches Essen."], "gern + besonders."),
      ),
    ]
  ),

  // ── Tema 8 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t8-s1",
    "Dolaylı sorular",
    "Bu durakta kibar sorular sormayı öğreneceksin. „Postane nerede?“ yerine „Postanenin nerede olduğunu biliyor musunuz?“ daha kibardır. Almancada soru bir yan cümleye dönüşür ve **fiil sona** gider.",
    [
      "W-sorusunu yan cümle yapmak: **Wissen Sie, wo … ist?**",
      "Evet / hayır sorusu için **ob**",
      "Giriş kalıpları: **Können Sie mir sagen, … / Ich weiß nicht, …**",
      "Perfekt'li dolaylı soru: yardımcı fiil en sonda",
    ],
    [
      sec(
        "1. Doğrudan → dolaylı",
        T("Soru kelimesi (wo, wann, wie…) bağlaç gibi kullanılır ve **çekimli fiil en sona** gider. Türkçedeki „nerede **olduğunu**“, „ne zaman **kalktığını**“ yapısına benzer."),
        tbl(["Doğrudan soru", "Dolaylı soru"], [["Wo **ist** die Post?", "Weißt du, wo die Post **ist**?"], ["Wann **fährt** der Bus **ab**?", "Können Sie mir sagen, wann der Bus **abfährt**?"], ["Wie viel **kostet** die Fahrkarte?", "Ich weiß nicht, wie viel die Fahrkarte **kostet**."], ["Wie **komme** ich zum Rathaus?", "Können Sie mir sagen, wie ich zum Rathaus **komme**?"]]),
        warn("✗ Wissen Sie, wo ist die Post? → ✓ Wissen Sie, wo die Post **ist**?"),
      ),
      sec(
        "2. ob: evet / hayır soruları",
        T("Soru kelimesi yoksa (evet / hayır sorusu) dolaylı soruda **ob** kullanılır."),
        cmp([["Postane bugün açık mı?", "**Ist** die Post heute geöffnet?"], ["Postanenin bugün açık olup olmadığını biliyor musunuz?", "Wissen Sie, **ob** die Post heute geöffnet **ist**?"]]),
      ),
      sec(
        "3. Perfekt ve diğer kalıplar",
        exm([
          ["Ich weiß nicht, ob ich den Zug verpasst habe.", "Treni kaçırıp kaçırmadığımı bilmiyorum.", "habe en sonda"],
          ["Ich frage mich, wo ich hier eine Fahrkarte kaufen kann.", "Burada nereden bilet alabileceğimi merak ediyorum.", "kann en sonda"],
          ["Ich habe nicht verstanden, was Sie meinen.", "Ne demek istediğinizi anlamadım."],
        ]),
        tip("Modal fiil varsa çekimli modal en sona gider: …, wo ich eine Fahrkarte **kaufen kann**."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Weißt du, wo die Post ___? (sein)", "ist", "Dolaylı soru → fiil sonda."),
        fill("Können Sie mir sagen, wann der Bus ___? (abfahren)", "abfährt", "Birleşik ve sonda."),
        fill("Wissen Sie, ___ die Post heute geöffnet ist?", "ob", "Evet/hayır → ob."),
        fill("Ich weiß nicht, wie viel die Fahrkarte ___. (kosten)", "kostet", "Fiil sonda."),
        fill("Ich weiß nicht, ob ich den Zug verpasst ___.", "habe", "Yardımcı fiil sonda."),
        fill("Ich habe nicht verstanden, ___ Sie meinen. (ne)", "was", "was = ne."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Postanenin nerede olduğunu biliyor musun?", ["Weißt du, wo ist die Post?", "Weißt du, wo die Post ist?"], 1, "Fiil sonda."),
        ch("Postane açık mı, biliyor musunuz?", ["Wissen Sie, ob die Post offen ist?", "Wissen Sie, wenn die Post offen ist?"], 0, "ob."),
        ch("Belediyeye nasıl gittiğimi söyleyebilir misiniz?", ["…, wie ich zum Rathaus komme?", "…, wie komme ich zum Rathaus?"], 0, "Fiil sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Otobüsün ne zaman kalktığını söyleyebilir misiniz?", "Können Sie mir sagen, wann der Bus abfährt?", "wann-cümlesinde fiil sonda.", ["Können", "Sie", "mir", "sagen,", "wann", "der Bus", "abfährt?"]),
        ord("Burada nereden bilet alabileceğimi merak ediyorum.", "Ich frage mich, wo ich hier eine Fahrkarte kaufen kann.", "kann en sonda.", ["Ich", "frage", "mich,", "wo", "ich", "hier", "eine Fahrkarte", "kaufen", "kann."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Biletin ne kadar olduğunu bilmiyorum.", ["Ich weiß nicht, wie viel die Fahrkarte kostet.", "Ich weiß nicht, was die Fahrkarte kostet."], "Fiil sonda."),
        trn("Ne demek istediğinizi anlamadım.", ["Ich habe nicht verstanden, was Sie meinen."], "was … meinen."),
      ),
    ]
  ),

  // ── Tema 8 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t8-s2",
    "Yolculuk ve yön",
    "Bu durakta şehirde ve toplu taşımada yolunu bulmayı öğreneceksin. Hareketin yönü (nereye?) için **Akkusativ**, yer (nerede?) için **Dativ** kuralını tekrar edecek; **durch, über, entlang** gibi yön edatlarını öğreneceksin.",
    [
      "Wohin? (Akk.) ↔ Wo? (Dat.): **in die Stadt / in der Stadt**",
      "**durch** (içinden), **über** (üzerinden), **entlang** (boyunca)",
      "Yol tarifi: **Biegen Sie … ab.**",
      "Aktarma ve süre: **umsteigen, man braucht …**",
    ],
    [
      sec(
        "1. Wohin? ↔ Wo?",
        tbl(["Wohin? (Akkusativ)", "Wo? (Dativ)"], [["Ich fahre **in die** Stadt.", "Ich bin **in der** Stadt."], ["Ich fahre **ans** Meer.", "Ich bin **am** Meer."], ["Ich gehe **ins** Kino.", "Ich bin **im** Kino."]]),
        exm([["Fährt dieser Bus in die Stadtmitte?", "Bu otobüs şehir merkezine gidiyor mu?", "Wohin? → in die"], ["Ich habe das Auto im Parkhaus abgestellt.", "Arabayı otoparka bıraktım.", "Wo? → im"]]),
        tip("Türkçe ekler yardımcı olur: şehr**e** (-e) → Akkusativ, şehir**de** (-de) → Dativ."),
      ),
      sec(
        "2. Yön edatları",
        tbl(["Edat", "Türkçe", "Örnek"], [["durch + Akk.", "içinden", "Gehen Sie **durch den** Park."], ["über + Akk.", "üzerinden", "Gehen Sie **über die** Brücke."], ["entlang (sonra)", "boyunca", "Gehen Sie die Straße **entlang**."], ["nach + Dativ", "sonra", "**nach der** zweiten Ampel"]]),
        exm([["Biegen Sie nach der zweiten Ampel rechts ab.", "İkinci trafik ışığından sonra sağa dönün.", "abbiegen = dönmek"]]),
      ),
      sec(
        "3. Toplu taşıma",
        exm([
          ["Sie müssen in Zürich umsteigen.", "Zürih'te aktarma yapmanız gerekiyor.", "umsteigen"],
          ["Der Zug hat fünfzehn Minuten Verspätung.", "Tren on beş dakika gecikmeli."],
          ["Ins Zentrum braucht man zu Fuß zwanzig Minuten.", "Merkeze yürüyerek yirmi dakika sürer.", "brauchen = (süre) almak"],
          ["Ich möchte ein Monatsabonnement kaufen.", "Aylık abonman almak istiyorum."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Fährt dieser Bus in ___ Stadtmitte? (die Stadtmitte, nereye)", "die", "Wohin? → Akk."),
        fill("Ich bin jetzt in ___ Stadt. (nerede)", "der", "Wo? → Dativ."),
        fill("Gehen Sie ___ den Park. (içinden)", "durch", "durch + Akk."),
        fill("Biegen Sie nach der Ampel rechts ___.", "ab", "abbiegen: ab sonda."),
        fill("Sie müssen in Zürich ___. (aktarma)", "umsteigen", "umsteigen."),
        fill("Ich habe das Auto ___ Parkhaus abgestellt. (in dem)", "im", "Wo? → im."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Denize gidiyoruz.", ["Wir fahren am Meer.", "Wir fahren ans Meer."], 1, "Wohin? → ans."),
        ch("Parkın içinden gidin.", ["Gehen Sie durch den Park.", "Gehen Sie durch dem Park."], 0, "durch + Akk."),
        ch("Merkeze yürüyerek yirmi dakika sürer.", ["Ins Zentrum braucht man zu Fuß zwanzig Minuten.", "Ins Zentrum man braucht zu Fuß zwanzig Minuten."], 0, "Yer başta → fiil 2."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("İkinci trafik ışığından sonra sağa dönün.", "Biegen Sie nach der zweiten Ampel rechts ab.", "Emir: fiil + Sie; ab sonda.", ["Biegen", "Sie", "nach der zweiten Ampel", "rechts", "ab."]),
        ord("Bu otobüs şehir merkezine gidiyor mu?", "Fährt dieser Bus in die Stadtmitte?", "Evet/hayır: fiil başta.", ["Fährt", "dieser Bus", "in die Stadtmitte?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Zürih'te aktarma yapmanız gerekiyor.", ["Sie müssen in Zürich umsteigen."], "müssen + umsteigen."),
        trn("Aylık abonman almak istiyorum.", ["Ich möchte ein Monatsabonnement kaufen.", "Ich möchte ein Monatsabo kaufen."], "möchte + mastar."),
      ),
    ]
  ),

  // ── Tema 8 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t8-s3",
    "Resmî işler",
    "Bu durakta belediyede kayıt, oturum izni başvurusu, banka hesabı gibi resmî işleri anlatacaksın. Amaç bildirmek için **um … zu** kullanılır: „kaydolmak **için**“ → **um** mich an**zu**melden.",
    [
      "Amaç: **um … zu** + mastar (…mak için)",
      "Resmî kalıplar: **einen Antrag stellen, ein Formular ausfüllen, einen Termin vereinbaren**",
      "**helfen, … zu …**",
      "Belge ve süre soruları",
    ],
    [
      sec(
        "1. um … zu: …mak için",
        T("Türkçede amaç için „-mak için“ deriz. Almancada **um … zu** + mastar kullanılır; mastar en sona gider. Ayrılabilen fiillerde **zu** ortaya girer."),
        cmp([["Kaydolmak için belediyeye gidiyorum.", "Ich gehe zum Amt, **um** mich an**zu**melden.", "anmelden → anzumelden"], ["Hesap açmak için bankaya gidiyorum.", "Ich gehe zur Bank, **um** ein Konto **zu eröffnen**."]]),
        warn("um … zu cümlesinde özne yazılmaz: ✗ um ich mich anzumelden → ✓ um mich anzumelden."),
      ),
      sec(
        "2. Resmî kalıplar",
        tbl(["Kalıp", "Türkçe"], [["sich anmelden (beim Einwohneramt)", "(nüfus dairesine) kaydolmak"], ["einen Antrag stellen / etwas beantragen", "başvuruda bulunmak"], ["ein Formular ausfüllen", "form doldurmak"], ["einen Termin vereinbaren", "randevu almak"], ["die Unterlagen", "belgeler"], ["ein Konto eröffnen", "hesap açmak"]]),
        exm([["Ich muss mich beim Einwohneramt anmelden.", "Nüfus dairesine kaydolmam gerekiyor."], ["Ich möchte eine Aufenthaltsbewilligung beantragen.", "Oturum izni başvurusu yapmak istiyorum."], ["Sie müssen zuerst einen Termin vereinbaren.", "Önce randevu almanız gerekiyor."]]),
      ),
      sec(
        "3. Sorular ve yardım istemek",
        exm([["Welche Unterlagen brauche ich?", "Hangi belgelere ihtiyacım var?"], ["Können Sie mir helfen, dieses Formular auszufüllen?", "Bu formu doldurmama yardım edebilir misiniz?", "helfen, … zu"], ["Wie lange dauert mein Antrag?", "Başvurum ne kadar sürer?"], ["Ich möchte ein Bankkonto eröffnen.", "Bir banka hesabı açmak istiyorum."]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich gehe zum Amt, ___ mich anzumelden.", "um", "Amaç → um … zu."),
        fill("Ich gehe zur Bank, um ein Konto zu ___.", "eröffnen", "zu + mastar."),
        fill("Ich gehe zum Amt, um mich ___. (anmelden)", "anzumelden", "an-zu-melden."),
        fill("Sie müssen zuerst einen Termin ___. (almak)", "vereinbaren", "einen Termin vereinbaren."),
        fill("Können Sie mir helfen, das Formular ___? (ausfüllen)", "auszufüllen", "aus-zu-füllen."),
        fill("Welche ___ brauche ich? (belgeler)", "Unterlagen", "die Unterlagen."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Kaydolmak için belediyeye gidiyorum.", ["Ich gehe zum Amt, um ich mich anzumelden.", "Ich gehe zum Amt, um mich anzumelden."], 1, "um … zu: özne yok."),
        ch("Formu doldurmama yardım edebilir misiniz?", ["… helfen, dieses Formular auszufüllen?", "… helfen, dieses Formular zu ausfüllen?"], 0, "aus-zu-füllen."),
        ch("Nüfus dairesine kaydolmam gerekiyor.", ["Ich muss mich beim Einwohneramt anmelden.", "Ich muss beim Einwohneramt anmelden mich."], 0, "mich fiilden sonra, mastar sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Kaydolmak için belediyeye gidiyorum.", "Ich gehe zum Amt, um mich anzumelden.", "um … zu + mastar sonda.", ["Ich", "gehe", "zum Amt,", "um", "mich", "anzumelden."]),
        ord("Oturum izni başvurusu yapmak istiyorum.", "Ich möchte eine Aufenthaltsbewilligung beantragen.", "möchte 2., mastar sonda.", ["Ich", "möchte", "eine Aufenthaltsbewilligung", "beantragen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Hangi belgelere ihtiyacım var?", ["Welche Unterlagen brauche ich?"], "Welche + isim + fiil."),
        trn("Başvurum ne kadar sürer?", ["Wie lange dauert mein Antrag?"], "Wie lange dauert …?"),
      ),
    ]
  ),
];
