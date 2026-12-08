import type { CumleLesson } from "./types";
import { T, tip, warn, tbl, cmp, exm, sec, fill, ch, ord, trn, grp, lesson, ORDER_HINT } from "./h";

// A2 Tema 9–12 çalışma sayfaları
export const A2_LESSONS_T9_12: CumleLesson[] = [
  // ── Tema 9 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t9-s1",
    "Şikâyetlerimi anlatıyorum",
    "Bu durakta doktorda şikâyetlerini ayrıntılı anlatmayı öğreneceksin: ne zamandan beri ağrın var, nasıl yaralandın, neye alerjin var.",
    [
      "**seit** + Dativ + Präsens: üç gündür boğazım ağrıyor",
      "Yaralanma: **sich verletzen / sich (Dat) etwas brechen**",
      "**Mir ist schwindlig / schlecht.**",
      "**weil** ile sebep ve Perfekt cümleleri",
    ],
    [
      sec(
        "1. seit ile süren şikâyet",
        T("Ağrı hâlâ sürüyorsa Türkçedeki gibi şimdiki zaman kullanılır: „Üç gündür boğazım **ağrıyor**.“"),
        cmp([["Üç gündür boğazım ağrıyor.", "Ich habe **seit** drei Tagen Halsschmerzen.", "seit + Dativ çoğul"], ["Geceleri iyi uyuyamıyorum.", "Ich kann nachts nicht gut schlafen."]]),
        tip("Ağrı kelimeleri: Hals**schmerzen** (boğaz), Kopf**schmerzen** (baş), Bauch**schmerzen** (karın), Rücken**schmerzen** (sırt)."),
      ),
      sec(
        "2. Yaralanmak",
        T("**sich verletzen** dönüşlü bir fiildir. Bir yerini kırınca vücut parçası nesne olur ve zamir **Dativ** olur: Ich habe **mir** den Arm gebrochen."),
        exm([["Ich habe mich beim Fußball am Fuß verletzt.", "Futbol oynarken ayağımdan yaralandım.", "beim = bei dem"], ["Ich habe mir den Arm gebrochen.", "Kolumu kırdım.", "mir + nesne"]]),
      ),
      sec(
        "3. Diğer kalıplar",
        exm([
          ["Morgens ist mir schwindlig.", "Sabahları başım dönüyor.", "Mir ist …"],
          ["Mein Rücken tut weh, weil ich den ganzen Tag am Schreibtisch sitze.", "Bütün gün masa başında oturduğum için sırtım ağrıyor.", "weil → sitze sonda"],
          ["Ich bin allergisch gegen Penicillin.", "Penisiline alerjim var.", "allergisch gegen + Akk."],
          ["Der Arzt hat mir ein Antibiotikum verschrieben.", "Doktor bana antibiyotik yazdı.", "verschreiben → ge yok"],
          ["Ich fühle mich schon besser.", "Kendimi şimdiden daha iyi hissediyorum."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich habe ___ drei Tagen Halsschmerzen.", "seit", "…dür → seit."),
        fill("Ich habe ___ beim Fußball verletzt.", "mich", "sich verletzen → mich."),
        fill("Ich habe ___ den Arm gebrochen.", "mir", "Nesne var → mir."),
        fill("Morgens ist ___ schwindlig. (bana)", "mir", "Mir ist schwindlig."),
        fill("Ich bin allergisch ___ Penicillin.", "gegen", "allergisch gegen."),
        fill("Der Arzt hat mir ein Antibiotikum ___. (verschreiben)", "verschrieben", "ver- → ge yok."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Üç gündür boğazım ağrıyor.", ["Ich hatte seit drei Tagen Halsschmerzen.", "Ich habe seit drei Tagen Halsschmerzen."], 1, "seit + Präsens."),
        ch("Başım dönüyor.", ["Ich bin schwindlig.", "Mir ist schwindlig."], 1, "Mir ist …"),
        ch("Bütün gün oturduğum için…", ["…, weil ich sitze den ganzen Tag.", "…, weil ich den ganzen Tag sitze."], 1, "weil → fiil sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Futbol oynarken ayağımdan yaralandım.", "Ich habe mich beim Fußball am Fuß verletzt.", "Partizip en sonda.", ["Ich", "habe", "mich", "beim Fußball", "am Fuß", "verletzt."]),
        ord("Geceleri iyi uyuyamıyorum.", "Ich kann nachts nicht gut schlafen.", "kann 2., schlafen sonda.", ["Ich", "kann", "nachts", "nicht", "gut", "schlafen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Kendimi şimdiden daha iyi hissediyorum.", ["Ich fühle mich schon besser."], "sich fühlen."),
        trn("Penisiline alerjim var.", ["Ich bin allergisch gegen Penicillin.", "Ich habe eine Allergie gegen Penicillin."], "allergisch gegen."),
      ),
    ]
  ),

  // ── Tema 9 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t9-s2",
    "Tavsiye vermek",
    "Bu durakta birine sağlıkla ilgili tavsiye vermeyi öğreneceksin. Kibar tavsiye için **sollte** kullanılır: „Daha çok su **içmelisin**“ → **Du solltest** mehr Wasser trinken.",
    [
      "**sollte** + mastar: …malısın, …sen iyi olur",
      "**An deiner Stelle würde ich …** (Senin yerinde olsam …)",
      "**Es wäre gut, wenn …**",
      "Amaç: **um … zu** / emir: **bleib zu Hause!**",
    ],
    [
      sec(
        "1. sollte",
        tbl(["Şahıs", "sollte"], [["ich", "sollte"], ["du", "solltest"], ["er / sie", "sollte"], ["wir / Sie", "sollten"]]),
        cmp([["Daha çok su içmelisin.", "Du **solltest** mehr Wasser **trinken**."], ["Doktora gitmelisiniz.", "Sie **sollten** zum Arzt **gehen**."]]),
        tip("**Was soll ich machen?** (Ne yapayım?) – **soll** burada bir öneri ister."),
      ),
      sec(
        "2. Diğer tavsiye kalıpları",
        tbl(["Kalıp", "Türkçe"], [["An deiner Stelle würde ich …", "Senin yerinde olsam …"], ["Es wäre gut, wenn du … würdest.", "…sen iyi olur."], ["Wenn du Fieber hast, bleib zu Hause.", "Ateşin varsa evde kal."]]),
        exm([["An deiner Stelle würde ich sofort zum Arzt gehen.", "Senin yerinde olsam hemen doktora giderdim.", "würde + mastar sonda"], ["Es wäre gut, wenn du mehr Sport machen würdest.", "Daha çok spor yapsan iyi olur.", "wenn … würdest sonda"]]),
      ),
      sec(
        "3. Tepki ve amaç",
        exm([["Das ist eine gute Idee, das probiere ich.", "Bu iyi bir fikir, deneyeceğim."], ["Um gesund zu bleiben, gehe ich jeden Tag spazieren.", "Sağlıklı kalmak için her gün yürüyüşe çıkıyorum.", "um … zu önde → fiil başta"]]),
        warn("um … zu cümlesi önde olunca ana cümle **fiille** başlar: ✗ Um gesund zu bleiben, ich gehe … → ✓ …, **gehe ich** …"),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Du ___ mehr Wasser trinken. (tavsiye)", "solltest", "du → solltest."),
        fill("Sie ___ zum Arzt gehen. (tavsiye)", "sollten", "Sie → sollten."),
        fill("An deiner Stelle ___ ich zum Arzt gehen.", "würde", "würde + mastar."),
        fill("Es wäre gut, ___ du mehr schlafen würdest.", "wenn", "Es wäre gut, wenn …"),
        fill("Wenn du Fieber hast, ___ zu Hause! (bleiben, du emri)", "bleib", "du emri: bleib."),
        fill("Um gesund zu ___, gehe ich spazieren.", "bleiben", "um … zu bleiben."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Doktora gitmelisiniz.", ["Sie sollten zum Arzt gehen.", "Sie sollten gehen zum Arzt."], 0, "Mastar sonda."),
        ch("Sağlıklı kalmak için…", ["Um gesund zu bleiben, ich gehe spazieren.", "Um gesund zu bleiben, gehe ich spazieren."], 1, "Ana cümle fiille başlar."),
        ch("Senin yerinde olsam…", ["An deiner Stelle würde ich …", "An deiner Stelle ich würde …"], 0, "würde 2. sırada."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Senin yerinde olsam hemen doktora giderdim.", "An deiner Stelle würde ich sofort zum Arzt gehen.", "würde 2., gehen sonda.", ["An deiner Stelle", "würde", "ich", "sofort", "zum Arzt", "gehen."]),
        ord("Daha çok su içmelisin.", "Du solltest mehr Wasser trinken.", "solltest 2., trinken sonda.", ["Du", "solltest", "mehr", "Wasser", "trinken."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Ne yapayım?", ["Was soll ich machen?", "Was soll ich tun?"], "Was soll ich …?"),
        trn("Bu iyi bir fikir, deneyeceğim.", ["Das ist eine gute Idee, das probiere ich.", "Das ist eine gute Idee, ich probiere das."], "probieren."),
      ),
    ]
  ),

  // ── Tema 9 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a2-cumle-t9-s3",
    "Doktorda ve eczanede",
    "Bu durakta doktordan ve eczacıdan ilacı nasıl kullanacağını öğrenmeyi, yan etki sormayı ve sigorta konusunu konuşmayı öğreneceksin.",
    [
      "Kullanım: **Wie oft? – zweimal täglich, vor / nach dem Essen**",
      "Yasak: **Sie dürfen keinen Alkohol trinken.**",
      "**während** ile aynı anda olan durum",
      "Eczanede: **Haben Sie etwas gegen …?**",
    ],
    [
      sec(
        "1. İlaç kullanımı",
        tbl(["Almanca", "Türkçe"], [["einmal / zweimal / dreimal täglich", "günde bir / iki / üç kez"], ["vor dem Essen", "yemekten önce"], ["nach dem Essen", "yemekten sonra"], ["auf nüchternen Magen", "aç karnına"], ["die Nebenwirkung", "yan etki"]]),
        exm([["Wie oft muss ich das Medikament nehmen?", "İlacı ne sıklıkla almam gerekiyor?"], ["Nehmen Sie zweimal täglich eine Tablette.", "Günde iki kez bir tablet alın.", "Sie emri"], ["Hat das Medikament Nebenwirkungen?", "İlacın yan etkileri var mı?"]]),
      ),
      sec(
        "2. dürfen nicht / kein: yasak",
        T("Türkçedeki „**içmemelisiniz**“ yasak anlamındaysa **nicht / kein dürfen** kullanılır. „müssen nicht“ ise „zorunda değilsiniz“ demektir."),
        cmp([["İlacı alırken alkol içmemelisiniz.", "**Während** Sie das Medikament **nehmen**, **dürfen** Sie **keinen** Alkohol trinken.", "während → fiil sonda"]]),
        warn("✗ Sie müssen keinen Alkohol trinken. (= içmek zorunda değilsiniz!) → ✓ Sie **dürfen** keinen Alkohol trinken."),
      ),
      sec(
        "3. Eczane ve randevu",
        exm([["Haben Sie etwas gegen Kopfschmerzen?", "Baş ağrısına karşı bir şeyiniz var mı?", "gegen + Akk."], ["Wann ist der nächste Termin?", "Bir sonraki randevu ne zaman?"], ["Ich bin krankenversichert.", "Sağlık sigortam var."], ["Ich musste in der Notaufnahme zwei Stunden warten.", "Acilde iki saat beklemek zorunda kaldım.", "müssen → musste"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Wie ___ muss ich das Medikament nehmen? (ne sıklıkla)", "oft", "Wie oft?"),
        fill("Nehmen Sie die Tabletten nach ___ Essen.", "dem", "nach + Dativ."),
        fill("Sie ___ keinen Alkohol trinken. (yasak)", "dürfen", "Yasak → dürfen + kein."),
        fill("Haben Sie etwas ___ Kopfschmerzen?", "gegen", "gegen + Akk."),
        fill("Hat das Medikament ___? (yan etkiler)", "Nebenwirkungen", "die Nebenwirkung."),
        fill("Ich ___ zwei Stunden warten. (müssen, geçmiş)", "musste", "müssen → musste."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Alkol içmemelisiniz (yasak).", ["Sie müssen keinen Alkohol trinken.", "Sie dürfen keinen Alkohol trinken."], 1, "Yasak → dürfen."),
        ch("İlacı alırken…", ["Während Sie das Medikament nehmen, …", "Während Sie nehmen das Medikament, …"], 0, "während → fiil sonda."),
        ch("Günde iki kez", ["zweimal täglich", "zwei täglich mal"], 0, "zweimal täglich."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Günde iki kez bir tablet alın.", "Nehmen Sie zweimal täglich eine Tablette.", "Emir: fiil + Sie.", ["Nehmen", "Sie", "zweimal täglich", "eine Tablette."]),
        ord("İlacı ne sıklıkla almam gerekiyor?", "Wie oft muss ich das Medikament nehmen?", "muss 2., nehmen sonda.", ["Wie oft", "muss", "ich", "das Medikament", "nehmen?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Baş ağrısına karşı bir şeyiniz var mı?", ["Haben Sie etwas gegen Kopfschmerzen?"], "gegen + Akk."),
        trn("Sağlık sigortam var.", ["Ich bin krankenversichert.", "Ich habe eine Krankenversicherung."], "krankenversichert sein."),
      ),
    ]
  ),

  // ── Tema 10 · Durak 1 ───────────────────────────────────────────────
  lesson(
    "a2-cumle-t10-s1",
    "Tatil anlatmak",
    "Bu durakta geçen tatilini anlatacaksın. Konuşmada **Perfekt** ile **war / hatte** birlikte kullanılır. Ayrıca **nereye** (Akkusativ) ve **nerede** (Dativ) farkını tatil kelimeleriyle tekrar edeceğiz. war yerine Perfekt (ist … gewesen) de doğrudur.",
    [
      "Tatil anlatımı: **Perfekt + war / hatte**",
      "Nereye ↔ nerede: **ans Meer / am Meer, in die Berge / in den Bergen**",
      "sein alan fiiller: **geschwommen, gefahren, geflogen**",
      "Gelecek: **Das werde ich nie vergessen.**",
    ],
    [
      sec(
        "1. Perfekt ve war",
        exm([
          ["Letzten Sommer waren wir in Italien.", "Geçen yaz İtalya'daydık.", "sein → war"],
          ["Wir sind jeden Tag im Meer geschwommen.", "Her gün denizde yüzdük.", "schwimmen → sein"],
          ["Wir haben in einer kleinen Pension übernachtet.", "Küçük bir pansiyonda kaldık.", "übernachten → ge yok"],
          ["Am Flughafen habe ich meinen Koffer verloren.", "Havalimanında valizimi kaybettim."],
          ["Was hast du im Urlaub gemacht?", "Tatilde ne yaptın?"],
        ]),
        tip("war yerine Perfekt de doğrudur: Letzten Sommer **sind** wir in Italien **gewesen**."),
      ),
      sec(
        "2. Nereye? Nerede?",
        tbl(["Wohin? (Akkusativ)", "Wo? (Dativ)"], [["**ans** Meer", "**am** Meer"], ["**in die** Berge", "**in den** Bergen"], ["**aufs** Land", "**auf dem** Land"], ["**nach** Italien", "**in** Italien"]]),
        cmp([["İki hafta denizdeydik.", "Wir waren zwei Wochen **am** Meer.", "nerede"], ["Denize gittik.", "Wir sind **ans** Meer gefahren.", "nereye"]]),
      ),
      sec(
        "3. Değerlendirme",
        exm([["Das Hotel war sehr schön, aber ein bisschen teuer.", "Otel çok güzeldi ama biraz pahalıydı."], ["Diesen Urlaub werde ich nie vergessen.", "Bu tatili asla unutmayacağım.", "werden + mastar"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Letzten Sommer ___ wir in Italien. (sein, geçmiş)", "waren", "wir → waren."),
        fill("Wir ___ jeden Tag im Meer geschwommen.", "sind", "schwimmen → sein."),
        fill("Wir waren zwei Wochen ___ Meer. (nerede)", "am", "Wo? → am."),
        fill("Wir sind ___ Meer gefahren. (nereye)", "ans", "Wohin? → ans."),
        fill("Wir haben in einer Pension ___. (übernachten)", "übernachtet", "über- → ge yok."),
        fill("Diesen Urlaub ___ ich nie vergessen.", "werde", "werden + mastar."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Dağlardaydık.", ["Wir waren in die Berge.", "Wir waren in den Bergen."], 1, "Wo? → Dativ."),
        ch("Her gün denizde yüzdük.", ["Wir haben jeden Tag im Meer geschwommen.", "Wir sind jeden Tag im Meer geschwommen."], 1, "schwimmen → sein."),
        ch("„Geçen yaz İtalya'daydık“ — hangisi de doğru?", ["Letzten Sommer sind wir in Italien gewesen.", "Letzten Sommer haben wir in Italien gewesen."], 0, "sein → sind … gewesen."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Havalimanında valizimi kaybettim.", "Am Flughafen habe ich meinen Koffer verloren.", "Yer başta → habe 2.", ["Am Flughafen", "habe", "ich", "meinen Koffer", "verloren."]),
        ord("Bu tatili asla unutmayacağım.", "Diesen Urlaub werde ich nie vergessen.", "Nesne başta → werde 2., vergessen sonda.", ["Diesen Urlaub", "werde", "ich", "nie", "vergessen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        "war yerine Perfekt de doğru kabul edilir.",
        trn("Otel çok güzeldi ama biraz pahalıydı.", ["Das Hotel war sehr schön, aber ein bisschen teuer.", "Das Hotel ist sehr schön gewesen, aber ein bisschen teuer."], "sein → war."),
        trn("Tatilde ne yaptın?", ["Was hast du im Urlaub gemacht?"], "Perfekt: hast … gemacht."),
      ),
    ]
  ),

  // ── Tema 10 · Durak 2 ───────────────────────────────────────────────
  lesson(
    "a2-cumle-t10-s2",
    "Seyahat planlamak",
    "Bu durakta tatil planı yapmayı ve öneride bulunmayı öğreneceksin. Almancada gelecek planları için çoğu zaman **şimdiki zaman + zaman ifadesi** yeterlidir: **Nächsten Sommer fahren wir nach Spanien.**",
    [
      "Gelecek: **Präsens + zaman ifadesi**",
      "Öneri: **Wie wäre es mit …? / Wir könnten … / Wir sollten …**",
      "Otelde: **Ich möchte ein Zimmer mit …**",
      "Koşul: **Wenn …, …** ve **lieber**",
    ],
    [
      sec(
        "1. Gelecek için Präsens",
        T("Türkçede „gelecek yaz İspanya'ya **gideceğiz**“ deriz. Almancada zaman ifadesi varsa şimdiki zaman yeterlidir; **werden** daha çok tahmin ve kesin söz için kullanılır."),
        cmp([["Gelecek yaz İspanya'ya gideceğiz.", "Nächsten Sommer **fahren** wir nach Spanien.", "zaman başta → fiil 2."]]),
      ),
      sec(
        "2. Öneri kalıpları",
        tbl(["Kalıp", "Türkçe"], [["Wie wäre es mit + Dativ?", "… nasıl olur?"], ["Wir könnten …", "…ebiliriz"], ["Wir sollten …", "…malıyız (tavsiye)"]]),
        exm([["Wie wäre es mit einem Urlaub in den Bergen?", "Dağlarda bir tatile ne dersin?", "mit einem (Dativ)"], ["Wir könnten eine Bootsfahrt auf dem See machen.", "Gölde tekne turu yapabiliriz."], ["Wir sollten die Flugtickets früh buchen.", "Uçak biletlerini erken almalıyız."]]),
      ),
      sec(
        "3. Otel ve koşul",
        exm([
          ["Ich möchte ein Zimmer mit Meerblick.", "Deniz manzaralı bir oda istiyorum."],
          ["Wie viele Nächte möchten Sie bleiben?", "Kaç gece kalmak istersiniz?"],
          ["Wenn das Wetter schön ist, gehen wir an den Strand.", "Hava güzel olursa plaja gideriz.", "wenn → fiil sonda; ana cümle fiille başlar"],
          ["Ich mache lieber Urlaub am Meer.", "Denizde tatil yapmayı daha çok severim.", "lieber"],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Nächsten Sommer ___ wir nach Spanien. (fahren)", "fahren", "Zaman başta → fiil 2."),
        fill("Wie ___ es mit einem Urlaub in den Bergen?", "wäre", "Wie wäre es mit …?"),
        fill("Wir ___ eine Bootsfahrt machen. (…ebiliriz)", "könnten", "Wir könnten …"),
        fill("Wir ___ die Tickets früh buchen. (…malıyız, tavsiye)", "sollten", "Wir sollten …"),
        fill("Wenn das Wetter schön ___, gehen wir an den Strand.", "ist", "wenn → fiil sonda."),
        fill("Ich mache ___ Urlaub am Meer. (daha çok severek)", "lieber", "lieber."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Gelecek yaz İspanya'ya gideceğiz.", ["Nächsten Sommer wir fahren nach Spanien.", "Nächsten Sommer fahren wir nach Spanien."], 1, "Zaman başta → fiil 2."),
        ch("Dağlarda bir tatile ne dersin?", ["Wie wäre es mit einem Urlaub in den Bergen?", "Wie wäre es mit ein Urlaub in den Bergen?"], 0, "mit + Dativ → einem."),
        ch("Hava güzel olursa plaja gideriz.", ["Wenn das Wetter schön ist, gehen wir an den Strand.", "Wenn das Wetter ist schön, wir gehen an den Strand."], 0, "Yan cümlede fiil sonda, ana cümle fiille başlar."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Gölde tekne turu yapabiliriz.", "Wir könnten eine Bootsfahrt auf dem See machen.", "könnten 2., machen sonda.", ["Wir", "könnten", "eine Bootsfahrt", "auf dem See", "machen."]),
        ord("Kaç gece kalmak istersiniz?", "Wie viele Nächte möchten Sie bleiben?", "möchten 2., bleiben sonda.", ["Wie viele", "Nächte", "möchten", "Sie", "bleiben?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Deniz manzaralı bir oda istiyorum.", ["Ich möchte ein Zimmer mit Meerblick.", "Ich hätte gern ein Zimmer mit Meerblick."], "mit Meerblick."),
        trn("Uçak biletlerini erken almalıyız.", ["Wir sollten die Flugtickets früh buchen.", "Wir sollten die Flugtickets früh kaufen."], "sollten + mastar."),
      ),
    ]
  ),

  // ── Tema 10 · Durak 3 ───────────────────────────────────────────────
  lesson(
    "a2-cumle-t10-s3",
    "Otelde sorunlar",
    "Bu durakta otelde bir sorunu kibarca bildirmeyi ve rica etmeyi öğreneceksin. Kibar rica için **Könnten Sie …?** ve **Könnte bitte jemand …?** kullanılır.",
    [
      "Şikâyet: **Leider funktioniert … nicht. / Das Zimmer ist zu …**",
      "Kibar rica: **Könnten Sie …? / Könnte jemand …?**",
      "**zu** (fazla) ile sorun anlatmak",
      "Memnuniyet ve iade: **zufrieden mit, Rückerstattung**",
    ],
    [
      sec(
        "1. Sorunu söylemek",
        exm([
          ["Leider funktioniert die Klimaanlage nicht.", "Maalesef klima çalışmıyor.", "Leider + fiil"],
          ["Das Zimmer ist zu laut. Haben Sie ein anderes Zimmer?", "Oda çok gürültülü. Başka bir odanız var mı?", "zu = fazla"],
          ["In meiner Reservierung ist ein Fehler.", "Rezervasyonumda bir hata var."],
        ]),
        tip("Cihazlar için **funktionieren** kullanılır, arbeiten değil."),
      ),
      sec(
        "2. Kibar rica",
        tbl(["Kalıp", "Türkçe"], [["Könnten Sie mich bitte um sieben Uhr wecken?", "Beni saat yedide uyandırabilir misiniz?"], ["Könnte bitte jemand vorbeikommen?", "Biri uğrayabilir mi lütfen?"], ["Kann ich später auschecken?", "Daha geç çıkış yapabilir miyim?"], ["Mir wäre es lieber, wenn …", "…se benim için daha iyi olur"]]),
        warn("**Könnte** (tekil: jemand, er) ↔ **Könnten** (Sie, wir): Könnte jemand …? / Könnten Sie …?"),
      ),
      sec(
        "3. Memnuniyet ve iade",
        exm([["Wir waren mit dem Aufenthalt sehr zufrieden.", "Konaklamadan çok memnun kaldık.", "zufrieden mit + Dativ"], ["Ich möchte eine Rückerstattung beantragen.", "Para iadesi talep etmek istiyorum."]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Leider ___ die Klimaanlage nicht. (çalışmak)", "funktioniert", "funktionieren."),
        fill("Das Zimmer ist ___ laut. (fazla)", "zu", "zu = fazla."),
        fill("___ Sie mich bitte um sieben Uhr wecken?", "Könnten", "Könnten Sie …?"),
        fill("___ bitte jemand vorbeikommen?", "Könnte", "jemand → Könnte."),
        fill("Wir waren ___ dem Aufenthalt sehr zufrieden.", "mit", "zufrieden mit."),
        fill("Kann ich später ___? (çıkış yapmak)", "auschecken", "auschecken."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Maalesef klima çalışmıyor.", ["Leider die Klimaanlage funktioniert nicht.", "Leider funktioniert die Klimaanlage nicht."], 1, "Leider + fiil."),
        ch("Biri uğrayabilir mi?", ["Könnten bitte jemand vorbeikommen?", "Könnte bitte jemand vorbeikommen?"], 1, "jemand → tekil."),
        ch("Konaklamadan memnun kaldık.", ["Wir waren mit dem Aufenthalt zufrieden.", "Wir waren von dem Aufenthalt zufrieden."], 0, "zufrieden mit."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Beni saat yedide uyandırabilir misiniz?", "Könnten Sie mich bitte um sieben Uhr wecken?", "Könnten başta, wecken sonda.", ["Könnten", "Sie", "mich", "bitte", "um sieben Uhr", "wecken?"]),
        ord("Rezervasyonumda bir hata var.", "In meiner Reservierung ist ein Fehler.", "Yer başta → fiil 2.", ["In meiner Reservierung", "ist", "ein Fehler."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Oda çok gürültülü. Başka bir odanız var mı?", ["Das Zimmer ist zu laut. Haben Sie ein anderes Zimmer?"], "zu laut; ein anderes Zimmer."),
        trn("Para iadesi talep etmek istiyorum.", ["Ich möchte eine Rückerstattung beantragen."], "beantragen."),
      ),
    ]
  ),

  // ── Tema 11 · Durak 1 ───────────────────────────────────────────────
  lesson(
    "a2-cumle-t11-s1",
    "Telefon ve internet",
    "Bu durakta telefon ve internet kullanımını anlatırken iki cümleyi bağlamayı öğreneceksin: **deshalb** (bu yüzden), **trotzdem** (yine de), **aber** (ama). Kelime sırasına dikkat: deshalb ve trotzdem'den sonra **fiil** gelir.",
    [
      "**deshalb** ve **trotzdem**: arkasından fiil gelir",
      "**aber, und**: sıra değişmez",
      "**weil** (fiil sonda) ile karşılaştırma",
      "**sich vorstellen** (hayal etmek, düşünmek)",
    ],
    [
      sec(
        "1. deshalb ve trotzdem",
        T("Bu iki kelime cümlenin **1. sırasını** doldurur; bu yüzden fiil hemen arkasından gelir, özne fiilden sonra."),
        cmp([["Şarjım bitmişti, bu yüzden seni arayamadım.", "Mein Akku war leer, **deshalb konnte ich** dich nicht anrufen.", "deshalb + fiil"], ["Hava kötüydü, yine de yürüyüşe çıktık.", "Das Wetter war schlecht, **trotzdem sind wir** spazieren gegangen.", "trotzdem + fiil"]]),
        warn("✗ …, deshalb ich konnte … → ✓ …, deshalb **konnte ich** …"),
      ),
      sec(
        "2. Bağlaçları karşılaştır",
        tbl(["Bağlaç", "Sıra", "Örnek"], [["aber / und / denn", "değişmez", "…, **aber du hast** nicht geantwortet."], ["deshalb / trotzdem", "fiil hemen arkada", "…, **deshalb rufe ich** dich an."], ["weil / obwohl", "fiil en sonda", "…, **weil** sie viel Zeit **kosten**."]]),
        exm([["Ich habe dir eine Nachricht geschrieben, aber du hast nicht geantwortet.", "Sana mesaj yazdım ama cevap vermedin."], ["Ich nutze soziale Medien wenig, weil sie viel Zeit kosten.", "Sosyal medyayı az kullanıyorum, çünkü çok zaman alıyor."]]),
      ),
      sec(
        "3. Teknoloji cümleleri",
        exm([["Ich habe mein Passwort vergessen.", "Şifremi unuttum."], ["Ich schaue jeden Tag ungefähr zwei Stunden auf mein Handy.", "Her gün yaklaşık iki saat telefonuma bakıyorum."], ["Ich kann mir einen Tag ohne Handy nicht vorstellen.", "Telefonsuz bir gün düşünemiyorum.", "sich (Dat) vorstellen"], ["Schreibst du mir eine Nachricht?", "Bana mesaj yazar mısın?"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich bin müde, ___ gehe ich früh ins Bett. (bu yüzden)", "deshalb", "deshalb + fiil."),
        fill("Es regnet, ___ gehen wir spazieren. (yine de)", "trotzdem", "trotzdem + fiil."),
        fill("Mein Akku war leer, deshalb ___ ich nicht anrufen. (können)", "konnte", "deshalb + fiil."),
        fill("Ich habe geschrieben, ___ du hast nicht geantwortet.", "aber", "aber: sıra değişmez."),
        fill("Ich nutze Social Media wenig, weil es viel Zeit ___. (kosten)", "kostet", "weil → fiil sonda."),
        fill("Ich kann ___ einen Tag ohne Handy nicht vorstellen.", "mir", "sich (Dat) vorstellen."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("…bu yüzden seni arayamadım.", ["…, deshalb ich konnte dich nicht anrufen.", "…, deshalb konnte ich dich nicht anrufen."], 1, "deshalb + fiil."),
        ch("…yine de yürüyüşe çıktık.", ["…, trotzdem sind wir spazieren gegangen.", "…, trotzdem wir sind spazieren gegangen."], 0, "trotzdem + fiil."),
        ch("…ama cevap vermedin.", ["…, aber du hast nicht geantwortet.", "…, aber hast du nicht geantwortet."], 0, "aber: sıra değişmez."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Şarjım bitmişti, bu yüzden seni arayamadım.", "Mein Akku war leer, deshalb konnte ich dich nicht anrufen.", "deshalb + fiil + özne; mastar sonda.", ["Mein Akku", "war", "leer,", "deshalb", "konnte", "ich", "dich", "nicht", "anrufen."]),
        ord("Telefonsuz bir gün düşünemiyorum.", "Ich kann mir einen Tag ohne Handy nicht vorstellen.", "kann 2., vorstellen sonda.", ["Ich", "kann", "mir", "einen Tag", "ohne Handy", "nicht", "vorstellen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Şifremi unuttum.", ["Ich habe mein Passwort vergessen."], "habe … vergessen."),
        trn("Bana mesaj yazar mısın?", ["Schreibst du mir eine Nachricht?", "Kannst du mir eine Nachricht schreiben?"], "Fiil başta."),
      ),
    ]
  ),

  // ── Tema 11 · Durak 2 ───────────────────────────────────────────────
  lesson(
    "a2-cumle-t11-s2",
    "Kim, hangi? İlgi cümleleri",
    "Türkçede „yanımda **oturan** adam“, „dün **izlediğim** film“ deriz: açıklama ismin önündedir. Almancada açıklama ismin **arkasına** gelir ve bir **ilgi zamiri** (der, die, das, den…) ile başlar: der Mann, **der** neben mir wohnt.",
    [
      "İlgi cümlesi: isim + virgül + ilgi zamiri + … + fiil sonda",
      "Nominativ: **der / die / das** (özne)",
      "Akkusativ: **den** / die / das (nesne)",
      "Edatla: **von dem** (hakkında)",
    ],
    [
      sec(
        "1. Türkçe ile karşılaştırma",
        cmp([["yanımda oturan adam", "der Mann, **der** neben mir **wohnt**", "der = özne"], ["dün izlediğim film", "der Film, **den** ich gestern gesehen **habe**", "den = nesne"], ["çok seyahat eden bir arkadaş", "eine Freundin, **die** viel **reist**"]]),
        tip("Fiil ilgi cümlesinin **en sonuna** gider, cümle virgüllerle ayrılır."),
      ),
      sec(
        "2. der mi, den mi?",
        T("İlgi zamirinin cinsiyeti **açıklanan isme** göre, hâli ise **ilgi cümlesindeki görevine** göre seçilir. Eril isimde özneyse **der**, nesneyse **den**. Dişil ve nötrde değişmez."),
        tbl(["", "der (eril)", "die (dişil)", "das (nötr)", "çoğul"], [["özne (Nom.)", "der", "die", "das", "die"], ["nesne (Akk.)", "**den**", "die", "das", "die"]]),
        exm([["Ich suche einen Arzt, der Türkisch spricht.", "Türkçe konuşan bir doktor arıyorum.", "der = özne"], ["Er ist ein Sänger, den alle kennen.", "Herkesin tanıdığı bir şarkıcı.", "den = nesne (alle kennen ihn)"], ["Ist das Paket, das gestern gekommen ist, für mich?", "Dün gelen paket benim için mi?"]]),
        warn("„Herkesin tanıdığı şarkıcı“ → şarkıcı tanınan (nesne): ✗ ein Sänger, der alle kennen → ✓ ein Sänger, **den** alle kennen."),
      ),
      sec(
        "3. Edatla ilgi cümlesi",
        exm([["Das ist das Restaurant, von dem ich dir erzählt habe.", "Bu, sana bahsettiğim restoran.", "erzählen von + Dativ → von dem"], ["Meine Lieblingsserie ist die Serie, die von einer Familie erzählt.", "En sevdiğim dizi, bir aileyi anlatan dizi."]]),
      ),
    ],
    [
      grp(
        "A. İlgi zamirini yaz",
        undefined,
        fill("Das ist der Mann, ___ neben mir wohnt.", "der", "Eril, özne → der."),
        fill("Der Film, ___ ich gesehen habe, war gut.", "den", "Eril, nesne → den."),
        fill("Ich habe eine Freundin, ___ viel reist.", "die", "Dişil → die."),
        fill("Das Paket, ___ gestern gekommen ist, ist für mich.", "das", "Nötr → das."),
        fill("Er ist ein Sänger, ___ alle kennen.", "den", "Nesne → den."),
        fill("Das ist das Restaurant, von ___ ich dir erzählt habe.", "dem", "von + Dativ → dem."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Türkçe konuşan bir doktor arıyorum.", ["Ich suche einen Arzt, den Türkisch spricht.", "Ich suche einen Arzt, der Türkisch spricht."], 1, "Özne → der."),
        ch("Dün izlediğim film iyiydi.", ["Der Film, den ich gestern gesehen habe, war gut.", "Der Film, den ich gestern habe gesehen, war gut."], 0, "Çekimli fiil en sonda."),
        ch("Yanımda oturan adam", ["der Mann, der wohnt neben mir", "der Mann, der neben mir wohnt"], 1, "Fiil sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bu, yanımda oturan adam.", "Das ist der Mann, der neben mir wohnt.", "İlgi cümlesinde fiil sonda.", ["Das ist", "der Mann,", "der", "neben mir", "wohnt."]),
        ord("Bu, sana bahsettiğim restoran.", "Das ist das Restaurant, von dem ich dir erzählt habe.", "von dem … habe sonda.", ["Das ist", "das Restaurant,", "von dem", "ich", "dir", "erzählt", "habe."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Türkçe konuşan bir doktor arıyorum.", ["Ich suche einen Arzt, der Türkisch spricht.", "Ich suche eine Ärztin, die Türkisch spricht."], "der … spricht."),
        trn("Herkesin tanıdığı bir şarkıcı.", ["Er ist ein Sänger, den alle kennen.", "Ein Sänger, den alle kennen."], "den = nesne."),
      ),
    ]
  ),

  // ── Tema 11 · Durak 3 ───────────────────────────────────────────────
  lesson(
    "a2-cumle-t11-s3",
    "Fikir ve tartışma",
    "Bu durakta bir konuda fikrini söylemeyi, artıları ve eksileri anlatmayı ve karşındakine katıldığını belirtmeyi öğreneceksin. Yeni bağlaç: **obwohl** (…e rağmen).",
    [
      "**obwohl**: … olmasına rağmen (fiil sonda)",
      "Fikir: **Meiner Meinung nach …**",
      "Artı / eksi: **einerseits … andererseits / Der Vorteil ist, dass …**",
      "Katılmak: **Ich bin deiner Meinung. / Ich sehe das genauso.**",
    ],
    [
      sec(
        "1. obwohl",
        T("Türkçede „yorgun **olmama rağmen**“ deriz. Almancada **obwohl** yan cümle kurar, fiil sona gider. Yan cümle önde ise ana cümle fiille başlar."),
        cmp([["Yorgun olmama rağmen hâlâ çalışıyorum.", "**Obwohl** ich müde **bin**, **lerne** ich noch."]]),
        warn("weil (çünkü) ile karışmasın: weil = sebep, **obwohl** = beklenmeyen sonuç."),
      ),
      sec(
        "2. Fikir ve artı/eksi",
        T("**Meiner Meinung nach** ve **einerseits / andererseits** cümlenin 1. sırasını doldurur, arkasından **fiil** gelir."),
        exm([
          ["Meiner Meinung nach ist das Internet sehr nützlich.", "Bence internet çok faydalı.", "+ fiil"],
          ["Einerseits ist es praktisch, andererseits ist es teuer.", "Bir yandan pratik, öte yandan pahalı."],
          ["Der Vorteil ist, dass man immer erreichbar ist.", "Avantajı, insanın her zaman ulaşılabilir olması.", "dass → fiil sonda"],
          ["Ich höre zum Beispiel jeden Tag Nachrichten.", "Örneğin her gün haber dinliyorum."],
        ]),
      ),
      sec(
        "3. Katılmak ve sormak",
        tbl(["Almanca", "Türkçe"], [["Ich bin deiner Meinung.", "Seninle aynı fikirdeyim."], ["Ich sehe das genauso, weil …", "Ben de aynen öyle düşünüyorum, çünkü …"], ["Ich sehe das anders.", "Ben farklı düşünüyorum."], ["Was ist deine Meinung?", "Senin fikrin ne?"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("___ ich müde bin, lerne ich noch. (rağmen)", "Obwohl", "…e rağmen → obwohl."),
        fill("Obwohl es regnet, ___ wir spazieren. (gehen)", "gehen", "Ana cümle fiille başlar."),
        fill("Meiner Meinung nach ___ das Internet nützlich. (sein)", "ist", "Meiner Meinung nach + fiil."),
        fill("Einerseits ist es praktisch, ___ ist es teuer.", "andererseits", "einerseits … andererseits."),
        fill("Der Vorteil ist, ___ man immer erreichbar ist.", "dass", "…, dass …"),
        fill("Ich bin deiner ___. (fikir)", "Meinung", "Ich bin deiner Meinung."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Yorgun olmama rağmen çalışıyorum.", ["Obwohl ich müde bin, lerne ich.", "Obwohl ich bin müde, ich lerne."], 0, "Fiil sonda, ana cümle fiille başlar."),
        ch("Bence internet faydalı.", ["Meiner Meinung nach das Internet ist nützlich.", "Meiner Meinung nach ist das Internet nützlich."], 1, "+ fiil."),
        ch("Hasta olduğu için gelmiyor.", ["Er kommt nicht, weil er krank ist.", "Er kommt nicht, obwohl er krank ist."], 0, "Sebep → weil."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bir yandan pratik, öte yandan pahalı.", "Einerseits ist es praktisch, andererseits ist es teuer.", "einerseits / andererseits + fiil.", ["Einerseits", "ist", "es", "praktisch,", "andererseits", "ist", "es", "teuer."]),
        ord("Yorgun olmama rağmen hâlâ çalışıyorum.", "Obwohl ich müde bin, lerne ich noch.", "Virgülün iki yanında iki fiil.", ["Obwohl", "ich", "müde", "bin,", "lerne", "ich", "noch."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Senin fikrin ne?", ["Was ist deine Meinung?", "Was meinst du?"], "Was ist deine Meinung?"),
        trn("Seninle aynı fikirdeyim.", ["Ich bin deiner Meinung.", "Ich sehe das genauso."], "Ich bin deiner Meinung."),
      ),
    ]
  ),

  // ── Tema 12 · Durak 1 ───────────────────────────────────────────────
  lesson(
    "a2-cumle-t12-s1",
    "Planlarım",
    "Bu durakta gelecek planlarını anlatacaksın. Kesin plan ve tahmin için **werden** + mastar, niyet için **vorhaben, … zu …** kullanılır.",
    [
      "Futur: **werden** + mastar (sonda)",
      "Niyet: **Ich habe vor, … zu …**",
      "**versuchen, … zu …** ve **Lust haben, … zu …**",
      "Amaç ve sebep: **um … zu / weil**",
    ],
    [
      sec(
        "1. werden + mastar",
        T("Türkçedeki **-ecek / -acak** eki. **werden** 2. sırada çekilir, mastar en sona gider."),
        tbl(["Şahıs", "werden"], [["ich", "werde"], ["du", "wirst"], ["er / sie", "wird"], ["wir / Sie", "werden"]]),
        cmp([["Seneye B1 sınavına gireceğim.", "Nächstes Jahr **werde** ich die B1-Prüfung **machen**."], ["Bir yıl sonra muhtemelen başka bir şehirde oturacağım.", "In einem Jahr **werde** ich wahrscheinlich in einer anderen Stadt **wohnen**."]]),
      ),
      sec(
        "2. zu + mastar kalıpları",
        tbl(["Kalıp", "Türkçe", "Örnek"], [["vorhaben, … zu", "planlamak, niyetinde olmak", "Ich habe vor, eine größere Wohnung **zu finden**."], ["versuchen, … zu", "…meye çalışmak", "Ich versuche, jeden Tag zwanzig neue Wörter **zu lernen**."], ["Lust haben, … zu", "canı istemek", "Ich habe keine Lust aus**zu**gehen."]]),
        exm([["Was hast du dieses Wochenende vor?", "Bu hafta sonu ne planlıyorsun?", "vorhaben ayrılır"]]),
        tip("Ayrılabilen fiilde **zu** ortaya girer: aus**zu**gehen, an**zu**fangen."),
      ),
      sec(
        "3. Amaç ve sebep",
        exm([["Um die Prüfung zu bestehen, muss ich viel lernen.", "Sınavı geçmek için çok çalışmam gerekiyor.", "um … zu önde → fiil başta"], ["Ich möchte mein Deutsch verbessern, weil ich hier arbeiten möchte.", "Almancamı geliştirmek istiyorum, çünkü burada çalışmak istiyorum.", "weil → möchte sonda"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Nächstes Jahr ___ ich die Prüfung machen.", "werde", "ich → werde."),
        fill("Ich habe ___, eine neue Wohnung zu finden.", "vor", "vorhaben."),
        fill("Ich versuche, jeden Tag zu lernen. → Ich versuche, mehr ___ sprechen.", "zu", "versuchen, … zu."),
        fill("Ich habe keine Lust ___. (ausgehen)", "auszugehen", "aus-zu-gehen."),
        fill("Was hast du am Wochenende ___?", "vor", "vorhaben: vor sonda."),
        fill("Um die Prüfung zu bestehen, ___ ich viel lernen. (müssen)", "muss", "Ana cümle fiille başlar."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Seneye sınava gireceğim.", ["Nächstes Jahr ich werde die Prüfung machen.", "Nächstes Jahr werde ich die Prüfung machen."], 1, "Zaman başta → fiil 2."),
        ch("Daha büyük bir daire bulmayı planlıyorum.", ["Ich habe vor, eine größere Wohnung zu finden.", "Ich habe vor, eine größere Wohnung finden."], 0, "zu + mastar."),
        ch("Dışarı çıkmaya canım yok.", ["Ich habe keine Lust auszugehen.", "Ich habe keine Lust zu ausgehen."], 0, "aus-zu-gehen."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Sınavı geçmek için çok çalışmam gerekiyor.", "Um die Prüfung zu bestehen, muss ich viel lernen.", "um-cümlesi önde → muss başta.", ["Um", "die Prüfung", "zu", "bestehen,", "muss", "ich", "viel", "lernen."]),
        ord("Her gün yirmi yeni kelime öğrenmeye çalışıyorum.", "Ich versuche, jeden Tag zwanzig neue Wörter zu lernen.", "zu + mastar sonda.", ["Ich", "versuche,", "jeden Tag", "zwanzig", "neue Wörter", "zu", "lernen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bu hafta sonu ne planlıyorsun?", ["Was hast du dieses Wochenende vor?", "Was hast du am Wochenende vor?"], "vorhaben."),
        trn("Seneye B1 sınavına gireceğim.", ["Nächstes Jahr werde ich die B1-Prüfung machen.", "Ich werde nächstes Jahr die B1-Prüfung machen."], "werde + mastar."),
      ),
    ]
  ),

  // ── Tema 12 · Durak 2 ───────────────────────────────────────────────
  lesson(
    "a2-cumle-t12-s2",
    "Dilekler ve hayaller",
    "Bu durakta dileklerini ve hayallerini anlatacaksın. Gerçek olmayan durumlar için Almancada **Konjunktiv II** kullanılır: **würde, hätte, wäre, könnte**. Türkçedeki „-se / -sa“ ve „-ırdı / -erdi“ eklerinin karşılığıdır.",
    [
      "Dilek: **Ich würde gern … / Ich hätte gern … / Ich wäre gern …**",
      "Gerçek olmayan koşul: **Wenn ich … hätte, würde ich …**",
      "Soru: **Was würdest du machen, wenn …?**",
      "„Keşke“: **Wenn ich nur … könnte!**",
    ],
    [
      sec(
        "1. Konjunktiv II biçimleri",
        tbl(["", "werden", "haben", "sein", "können"], [["ich", "würde", "hätte", "wäre", "könnte"], ["du", "würdest", "hättest", "wärst", "könntest"], ["er / sie", "würde", "hätte", "wäre", "könnte"], ["wir / Sie", "würden", "hätten", "wären", "könnten"]]),
        exm([["Ich würde gern einmal um die Welt reisen.", "Bir kez dünyayı gezmek isterdim.", "würde + mastar"], ["Ich hätte gern mehr Freizeit.", "Daha çok boş vaktim olsun isterdim."], ["Ich wäre gern sportlicher.", "Daha sportif olmak isterdim."]]),
      ),
      sec(
        "2. Gerçek olmayan koşul",
        T("Türkçede „Daha çok vaktim **olsaydı**, daha çok **seyahat ederdim**.“ Almancada wenn-cümlesinde **hätte / wäre**, ana cümlede **würde + mastar** kullanılır."),
        cmp([["Daha çok vaktim olsa daha çok seyahat ederdim.", "Wenn ich mehr Zeit **hätte**, **würde** ich mehr **reisen**."], ["Zengin olsam çalışmazdım.", "Wenn ich reich **wäre**, **würde** ich nicht **arbeiten**."], ["Lotoyu kazansan ne yapardın?", "Was **würdest** du machen, wenn du im Lotto **gewinnen würdest**?"]]),
        warn("wenn-cümlesinde fiil sona gider, ana cümle **fiille** başlar: Wenn ich reich wäre, **würde ich** …"),
      ),
      sec(
        "3. Keşke",
        exm([["Wenn ich nur besser Deutsch sprechen könnte!", "Keşke daha iyi Almanca konuşabilsem!", "Wenn … nur = keşke"], ["Ich wäre gern an deiner Stelle.", "Senin yerinde olmak isterdim."]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich ___ gern um die Welt reisen. (würde)", "würde", "würde + mastar."),
        fill("Ich ___ gern mehr Freizeit. (hätte)", "hätte", "hätte gern."),
        fill("Ich ___ gern sportlicher. (wäre)", "wäre", "wäre gern."),
        fill("Wenn ich mehr Zeit ___, würde ich mehr reisen.", "hätte", "Koşul → hätte."),
        fill("Wenn ich reich wäre, ___ ich nicht arbeiten.", "würde", "Ana cümle → würde."),
        fill("Was ___ du machen, wenn du im Lotto gewinnen würdest?", "würdest", "du → würdest."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Zengin olsam çalışmazdım.", ["Wenn ich reich wäre, würde ich nicht arbeiten.", "Wenn ich reich bin, arbeite ich nicht."], 0, "Gerçek olmayan → wäre / würde."),
        ch("Daha çok vaktim olsa…", ["Wenn ich mehr Zeit hätte, ich würde mehr reisen.", "Wenn ich mehr Zeit hätte, würde ich mehr reisen."], 1, "Ana cümle fiille başlar."),
        ch("Keşke daha iyi Almanca konuşabilsem!", ["Wenn ich nur besser Deutsch sprechen könnte!", "Wenn ich nur besser Deutsch könnte sprechen!"], 0, "könnte en sonda."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Daha çok vaktim olsa daha çok seyahat ederdim.", "Wenn ich mehr Zeit hätte, würde ich mehr reisen.", "hätte sonda, würde başta.", ["Wenn", "ich", "mehr Zeit", "hätte,", "würde", "ich", "mehr", "reisen."]),
        ord("Bir kez dünyayı gezmek isterdim.", "Ich würde gern einmal um die Welt reisen.", "würde 2., reisen sonda.", ["Ich", "würde", "gern", "einmal", "um die Welt", "reisen."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Daha çok boş vaktim olsun isterdim.", ["Ich hätte gern mehr Freizeit."], "hätte gern."),
        trn("Senin yerinde olmak isterdim.", ["Ich wäre gern an deiner Stelle."], "wäre gern."),
      ),
    ]
  ),

  // ── Tema 12 · Durak 3 ───────────────────────────────────────────────
  lesson(
    "a2-cumle-t12-s3",
    "Kişisel mektup ve mesaj",
    "Bu, A2'nin son durağı! Bir arkadaşına kısa bir mektup ya da mesaj yazmayı öğreneceksin. A2 sınavının yazma bölümünde tam olarak bu tür bir metin istenir. Öğrendiğin **weil, dass** gibi bağlaçları burada birlikte kullanacaksın.",
    [
      "Hitap ve kapanış: **Liebe Anna, / Lieber Tom, … Viele Grüße**",
      "Sebep: **Ich schreibe dir, weil …**",
      "Haber vermek: **Ich möchte dir sagen, dass …**",
      "Gelememek ve yeni öneri",
    ],
    [
      sec(
        "1. Mektubun yapısı",
        tbl(["Bölüm", "Arkadaşa (du)", "Resmî (Sie)"], [["Hitap", "Liebe Anna, / Lieber Tom,", "Sehr geehrte Frau …, / Sehr geehrter Herr …,"], ["Giriş", "vielen Dank für deine Nachricht.", "vielen Dank für Ihre E-Mail."], ["Kapanış", "Ich freue mich auf deine Antwort.", "Ich freue mich auf Ihre Antwort."], ["Selam", "Viele Grüße / Liebe Grüße, Elif", "Mit freundlichen Grüßen, Elif Demir"]]),
        tip("Hitaptan sonra virgül konur ve ilk kelime **küçük harfle** başlar: Liebe Anna, **v**ielen Dank …"),
        warn("Kadına **Liebe**, erkeğe **Lieber**: Liebe Anna, Lieber Tom."),
      ),
      sec(
        "2. weil ve dass ile cümleler",
        exm([
          ["Liebe Anna, vielen Dank für deine Nachricht.", "Sevgili Anna, mesajın için çok teşekkürler."],
          ["Ich schreibe dir, weil ich eine Frage habe.", "Sana yazıyorum, çünkü bir sorum var.", "weil → habe sonda"],
          ["Ich möchte dir sagen, dass ich die Prüfung bestanden habe.", "Sınavı geçtiğimi sana söylemek istiyorum.", "dass → habe en sonda"],
          ["Ich möchte dich nächste Woche besuchen.", "Seni gelecek hafta ziyaret etmek istiyorum."],
        ]),
      ),
      sec(
        "3. Gelememek ve öneri",
        exm([["Leider kann ich nicht zu deiner Party kommen, weil ich arbeiten muss.", "Maalesef partine gelemiyorum, çünkü çalışmam gerekiyor.", "weil → muss en sonda"], ["Das ist sehr schade, aber wir können uns an einem anderen Tag treffen.", "Bu çok yazık ama başka bir gün buluşabiliriz."], ["Ich freue mich auf deine Antwort.", "Cevabını bekliyorum."], ["Liebe Grüße, Elif", "Sevgiler, Elif"]]),
        tip("weil-cümlesinde modal varsa çekimli modal en sona gider: …, weil ich arbeiten **muss**."),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("___ Anna, vielen Dank für deine Nachricht.", "Liebe", "Kadına → Liebe."),
        fill("___ Tom, wie geht es dir?", "Lieber", "Erkeğe → Lieber."),
        fill("Ich schreibe dir, ___ ich eine Frage habe.", "weil", "Sebep → weil."),
        fill("Ich möchte dir sagen, ___ ich die Prüfung bestanden habe.", "dass", "…dığımı → dass."),
        fill("Leider kann ich nicht kommen, weil ich arbeiten ___.", "muss", "Modal en sonda."),
        fill("Ich freue mich ___ deine Antwort.", "auf", "sich freuen auf."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Arkadaşa mektubun sonu", ["Mit freundlichen Grüßen", "Liebe Grüße"], 1, "Arkadaşa → Liebe Grüße."),
        ch("Sınavı geçtiğimi söylemek istiyorum.", ["…, dass ich die Prüfung bestanden habe.", "…, dass ich habe die Prüfung bestanden."], 0, "Yardımcı fiil en sonda."),
        ch("Hitaptan sonraki ilk kelime", ["Liebe Anna, Vielen Dank …", "Liebe Anna, vielen Dank …"], 1, "Küçük harf."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Sınavı geçtiğimi sana söylemek istiyorum.", "Ich möchte dir sagen, dass ich die Prüfung bestanden habe.", "dass-cümlesinde habe en sonda.", ["Ich", "möchte", "dir", "sagen,", "dass", "ich", "die Prüfung", "bestanden", "habe."]),
        ord("Maalesef partine gelemiyorum, çünkü çalışmam gerekiyor.", "Leider kann ich nicht zu deiner Party kommen, weil ich arbeiten muss.", "weil-cümlesinde muss en sonda.", ["Leider", "kann", "ich", "nicht", "zu deiner Party", "kommen,", "weil", "ich", "arbeiten", "muss."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Sana yazıyorum, çünkü bir sorum var.", ["Ich schreibe dir, weil ich eine Frage habe."], "weil → habe sonda."),
        trn("Bu çok yazık ama başka bir gün buluşabiliriz.", ["Das ist sehr schade, aber wir können uns an einem anderen Tag treffen."], "aber sırayı değiştirmez."),
      ),
    ]
  ),
];
