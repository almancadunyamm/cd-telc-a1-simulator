import type { CumleLesson } from "./types";

// B1 – durak başı konu anlatımları. Örnek: Tema 1, Durak 1 (kullanıcı onaylarsa diğer duraklar eklenecek).
export const B1_LESSONS: CumleLesson[] = [
  {
    stationId: "b1-cumle-t1-s1",
    title: "Hayatımı anlatıyorum",
    intro:
      "Bu durakta geçmişini, yani hayat hikâyeni Almanca anlatmayı öğreneceksin. Önce konuyu adım adım oku, sonra alıştırmaları çöz ve cevaplarını son sayfadaki cevap anahtarıyla kontrol et. Kartlara geçtiğinde cümleleri çok daha rahat kuracaksın.",
    goals: [
      "Geçmişi anlatmak için **Präteritum** (düzenli, düzensiz ve en sık kullanılan fiiller)",
      "**Präteritum mu Perfekt mi?** İkisi de doğru: ne zaman hangisi",
      "„…dığında / …ken“ demek: **als** (ve als ile wenn farkı)",
      "Zaman ifadesiyle başlayan cümlede **fiil ikinci sırada** (Damals lebten wir…)",
      "Hayat hikâyesi kalıpları: wollte … werden, wurde, es gab, mit 22 Jahren",
    ],
    sections: [
      {
        heading: "1. Präteritum nedir? Türkçeyle karşılaştıralım",
        blocks: [
          {
            kind: "text",
            body:
              "Türkçede geçmişi farklı eklerle anlatırız: **-di** (taşındık), **-iyordu** (yaşıyorduk), **-mişti** (gitmişti).\nAlmancada hikâye ve yazılı anlatımda -di ve -iyordu'nun karşılığı çoğu zaman **tek bir zaman**dır: **Präteritum**. Hangisinin kastedildiği cümlenin bağlamından anlaşılır.",
          },
          {
            kind: "compare",
            caption: "Türkçe ↔ Almanca",
            rows: [
              { tr: "Ailemle İstanbul'a **taşındık**.", de: "Wir **zogen** mit der Familie nach Istanbul.", note: "-di → Präteritum" },
              { tr: "O zamanlar küçük bir köyde **yaşıyorduk**.", de: "Damals **lebten** wir in einem kleinen Dorf.", note: "-iyordu → yine Präteritum" },
              { tr: "Babam bir fabrikada **çalışıyordu**.", de: "Mein Vater **arbeitete** in einer Fabrik.", note: "süren durum" },
            ],
          },
          {
            kind: "tip",
            body: "Türkçedeki „-iyordu“ için Almancada ayrı bir zaman yok. „Ich lebte“ hem „yaşadım“ hem „yaşıyordum“ demektir.",
          },
        ],
      },
      {
        heading: "2. Düzenli (zayıf) fiiller: kök + -te",
        blocks: [
          {
            kind: "text",
            body:
              "Düzenli fiillerde mastarın sonundaki **-en** atılır, köke **-te** ve şahıs eki eklenir. Türkçedeki „-di“ ekine benzer: hep aynı kurala göre çekilir.",
          },
          {
            kind: "table",
            caption: "Düzenli fiillerin Präteritum çekimi",
            head: ["Şahıs", "wohnen (oturmak)", "machen (yapmak)", "arbeiten (çalışmak)"],
            rows: [
              ["ich", "wohn**te**", "mach**te**", "arbeit**ete**"],
              ["du", "wohn**test**", "mach**test**", "arbeit**etest**"],
              ["er / sie / es", "wohn**te**", "mach**te**", "arbeit**ete**"],
              ["wir", "wohn**ten**", "mach**ten**", "arbeit**eten**"],
              ["ihr", "wohn**tet**", "mach**tet**", "arbeit**etet**"],
              ["sie / Sie", "wohn**ten**", "mach**ten**", "arbeit**eten**"],
            ],
          },
          {
            kind: "tip",
            body:
              "**ich** ve **er/sie/es** aynıdır: ich wohnte, er wohnte.\nKökü **-t** veya **-d** ile biten fiillerde araya **-e-** girer: arbeiten → arbeit**e**te, reden → red**e**te, mieten → miet**e**te.",
          },
          {
            kind: "examples",
            items: [
              { de: "Damals lebten wir in einem kleinen Dorf.", tr: "O zamanlar küçük bir köyde yaşıyorduk." },
              { de: "Nach der Schule studierte ich Jura.", tr: "Okulu bitirdikten sonra hukuk okudum." },
              { de: "Meine erste Wohnung mietete ich mit fünfundzwanzig Jahren.", tr: "İlk dairemi yirmi beş yaşında kiraladım." },
            ],
          },
        ],
      },
      {
        heading: "3. Düzensiz (güçlü) fiiller: kök sesli harfi değişir",
        blocks: [
          {
            kind: "text",
            body:
              "Düzensiz fiillerde **-te eklenmez**; kökteki sesli harf değişir. ich ve er/sie/es hiç ek almaz, çoğulda **-en** gelir: ich ging → wir ging**en**.\nBu fiilleri kelime gibi üç hâliyle birlikte ezberlemek en kolay yoldur.",
          },
          {
            kind: "table",
            caption: "Bu durakta kullanacağın düzensiz fiiller",
            head: ["Mastar", "Präteritum (ich / er)", "Perfekt", "Türkçesi"],
            rows: [
              ["ziehen", "zog", "ist gezogen", "taşınmak"],
              ["kommen", "kam", "ist gekommen", "gelmek"],
              ["gehen", "ging", "ist gegangen", "gitmek"],
              ["bleiben", "blieb", "ist geblieben", "kalmak"],
              ["finden", "fand", "hat gefunden", "bulmak"],
              ["geben (es gibt)", "gab (es gab)", "hat gegeben", "vermek / var olmak"],
              ["sehen", "sah", "hat gesehen", "görmek"],
              ["beginnen", "begann", "hat begonnen", "başlamak"],
            ],
          },
          {
            kind: "examples",
            items: [
              { de: "Als ich zehn Jahre alt war, zogen wir nach Istanbul.", tr: "On yaşındayken İstanbul'a taşındık." },
              { de: "Meine erste Stelle fand ich mit zweiundzwanzig Jahren.", tr: "İlk işimi yirmi iki yaşında buldum." },
              { de: "Damals gab es bei uns zu Hause kein Internet.", tr: "O zamanlar evimizde internet yoktu." },
            ],
          },
          {
            kind: "warn",
            body: "Düzensiz fiile **-te eklenmez**: ✗ ziehte, ✗ findete → ✓ zog, ✓ fand.",
          },
        ],
      },
      {
        heading: "4. Konuşmada da Präteritum kullanılan fiiller",
        blocks: [
          {
            kind: "text",
            body:
              "Bazı fiiller konuşma dilinde de neredeyse hep Präteritum'la kullanılır: **sein, haben, werden**, modal fiiller (**können, wollen, müssen, dürfen**) ve **wissen, kennen**.",
          },
          {
            kind: "table",
            head: ["Mastar", "ich / er", "wir / sie", "Örnek"],
            rows: [
              ["sein", "war", "waren", "Am Anfang **war** alles fremd."],
              ["haben", "hatte", "hatten", "Wir **hatten** kein Auto."],
              ["werden", "wurde", "wurden", "Am Ende **wurde** ich Ingenieur."],
              ["können", "konnte", "konnten", "Ich **konnte** kein Wort Deutsch."],
              ["wollen", "wollte", "wollten", "Als Kind **wollte** ich Lehrer werden."],
              ["müssen", "musste", "mussten", "Ich **musste** viel arbeiten."],
              ["kennen", "kannte", "kannten", "Ich **kannte** niemanden."],
            ],
          },
          {
            kind: "tip",
            body: "Modal fiillerde Präteritum'da noktalar (Umlaut) düşer: k**ö**nnen → k**o**nnte, m**ü**ssen → m**u**sste, d**ü**rfen → d**u**rfte.",
          },
        ],
      },
      {
        heading: "5. Präteritum mu, Perfekt mi? İkisi de doğru",
        blocks: [
          {
            kind: "text",
            body:
              "Anlam aynıdır, fark üsluptadır: **konuşurken** Almanlar çoğunlukla **Perfekt** (Ich habe Jura studiert), **yazarken** ve hikâye anlatırken **Präteritum** (Ich studierte Jura) kullanır.\nSınavda bir mektup ya da e-postada Perfekt kullanmak da kabul edilir. **Bu çalışmada ikisini de doğru sayıyoruz:** kartta Präteritum yazıyorsa sen Perfekt söylersen ya da yazarsan da cevabın doğru kabul edilir.",
          },
          {
            kind: "table",
            caption: "Aynı cümle iki şekilde",
            head: ["Präteritum (yazı dili)", "Perfekt (konuşma dili)"],
            rows: [
              ["Wir **zogen** nach Istanbul.", "Wir **sind** nach Istanbul **gezogen**."],
              ["Ich **studierte** Jura.", "Ich **habe** Jura **studiert**."],
              ["Ich **fand** meine erste Stelle.", "Ich **habe** meine erste Stelle **gefunden**."],
              ["Ich **blieb** ein Jahr im Ausland.", "Ich **bin** ein Jahr im Ausland **geblieben**."],
            ],
          },
          {
            kind: "warn",
            body:
              "Perfekt'te yer değiştirme ya da durum değişikliği anlatan fiiller **sein** ile kurulur: ziehen, kommen, gehen, bleiben, werden → **ist** gezogen, **ist** gekommen, **ist** gegangen, **ist** geblieben, **ist** geworden.",
          },
        ],
      },
      {
        heading: "6. „als“ = …dığında / …ken (geçmişte bir kez)",
        blocks: [
          {
            kind: "text",
            body:
              "Türkçede „On yaşındayken…“, „Almanya'ya geldiğimde…“ deriz. Almancada geçmişte **bir kez** olan bir olay ya da **tek bir dönem** için **als** kullanılır.\nals bir yan cümle bağlacıdır: **çekimli fiil yan cümlenin en sonuna gider**. Yan cümle önde olursa, ana cümle **fiille** başlar.",
          },
          {
            kind: "compare",
            caption: "Cümlenin kuruluşu",
            rows: [
              { tr: "[Almanya'ya geldiğimde,] [tek kelime Almanca bilmiyordum.]", de: "[Als ich nach Deutschland **kam**,] [**konnte** ich kein Wort Deutsch.]", note: "kam sonda, konnte başta" },
              { tr: "[On yaşındayken] [İstanbul'a taşındık.]", de: "[Als ich zehn Jahre alt **war**,] [**zogen** wir nach Istanbul.]" },
            ],
          },
          {
            kind: "table",
            caption: "als mı, wenn mi?",
            head: ["Durum", "als", "wenn"],
            rows: [
              ["Geçmişte bir kez / tek bir dönem", "✓ **Als** ich zehn war, …", "✗"],
              ["Geçmişte her seferinde (tekrar eden)", "✗", "✓ **Wenn** wir Oma besuchten, …"],
              ["Şimdi veya gelecekte", "✗", "✓ **Wenn** ich Zeit habe, …"],
            ],
          },
          {
            kind: "tip",
            body: "**Als Kind** (fiilsiz) = „çocukken“: Als Kind wollte ich Lehrer werden. Burada als bağlaç değil, „…olarak / …iken“ anlamında.",
          },
          {
            kind: "warn",
            body: "En sık hata: ✗ **Wenn** ich zehn war, … → ✓ **Als** ich zehn war, … (geçmişte bir kez olan durum).",
          },
        ],
      },
      {
        heading: "7. Kelime sırası: fiil hep ikinci sırada",
        blocks: [
          {
            kind: "text",
            body:
              "Türkçede fiil cümlenin sonundadır. Almanca ana cümlede ise **çekimli fiil her zaman 2. sıradadır**. Cümleye bir zaman ifadesiyle (damals, nach der Schule, mit 22 Jahren) ya da bir als-cümlesiyle başlarsan **özne fiilden sonra** gelir.",
          },
          {
            kind: "table",
            head: ["1. sıra", "2. sıra (fiil)", "Devamı"],
            rows: [
              ["Wir", "**lebten**", "damals in einem Dorf."],
              ["Damals", "**lebten**", "wir in einem Dorf."],
              ["Nach der Schule", "**studierte**", "ich Jura."],
              ["Mit 22 Jahren", "**fand**", "ich meine erste Stelle."],
              ["Als ich zehn war,", "**zogen**", "wir nach Istanbul."],
            ],
          },
          {
            kind: "warn",
            body: "✗ Damals wir lebten in einem Dorf. → ✓ Damals **lebten wir** in einem Dorf.",
          },
        ],
      },
      {
        heading: "8. Hayat hikâyesi için hazır kalıplar",
        blocks: [
          {
            kind: "examples",
            items: [
              { de: "Als Kind wollte ich Lehrerin werden.", tr: "Çocukken öğretmen olmak istiyordum.", note: "werden = olmak; meslekte artikel yok" },
              { de: "Am Ende wurde ich Ingenieur.", tr: "Sonunda mühendis oldum.", note: "werden → wurde" },
              { de: "Den Führerschein machte ich mit achtzehn Jahren.", tr: "Ehliyetimi on sekiz yaşında aldım.", note: "mit … Jahren = … yaşında" },
              { de: "Damals gab es kein Internet.", tr: "O zamanlar internet yoktu.", note: "es gibt → es gab" },
              { de: "Die wichtigste Entscheidung war, hierher zu ziehen.", tr: "En önemli karar buraya taşınmaktı.", note: "zu + mastar" },
              { de: "Wenn ich zurückblicke, bereue ich nichts.", tr: "Geriye bakınca hiçbir şeye pişman değilim.", note: "wenn + şimdiki zaman" },
            ],
          },
          {
            kind: "tip",
            body: "Meslekten önce artikel kullanılmaz: Ich wurde **Ingenieur** (✗ ein Ingenieur). Kadınlar için çoğunlukla **-in** eklenir: Lehrer → Lehrer**in**, Arzt → Ärzt**in**.",
          },
        ],
      },
    ],
    exercises: [
      {
        heading: "A. Präteritum hâlini yaz",
        hint: "Parantezdeki fiilin Präteritum hâlini boşluğa yaz.",
        items: [
          { kind: "fill", q: "Damals ___ wir in einem kleinen Dorf. (leben)", answers: ["lebten"], explain: "Düzenli fiil: leb + te + n → wir lebten." },
          { kind: "fill", q: "Mein Vater ___ in einer Fabrik. (arbeiten)", answers: ["arbeitete"], explain: "Kök -t ile bitiyor, araya -e- girer: arbeit-e-te." },
          { kind: "fill", q: "Als ich zehn war, ___ wir nach Istanbul. (ziehen)", answers: ["zogen"], explain: "Düzensiz: ziehen → zog, wir zogen." },
          { kind: "fill", q: "Nach der Schule ___ ich ein Jahr im Ausland. (bleiben)", answers: ["blieb"], explain: "Düzensiz: bleiben → blieb (ich'te ek yok)." },
          { kind: "fill", q: "Als ich nach Deutschland kam, ___ ich kein Wort Deutsch. (können)", answers: ["konnte"], explain: "Modal fiil: können → konnte (noktalar düşer)." },
          { kind: "fill", q: "Damals ___ es bei uns kein Internet. (geben)", answers: ["gab"], explain: "es gibt → es gab." },
          { kind: "fill", q: "Am Anfang ___ alles sehr fremd. (sein)", answers: ["war"], explain: "sein → war." },
          { kind: "fill", q: "Meine erste Stelle ___ ich mit 22 Jahren. (finden)", answers: ["fand"], explain: "Düzensiz: finden → fand." },
        ],
      },
      {
        heading: "B. als mı, wenn mi?",
        items: [
          { kind: "choice", q: "___ ich in die Schweiz kam, kannte ich niemanden.", options: ["Als", "Wenn"], answer: 0, explain: "Geçmişte bir kez olan olay → als." },
          { kind: "choice", q: "___ wir im Sommer bei Oma waren, gingen wir jeden Tag schwimmen.", options: ["Als", "Wenn"], answer: 1, explain: "„Her yaz, her seferinde“ tekrar eden olay → wenn." },
          { kind: "choice", q: "___ ich Zeit habe, lerne ich Deutsch.", options: ["Als", "Wenn"], answer: 1, explain: "Şimdiki zaman → wenn." },
          { kind: "choice", q: "___ ich ein Kind war, wollte ich Arzt werden.", options: ["Als", "Wenn"], answer: 0, explain: "Çocukluk, geçmişte tek bir dönem → als." },
        ],
      },
      {
        heading: "C. Perfekt ↔ Präteritum",
        hint: "Perfekt cümlenin Präteritum karşılığını seç.",
        items: [
          { kind: "choice", q: "Wir sind nach Ankara gezogen.", options: ["Wir ziehten nach Ankara.", "Wir zogen nach Ankara.", "Wir zogten nach Ankara."], answer: 1, explain: "ziehen düzensiz: zog → wir zogen. -te eklenmez." },
          { kind: "choice", q: "Ich habe Jura studiert.", options: ["Ich studierte Jura.", "Ich studiertete Jura.", "Ich studieren Jura."], answer: 0, explain: "studieren düzenli: studier + te." },
          { kind: "choice", q: "Am Ende bin ich Koch geworden.", options: ["Am Ende werdete ich Koch.", "Am Ende wurde ich Koch.", "Am Ende ich wurde Koch."], answer: 1, explain: "werden → wurde; fiil 2. sırada: Am Ende wurde ich…" },
        ],
      },
      {
        heading: "D. Kelimeleri doğru sıraya koy",
        hint: "Kelimeleri doğru sıraya koy ve cümleyi çizginin üstüne yaz.",
        items: [
          { kind: "order", tr: "O zamanlar küçük bir köyde yaşıyorduk.", words: ["Damals", "lebten", "wir", "in einem kleinen Dorf."], explain: "Zaman ifadesi başta → fiil 2. sırada, özne fiilden sonra." },
          { kind: "order", tr: "Okulu bitirdikten sonra hukuk okudum.", words: ["Nach der Schule", "studierte", "ich", "Jura."], explain: "„Nach der Schule“ 1. sırada, fiil 2. sırada." },
          { kind: "order", tr: "Almanya'ya geldiğimde kimseyi tanımıyordum.", words: ["Als", "ich", "nach Deutschland", "kam,", "kannte", "ich", "niemanden."], explain: "als-cümlesinde fiil (kam) sonda; ana cümle fiille (kannte) başlar." },
        ],
      },
      {
        heading: "E. Türkçeden Almancaya",
        hint: "Cümleyi Almanca yaz. Präteritum da Perfekt de doğru kabul edilir.",
        items: [
          {
            kind: "translate",
            tr: "On iki yaşındayken ailemle İzmir'e taşındık.",
            answers: [
              "Als ich zwölf Jahre alt war, zogen wir mit der Familie nach Izmir.",
              "Als ich zwölf Jahre alt war, sind wir mit der Familie nach Izmir gezogen.",
              "Als ich zwölf war, zogen wir mit meiner Familie nach Izmir.",
              "Als ich zwölf Jahre alt war, zogen wir mit meiner Familie nach Izmir.",
            ],
            explain: "als + fiil sonda (war), ana cümle fiille başlar (zogen / sind … gezogen).",
          },
          {
            kind: "translate",
            tr: "O zamanlar babam bir bankada çalışıyordu.",
            answers: [
              "Damals arbeitete mein Vater bei einer Bank.",
              "Damals arbeitete mein Vater in einer Bank.",
              "Damals hat mein Vater bei einer Bank gearbeitet.",
              "Damals hat mein Vater in einer Bank gearbeitet.",
            ],
            explain: "„-iyordu“ → Präteritum (arbeitete); Damals başta olduğu için fiil 2. sırada.",
          },
          {
            kind: "translate",
            tr: "Çocukken doktor olmak istiyordum.",
            answers: ["Als Kind wollte ich Arzt werden.", "Als Kind wollte ich Ärztin werden."],
            explain: "Als Kind = çocukken; wollen → wollte; mesleğin önünde artikel yok.",
          },
        ],
      },
    ],
  },
];
