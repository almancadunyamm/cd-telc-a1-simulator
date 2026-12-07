import { card, station, theme, type CumleTheme } from "./types";

const s = (t: number, n: number, emoji: string, title: string, subtitle: string, tip: string, cards: ReturnType<typeof card>[]) =>
  station("A1", t, n, emoji, title, subtitle, tip, cards);

// ── Tema 5: Günlük hayat ───────────────────────────────────────────────
const t5 = theme("A1", 5, "Günlük hayat ve saat", [
  s(5, 1, "🕐", "Saat kaç?", "Wie spät ist es? · um … Uhr · halb",
    "„halb acht“ = yedi buçuk (sekize yarım var!). Bir şeyin saatini söylerken „um“: um 8 Uhr. „Viertel nach / vor“: çeyrek geçiyor / var.",
    [
      card("Saat kaç? = Wie spät ist es? ≈ Wie viel Uhr ist es? § İkisi de aynı soru ve doğru.", "Affedersiniz, saat kaç? = Entschuldigung, wie spät ist es?", "Şu an saat kaç? = Wie spät ist es jetzt?"),
      card("Saat sekiz. = Es ist acht Uhr.", "Saat on. = Es ist zehn Uhr.", "Saat tam on iki. = Es ist genau zwölf Uhr."),
      card("Saat yedi buçuk. = Es ist halb acht.", "Saat dokuz buçuk. = Es ist halb zehn.", "Saat iki buçuk. = Es ist halb drei."),
      card("Saat üçü çeyrek geçiyor. = Es ist Viertel nach drei.", "Saat beşe çeyrek var. = Es ist Viertel vor fünf.", "Saat sekizi on geçiyor. = Es ist zehn nach acht."),
      card("Kurs saat dokuzda başlıyor. = Der Kurs beginnt um neun Uhr.", "Film saat sekizde başlıyor. = Der Film beginnt um acht Uhr.", "Toplantı saat onda başlıyor. = Die Besprechung beginnt um zehn Uhr."),
      card("Ne zaman çalışıyorsun? = Wann arbeitest du?", "Saat kaçta geliyorsun? = Um wie viel Uhr kommst du?", "Tren saat kaçta kalkıyor? = Wann fährt der Zug ab?"),
      card("Sabah yedide kalkarım. = Ich stehe um sieben Uhr auf.", "Akşam onda yatarım. = Ich gehe um zehn Uhr ins Bett.", "Öğlen birde yemek yerim. = Ich esse um ein Uhr zu Mittag."),
      card("Geç kaldım! = Ich bin spät dran! ≈ Ich komme zu spät! § „Ich komme zu spät!“ (Geç kalıyorum) da doğru kabul edilir.", "Acelem var. = Ich habe es eilig.", "Zamanında geldim. = Ich bin pünktlich."),
    ]),
  s(5, 2, "🔄", "Ayrılabilen fiiller", "aufstehen · einkaufen · anrufen",
    "Ayrılabilen fiillerde ön ek cümlenin sonuna gider: aufstehen → Ich stehe um 7 Uhr auf. einkaufen → Wir kaufen am Samstag ein.",
    [
      card("Sabah erken kalkıyorum. = Ich stehe früh auf.", "Hafta sonu geç kalkıyorum. = Am Wochenende stehe ich spät auf.", "Sen saat kaçta kalkıyorsun? = Wann stehst du auf?"),
      card("Cumartesi alışveriş yapıyoruz. = Wir kaufen am Samstag ein.", "Bugün alışveriş yapıyorum. = Ich kaufe heute ein.", "O her gün alışveriş yapıyor. (kadın) = Sie kauft jeden Tag ein."),
      card("Seni akşam arıyorum. = Ich rufe dich am Abend an. ≈ Ich rufe dich heute Abend an. § „heute Abend“ = bu akşam; ikisi de doğru kabul edilir.", "Annemi arıyorum. = Ich rufe meine Mutter an.", "Beni yarın arar mısın? = Rufst du mich morgen an?"),
      card("Akşam televizyon izliyorum. = Am Abend sehe ich fern. ≈ Abends sehe ich fern. § „abends“ = akşamları; ikisi de doğru.", "Çocuklar çok televizyon izliyor. = Die Kinder sehen viel fern.", "Bugün televizyon izlemiyorum. = Ich sehe heute nicht fern."),
      card("Odayı topluyorum. = Ich räume das Zimmer auf.", "Mutfağı topluyoruz. = Wir räumen die Küche auf.", "Sen odanı topluyor musun? = Räumst du dein Zimmer auf?"),
      card("Tren saat 8'de kalkıyor. = Der Zug fährt um 8 Uhr ab.", "Otobüs birazdan kalkıyor. = Der Bus fährt gleich ab.", "Uçak saat kaçta kalkıyor? = Wann fliegt das Flugzeug ab?"),
      card("Kapıyı açıyorum. = Ich mache die Tür auf.", "Pencereyi kapatıyor musun? = Machst du das Fenster zu?", "Işığı açar mısınız? = Machen Sie bitte das Licht an?"),
      card("Seni partiye davet ediyorum. = Ich lade dich zur Party ein.", "Arkadaşlarımı yemeğe davet ediyorum. = Ich lade meine Freunde zum Essen ein.", "Bizi davet ediyor musun? = Lädst du uns ein?"),
    ]),
  s(5, 3, "📅", "Günler ve randevular", "am Montag · von … bis · Zeit haben",
    "Günlerden önce „am“: am Montag, am Wochenende. Aylardan önce „im“: im Mai. Zaman aralığı: von 9 bis 17 Uhr.",
    [
      card("Pazartesi çalışıyorum. = Am Montag arbeite ich. ≈ Ich arbeite am Montag.", "Salı kursa gidiyorum. = Am Dienstag gehe ich zum Kurs.", "Cuma yüzmeye gidiyorum. = Am Freitag gehe ich schwimmen."),
      card("Cumartesi vaktin var mı? = Hast du am Samstag Zeit?", "Yarın vaktiniz var mı? = Haben Sie morgen Zeit?", "Bu akşam vaktin var mı? = Hast du heute Abend Zeit?"),
      card("Evet, vaktim var. = Ja, ich habe Zeit.", "Maalesef vaktim yok. = Leider habe ich keine Zeit.", "Pazar günü vaktim var. = Am Sonntag habe ich Zeit."),
      card("Dokuzdan beşe kadar çalışıyorum. = Ich arbeite von neun bis fünf Uhr.", "Kurs on ikiye kadar sürüyor. = Der Kurs dauert bis zwölf Uhr.", "Dükkân sekizden altıya kadar açık. = Das Geschäft ist von acht bis sechs Uhr geöffnet."),
      card("Ne zaman buluşalım? = Wann treffen wir uns?", "Nerede buluşalım? = Wo treffen wir uns?", "Saat üçte buluşalım mı? = Treffen wir uns um drei Uhr?"),
      card("Hafta sonu ne yapıyorsun? = Was machst du am Wochenende?", "Hafta sonu ailemi ziyaret ediyorum. = Am Wochenende besuche ich meine Familie.", "Hafta sonu evde kalıyorum. = Am Wochenende bleibe ich zu Hause."),
      card("Temmuzda tatile gidiyorum. = Im Juli fahre ich in den Urlaub.", "Doğum günüm martta. = Mein Geburtstag ist im März. ≈ Ich habe im März Geburtstag. § İki yapı da doğru ve çok kullanılır.", "Kışın çok soğuk. = Im Winter ist es sehr kalt."),
      card("Bugün günlerden ne? = Welcher Tag ist heute?", "Bugün çarşamba. = Heute ist Mittwoch.", "Yarın perşembe. = Morgen ist Donnerstag."),
    ]),
]);

// ── Tema 6: Boş zaman ──────────────────────────────────────────────────
const t6 = theme("A1", 6, "Boş zaman ve hobiler", [
  s(6, 1, "⚽", "Hobilerim", "gern · spielen · Freizeit",
    "„gern“ fiilden sonra gelir: Ich schwimme gern. Spor ve müzik aletleri için „spielen“: Ich spiele Fußball / Gitarre.",
    [
      card("Boş zamanında ne yaparsın? = Was machst du in deiner Freizeit?", "Boş zamanınızda ne yaparsınız? = Was machen Sie in Ihrer Freizeit?", "Hobilerin neler? = Was sind deine Hobbys?"),
      card("Futbol oynamayı severim. = Ich spiele gern Fußball.", "Tenis oynamayı severim. = Ich spiele gern Tennis.", "Satranç oynamayı severim. = Ich spiele gern Schach."),
      card("Yüzmeyi severim. = Ich schwimme gern.", "Yemek yapmayı severim. = Ich koche gern.", "Kitap okumayı severim. = Ich lese gern."),
      card("Gitar çalıyorum. = Ich spiele Gitarre.", "Piyano çalıyor musun? = Spielst du Klavier?", "Kızım keman çalıyor. = Meine Tochter spielt Geige."),
      card("Müzik dinlemeyi severim. = Ich höre gern Musik.", "Hangi müziği seversin? = Welche Musik hörst du gern?", "Pop müzik dinlemeyi severim. = Ich höre gern Popmusik."),
      card("Haftada iki kez spor yapıyorum. = Ich mache zweimal pro Woche Sport.", "Her gün yürüyüş yapıyorum. = Ich gehe jeden Tag spazieren.", "Hafta sonu bisiklete biniyorum. = Am Wochenende fahre ich Fahrrad."),
      card("Dans etmeyi sevmem. = Ich tanze nicht gern.", "Koşmayı sevmem. = Ich laufe nicht gern. ≈ Ich jogge nicht gern. § „joggen“ da (spor için) koşmak demek; doğru kabul edilir.", "Televizyon izlemeyi sevmem. = Ich sehe nicht gern fern."),
      card("Sinemaya gitmeyi çok severim. = Ich gehe sehr gern ins Kino.", "Arkadaşlarımla buluşmayı severim. = Ich treffe gern meine Freunde.", "Fotoğraf çekmeyi severim. = Ich fotografiere gern."),
    ]),
  s(6, 2, "💪", "Yapabilirim, istiyorum", "können · wollen",
    "Modal fiilde ikinci fiil mastar hâlinde sona gider: Ich kann gut schwimmen. Ich will Deutsch lernen. können: ich kann, du kannst, er kann.",
    [
      card("Yüzebiliyor musun? = Kannst du schwimmen?", "Araba kullanabiliyor musun? = Kannst du Auto fahren?", "Kayak yapabiliyor musunuz? = Können Sie Ski fahren?"),
      card("İyi yüzebiliyorum. = Ich kann gut schwimmen.", "Biraz İngilizce konuşabiliyorum. = Ich kann ein bisschen Englisch sprechen.", "İyi yemek yapabiliyorum. = Ich kann gut kochen."),
      card("Maalesef dans edemiyorum. = Leider kann ich nicht tanzen.", "Bisiklete binemiyorum. = Ich kann nicht Fahrrad fahren.", "Bugün gelemiyorum. = Ich kann heute nicht kommen."),
      card("Almanca öğrenmek istiyorum. = Ich will Deutsch lernen.", "Yeni bir iş bulmak istiyorum. = Ich will eine neue Arbeit finden.", "Gelecek yıl Almanya'ya gitmek istiyorum. = Ich will nächstes Jahr nach Deutschland gehen."),
      card("Bu akşam ne yapmak istiyorsun? = Was willst du heute Abend machen?", "Ne izlemek istiyorsun? = Was willst du sehen?", "Nereye gitmek istiyorsunuz? = Wohin wollen Sie gehen?"),
      card("Sinemaya gitmek istiyoruz. = Wir wollen ins Kino gehen.", "Parka gitmek istiyorlar. = Sie wollen in den Park gehen.", "Biz evde kalmak istiyoruz. = Wir wollen zu Hause bleiben."),
      card("Bana yardım edebilir misin? = Kannst du mir helfen?", "Pencereyi açabilir misiniz? = Können Sie das Fenster öffnen?", "Bunu bana gösterebilir misin? = Kannst du mir das zeigen?"),
      card("Burada sigara içebilir miyim? = Kann ich hier rauchen?", "Buraya oturabilir miyim? = Kann ich mich hier hinsetzen? ≈ Ist hier frei? § „Ist hier frei?“ (Burası boş mu?) aynı durumda kullanılan kalıp; doğru kabul edilir.", "Kartla ödeyebilir miyim? = Kann ich mit Karte zahlen?"),
    ]),
  s(6, 3, "🎉", "Davet ve teklif", "Hast du Lust …? · Gehen wir …!",
    "Teklif: Hast du Lust, … ? / Wollen wir …? / Gehen wir …! Kabul: Gern! Gute Idee! Ret: Leider kann ich nicht.",
    [
      card("Sinemaya gitmek ister misin? = Hast du Lust, ins Kino zu gehen? ≈ Hast du Lust auf Kino? § „Hast du Lust auf Kino?“ daha kısa ve günlük; ikisi de doğru.", "Yüzmeye gitmek ister misin? = Hast du Lust, schwimmen zu gehen?", "Kahve içmek ister misin? = Hast du Lust auf einen Kaffee?"),
      card("Bu akşam dışarı çıkalım mı? = Wollen wir heute Abend ausgehen?", "Birlikte yemek yapalım mı? = Wollen wir zusammen kochen?", "Hafta sonu yürüyüş yapalım mı? = Wollen wir am Wochenende wandern?"),
      card("Hadi parka gidelim! = Gehen wir in den Park!", "Hadi pizza yiyelim! = Essen wir Pizza!", "Hadi bir kahve içelim! = Trinken wir einen Kaffee!"),
      card("Memnuniyetle! = Gern! ≈ Sehr gern! § İkisi de doğru.", "İyi fikir! = Gute Idee!", "Harika, ne zaman? = Super, wann?"),
      card("Maalesef gelemiyorum. = Leider kann ich nicht.", "Maalesef vaktim yok. = Leider habe ich keine Zeit.", "Bu akşam olmaz, ama yarın olur. = Heute Abend geht es nicht, aber morgen geht es."),
      card("Doğum günü partime geliyor musun? = Kommst du zu meiner Geburtstagsparty?", "Cumartesi bize geliyor musun? = Kommst du am Samstag zu uns?", "Bizimle geliyor musun? = Kommst du mit?"),
      card("Saat kaçta? = Um wie viel Uhr?", "Nerede? = Wo?", "Ne getireyim? = Was soll ich mitbringen?"),
      card("Davetin için teşekkürler! = Danke für die Einladung!", "Çok güzel bir akşamdı. = Es war ein sehr schöner Abend.", "Gelecek sefere! = Bis zum nächsten Mal!"),
    ]),
]);

// ── Tema 7: Ev ─────────────────────────────────────────────────────────
const t7 = theme("A1", 7, "Ev ve oda", [
  s(7, 1, "🏠", "Evim", "Wohnung · Zimmer · sıfatlar",
    "Evi anlatırken: Meine Wohnung hat drei Zimmer. Die Küche ist klein. Sıfat „sein“den sonra çekimsiz: hell, dunkel, groß, klein, teuer, billig.",
    [
      card("Üç odalı bir dairem var. = Ich habe eine Wohnung mit drei Zimmern.", "İki odalı bir dairem var. = Ich habe eine Wohnung mit zwei Zimmern.", "Bahçeli bir evim var. = Ich habe ein Haus mit Garten."),
      card("Mutfak küçük. = Die Küche ist klein.", "Banyo büyük. = Das Bad ist groß.", "Oturma odası çok aydınlık. = Das Wohnzimmer ist sehr hell."),
      card("Dairem merkezde. = Meine Wohnung liegt im Zentrum.", "Evimiz şehir dışında. = Unser Haus liegt außerhalb der Stadt.", "Dairem ikinci katta. = Meine Wohnung ist im zweiten Stock."),
      card("Kira ne kadar? = Wie hoch ist die Miete? ≈ Wie viel kostet die Miete? § İkisi de aynı soru ve doğru.", "Kira ayda 900 euro. = Die Miete ist 900 Euro im Monat.", "Kira çok yüksek. = Die Miete ist sehr hoch."),
      card("Balkonun var mı? = Hast du einen Balkon?", "Asansör var mı? = Gibt es einen Aufzug?", "Garajınız var mı? = Haben Sie eine Garage?"),
      card("Yeni bir daire arıyorum. = Ich suche eine neue Wohnung.", "Daha büyük bir daire arıyoruz. = Wir suchen eine größere Wohnung.", "Ucuz bir oda arıyorum. = Ich suche ein günstiges Zimmer."),
      card("Daire sessiz ve güzel. = Die Wohnung ist ruhig und schön.", "Sokak çok gürültülü. = Die Straße ist sehr laut.", "Oda biraz karanlık. = Das Zimmer ist ein bisschen dunkel."),
      card("Ben yalnız yaşıyorum. = Ich wohne allein.", "Ailemle yaşıyorum. = Ich wohne mit meiner Familie.", "Ev arkadaşlarımla yaşıyorum. = Ich wohne in einer WG."),
    ]),
  s(7, 2, "🛋️", "Eşyalar", "es gibt · einen / eine / ein · kein",
    "„Es gibt“ Akkusativ ister: Es gibt einen Tisch, eine Lampe, ein Bett. Olumsuz: Es gibt keinen Schrank.",
    [
      card("Odada bir yatak var. = Im Zimmer gibt es ein Bett.", "Odada bir masa var. = Im Zimmer gibt es einen Tisch.", "Odada bir dolap var. = Im Zimmer gibt es einen Schrank."),
      card("Mutfakta bir buzdolabı var. = In der Küche gibt es einen Kühlschrank.", "Mutfakta bir fırın var. = In der Küche gibt es einen Backofen.", "Mutfakta bulaşık makinesi yok. = In der Küche gibt es keine Spülmaschine."),
      card("Oturma odasında büyük bir kanepe var. = Im Wohnzimmer gibt es ein großes Sofa.", "Oturma odasında bir televizyon var. = Im Wohnzimmer gibt es einen Fernseher.", "Oturma odasında halı yok. = Im Wohnzimmer gibt es keinen Teppich."),
      card("Yeni bir lambaya ihtiyacım var. = Ich brauche eine neue Lampe.", "Yeni bir sandalyeye ihtiyacım var. = Ich brauche einen neuen Stuhl.", "Bir rafa ihtiyacımız var. = Wir brauchen ein Regal."),
      card("Masa nasıl? = Wie findest du den Tisch?", "Lamba nasıl? = Wie findest du die Lampe?", "Kanepe nasıl? = Wie findest du das Sofa?"),
      card("Masa çok güzel. = Der Tisch ist sehr schön.", "Sandalye rahat değil. = Der Stuhl ist nicht bequem.", "Dolap çok büyük. = Der Schrank ist zu groß."),
      card("Bu evde internet var mı? = Gibt es in der Wohnung Internet?", "Burada bir çamaşır makinesi var mı? = Gibt es hier eine Waschmaschine?", "Bodrum var mı? = Gibt es einen Keller?"),
      card("Bu eşyalı bir daire. = Das ist eine möblierte Wohnung.", "Daire eşyasız. = Die Wohnung ist nicht möbliert.", "Mobilyalar yeni. = Die Möbel sind neu."),
    ]),
  s(7, 3, "📍", "Nerede duruyor?", "auf dem Tisch · im Schrank · an der Wand",
    "„Nerede?“ sorusunda yer edatlarından sonra Dativ gelir: auf dem Tisch, in der Küche, im (= in dem) Schrank, an der Wand, unter dem Bett.",
    [
      card("Kitap masanın üstünde. = Das Buch liegt auf dem Tisch. ≈ Das Buch ist auf dem Tisch. § „ist“ ile de doğru; Almancada eşyanın durumu için çoğunlukla „liegen / stehen“ kullanılır.", "Telefon masanın üstünde. = Das Handy liegt auf dem Tisch.", "Anahtar masanın üstünde. = Der Schlüssel liegt auf dem Tisch."),
      card("Giysiler dolabın içinde. = Die Kleider sind im Schrank.", "Süt buzdolabının içinde. = Die Milch ist im Kühlschrank.", "Çanta dolabın içinde. = Die Tasche ist im Schrank."),
      card("Resim duvarda asılı. = Das Bild hängt an der Wand.", "Saat duvarda asılı. = Die Uhr hängt an der Wand.", "Takvim duvarda asılı. = Der Kalender hängt an der Wand."),
      card("Kedi yatağın altında. = Die Katze ist unter dem Bett.", "Ayakkabılar yatağın altında. = Die Schuhe sind unter dem Bett.", "Top masanın altında. = Der Ball ist unter dem Tisch."),
      card("Lamba kanepenin yanında. = Die Lampe steht neben dem Sofa.", "Sandalye masanın yanında. = Der Stuhl steht neben dem Tisch.", "Bitki pencerenin yanında. = Die Pflanze steht neben dem Fenster."),
      card("Anahtarım nerede? = Wo ist mein Schlüssel?", "Gözlüğüm nerede? = Wo ist meine Brille?", "Telefonum nerede? = Wo ist mein Handy?"),
      card("Annem mutfakta. = Meine Mutter ist in der Küche.", "Çocuklar bahçede. = Die Kinder sind im Garten.", "Babam oturma odasında. = Mein Vater ist im Wohnzimmer."),
      card("Araba evin önünde. = Das Auto steht vor dem Haus.", "Bisiklet evin arkasında. = Das Fahrrad steht hinter dem Haus.", "Otobüs durağı evin karşısında. = Die Bushaltestelle ist gegenüber dem Haus."),
    ]),
]);

// ── Tema 8: Şehirde ────────────────────────────────────────────────────
const t8 = theme("A1", 8, "Şehirde yön ve ulaşım", [
  s(8, 1, "🏤", "Nerede?", "Wo ist …? · Gibt es hier …?",
    "Yer sorarken: Wo ist die Post? Var mı diye sorarken: Gibt es hier eine Apotheke? Cevapta: Da vorne, gleich hier, nicht weit.",
    [
      card("Postane nerede? = Wo ist die Post?", "Tren istasyonu nerede? = Wo ist der Bahnhof?", "Hastane nerede? = Wo ist das Krankenhaus?"),
      card("Burada bir eczane var mı? = Gibt es hier eine Apotheke?", "Burada bir süpermarket var mı? = Gibt es hier einen Supermarkt?", "Yakınlarda bir banka var mı? = Gibt es hier in der Nähe eine Bank?"),
      card("Affedersiniz, belediye nerede? = Entschuldigung, wo ist das Rathaus?", "Affedersiniz, müze nerede? = Entschuldigung, wo ist das Museum?", "Affedersiniz, tuvalet nerede? = Entschuldigung, wo ist die Toilette?"),
      card("Şurada, önde. = Da vorne.", "Hemen burada. = Gleich hier.", "Uzak değil. = Das ist nicht weit."),
      card("Ne kadar uzak? = Wie weit ist das?", "Yürüyerek beş dakika. = Fünf Minuten zu Fuß.", "Arabayla on dakika. = Zehn Minuten mit dem Auto."),
      card("Postane bankanın yanında. = Die Post ist neben der Bank.", "Eczane süpermarketin karşısında. = Die Apotheke ist gegenüber dem Supermarkt.", "Durak okulun önünde. = Die Haltestelle ist vor der Schule."),
      card("Maalesef bilmiyorum. = Das weiß ich leider nicht. ≈ Leider weiß ich das nicht.", "Ben de burada yabancıyım. = Ich bin auch fremd hier.", "Başka birine sorun. = Fragen Sie bitte jemand anderen."),
      card("Teşekkürler, çok naziksiniz. = Danke, sehr nett.", "Yardımınız için teşekkürler. = Vielen Dank für Ihre Hilfe.", "Rica ederim. = Bitte schön. ≈ Gern geschehen. § „Gern geschehen.“ da rica ederim demek; doğru kabul edilir."),
    ]),
  s(8, 2, "🧭", "Yol tarifi", "Gehen Sie … · links · rechts · geradeaus",
    "„Sie“ ile emir: fiil başta, sonra Sie: Gehen Sie geradeaus! „du“ ile emir: Geh geradeaus! Sıra sayıları: die erste, die zweite Straße.",
    [
      card("Düz gidin. = Gehen Sie geradeaus.", "Sola dönün. = Gehen Sie nach links.", "Sağa dönün. = Gehen Sie nach rechts."),
      card("İkinci sokaktan sağa dönün. = Nehmen Sie die zweite Straße rechts.", "Birinci sokaktan sola dönün. = Nehmen Sie die erste Straße links.", "Üçüncü sokaktan sağa dönün. = Nehmen Sie die dritte Straße rechts."),
      card("Trafik ışıklarına kadar gidin. = Gehen Sie bis zur Ampel.", "Köprüye kadar gidin. = Gehen Sie bis zur Brücke.", "Kiliseye kadar gidin. = Gehen Sie bis zur Kirche."),
      card("Sonra köşeden sola dönün. = Dann gehen Sie an der Ecke links.", "Sonra kavşaktan sağa dönün. = Dann gehen Sie an der Kreuzung rechts.", "Sonra caddeyi geçin. = Dann gehen Sie über die Straße."),
      card("Düz git! = Geh geradeaus!", "Sola dön! = Geh nach links!", "Burada dur! = Bleib hier stehen! ≈ Halt hier! § „Halt!“ daha kısa ve sert; doğru kabul edilir."),
      card("Banka sağ tarafta. = Die Bank ist auf der rechten Seite.", "Müze sol tarafta. = Das Museum ist auf der linken Seite.", "Otel köşede. = Das Hotel ist an der Ecke."),
      card("Bana haritada gösterebilir misiniz? = Können Sie mir das auf dem Stadtplan zeigen?", "Bana yolu gösterebilir misiniz? = Können Sie mir den Weg zeigen?", "Bunu bana yazabilir misiniz? = Können Sie mir das aufschreiben?"),
      card("Kayboldum. = Ich habe mich verlaufen.", "Yolu bulamıyorum. = Ich finde den Weg nicht.", "Doğru yolda mıyım? = Bin ich hier richtig?"),
    ]),
  s(8, 3, "🚌", "Ulaşım", "mit dem Bus · Wie komme ich …? · Fahrkarte",
    "Taşıtla: mit dem Bus, mit der U-Bahn, mit dem Zug, mit dem Fahrrad, ama yürüyerek: zu Fuß. Bir yere nasıl gidilir: Wie komme ich zum Bahnhof / zur Post?",
    [
      card("İşe otobüsle gidiyorum. = Ich fahre mit dem Bus zur Arbeit.", "İşe trenle gidiyorum. = Ich fahre mit dem Zug zur Arbeit.", "Kursa bisikletle gidiyorum. = Ich fahre mit dem Fahrrad zum Kurs."),
      card("Okula yürüyerek gidiyorum. = Ich gehe zu Fuß zur Schule.", "Ben hep yürüyorum. = Ich gehe immer zu Fuß.", "Biz arabayla gidiyoruz. = Wir fahren mit dem Auto."),
      card("İstasyona nasıl giderim? = Wie komme ich zum Bahnhof?", "Postaneye nasıl giderim? = Wie komme ich zur Post?", "Havalimanına nasıl giderim? = Wie komme ich zum Flughafen?"),
      card("Üç numaralı otobüse binin. = Nehmen Sie den Bus Nummer drei. ≈ Nehmen Sie die Linie drei. § „die Linie drei“ = üç numaralı hat; o da doğru.", "Metroya binin. = Nehmen Sie die U-Bahn.", "Tramvaya binin. = Nehmen Sie die Straßenbahn."),
      card("Bern'e bir bilet, lütfen. = Eine Fahrkarte nach Bern, bitte.", "Münih'e gidiş-dönüş bir bilet, lütfen. = Einmal München hin und zurück, bitte.", "Bir günlük bilet, lütfen. = Eine Tageskarte, bitte."),
      card("Bilet ne kadar? = Wie viel kostet die Fahrkarte?", "Bileti nereden alabilirim? = Wo kann ich eine Fahrkarte kaufen?", "Bilet otomatı nerede? = Wo ist der Fahrkartenautomat?"),
      card("Nerede inmem gerekiyor? = Wo muss ich aussteigen?", "Aktarma yapmam gerekiyor mu? = Muss ich umsteigen?", "Bir sonraki durakta iniyorum. = Ich steige an der nächsten Haltestelle aus."),
      card("Otobüs geç kaldı. = Der Bus hat Verspätung.", "Tren iptal edildi. = Der Zug fällt aus.", "Bir sonraki tren ne zaman geliyor? = Wann kommt der nächste Zug?"),
    ]),
]);

export const A1_THEMES_5_8: CumleTheme[] = [t5, t6, t7, t8];
