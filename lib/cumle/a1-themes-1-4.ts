import { card, station, theme, type CumleTheme } from "./types";

const s = (t: number, n: number, emoji: string, title: string, subtitle: string, tip: string, cards: ReturnType<typeof card>[]) =>
  station("A1", t, n, emoji, title, subtitle, tip, cards);

// ── Tema 1: Tanışma ────────────────────────────────────────────────────
const t1 = theme("A1", 1, "Tanışma", [
  s(1, 1, "👋", "Ben kimim?", "heißen · kommen aus · wohnen in",
    "Kendini tanıtırken üç fiil yeter: ich heiße (adım), ich komme aus (…'denim), ich wohne in (…'de oturuyorum). Soru sorarken fiil W-kelimesinden hemen sonra gelir: Wie heißt du?",
    [
      card("Benim adım Sultan. = Ich heiße Sultan. ≈ Mein Name ist Sultan. § „Mein Name ist …“ (Benim adım …) da doğru; günlük konuşmada en çok „Ich heiße …“ kullanılır.", "Benim adım Ali. = Ich heiße Ali. ≈ Mein Name ist Ali. § „Mein Name ist …“ (Benim adım …) da doğru; günlük konuşmada en çok „Ich heiße …“ kullanılır.", "Benim adım Elif. = Ich heiße Elif. ≈ Mein Name ist Elif. § „Mein Name ist …“ (Benim adım …) da doğru; günlük konuşmada en çok „Ich heiße …“ kullanılır."),
      card("Senin adın ne? = Wie heißt du?", "Sizin adınız ne? = Wie heißen Sie?", "Onun adı ne? (erkek) = Wie heißt er?"),
      card("Ben Türkiye'denim. = Ich komme aus der Türkei.", "Ben Almanya'danım. = Ich komme aus Deutschland.", "Ben İsviçre'denim. = Ich komme aus der Schweiz."),
      card("Nerelisin? = Woher kommst du?", "Nerelisiniz? = Woher kommen Sie?", "O nereli? (kadın) = Woher kommt sie?"),
      card("Ben İstanbul'da oturuyorum. = Ich wohne in Istanbul.", "Ben Berlin'de oturuyorum. = Ich wohne in Berlin.", "Ben Zürih'te oturuyorum. = Ich wohne in Zürich."),
      card("Nerede oturuyorsun? = Wo wohnst du?", "Nerede oturuyorsunuz? = Wo wohnen Sie?", "O nerede oturuyor? (erkek) = Wo wohnt er?"),
      card("Ben öğrenciyim. = Ich bin Student. ≈ Ich bin Studentin.", "Ben öğretmenim. = Ich bin Lehrer. ≈ Ich bin Lehrerin.", "Ben doktorum. = Ich bin Arzt. ≈ Ich bin Ärztin."),
      card("Memnun oldum. = Freut mich.", "Tanıştığımıza memnun oldum. (resmî) = Schön, Sie kennenzulernen. ≈ Freut mich, Sie kennenzulernen. § İkisi de aynı anlamda ve doğru.", "Ben de memnun oldum. = Freut mich auch."),
    ]),
  s(1, 2, "😊", "Selamlaşma ve hâl hatır", "Guten Tag · Wie geht's?",
    "Arkadaşa „du“, tanımadığın kişiye ve resmî ortamda „Sie“ dersin: Wie geht es dir? – Wie geht es Ihnen? Cevapta „Mir geht es …“ kalıbı kullanılır.",
    [
      card("Günaydın! = Guten Morgen!", "İyi günler! = Guten Tag!", "İyi akşamlar! = Guten Abend!"),
      card("Nasılsın? = Wie geht es dir? ≈ Wie geht's?", "Nasılsınız? = Wie geht es Ihnen?", "Bugün nasılsın? = Wie geht es dir heute?"),
      card("İyiyim, teşekkürler. = Mir geht es gut, danke. ≈ Gut, danke.", "Çok iyiyim. = Mir geht es sehr gut.", "Pek iyi değilim. = Mir geht es nicht so gut."),
      card("Teşekkürler, ya sen? = Danke, und dir?", "Teşekkürler, ya siz? = Danke, und Ihnen?", "İyiyim, ya sen? = Gut, und dir?"),
      card("Görüşürüz! = Tschüss! ≈ Bis bald! § „Bis bald!“ (Yakında görüşürüz) da vedalaşırken kullanılır.", "Hoşça kalın! (resmî) = Auf Wiedersehen!", "Yarın görüşürüz! = Bis morgen!"),
      card("Affedersiniz, siz Bay Weber misiniz? = Entschuldigung, sind Sie Herr Weber?", "Affedersiniz, siz Hanım Klein misiniz? = Entschuldigung, sind Sie Frau Klein?", "Pardon, sen Tom musun? = Entschuldigung, bist du Tom?"),
      card("Hayır, ben Bay Weber değilim. = Nein, ich bin nicht Herr Weber.", "Evet, benim. = Ja, das bin ich.", "Hayır, ben Tom değilim. = Nein, ich bin nicht Tom."),
      card("Bu benim arkadaşım Tom. = Das ist mein Freund Tom.", "Bu benim arkadaşım Anna. = Das ist meine Freundin Anna.", "Bu benim öğretmenim. = Das ist mein Lehrer. ≈ Das ist meine Lehrerin."),
    ]),
  s(1, 3, "🗣️", "Diller, meslek, yaş", "sprechen · arbeiten als · Jahre alt",
    "sprechen fiili düzensizdir: ich spreche, du sprichst, er spricht. Yaş için „sein“ kullanılır: Ich bin 30 Jahre alt. Meslek için: Ich arbeite als …",
    [
      card("Ben Türkçe ve biraz Almanca konuşuyorum. = Ich spreche Türkisch und ein bisschen Deutsch.", "Ben İngilizce ve biraz Almanca konuşuyorum. = Ich spreche Englisch und ein bisschen Deutsch.", "Ben Almanca öğreniyorum. = Ich lerne Deutsch."),
      card("Hangi dilleri konuşuyorsun? = Welche Sprachen sprichst du?", "Hangi dilleri konuşuyorsunuz? = Welche Sprachen sprechen Sie?", "O hangi dilleri konuşuyor? (kadın) = Welche Sprachen spricht sie?"),
      card("Almanca konuşuyor musun? = Sprichst du Deutsch?", "İngilizce konuşuyor musunuz? = Sprechen Sie Englisch?", "O Türkçe konuşuyor mu? (erkek) = Spricht er Türkisch?"),
      card("Anlamıyorum. = Ich verstehe das nicht. ≈ Ich verstehe nicht.", "Bunu lütfen tekrar edebilir misiniz? = Können Sie das bitte wiederholen? ≈ Wiederholen Sie das bitte. § „Wiederholen Sie das bitte.“ (Lütfen tekrar edin.) de kibar bir rica ve doğru kabul edilir; ama „-ebilir misiniz“ sorusunun tam karşılığı „Können Sie …?“", "Lütfen daha yavaş konuşun. = Bitte sprechen Sie langsamer."),
      card("„Tisch“ Türkçede ne demek? = Was heißt „Tisch“ auf Türkisch?", "„elma“ Almancada ne demek? = Was heißt „elma“ auf Deutsch?", "„danke“ Türkçede ne demek? = Was heißt „danke“ auf Türkisch?"),
      card("Kaç yaşındasın? = Wie alt bist du?", "Kaç yaşındasınız? = Wie alt sind Sie?", "Ben 30 yaşındayım. = Ich bin 30 Jahre alt."),
      card("Ne iş yapıyorsun? = Was machst du beruflich? ≈ Was bist du von Beruf? § „… von Beruf?“ (Mesleğin ne?) aynı soruyu sorar ve doğru kabul edilir.", "Ne iş yapıyorsunuz? = Was machen Sie beruflich? ≈ Was sind Sie von Beruf? § „… von Beruf?“ (Mesleğin ne?) aynı soruyu sorar ve doğru kabul edilir.", "Ben mühendis olarak çalışıyorum. = Ich arbeite als Ingenieur. ≈ Ich arbeite als Ingenieurin."),
      card("Evli misin? = Bist du verheiratet?", "Evet, evliyim. = Ja, ich bin verheiratet.", "Hayır, bekârım. = Nein, ich bin ledig."),
    ]),
]);

// ── Tema 2: Kişisel bilgiler ve sorular ────────────────────────────────
const t2 = theme("A1", 2, "Kişisel bilgiler ve sorular", [
  s(2, 1, "📋", "Form doldurmak", "Adresse · Telefonnummer · buchstabieren",
    "Resmî yerlerde hep „Sie“ ve „Ihr / Ihre“ kullanılır: Wie ist Ihre Adresse? Kendinden bahsederken „mein / meine“: Meine Adresse ist …",
    [
      card("Telefon numaran ne? = Wie ist deine Telefonnummer?", "Telefon numaranız ne? = Wie ist Ihre Telefonnummer?", "E-posta adresin ne? = Wie ist deine E-Mail-Adresse?"),
      card("Adresiniz ne? = Wie ist Ihre Adresse?", "Adresin ne? = Wie ist deine Adresse?", "Posta kodunuz ne? = Wie ist Ihre Postleitzahl?"),
      card("Ben Goethestraße 5 numarada oturuyorum. = Ich wohne in der Goethestraße 5.", "Ben Bahnhofstraße 12 numarada oturuyorum. = Ich wohne in der Bahnhofstraße 12.", "Ben Schillerstraße 8 numarada oturuyorum. = Ich wohne in der Schillerstraße 8."),
      card("Soyadınız ne? = Wie ist Ihr Nachname?", "Soyadın ne? = Wie ist dein Nachname?", "Benim soyadım Weber. = Mein Nachname ist Weber."),
      card("Adınızı heceleyebilir misiniz? = Können Sie Ihren Namen bitte buchstabieren? ≈ Buchstabieren Sie bitte Ihren Namen. § „Buchstabieren Sie bitte …“ (Lütfen heceleyin) de kibar bir rica ve doğru kabul edilir; ama „-ebilir misiniz“in tam karşılığı „Können Sie …?“", "Bunu heceleyebilir misiniz? = Können Sie das bitte buchstabieren? ≈ Buchstabieren Sie das bitte. § „Buchstabieren Sie das bitte.“ (Lütfen heceleyin) de kibar bir rica ve doğru kabul edilir; ama „-ebilir misiniz“in tam karşılığı „Können Sie …?“", "Soyadımı heceliyorum. = Ich buchstabiere meinen Nachnamen."),
      card("Nerede doğdunuz? = Wo sind Sie geboren?", "Ben Ankara'da doğdum. = Ich bin in Ankara geboren.", "Sen nerede doğdun? = Wo bist du geboren?"),
      card("Doğum günün ne zaman? = Wann hast du Geburtstag?", "Doğum gününüz ne zaman? = Wann haben Sie Geburtstag?", "Benim doğum günüm mayısta. = Ich habe im Mai Geburtstag."),
      card("Lütfen burayı imzalayın. = Unterschreiben Sie bitte hier.", "Lütfen bu formu doldurun. = Füllen Sie bitte dieses Formular aus.", "Bir kalemim yok. = Ich habe keinen Kugelschreiber."),
    ]),
  s(2, 2, "❓", "Soru sormak", "Wer? Was? Wo? Wann? · Evet/hayır soruları",
    "W-sorularında fiil 2. sırada: Wo arbeitest du? Evet/hayır sorularında fiil en başta: Arbeitest du hier?",
    [
      card("Bu kim? = Wer ist das?", "Bu ne? = Was ist das?", "O kadın kim? = Wer ist die Frau?"),
      card("Nerede çalışıyorsun? = Wo arbeitest du?", "Nerede çalışıyorsunuz? = Wo arbeiten Sie?", "Anna nerede çalışıyor? = Wo arbeitet Anna?"),
      card("Burada mı çalışıyorsun? = Arbeitest du hier?", "Burada mı oturuyorsunuz? = Wohnen Sie hier?", "Peter burada mı? = Ist Peter hier?"),
      card("Kurs ne zaman başlıyor? = Wann beginnt der Kurs?", "Film ne zaman başlıyor? = Wann beginnt der Film?", "Ders ne zaman bitiyor? = Wann endet der Unterricht?"),
      card("Ne yapıyorsun? = Was machst du?", "Bugün ne yapıyorsunuz? = Was machen Sie heute?", "Hafta sonu ne yapıyorsun? = Was machst du am Wochenende?"),
      card("Bu nasıl söyleniyor? = Wie sagt man das?", "Bu nasıl yazılıyor? = Wie schreibt man das?", "Bu Almancada nasıl söyleniyor? = Wie sagt man das auf Deutsch?"),
      card("Neden gelmiyorsun? = Warum kommst du nicht?", "Neden yorgunsun? = Warum bist du müde?", "Neden Almanca öğreniyorsun? = Warum lernst du Deutsch?"),
      card("Kaç kardeşin var? = Wie viele Geschwister hast du?", "Kaç çocuğunuz var? = Wie viele Kinder haben Sie?", "Sınıfta kaç kişi var? = Wie viele Personen sind in der Klasse?"),
    ]),
  s(2, 3, "🚫", "nicht ve kein", "olumsuz cümle",
    "İsimden önce „kein / keine“: Ich habe kein Auto. Fiil, sıfat ve diğerleri için „nicht“: Ich komme nicht. Das ist nicht teuer.",
    [
      card("Arabam yok. = Ich habe kein Auto.", "Bisikletim yok. = Ich habe kein Fahrrad.", "Zamanım yok. = Ich habe keine Zeit."),
      card("Ben yorgun değilim. = Ich bin nicht müde.", "Ben hasta değilim. = Ich bin nicht krank.", "Bu pahalı değil. = Das ist nicht teuer."),
      card("Bugün gelmiyorum. = Ich komme heute nicht.", "Yarın çalışmıyorum. = Ich arbeite morgen nicht.", "Bunu bilmiyorum. = Ich weiß das nicht."),
      card("Bu bir köpek değil. = Das ist kein Hund.", "Bu bir kalem değil. = Das ist kein Stift.", "Bu bir lamba değil. = Das ist keine Lampe."),
      card("Kardeşim yok. = Ich habe keine Geschwister.", "Çocuğum yok. = Ich habe keine Kinder.", "Evcil hayvanım yok. = Ich habe kein Haustier."),
      card("Kahve içmiyorum. = Ich trinke keinen Kaffee.", "Et yemiyorum. = Ich esse kein Fleisch.", "Süt içmiyorum. = Ich trinke keine Milch."),
      card("Ben Almanya'da oturmuyorum. = Ich wohne nicht in Deutschland.", "O burada çalışmıyor. = Er arbeitet nicht hier.", "Biz Berlin'den değiliz. = Wir kommen nicht aus Berlin."),
      card("Hayır, teşekkürler. = Nein, danke.", "Hayır, ben öğretmen değilim. = Nein, ich bin kein Lehrer. ≈ Nein, ich bin keine Lehrerin.", "Hayır, bu benim çantam değil. = Nein, das ist nicht meine Tasche."),
    ]),
]);

// ── Tema 3: Aile ───────────────────────────────────────────────────────
const t3 = theme("A1", 3, "Aile ve arkadaşlar", [
  s(3, 1, "👨‍👩‍👧", "Ailem", "mein · meine · haben",
    "Erkek ve nötr isimlerde „mein“, dişil ve çoğulda „meine“: mein Bruder, mein Kind, meine Schwester, meine Eltern.",
    [
      card("Bu benim annem. = Das ist meine Mutter.", "Bu benim babam. = Das ist mein Vater.", "Bunlar benim ebeveynlerim. = Das sind meine Eltern."),
      card("Benim bir erkek kardeşim var. = Ich habe einen Bruder.", "Benim bir kız kardeşim var. = Ich habe eine Schwester.", "Benim iki erkek kardeşim var. = Ich habe zwei Brüder."),
      card("Kız kardeşim 20 yaşında. = Meine Schwester ist 20 Jahre alt.", "Erkek kardeşim 15 yaşında. = Mein Bruder ist 15 Jahre alt.", "Büyükannem 80 yaşında. = Meine Oma ist 80 Jahre alt. ≈ Meine Großmutter ist 80 Jahre alt. § „Großmutter“ daha resmî, „Oma“ günlük dil; ikisi de doğru."),
      card("Kocam doktor. = Mein Mann ist Arzt.", "Karım öğretmen. = Meine Frau ist Lehrerin.", "Oğlum öğrenci. = Mein Sohn ist Schüler."),
      card("Bir oğlum ve bir kızım var. = Ich habe einen Sohn und eine Tochter.", "İki kızım var. = Ich habe zwei Töchter.", "Üç çocuğum var. = Ich habe drei Kinder."),
      card("Ailem Türkiye'de yaşıyor. = Meine Familie lebt in der Türkei.", "Ebeveynlerim İzmir'de yaşıyor. = Meine Eltern leben in Izmir.", "Kardeşim Almanya'da yaşıyor. = Mein Bruder lebt in Deutschland."),
      card("Dedem emekli. = Mein Opa ist Rentner. ≈ Mein Großvater ist Rentner. § „Großvater“ daha resmî, „Opa“ günlük dil; ikisi de doğru.", "Annem ev hanımı. = Meine Mutter ist Hausfrau.", "Babam mühendis. = Mein Vater ist Ingenieur."),
      card("Ailem büyük. = Meine Familie ist groß.", "Ailem küçük. = Meine Familie ist klein.", "Ailemi çok seviyorum. = Ich liebe meine Familie sehr."),
    ]),
  s(3, 2, "🧑‍🤝‍🧑", "Senin ailen, onun ailesi", "dein · sein · ihr · unser",
    "Sahiplik: ich → mein, du → dein, er → sein, sie → ihr, wir → unser, Sie → Ihr. Dişil ve çoğulda sonuna -e gelir: deine Mutter, seine Kinder.",
    [
      card("Annen nerede? = Wo ist deine Mutter?", "Baban nerede? = Wo ist dein Vater?", "Çocukların nerede? = Wo sind deine Kinder?"),
      card("Bu onun kız kardeşi. (erkeğin) = Das ist seine Schwester.", "Bu onun erkek kardeşi. (kadının) = Das ist ihr Bruder.", "Bu onun kızı. (erkeğin) = Das ist seine Tochter."),
      card("Kardeşin var mı? = Hast du Geschwister?", "Çocuğunuz var mı? = Haben Sie Kinder?", "Onun çocuğu var mı? (kadın) = Hat sie Kinder?"),
      card("Bizim evimiz küçük. = Unser Haus ist klein.", "Bizim dairemiz büyük. = Unsere Wohnung ist groß.", "Bizim öğretmenimiz çok iyi. = Unser Lehrer ist sehr gut. ≈ Unsere Lehrerin ist sehr gut."),
      card("Kocanız ne iş yapıyor? = Was macht Ihr Mann beruflich?", "Karın ne iş yapıyor? = Was macht deine Frau beruflich?", "Kardeşin ne iş yapıyor? = Was macht dein Bruder beruflich?"),
      card("Onun adı Mehmet. = Sein Name ist Mehmet. ≈ Er heißt Mehmet. § „Er heißt …“ günlük dilde daha sık kullanılır; ikisi de doğru.", "Onun adı Ayşe. = Ihr Name ist Ayşe. ≈ Sie heißt Ayşe. § „Sie heißt …“ günlük dilde daha sık kullanılır; ikisi de doğru.", "Onların adı Tom ve Lisa. = Sie heißen Tom und Lisa."),
      card("Ebeveynlerin nerede yaşıyor? = Wo leben deine Eltern?", "Kardeşleriniz nerede yaşıyor? = Wo leben Ihre Geschwister?", "Onun ailesi nerede yaşıyor? (erkek) = Wo lebt seine Familie?"),
      card("Bu senin çantan mı? = Ist das deine Tasche?", "Bu sizin arabanız mı? = Ist das Ihr Auto?", "Bu onun telefonu mu? (kadın) = Ist das ihr Handy?"),
    ]),
  s(3, 3, "💬", "Birini anlatmak", "sıfatlar · çoğul · sehr",
    "Sıfat „sein“ fiilinden sonra çekimsiz kalır: Mein Bruder ist groß. Çoğul özne ile fiil de çoğul: Meine Eltern sind nett.",
    [
      card("Erkek kardeşim uzun boylu. = Mein Bruder ist groß.", "Kız kardeşim kısa boylu. = Meine Schwester ist klein.", "Babam çok uzun boylu. = Mein Vater ist sehr groß."),
      card("Ebeveynlerim çok iyi kalpli. = Meine Eltern sind sehr nett.", "Arkadaşlarım çok komik. = Meine Freunde sind sehr lustig.", "Çocuklarım çok tatlı. = Meine Kinder sind sehr süß."),
      card("Onun saçları sarı. (kadının) = Sie hat blonde Haare.", "Onun saçları siyah. (erkeğin) = Er hat schwarze Haare.", "Onun gözleri mavi. (kadının) = Sie hat blaue Augen."),
      card("Kızım çok akıllı. = Meine Tochter ist sehr klug.", "Oğlum biraz utangaç. = Mein Sohn ist ein bisschen schüchtern.", "Annem çok sabırlı. = Meine Mutter ist sehr geduldig."),
      card("En iyi arkadaşımın adı Can. = Mein bester Freund heißt Can.", "En iyi arkadaşımın adı Lena. = Meine beste Freundin heißt Lena.", "Arkadaşım İsviçre'de yaşıyor. = Mein Freund lebt in der Schweiz."),
      card("Kardeşim futbol oynuyor. = Mein Bruder spielt Fußball.", "Kız kardeşim gitar çalıyor. = Meine Schwester spielt Gitarre.", "Babam çok kitap okuyor. = Mein Vater liest viel."),
      card("Biz her pazar birlikte yemek yiyoruz. = Wir essen jeden Sonntag zusammen.", "Ailemi sık sık arıyorum. = Ich rufe meine Familie oft an.", "Büyükannemi her hafta ziyaret ediyorum. = Ich besuche meine Oma jede Woche."),
      card("O çok yaşlı değil. = Er ist nicht sehr alt.", "Onlar çok genç. = Sie sind sehr jung.", "O benden büyük. (erkek) = Er ist älter als ich."),
    ]),
]);

// ── Tema 4: Yeme-içme ──────────────────────────────────────────────────
const t4 = theme("A1", 4, "Yeme-içme ve market", [
  s(4, 1, "☕", "Kafede sipariş", "möchten · nehmen · einen/eine/ein",
    "Sipariş verirken: Ich möchte … / Ich nehme … Erkek isimler Akkusativ'de „einen“ olur: einen Kaffee, eine Cola, ein Wasser.",
    [
      card("Bir kahve istiyorum, lütfen. = Ich möchte einen Kaffee, bitte. ≈ Einen Kaffee, bitte.", "Bir çay istiyorum, lütfen. = Ich möchte einen Tee, bitte. ≈ Einen Tee, bitte.", "Bir su istiyorum, lütfen. = Ich möchte ein Wasser, bitte. ≈ Ein Wasser, bitte."),
      card("Ben bir parça pasta alıyorum. = Ich nehme ein Stück Kuchen.", "Ben bir sandviç alıyorum. = Ich nehme ein Sandwich.", "Ben bir kola alıyorum. = Ich nehme eine Cola."),
      card("Ne içmek istersin? = Was möchtest du trinken?", "Ne yemek istersiniz? = Was möchten Sie essen?", "Ne almak istersiniz? = Was nehmen Sie?"),
      card("Menüyü alabilir miyim? = Kann ich bitte die Speisekarte haben? ≈ Die Speisekarte, bitte.", "Bir peçete alabilir miyim? = Kann ich bitte eine Serviette haben?", "Biraz daha su alabilir miyim? = Kann ich bitte noch ein Wasser haben?"),
      card("Sütlü mü, sütsüz mü? = Mit oder ohne Milch?", "Şekerli lütfen. = Mit Zucker, bitte.", "Şekersiz lütfen. = Ohne Zucker, bitte."),
      card("Hesap lütfen. = Die Rechnung, bitte. ≈ Ich möchte bitte bezahlen. § „Ich möchte bitte bezahlen.“ (Ödemek istiyorum) da hesabı istemenin kibar yolu.", "Ödemek istiyoruz. = Wir möchten bitte bezahlen. ≈ Wir möchten zahlen.", "Ayrı ayrı ödüyoruz. = Wir zahlen getrennt. ≈ Getrennt, bitte."),
      card("Ne kadar? = Wie viel macht das? ≈ Was macht das?", "Toplam ne kadar? = Was macht das zusammen?", "Bu yedi euro. = Das macht sieben Euro."),
      card("Çok lezzetli! = Das ist sehr lecker! ≈ Sehr lecker!", "Afiyet olsun! = Guten Appetit!", "Kahve çok sıcak. = Der Kaffee ist sehr heiß."),
    ]),
  s(4, 2, "🛒", "Markette", "brauchen · kosten · haben Sie …?",
    "Fiyat sorarken: Wie viel kostet …? (tekil) – Wie viel kosten …? (çoğul). „brauchen“ ve „kaufen“ Akkusativ ister: Ich brauche einen Liter Milch.",
    [
      card("Elmalar ne kadar? = Wie viel kosten die Äpfel?", "Ekmek ne kadar? = Wie viel kostet das Brot?", "Peynir ne kadar? = Wie viel kostet der Käse?"),
      card("Bir kilo domates istiyorum. = Ich möchte ein Kilo Tomaten.", "Yarım kilo peynir istiyorum. = Ich möchte ein halbes Kilo Käse.", "Altı yumurta istiyorum. = Ich möchte sechs Eier."),
      card("Süte ihtiyacım var. = Ich brauche Milch.", "Bir litre süte ihtiyacım var. = Ich brauche einen Liter Milch.", "Ekmeğe ihtiyacımız var. = Wir brauchen Brot."),
      card("Pirinciniz var mı? = Haben Sie Reis?", "Taze balığınız var mı? = Haben Sie frischen Fisch?", "Türk kahveniz var mı? = Haben Sie türkischen Kaffee?"),
      card("Un nerede? = Wo ist das Mehl? ≈ Wo finde ich Mehl? § „Wo finde ich …?“ (… nerede bulabilirim?) markette çok kullanılır ve doğru kabul edilir.", "Sebzeler nerede? = Wo ist das Gemüse? ≈ Wo finde ich das Gemüse? § „Wo finde ich …?“ (… nerede bulabilirim?) markette çok kullanılır ve doğru kabul edilir.", "İçecekler nerede? = Wo sind die Getränke? ≈ Wo finde ich die Getränke? § „Wo finde ich …?“ (… nerede bulabilirim?) markette çok kullanılır ve doğru kabul edilir."),
      card("Başka bir şey? = Noch etwas? ≈ Sonst noch etwas? § İkisi de aynı anlamda ve doğru.", "Hayır, hepsi bu kadar. = Nein, das ist alles.", "Evet, iki elma daha. = Ja, noch zwei Äpfel, bitte."),
      card("Bir poşet alabilir miyim? = Kann ich eine Tüte haben?", "Poşete ihtiyacım yok. = Ich brauche keine Tüte.", "Fişi alabilir miyim? = Kann ich den Kassenbon haben?"),
      card("Bu çok pahalı. = Das ist sehr teuer.", "Bu ucuz. = Das ist billig. ≈ Das ist günstig. § „günstig“ (uygun fiyatlı) daha kibar bir kelime; ikisi de doğru.", "Muzlar bugün indirimde. = Die Bananen sind heute im Angebot."),
    ]),
  s(4, 3, "🍽️", "Sevdiğim yemekler", "gern · lieber · mögen",
    "„gern“ sevdiğini gösterir: Ich esse gern Pizza. Daha çok sevdiğin: lieber. „mögen“: ich mag, du magst, er mag.",
    [
      card("Pizzayı severim. = Ich esse gern Pizza.", "Makarnayı severim. = Ich esse gern Nudeln.", "Balığı severim. = Ich esse gern Fisch."),
      card("Çayı kahveden daha çok severim. = Ich trinke lieber Tee als Kaffee.", "Suyu koladan daha çok severim. = Ich trinke lieber Wasser als Cola.", "Pirinci patatesten daha çok severim. = Ich esse lieber Reis als Kartoffeln."),
      card("Balık sevmiyorum. = Ich mag keinen Fisch.", "Peynir sevmiyorum. = Ich mag keinen Käse.", "Sebze sevmiyorum. = Ich mag kein Gemüse."),
      card("Ne yemeyi seversin? = Was isst du gern?", "Ne içmeyi seversiniz? = Was trinken Sie gern?", "En sevdiğin yemek ne? = Was ist dein Lieblingsessen?"),
      card("En sevdiğim yemek mantı. = Mein Lieblingsessen ist Manti.", "En sevdiğim içecek çay. = Mein Lieblingsgetränk ist Tee.", "En sevdiğim meyve çilek. = Mein Lieblingsobst sind Erdbeeren."),
      card("Kahvaltıda ekmek ve peynir yerim. = Zum Frühstück esse ich Brot und Käse.", "Öğlen genelde salata yerim. = Mittags esse ich meistens Salat.", "Akşam sıcak yemek yeriz. = Abends essen wir warm."),
      card("Ben vejetaryenim. = Ich bin Vegetarier. ≈ Ich bin Vegetarierin.", "Domuz eti yemiyorum. = Ich esse kein Schweinefleisch.", "Kuruyemişe alerjim var. = Ich bin allergisch gegen Nüsse."),
      card("Acıktım. = Ich habe Hunger.", "Susadım. = Ich habe Durst.", "Doydum, teşekkürler. = Ich bin satt, danke."),
    ]),
]);

export const A1_THEMES_1_4: CumleTheme[] = [t1, t2, t3, t4];
