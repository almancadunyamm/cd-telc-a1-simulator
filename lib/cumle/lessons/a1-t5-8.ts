import type { CumleLesson } from "./types";
import { T, tip, warn, tbl, cmp, exm, sec, fill, ch, ord, trn, grp, lesson, ORDER_HINT } from "./h";

// A1 Tema 5–8 çalışma sayfaları
export const A1_LESSONS_T5_8: CumleLesson[] = [
  // ── Tema 5 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t5-s1",
    "Saat kaç?",
    "Bu durakta saati sormayı ve söylemeyi, bir şeyin saat kaçta olduğunu anlatmayı öğreneceksin. Dikkat: Almancada „buçuk“ bir sonraki saate göre söylenir!",
    [
      "Saat sormak: **Wie spät ist es? / Wie viel Uhr ist es?**",
      "**halb, Viertel nach, Viertel vor**",
      "Saatinde: **um … Uhr**",
      "Zaman ifadesi başta → fiil 2. sırada",
    ],
    [
      sec(
        "1. Saati söylemek",
        tbl(
          ["Saat", "Almanca", "Türkçe"],
          [["8:00", "Es ist acht Uhr.", "Saat sekiz."], ["8:15", "Es ist Viertel nach acht.", "Sekizi çeyrek geçiyor."], ["7:30", "Es ist **halb acht**.", "Yedi buçuk."], ["8:45", "Es ist Viertel vor neun.", "Dokuza çeyrek var."], ["8:10", "Es ist zehn nach acht.", "Sekizi on geçiyor."], ["8:50", "Es ist zehn vor neun.", "Dokuza on var."]]
        ),
        warn("**halb acht** = 7:30! Almancada „sekize yarım var“ diye düşünülür. ✗ halb acht = 8:30"),
        tip("nach = geçiyor, vor = var. Resmî dilde (tren, radyo) 24 saat kullanılır: Es ist 19:30 Uhr (neunzehn Uhr dreißig)."),
      ),
      sec(
        "2. um … Uhr: saatinde",
        T("Türkçede „saat dokuzda“ deriz. Almancada bir olayın saati **um** ile söylenir."),
        cmp([["Kurs saat dokuzda başlıyor.", "Der Kurs beginnt **um** neun Uhr."], ["Saat yedide kalkıyorum.", "Ich stehe **um** sieben Uhr **auf**.", "aufstehen ayrılır"], ["Ne zaman çalışıyorsun?", "**Wann** arbeitest du?"]]),
        tip("Saatin kaç olduğunu sorarken **Wie spät ist es?**, bir olayın saatini sorarken **Um wie viel Uhr …?** ya da **Wann …?**"),
      ),
      sec(
        "3. Zaman başta",
        T("Cümleye zamanla başlarsan **fiil yine 2. sırada** kalır, özne fiilden sonra gelir."),
        tbl(["1. sıra", "2. sıra (fiil)", "devamı"], [["Ich", "**stehe**", "um sieben Uhr auf."], ["Um sieben Uhr", "**stehe**", "ich auf."]]),
        exm([["Ich bin spät dran!", "Geç kaldım! / Acele etmeliyim!"]]),
      ),
    ],
    [
      grp(
        "A. Saati yaz",
        undefined,
        fill("7:30 → Es ist ___ acht.", "halb", "7:30 = halb acht."),
        fill("3:15 → Es ist Viertel ___ drei.", "nach", "çeyrek geçiyor → nach."),
        fill("5:45 → Es ist Viertel ___ sechs.", "vor", "çeyrek var → vor."),
        fill("Der Kurs beginnt ___ neun Uhr.", "um", "Saatinde → um."),
        fill("Wie ___ ist es? (Saat kaç?)", "spät", "Wie spät ist es?"),
        fill("Ich stehe um sieben Uhr ___.", "auf", "aufstehen: auf sonda."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("halb neun = ?", ["8:30", "9:30"], 0, "halb neun = dokuza yarım → 8:30."),
        ch("Saat yedide kalkıyorum.", ["Um sieben Uhr ich stehe auf.", "Um sieben Uhr stehe ich auf."], 1, "Zaman başta → fiil 2. sırada."),
        ch("Kurs saat kaçta başlıyor?", ["Um wie viel Uhr beginnt der Kurs?", "Wie spät beginnt der Kurs?"], 0, "Olayın saati → Um wie viel Uhr …?"),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Kurs saat dokuzda başlıyor.", "Der Kurs beginnt um neun Uhr.", "Özne + fiil + zaman.", ["Der Kurs", "beginnt", "um", "neun Uhr."]),
        ord("Saat yedide kalkıyorum.", "Ich stehe um sieben Uhr auf.", "aufstehen: auf en sonda.", ["Ich", "stehe", "um sieben Uhr", "auf."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Saat kaç?", ["Wie spät ist es?", "Wie viel Uhr ist es?"], "Wie spät ist es?"),
        trn("Saat sekiz.", ["Es ist acht Uhr.", "Es ist acht."], "Es ist … Uhr."),
      ),
    ]
  ),

  // ── Tema 5 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t5-s2",
    "Ayrılabilen fiiller",
    "Almancada bazı fiillerin başında bir ön ek vardır: **auf**stehen, **ein**kaufen, **an**rufen. Cümlede bu ön ek fiilden **ayrılır** ve en sona gider. Türkçede böyle bir şey yok, bu yüzden bu durak çok önemli!",
    [
      "Ayrılabilen fiil nedir?",
      "Ön ek cümlenin **sonuna** gider",
      "Sık kullanılan ayrılabilen fiiller",
      "Zaman başta olunca da kural aynı",
    ],
    [
      sec(
        "1. Fiil ikiye ayrılır",
        T("Ayrılabilen fiilin çekimli kısmı **2. sırada**, ön eki ise cümlenin **en sonunda** durur. Arada kalan her şey bir „çerçevenin“ içindedir."),
        tbl(["Mastar", "Cümlede"], [["**auf**stehen (kalkmak)", "Ich **stehe** früh **auf**."], ["**ein**kaufen (alışveriş yapmak)", "Wir **kaufen** am Samstag **ein**."], ["**an**rufen (telefonla aramak)", "Ich **rufe** dich am Abend **an**."], ["**fern**sehen (televizyon izlemek)", "Am Abend **sehe** ich **fern**."]]),
        warn("✗ Ich aufstehe früh. → ✓ Ich **stehe** früh **auf**."),
      ),
      sec(
        "2. Sık kullanılanlar",
        tbl(["Fiil", "Türkçe", "Örnek"], [["aufräumen", "toplamak", "Ich räume das Zimmer auf."], ["abfahren", "kalkmak (taşıt)", "Der Zug fährt um 8 Uhr ab."], ["aufmachen", "açmak", "Ich mache die Tür auf."], ["zumachen", "kapatmak", "Mach bitte das Fenster zu!"], ["einladen", "davet etmek", "Ich lade dich zur Party ein."], ["mitkommen", "birlikte gelmek", "Kommst du mit?"]]),
        tip("Ön ek vurgulu okunur: **AUF**stehen, **EIN**kaufen. Sözlükte mastar hâliyle ararsın."),
      ),
      sec(
        "3. Soru ve zaman başta",
        exm([["Wann stehst du auf?", "Ne zaman kalkıyorsun?"], ["Am Abend sehe ich fern.", "Akşam televizyon izlerim.", "zaman başta, fern sonda"], ["Rufst du mich morgen an?", "Yarın beni arar mısın?"]]),
      ),
    ],
    [
      grp(
        "A. Ön eki yaz",
        "Cümlenin sonundaki boşluğa ön eki yaz.",
        fill("Ich stehe jeden Tag um sechs Uhr ___. (aufstehen)", "auf", "aufstehen → auf sonda."),
        fill("Wir kaufen heute ___. (einkaufen)", "ein", "einkaufen → ein."),
        fill("Ich rufe meine Mutter ___. (anrufen)", "an", "anrufen → an."),
        fill("Am Abend sehe ich ___. (fernsehen)", "fern", "fernsehen → fern."),
        fill("Der Bus fährt um 9 Uhr ___. (abfahren)", "ab", "abfahren → ab."),
        fill("Ich ___ dich zur Party ein. (einladen)", "lade", "einladen → ich lade … ein."),
      ),
      grp(
        "B. Doğru cümleyi seç",
        undefined,
        ch("Erken kalkıyorum.", ["Ich aufstehe früh.", "Ich stehe früh auf."], 1, "Ön ek sonda."),
        ch("Akşam seni ararım.", ["Ich rufe dich am Abend an.", "Ich anrufe dich am Abend."], 0, "rufe … an."),
        ch("Akşam televizyon izlerim.", ["Am Abend ich sehe fern.", "Am Abend sehe ich fern."], 1, "Zaman başta → fiil 2. sırada."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Cumartesi alışveriş yapıyoruz.", "Wir kaufen am Samstag ein.", "kaufen 2. sırada, ein sonda.", ["Wir", "kaufen", "am Samstag", "ein."]),
        ord("Odayı topluyorum.", "Ich räume das Zimmer auf.", "räume 2. sırada, auf sonda.", ["Ich", "räume", "das Zimmer", "auf."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Kapıyı açıyorum.", ["Ich mache die Tür auf.", "Ich öffne die Tür."], "aufmachen → mache … auf."),
        trn("Seni partiye davet ediyorum.", ["Ich lade dich zur Party ein.", "Ich lade dich zu meiner Party ein."], "einladen → lade … ein."),
      ),
    ]
  ),

  // ── Tema 5 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t5-s3",
    "Günler ve randevular",
    "Bu durakta haftanın günlerini, ayları ve zaman aralıklarını kullanarak randevu ayarlamayı öğreneceksin. Türkçedeki „-de / -da“ ekinin yerine Almancada **am** ve **im** kullanılır.",
    [
      "Günler: **am** Montag, **am** Wochenende",
      "Aylar ve mevsimler: **im** Juli, **im** Sommer",
      "Aralık: **von … bis …**",
      "Randevu: **Hast du Zeit? / Wann treffen wir uns?**",
    ],
    [
      sec(
        "1. am ve im",
        T("Türkçede „pazartesi**leri**“, „temmuz**da**“ deriz. Almancada günlerden önce **am**, aylardan ve mevsimlerden önce **im** gelir. Saatten önce ise **um**."),
        tbl(["Edat", "Ne için?", "Örnek"], [["um", "saat", "**um** 8 Uhr"], ["am", "gün, günün bölümü", "**am** Montag, **am** Abend, **am** Wochenende"], ["im", "ay, mevsim", "**im** Juli, **im** Winter"]]),
        tbl(["Günler", ""], [["Montag – pazartesi", "Freitag – cuma"], ["Dienstag – salı", "Samstag – cumartesi"], ["Mittwoch – çarşamba", "Sonntag – pazar"], ["Donnerstag – perşembe", ""]]),
      ),
      sec(
        "2. von … bis …",
        cmp([["Dokuzdan beşe kadar çalışıyorum.", "Ich arbeite **von** neun **bis** fünf Uhr."], ["Pazartesiden cumaya kadar", "**von** Montag **bis** Freitag"]]),
      ),
      sec(
        "3. Randevu ayarlamak",
        exm([
          ["Hast du am Samstag Zeit?", "Cumartesi vaktin var mı?", "Zeit haben"],
          ["Ja, ich habe Zeit.", "Evet, vaktim var."],
          ["Wann treffen wir uns?", "Ne zaman buluşuyoruz?", "sich treffen"],
          ["Was machst du am Wochenende?", "Hafta sonu ne yapıyorsun?"],
          ["Am Montag arbeite ich.", "Pazartesi çalışıyorum.", "zaman başta → fiil 2."],
          ["Welcher Tag ist heute?", "Bugün günlerden ne?"],
        ]),
        warn("Zamanla başlayan cümlede: ✗ Am Montag ich arbeite. → ✓ Am Montag **arbeite ich**."),
      ),
    ],
    [
      grp(
        "A. um, am veya im",
        undefined,
        fill("___ Montag arbeite ich.", "Am", "Gün → am."),
        fill("___ Juli fahre ich in den Urlaub.", "Im", "Ay → im."),
        fill("Der Film beginnt ___ acht Uhr.", "um", "Saat → um."),
        fill("Was machst du ___ Wochenende?", "am", "am Wochenende."),
        fill("Ich arbeite von neun ___ fünf Uhr.", "bis", "von … bis."),
        fill("Hast du am Samstag ___? (vakit)", "Zeit", "Zeit haben."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Pazartesi çalışıyorum.", ["Am Montag ich arbeite.", "Am Montag arbeite ich."], 1, "Zaman başta → fiil 2. sırada."),
        ch("Kışın", ["am Winter", "im Winter"], 1, "Mevsim → im."),
        ch("Ne zaman buluşuyoruz?", ["Wann treffen wir uns?", "Wann wir treffen uns?"], 0, "Soru: fiil 2. sırada."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Temmuzda tatile gidiyorum.", "Im Juli fahre ich in den Urlaub.", "Im Juli başta → fiil 2. sırada.", ["Im Juli", "fahre", "ich", "in den Urlaub."]),
        ord("Cumartesi vaktin var mı?", "Hast du am Samstag Zeit?", "Evet/hayır: fiil başta.", ["Hast", "du", "am Samstag", "Zeit?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Hafta sonu ne yapıyorsun?", ["Was machst du am Wochenende?"], "am Wochenende."),
        trn("Dokuzdan beşe kadar çalışıyorum.", ["Ich arbeite von neun bis fünf Uhr.", "Ich arbeite von neun bis fünf."], "von … bis."),
      ),
    ]
  ),

  // ── Tema 6 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t6-s1",
    "Hobilerim",
    "Bu durakta boş zamanında neler yaptığını anlatacaksın. Sevdiğin şeyleri **gern**, sevmediklerini **nicht gern** ile söylersin. Spor ve müzik aletleri için **spielen** kullanılır.",
    [
      "**gern / nicht gern / sehr gern**",
      "**spielen** + spor / müzik aleti",
      "Sıklık: **zweimal pro Woche, jeden Tag**",
      "**ins Kino gehen**",
    ],
    [
      sec(
        "1. gern: severek",
        T("Türkçede „yüzmeyi **severim**“ deriz. Almancada fiil çekilir ve arkasına **gern** gelir: „Severek yüzerim.“"),
        cmp([["Yüzmeyi severim.", "Ich schwimme **gern**."], ["Dans etmeyi sevmem.", "Ich tanze **nicht gern**."], ["Sinemaya gitmeyi çok severim.", "Ich gehe **sehr gern** ins Kino."]]),
      ),
      sec(
        "2. spielen",
        T("Türkçede „futbol oynamak“ ama „gitar **çalmak**“ deriz. Almancada ikisi için de **spielen** kullanılır."),
        exm([["Ich spiele gern Fußball.", "Futbol oynamayı severim."], ["Ich spiele Gitarre.", "Gitar çalıyorum."], ["Ich höre gern Musik.", "Müzik dinlemeyi severim.", "hören = dinlemek"]]),
        tip("Bazı sporlar **machen** ile söylenir: Sport machen, Yoga machen."),
      ),
      sec(
        "3. Sıklık",
        tbl(["Almanca", "Türkçe"], [["jeden Tag", "her gün"], ["einmal / zweimal pro Woche", "haftada bir / iki kez"], ["oft", "sık sık"], ["manchmal", "bazen"], ["nie", "hiç"]]),
        exm([["Ich mache zweimal pro Woche Sport.", "Haftada iki kez spor yapıyorum."], ["Was machst du in deiner Freizeit?", "Boş zamanında ne yapıyorsun?"]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich schwimme ___. (severek)", "gern", "gern."),
        fill("Ich ___ Gitarre. (çalmak)", "spiele", "Müzik aleti → spielen."),
        fill("Ich tanze ___ gern. (sevmem)", "nicht", "nicht gern."),
        fill("Ich ___ gern Musik. (dinlemek)", "höre", "hören."),
        fill("Ich mache zweimal pro ___ Sport.", "Woche", "pro Woche."),
        fill("Was machst du in deiner ___? (boş zaman)", "Freizeit", "die Freizeit."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Futbol oynamayı severim.", ["Ich spiele gern Fußball.", "Ich gern spiele Fußball."], 0, "gern fiilden sonra."),
        ch("Gitar çalıyorum.", ["Ich spiele Gitarre.", "Ich mache Gitarre."], 0, "spielen."),
        ch("Dans etmeyi sevmem.", ["Ich tanze nicht gern.", "Ich tanze kein gern."], 0, "nicht gern."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Haftada iki kez spor yapıyorum.", "Ich mache zweimal pro Woche Sport.", "Özne + fiil + sıklık + nesne.", ["Ich", "mache", "zweimal pro Woche", "Sport."]),
        ord("Sinemaya gitmeyi çok severim.", "Ich gehe sehr gern ins Kino.", "sehr gern fiilden sonra.", ["Ich", "gehe", "sehr gern", "ins Kino."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Boş zamanında ne yapıyorsun?", ["Was machst du in deiner Freizeit?"], "in deiner Freizeit."),
        trn("Müzik dinlemeyi severim.", ["Ich höre gern Musik."], "hören + gern."),
      ),
    ]
  ),

  // ── Tema 6 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t6-s2",
    "Yapabilirim, istiyorum",
    "Bu durakta **modal fiilleri** öğreneceksin: **können** (yapabilmek) ve **wollen** (istemek). Türkçede „yüz**ebilirim**“ deriz, tek kelime. Almancada iki fiil kullanılır ve asıl fiil **en sona** gider.",
    [
      "**können** ve **wollen** çekimi",
      "Asıl fiil mastar hâlinde **en sonda**",
      "Soru ve olumsuz: **Kannst du …? / Ich kann nicht …**",
      "İzin istemek: **Kann ich …?**",
    ],
    [
      sec(
        "1. Türkçe ile karşılaştırma",
        T("Türkçede „-ebil“ eki fiile eklenir: yüz**ebil**irim. Almancada **können** çekilir ve 2. sırada durur, asıl fiil (schwimmen) çekilmeden **cümlenin sonuna** gider."),
        cmp([["İyi yüzebilirim.", "Ich **kann** gut **schwimmen**."], ["Almanca öğrenmek istiyorum.", "Ich **will** Deutsch **lernen**."], ["Sinemaya gitmek istiyoruz.", "Wir **wollen** ins Kino **gehen**."]]),
      ),
      sec(
        "2. Çekim",
        tbl(["Şahıs", "können", "wollen"], [["ich", "**kann**", "**will**"], ["du", "kannst", "willst"], ["er / sie", "**kann**", "**will**"], ["wir", "können", "wollen"], ["Sie", "können", "wollen"]]),
        tip("ich ve er/sie hâli aynıdır ve ek almaz: ich kann, er kann."),
        warn("✗ Ich kann schwimmt. / ✗ Ich kann zu schwimmen. → ✓ Ich kann **schwimmen**. (mastar, zu yok)"),
      ),
      sec(
        "3. Soru, olumsuz, izin",
        exm([
          ["Kannst du schwimmen?", "Yüzebilir misin?", "fiil başta"],
          ["Leider kann ich nicht tanzen.", "Maalesef dans edemem.", "nicht mastardan önce"],
          ["Was willst du heute Abend machen?", "Bu akşam ne yapmak istiyorsun?"],
          ["Kannst du mir helfen?", "Bana yardım edebilir misin?"],
          ["Kann ich hier rauchen?", "Burada sigara içebilir miyim?", "izin istemek"],
        ]),
      ),
    ],
    [
      grp(
        "A. können / wollen çekimi",
        undefined,
        fill("Ich ___ gut kochen. (können)", "kann", "ich → kann."),
        fill("___ du schwimmen? (können)", "Kannst", "du → kannst."),
        fill("Er ___ Arzt werden. (wollen)", "will", "er → will."),
        fill("Wir ___ ins Kino gehen. (wollen)", "wollen", "wir → wollen."),
        fill("Ich kann gut ___. (yüzmek)", "schwimmen", "Mastar sonda."),
        fill("Leider kann ich ___ tanzen.", "nicht", "nicht mastardan önce."),
      ),
      grp(
        "B. Doğru cümleyi seç",
        undefined,
        ch("İyi yüzebilirim.", ["Ich kann gut schwimmen.", "Ich kann schwimmen gut."], 0, "Mastar en sonda."),
        ch("Almanca öğrenmek istiyorum.", ["Ich will lernen Deutsch.", "Ich will Deutsch lernen."], 1, "Mastar en sonda."),
        ch("Burada sigara içebilir miyim?", ["Kann ich hier rauchen?", "Ich kann hier rauchen?"], 0, "Soru: fiil başta."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Bu akşam ne yapmak istiyorsun?", "Was willst du heute Abend machen?", "willst 2. sırada, machen sonda.", ["Was", "willst", "du", "heute Abend", "machen?"]),
        ord("Bana yardım edebilir misin?", "Kannst du mir helfen?", "Fiil başta, mastar sonda.", ["Kannst", "du", "mir", "helfen?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Yüzebilir misin?", ["Kannst du schwimmen?"], "können + mastar."),
        trn("Sinemaya gitmek istiyoruz.", ["Wir wollen ins Kino gehen."], "wollen + mastar sonda."),
      ),
    ]
  ),

  // ── Tema 6 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t6-s3",
    "Davet ve teklif",
    "Bu durakta birini bir yere davet etmeyi, teklifleri kabul etmeyi ve kibarca reddetmeyi öğreneceksin.",
    [
      "Teklif: **Hast du Lust, … zu …? / Wollen wir …? / Gehen wir …!**",
      "Kabul: **Gern! Gute Idee!**",
      "Ret: **Leider kann ich nicht.**",
      "Davet ve teşekkür: **Danke für die Einladung!**",
    ],
    [
      sec(
        "1. Teklif kalıpları",
        tbl(["Kalıp", "Türkçe"], [["Hast du Lust, ins Kino zu gehen?", "Sinemaya gitmek ister misin?"], ["Wollen wir heute Abend ausgehen?", "Bu akşam dışarı çıkalım mı?"], ["Gehen wir in den Park!", "Hadi parka gidelim!"], ["Kommst du zu meiner Party?", "Partime geliyor musun?"]]),
        tip("**Lust haben** = canı istemek. Arkasından gelen fiil **zu** ile en sona gider: Hast du Lust, ins Kino **zu gehen**?"),
        tip("„Hadi …elim!“ için fiil başa gelir, sonra **wir**: **Gehen wir** in den Park!"),
      ),
      sec(
        "2. Kabul ve ret",
        tbl(["Kabul", "Ret"], [["Gern!", "Leider kann ich nicht."], ["Gute Idee!", "Tut mir leid, ich habe keine Zeit."], ["Ja, super!", "Vielleicht ein anderes Mal."]]),
        T("Reddederken kibar olmak için **leider** (maalesef) kelimesini kullan. Cümle leider ile başlarsa fiil hemen arkasından gelir: Leider **kann** ich nicht."),
      ),
      sec(
        "3. Saat ve teşekkür",
        exm([["Um wie viel Uhr?", "Saat kaçta?"], ["Danke für die Einladung!", "Davetin için teşekkürler!", "danke für + Akk."]]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Hast du ___, ins Kino zu gehen?", "Lust", "Lust haben."),
        fill("Hast du Lust, Pizza ___ essen?", "zu", "Lust haben, … zu + mastar."),
        fill("___ wir heute Abend ausgehen? (…alım mı?)", "Wollen", "Wollen wir …?"),
        fill("___ kann ich nicht. (maalesef)", "Leider", "Leider + fiil."),
        fill("Danke ___ die Einladung!", "für", "danke für."),
        fill("Um wie viel ___?", "Uhr", "Um wie viel Uhr?"),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Hadi parka gidelim!", ["Wir gehen in den Park!", "Gehen wir in den Park!"], 1, "Teklif: fiil başta."),
        ch("Maalesef gelemem.", ["Leider ich kann nicht kommen.", "Leider kann ich nicht kommen."], 1, "Leider başta → fiil 2. sırada."),
        ch("Sinemaya gitmek ister misin?", ["Hast du Lust, ins Kino zu gehen?", "Hast du Lust, ins Kino gehen?"], 0, "Lust … zu + mastar."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Sinemaya gitmek ister misin?", "Hast du Lust, ins Kino zu gehen?", "zu + mastar en sonda.", ["Hast", "du", "Lust,", "ins Kino", "zu", "gehen?"]),
        ord("Doğum günü partime geliyor musun?", "Kommst du zu meiner Geburtstagsparty?", "Evet/hayır: fiil başta.", ["Kommst", "du", "zu meiner", "Geburtstagsparty?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Davetin için teşekkürler!", ["Danke für die Einladung!", "Vielen Dank für die Einladung!"], "danke für."),
        trn("Bu akşam dışarı çıkalım mı?", ["Wollen wir heute Abend ausgehen?", "Gehen wir heute Abend aus?"], "Wollen wir …?"),
      ),
    ]
  ),

  // ── Tema 7 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t7-s1",
    "Evim",
    "Bu durakta evini anlatacaksın: kaç oda var, nasıl, nerede. Ev ilanlarındaki temel kelimeleri ve kira sormayı da öğreneceksin.",
    [
      "Ev ve oda kelimeleri",
      "**Meine Wohnung hat … Zimmer.** / **mit … Zimmern**",
      "Evi anlatan sıfatlar (sein + sıfat)",
      "Ev aramak: **Ich suche … / Wie hoch ist die Miete?**",
    ],
    [
      sec(
        "1. Ev kelimeleri",
        tbl(["der", "die", "das"], [["der Balkon (balkon)", "die Wohnung (daire)", "das Zimmer (oda)"], ["der Flur (koridor)", "die Küche (mutfak)", "das Bad (banyo)"], ["der Garten (bahçe)", "die Miete (kira)", "das Wohnzimmer (oturma odası)"], ["", "", "das Schlafzimmer (yatak odası)"]]),
      ),
      sec(
        "2. Evi anlatmak",
        cmp([["Üç odalı bir dairem var.", "Ich habe eine Wohnung **mit drei Zimmern**.", "mit + Dativ çoğul: -n"], ["Mutfak küçük.", "Die Küche **ist** klein."], ["Dairem merkezde.", "Meine Wohnung **liegt** im Zentrum.", "liegen = bulunmak"]]),
        tbl(["Sıfat", "Zıttı"], [["groß (büyük)", "klein (küçük)"], ["hell (aydınlık)", "dunkel (karanlık)"], ["ruhig (sakin)", "laut (gürültülü)"], ["teuer (pahalı)", "billig / günstig (ucuz)"], ["neu (yeni)", "alt (eski)"]]),
      ),
      sec(
        "3. Ev aramak",
        exm([
          ["Ich suche eine neue Wohnung.", "Yeni bir daire arıyorum."],
          ["Wie hoch ist die Miete?", "Kira ne kadar?", "hoch = yüksek"],
          ["Hast du einen Balkon?", "Balkonun var mı?", "der Balkon → einen"],
          ["Die Wohnung ist ruhig und schön.", "Daire sakin ve güzel."],
          ["Ich wohne allein.", "Yalnız oturuyorum."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Die Küche ___ klein.", "ist", "sein + sıfat."),
        fill("Meine Wohnung hat drei ___. (oda)", "Zimmer", "das Zimmer, çoğul Zimmer."),
        fill("Meine Wohnung ___ im Zentrum. (bulunmak)", "liegt", "liegen."),
        fill("Wie hoch ist die ___? (kira)", "Miete", "die Miete."),
        fill("Hast du ___ Balkon?", "einen", "der Balkon → einen."),
        fill("Ich ___ eine neue Wohnung. (aramak)", "suche", "suchen."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Kira ne kadar?", ["Wie hoch ist die Miete?", "Wie viel ist hoch die Miete?"], 0, "Wie hoch ist die Miete?"),
        ch("aydınlık ↔ ?", ["dunkel", "ruhig"], 0, "hell ↔ dunkel."),
        ch("Yalnız oturuyorum.", ["Ich wohne allein.", "Ich bin allein wohne."], 0, "wohnen + allein."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Üç odalı bir dairem var.", "Ich habe eine Wohnung mit drei Zimmern.", "mit drei Zimmern sonda.", ["Ich", "habe", "eine Wohnung", "mit", "drei Zimmern."]),
        ord("Daire sakin ve güzel.", "Die Wohnung ist ruhig und schön.", "sein + sıfat.", ["Die Wohnung", "ist", "ruhig", "und", "schön."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Yeni bir daire arıyorum.", ["Ich suche eine neue Wohnung."], "suchen + Akk."),
        trn("Mutfak küçük.", ["Die Küche ist klein."], "sein + sıfat."),
      ),
    ]
  ),

  // ── Tema 7 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t7-s2",
    "Eşyalar",
    "Bu durakta odada hangi eşyaların olduğunu anlatacaksın. Türkçedeki „… **var**“ kalıbının Almancadaki karşılığı **es gibt**'tir ve arkasından **Akkusativ** gelir.",
    [
      "**es gibt** + Akkusativ (… var)",
      "**einen / eine / ein** ve olumsuz **keinen / keine / kein**",
      "Soru: **Gibt es …?**",
      "Fikir sormak: **Wie findest du …?**",
    ],
    [
      sec(
        "1. es gibt: … var",
        T("„Odada bir yatak **var**.“ Almancada: **Im Zimmer gibt es ein Bett.** es gibt'ten sonra isim **Akkusativ** olur: eril isimde ein → **einen**."),
        cmp([["Odada bir yatak var.", "Im Zimmer **gibt es** ein Bett.", "das Bett"], ["Mutfakta bir buzdolabı var.", "In der Küche gibt es **einen** Kühlschrank.", "der Kühlschrank"], ["Salonda büyük bir kanepe var.", "Im Wohnzimmer gibt es ein großes Sofa.", "das Sofa"]]),
        tip("Yer başta olursa: **Im Zimmer gibt es** … (gibt 2. sırada, es arkasında)."),
      ),
      sec(
        "2. Olumsuz ve soru",
        tbl(["", "der", "die", "das"], [["var", "einen Tisch", "eine Lampe", "ein Bett"], ["yok", "**keinen** Tisch", "**keine** Lampe", "**kein** Bett"]]),
        exm([["Gibt es in der Wohnung Internet?", "Dairede internet var mı?", "soru: Gibt es …?"], ["Es gibt keinen Schrank.", "Dolap yok."], ["Das ist eine möblierte Wohnung.", "Bu eşyalı bir daire."]]),
      ),
      sec(
        "3. Wie findest du …?",
        T("Birinin fikrini sormak için **Wie findest du** + Akkusativ kullanılır: der Tisch → **den** Tisch."),
        exm([["Wie findest du den Tisch?", "Masayı nasıl buluyorsun?", "der → den"], ["Der Tisch ist sehr schön.", "Masa çok güzel."], ["Ich brauche eine neue Lampe.", "Yeni bir lambaya ihtiyacım var."]]),
      ),
    ],
    [
      grp(
        "A. einen / eine / ein / keinen …",
        undefined,
        fill("Im Zimmer gibt es ___ Tisch. (der Tisch)", "einen", "Akk. eril → einen."),
        fill("In der Küche gibt es ___ Lampe. (die Lampe)", "eine", "Dişil → eine."),
        fill("Im Bad gibt es ___ Fenster. (das Fenster, yok)", "kein", "Nötr olumsuz → kein."),
        fill("Es gibt ___ Schrank. (der Schrank, yok)", "keinen", "Eril Akk. olumsuz → keinen."),
        fill("Wie findest du ___ Sofa? (das Sofa)", "das", "Nötr Akk. → das."),
        fill("___ es hier Internet? (var mı?)", "Gibt", "Gibt es …?"),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Mutfakta bir buzdolabı var.", ["In der Küche gibt es ein Kühlschrank.", "In der Küche gibt es einen Kühlschrank."], 1, "der Kühlschrank → einen."),
        ch("Masayı nasıl buluyorsun?", ["Wie findest du der Tisch?", "Wie findest du den Tisch?"], 1, "Akk. → den."),
        ch("Odada bir yatak var.", ["Im Zimmer es gibt ein Bett.", "Im Zimmer gibt es ein Bett."], 1, "Yer başta → gibt 2. sırada."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Salonda büyük bir kanepe var.", "Im Wohnzimmer gibt es ein großes Sofa.", "Yer başta → gibt es.", ["Im Wohnzimmer", "gibt", "es", "ein", "großes", "Sofa."]),
        ord("Dairede internet var mı?", "Gibt es in der Wohnung Internet?", "Soru: Gibt es …?", ["Gibt", "es", "in der Wohnung", "Internet?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Yeni bir lambaya ihtiyacım var.", ["Ich brauche eine neue Lampe."], "brauchen + Akk."),
        trn("Odada bir yatak var.", ["Im Zimmer gibt es ein Bett.", "Es gibt ein Bett im Zimmer."], "es gibt + Akk."),
      ),
    ]
  ),

  // ── Tema 7 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t7-s3",
    "Nerede duruyor?",
    "Bu durakta eşyaların nerede olduğunu anlatacaksın: masanın üstünde, dolabın içinde, duvarda. Türkçede „-de / -da“ ekini kullanırız; Almancada ise bir **yer edatı** ve arkasından **Dativ** gelir.",
    [
      "Yer edatları: **auf, in, an, unter, neben, vor, hinter**",
      "Wo? sorusunda **Dativ**: dem / der / dem",
      "Kısaltmalar: **im** (in dem), **am** (an dem)",
      "**liegen, stehen, hängen**",
    ],
    [
      sec(
        "1. Yer edatları",
        tbl(["Edat", "Türkçe", "Örnek"], [["auf", "üstünde", "**auf** dem Tisch"], ["in", "içinde", "**im** Schrank, **in der** Küche"], ["an", "(duvar vb.) üzerinde, yanında", "**an der** Wand"], ["unter", "altında", "**unter** dem Bett"], ["neben", "yanında", "**neben** dem Sofa"], ["vor", "önünde", "**vor** dem Haus"], ["hinter", "arkasında", "**hinter** der Tür"]]),
      ),
      sec(
        "2. Dativ: dem / der",
        T("„Nerede?“ (Wo?) sorusunun cevabında bu edatlardan sonra **Dativ** gelir. Türkçedeki **-de** ekinin işini görür."),
        tbl(["Artikel", "Dativ", "Örnek"], [["der Tisch", "**dem** Tisch", "auf dem Tisch"], ["die Wand", "**der** Wand", "an der Wand"], ["das Bett", "**dem** Bett", "unter dem Bett"]]),
        tip("**in + dem = im**, **an + dem = am**: im Schrank, am Fenster."),
        warn("✗ auf der Tisch → ✓ auf **dem** Tisch (der Tisch, Dativ → dem)."),
      ),
      sec(
        "3. liegen, stehen, hängen",
        T("Türkçede hep „duruyor“ ya da „var“ deriz. Almancada eşyanın **duruş şekline** göre fiil seçilir."),
        exm([["Das Buch liegt auf dem Tisch.", "Kitap masanın üstünde (yatay duruyor).", "liegen = yatmak"], ["Die Lampe steht neben dem Sofa.", "Lamba kanepenin yanında (dik duruyor).", "stehen = dik durmak"], ["Das Bild hängt an der Wand.", "Resim duvarda asılı.", "hängen = asılı olmak"], ["Wo ist mein Schlüssel?", "Anahtarım nerede?"]]),
      ),
    ],
    [
      grp(
        "A. Dativ artikelini yaz",
        undefined,
        fill("Das Buch liegt auf ___ Tisch. (der Tisch)", "dem", "der → dem."),
        fill("Das Bild hängt an ___ Wand. (die Wand)", "der", "die → der."),
        fill("Die Katze ist unter ___ Bett. (das Bett)", "dem", "das → dem."),
        fill("Meine Mutter ist in ___ Küche. (die Küche)", "der", "die → der."),
        fill("Die Kleider sind ___ Schrank. (in + dem)", "im", "in dem → im."),
        fill("Das Auto steht ___ dem Haus. (önünde)", "vor", "önünde → vor."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Kitap masanın üstünde.", ["Das Buch liegt auf dem Tisch.", "Das Buch liegt auf der Tisch."], 0, "Dativ → dem."),
        ch("Resim duvarda asılı.", ["Das Bild steht an der Wand.", "Das Bild hängt an der Wand."], 1, "Asılı → hängen."),
        ch("Lamba kanepenin yanında.", ["Die Lampe steht neben dem Sofa.", "Die Lampe steht neben das Sofa."], 0, "Wo? → Dativ."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Kedi yatağın altında.", "Die Katze ist unter dem Bett.", "Özne + fiil + yer.", ["Die Katze", "ist", "unter", "dem Bett."]),
        ord("Anahtarım nerede?", "Wo ist mein Schlüssel?", "Soru kelimesi + fiil + özne.", ["Wo", "ist", "mein", "Schlüssel?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Kıyafetler dolabın içinde.", ["Die Kleider sind im Schrank."], "im = in dem."),
        trn("Annem mutfakta.", ["Meine Mutter ist in der Küche."], "in der Küche."),
      ),
    ]
  ),

  // ── Tema 8 · Durak 1 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t8-s1",
    "Nerede?",
    "Bu durakta şehirde bir yerin nerede olduğunu sormayı ve cevaplamayı öğreneceksin. Biri yol sorarsa kısaca cevap vermeyi de öğreneceksin.",
    [
      "Yer sormak: **Wo ist …?**",
      "Var mı diye sormak: **Gibt es hier …?**",
      "Kısa cevaplar: **da vorne, gleich hier, nicht weit**",
      "Bilmediğini söylemek: **Das weiß ich leider nicht.**",
    ],
    [
      sec(
        "1. Wo ist …? ve Gibt es hier …?",
        T("Belirli bir yeri soruyorsan (postane, belediye) **Wo ist …?** Herhangi bir eczane var mı diye soruyorsan **Gibt es hier …?** kullanılır. Gibt es'ten sonra Akkusativ gelir."),
        cmp([["Postane nerede?", "**Wo ist** die Post?", "belirli yer"], ["Burada bir eczane var mı?", "**Gibt es hier** eine Apotheke?", "herhangi biri"], ["Affedersiniz, belediye binası nerede?", "Entschuldigung, wo ist das Rathaus?"]]),
      ),
      sec(
        "2. Şehirdeki yerler",
        tbl(["der", "die", "das"], [["der Bahnhof (istasyon)", "die Post (postane)", "das Rathaus (belediye)"], ["der Supermarkt (market)", "die Apotheke (eczane)", "das Krankenhaus (hastane)"], ["der Park (park)", "die Bank (banka)", "das Kino (sinema)"]]),
      ),
      sec(
        "3. Kısa cevaplar",
        exm([
          ["Da vorne.", "Şurada, ileride."],
          ["Die Post ist neben der Bank.", "Postane bankanın yanında.", "neben + Dativ"],
          ["Wie weit ist das?", "Ne kadar uzak?"],
          ["Das weiß ich leider nicht.", "Maalesef bilmiyorum.", "Das başta → fiil 2."],
          ["Danke, sehr nett.", "Teşekkürler, çok naziksiniz."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("___ ist die Post?", "Wo", "Nerede → Wo."),
        fill("___ es hier eine Apotheke?", "Gibt", "Gibt es …?"),
        fill("Die Post ist neben ___ Bank. (die Bank)", "der", "neben + Dativ → der."),
        fill("Wie ___ ist das? (uzak)", "weit", "Wie weit?"),
        fill("Das ___ ich leider nicht. (bilmek)", "weiß", "wissen → ich weiß."),
        fill("Da ___. (ileride)", "vorne", "da vorne."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Burada bir eczane var mı?", ["Wo ist hier eine Apotheke?", "Gibt es hier eine Apotheke?"], 1, "Var mı? → Gibt es …?"),
        ch("Maalesef bilmiyorum.", ["Das weiß ich leider nicht.", "Das ich weiß leider nicht."], 0, "Das başta → fiil 2. sırada."),
        ch("Postane bankanın yanında.", ["Die Post ist neben die Bank.", "Die Post ist neben der Bank."], 1, "Dativ → der."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Affedersiniz, belediye binası nerede?", "Entschuldigung, wo ist das Rathaus?", "wo + fiil + özne.", ["Entschuldigung,", "wo", "ist", "das Rathaus?"]),
        ord("Burada bir eczane var mı?", "Gibt es hier eine Apotheke?", "Gibt es başta.", ["Gibt", "es", "hier", "eine Apotheke?"]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Postane nerede?", ["Wo ist die Post?"], "Wo ist …?"),
        trn("Teşekkürler, çok naziksiniz.", ["Danke, sehr nett.", "Danke, das ist sehr nett."], "Danke, sehr nett."),
      ),
    ]
  ),

  // ── Tema 8 · Durak 2 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t8-s2",
    "Yol tarifi",
    "Bu durakta yol tarif etmeyi ve tarifi anlamayı öğreneceksin. Yol tarifinde **emir cümleleri** kullanılır: **Gehen Sie** geradeaus! (Sie) – **Geh** geradeaus! (du)",
    [
      "Emir: **Sie** ile ve **du** ile",
      "Yön: **links, rechts, geradeaus**",
      "Sıra sayıları: **die erste, die zweite Straße**",
      "**bis zur Ampel, an der Ecke, auf der rechten Seite**",
    ],
    [
      sec(
        "1. Emir cümlesi",
        T("Türkçede „Düz gidin!“ ya da „Düz git!“ deriz. Almancada **Sie** ile emir: fiil başta + **Sie**. **du** ile emir: fiilin kökü, **du** söylenmez."),
        tbl(["Mastar", "Sie", "du"], [["gehen", "**Gehen Sie** geradeaus!", "**Geh** geradeaus!"], ["nehmen", "**Nehmen Sie** die zweite Straße!", "**Nimm** die zweite Straße!"], ["fahren", "**Fahren Sie** links!", "**Fahr** links!"]]),
      ),
      sec(
        "2. Yön ve yer",
        tbl(["Almanca", "Türkçe"], [["geradeaus", "dümdüz"], ["links / rechts", "sola / sağa"], ["die erste / zweite / dritte Straße", "birinci / ikinci / üçüncü sokak"], ["bis zur Ampel", "trafik ışığına kadar"], ["an der Ecke", "köşede"], ["auf der rechten Seite", "sağ tarafta"]]),
        tip("**zur** = zu der (dişil): bis **zur** Ampel. **zum** = zu dem: bis **zum** Bahnhof."),
      ),
      sec(
        "3. Örnek tarif",
        exm([
          ["Gehen Sie geradeaus.", "Düz gidin."],
          ["Nehmen Sie die zweite Straße rechts.", "Sağdan ikinci sokağa girin."],
          ["Gehen Sie bis zur Ampel.", "Trafik ışığına kadar gidin."],
          ["Dann gehen Sie an der Ecke links.", "Sonra köşeden sola dönün.", "Dann başta → fiil 2."],
          ["Die Bank ist auf der rechten Seite.", "Banka sağ tarafta."],
          ["Können Sie mir das auf dem Stadtplan zeigen?", "Bunu bana şehir haritasında gösterebilir misiniz?"],
          ["Ich habe mich verlaufen.", "Kayboldum."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("___ Sie geradeaus! (gehen)", "Gehen", "Sie emri: Gehen Sie."),
        fill("___ geradeaus! (gehen, du)", "Geh", "du emri: Geh."),
        fill("Nehmen Sie die ___ Straße rechts. (ikinci)", "zweite", "die zweite."),
        fill("Gehen Sie bis ___ Ampel.", "zur", "zu der → zur."),
        fill("Die Bank ist auf der ___ Seite. (sağ)", "rechten", "auf der rechten Seite."),
        fill("Dann gehen Sie an der Ecke ___. (sola)", "links", "links = sola."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Düz gidin! (Sie)", ["Sie gehen geradeaus!", "Gehen Sie geradeaus!"], 1, "Emir: fiil başta."),
        ch("Düz git! (du)", ["Geh geradeaus!", "Du geh geradeaus!"], 0, "du emrinde du söylenmez."),
        ch("Sonra köşeden sola dönün.", ["Dann gehen Sie an der Ecke links.", "Dann Sie gehen an der Ecke links."], 0, "Dann başta → fiil 2."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("Sağdan ikinci sokağa girin.", "Nehmen Sie die zweite Straße rechts.", "Emir: fiil + Sie.", ["Nehmen", "Sie", "die zweite Straße", "rechts."]),
        ord("Banka sağ tarafta.", "Die Bank ist auf der rechten Seite.", "Özne + fiil + yer.", ["Die Bank", "ist", "auf der rechten Seite."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Kayboldum.", ["Ich habe mich verlaufen."], "sich verlaufen."),
        trn("Trafik ışığına kadar gidin.", ["Gehen Sie bis zur Ampel."], "bis zur Ampel."),
      ),
    ]
  ),

  // ── Tema 8 · Durak 3 ────────────────────────────────────────────────
  lesson(
    "a1-cumle-t8-s3",
    "Ulaşım",
    "Bu durakta toplu taşımayla bir yere gitmeyi, bilet almayı ve yol sormayı öğreneceksin. Taşıt araçlarıyla **mit** kullanılır, yürüyerek gitmek ise **zu Fuß**.",
    [
      "**mit dem** Bus / **mit der** U-Bahn / **zu Fuß**",
      "Bir yere: **zum** Bahnhof / **zur** Post",
      "**Wie komme ich …?**",
      "Bilet ve aktarma: **Fahrkarte, aussteigen**",
    ],
    [
      sec(
        "1. mit + Dativ",
        T("Türkçede „otobüs**le**“ deriz. Almancada **mit** + Dativ: der Bus → **mit dem** Bus, die U-Bahn → **mit der** U-Bahn. Yürüyerek ise **zu Fuß**."),
        tbl(["Taşıt", "mit + Dativ"], [["der Bus", "mit **dem** Bus"], ["der Zug", "mit **dem** Zug"], ["das Auto / das Fahrrad", "mit **dem** Auto / Fahrrad"], ["die U-Bahn / die Straßenbahn", "mit **der** U-Bahn / Straßenbahn"], ["(yürüyerek)", "**zu Fuß**"]]),
        exm([["Ich fahre mit dem Bus zur Arbeit.", "İşe otobüsle gidiyorum."], ["Ich gehe zu Fuß zur Schule.", "Okula yürüyerek gidiyorum.", "gehen = yürüyerek gitmek"]]),
        tip("Taşıtla giderken **fahren**, yürüyerek giderken **gehen** kullanılır."),
      ),
      sec(
        "2. zum / zur: bir yere",
        T("Türkçede „istasyon**a**“ deriz. Almancada **zu** + Dativ: zu dem → **zum** (der / das), zu der → **zur** (die)."),
        cmp([["İstasyona nasıl giderim?", "Wie komme ich **zum** Bahnhof?", "der Bahnhof"], ["Postaneye nasıl giderim?", "Wie komme ich **zur** Post?", "die Post"]]),
      ),
      sec(
        "3. Bilet ve yolculuk",
        exm([
          ["Nehmen Sie den Bus Nummer drei.", "Üç numaralı otobüse binin.", "der Bus → den"],
          ["Eine Fahrkarte nach Bern, bitte.", "Bern'e bir bilet, lütfen.", "nach + şehir"],
          ["Wie viel kostet die Fahrkarte?", "Bilet ne kadar?"],
          ["Wo muss ich aussteigen?", "Nerede inmem gerekiyor?", "aussteigen = inmek"],
          ["Der Bus hat Verspätung.", "Otobüs gecikmeli."],
        ]),
      ),
    ],
    [
      grp(
        "A. Boşluğu doldur",
        undefined,
        fill("Ich fahre mit ___ Bus zur Arbeit. (der Bus)", "dem", "mit + Dativ → dem."),
        fill("Ich fahre mit ___ U-Bahn. (die U-Bahn)", "der", "Dişil Dativ → der."),
        fill("Ich gehe zu ___ zur Schule. (yürüyerek)", "Fuß", "zu Fuß."),
        fill("Wie komme ich ___ Bahnhof? (der Bahnhof)", "zum", "zu dem → zum."),
        fill("Wie komme ich ___ Post? (die Post)", "zur", "zu der → zur."),
        fill("Eine Fahrkarte ___ Bern, bitte.", "nach", "Şehre → nach."),
      ),
      grp(
        "B. Doğru seçeneği işaretle",
        undefined,
        ch("Okula yürüyerek gidiyorum.", ["Ich fahre zu Fuß zur Schule.", "Ich gehe zu Fuß zur Schule."], 1, "Yürüyerek → gehen."),
        ch("İstasyona nasıl giderim?", ["Wie komme ich zur Bahnhof?", "Wie komme ich zum Bahnhof?"], 1, "der Bahnhof → zum."),
        ch("Nerede inmem gerekiyor?", ["Wo muss ich aussteigen?", "Wo ich muss aussteigen?"], 0, "Soru: fiil 2. sırada."),
      ),
      grp(
        "C. Kelimeleri sırala",
        ORDER_HINT,
        ord("İşe otobüsle gidiyorum.", "Ich fahre mit dem Bus zur Arbeit.", "Önce nasıl (mit dem Bus), sonra nereye.", ["Ich", "fahre", "mit dem Bus", "zur Arbeit."]),
        ord("Üç numaralı otobüse binin.", "Nehmen Sie den Bus Nummer drei.", "Emir: fiil + Sie.", ["Nehmen", "Sie", "den Bus", "Nummer drei."]),
      ),
      grp(
        "D. Türkçeden Almancaya",
        undefined,
        trn("Bilet ne kadar?", ["Wie viel kostet die Fahrkarte?", "Was kostet die Fahrkarte?"], "kostet (tekil)."),
        trn("Otobüs gecikmeli.", ["Der Bus hat Verspätung."], "Verspätung haben."),
      ),
    ]
  ),
];
