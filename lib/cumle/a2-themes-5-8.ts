import { card, station, theme, type CumleTheme } from "./types";

const s = (t: number, n: number, emoji: string, title: string, subtitle: string, tip: string, cards: ReturnType<typeof card>[]) =>
  station("A2", t, n, emoji, title, subtitle, tip, cards);

// ── Tema 5: Günlük rutin ───────────────────────────────────────────────
const t5 = theme("A2", 5, "Günlük rutin ve dönüşlü fiiller", [
  s(5, 1, "🪥", "Sabah rutinim", "sich waschen · sich anziehen · mich / mir",
    "Dönüşlü fiillerde zamir özneye göre değişir: ich wasche mich, du wäschst dich, er wäscht sich. Ayrıca bir nesne varsa zamir Dativ olur: Ich putze mir die Zähne.",
    [
      card("Sabah önce duş alıyorum, sonra giyiniyorum. = Morgens dusche ich zuerst, dann ziehe ich mich an.", "Sabah önce yıkanıyorum, sonra kahvaltı yapıyorum. = Morgens wasche ich mich zuerst, dann frühstücke ich.", "Sabah önce kahve içiyorum, sonra giyiniyorum. = Morgens trinke ich zuerst einen Kaffee, dann ziehe ich mich an."),
      card("Dişlerimi fırçalıyorum. = Ich putze mir die Zähne.", "Saçlarımı tarıyorum. = Ich kämme mir die Haare.", "Ellerimi yıkıyorum. = Ich wasche mir die Hände."),
      card("Acele et, geç kalıyoruz! = Beeil dich, wir kommen zu spät!", "Acele edin, tren kalkıyor! = Beeilen Sie sich, der Zug fährt ab!", "Acele etmeliyim. = Ich muss mich beeilen."),
      card("Çocuklar kendileri giyiniyor. = Die Kinder ziehen sich selbst an.", "Kızım tek başına giyinemiyor. = Meine Tochter kann sich noch nicht allein anziehen.", "Oğlum yavaş giyiniyor. = Mein Sohn zieht sich langsam an."),
      card("Akşam kanepede dinleniyorum. = Abends ruhe ich mich auf dem Sofa aus.", "Hafta sonu iyice dinleniyorum. = Am Wochenende erhole ich mich gut.", "İşten sonra biraz uzanıyorum. = Nach der Arbeit lege ich mich ein bisschen hin."),
      card("Bugün kendimi çok yorgun hissediyorum. = Heute fühle ich mich sehr müde.", "Kendini iyi hissediyor musun? = Fühlst du dich gut?", "Yeni şehirde kendimizi iyi hissediyoruz. = Wir fühlen uns in der neuen Stadt wohl."),
      card("Bu sabah geç uyandım ve acele etmek zorunda kaldım. = Heute Morgen bin ich spät aufgewacht und musste mich beeilen.", "Duş aldım ve hızlıca giyindim. = Ich habe geduscht und mich schnell angezogen.", "Kahvaltı yapmadan evden çıktım. = Ich bin ohne Frühstück aus dem Haus gegangen."),
      card("Her sabah aynı şeyi yapıyorum. = Jeden Morgen mache ich das Gleiche.", "Hafta içi her gün erken kalkıyorum. = Unter der Woche stehe ich jeden Tag früh auf.", "Hafta sonu sabahları rahat kahvaltı yapıyoruz. = Am Wochenende frühstücken wir morgens gemütlich."),
    ]),
  s(5, 2, "🤝", "Buluşmak ve ilgilenmek", "sich treffen · sich interessieren für · sich freuen auf/über",
    "Edatlı dönüşlü fiiller: sich interessieren für, sich freuen auf (gelecek) / über (olmuş), sich ärgern über, sich erinnern an, sich kümmern um. Soru: Wofür? Worauf? Worüber?",
    [
      card("Cumartesi arkadaşlarımla buluşuyorum. = Am Samstag treffe ich mich mit meinen Freunden.", "Yarın meslektaşlarımla buluşuyorum. = Morgen treffe ich mich mit meinen Kollegen.", "Bu akşam kız kardeşimle buluşuyorum. = Heute Abend treffe ich mich mit meiner Schwester."),
      card("Nerede buluşuyoruz? = Wo treffen wir uns?", "Saat kaçta buluşuyoruz? = Um wie viel Uhr treffen wir uns?", "İstasyonun önünde buluşalım. = Treffen wir uns vor dem Bahnhof."),
      card("Fotoğrafçılıkla ilgileniyorum. = Ich interessiere mich für Fotografie.", "Tarihle çok ilgileniyorum. = Ich interessiere mich sehr für Geschichte.", "Neyle ilgileniyorsun? = Wofür interessierst du dich?"),
      card("Tatili dört gözle bekliyorum. = Ich freue mich auf den Urlaub.", "Hafta sonunu dört gözle bekliyoruz. = Wir freuen uns auf das Wochenende.", "Neyi dört gözle bekliyorsun? = Worauf freust du dich?"),
      card("Hediyene çok sevindim. = Ich habe mich sehr über dein Geschenk gefreut.", "Mesajına çok sevindim. = Ich habe mich sehr über deine Nachricht gefreut.", "Ziyaretinize çok sevindik. = Wir haben uns sehr über Ihren Besuch gefreut."),
      card("Gürültüye çok kızıyorum. = Ich ärgere mich sehr über den Lärm.", "Gecikmelere kızıyorum. = Ich ärgere mich über die Verspätungen.", "Buna kızma! = Ärgere dich nicht darüber!"),
      card("Tatilimizi hâlâ hatırlıyorum. = Ich erinnere mich noch gut an unseren Urlaub.", "İlk iş günümü hatırlıyor musun? = Erinnerst du dich an deinen ersten Arbeitstag?", "Onun adını hatırlamıyorum. = Ich erinnere mich nicht an seinen Namen."),
      card("Akşamları çocuklarla ilgileniyorum. = Abends kümmere ich mich um die Kinder.", "Hafta sonu bahçeyle ilgileniyorum. = Am Wochenende kümmere ich mich um den Garten.", "Biletlerle kim ilgileniyor? = Wer kümmert sich um die Tickets?"),
    ]),
  s(5, 3, "🗓️", "Zaman ve sıralama", "bevor · nachdem · während · zuerst, danach",
    "Sıralama için: zuerst, dann, danach, zum Schluss. Zaman bağlaçları yan cümle kurar: Bevor ich zur Arbeit gehe, trinke ich Kaffee. Während ich koche, höre ich Musik.",
    [
      card("İşe gitmeden önce kahve içiyorum. = Bevor ich zur Arbeit gehe, trinke ich einen Kaffee.", "Uyumadan önce kitap okuyorum. = Bevor ich schlafe, lese ich ein Buch.", "Evden çıkmadan önce pencereleri kapatıyorum. = Bevor ich aus dem Haus gehe, mache ich die Fenster zu."),
      card("Yemek yaparken müzik dinliyorum. = Während ich koche, höre ich Musik.", "Trende otururken e-postalarımı okuyorum. = Während ich im Zug sitze, lese ich meine E-Mails.", "Çocuklar uyurken ben çalışıyorum. = Während die Kinder schlafen, arbeite ich."),
      card("Önce alışveriş yapıyorum, sonra yemek pişiriyorum. = Zuerst kaufe ich ein, dann koche ich.", "Önce ödevlerimi yapıyorum, sonra dışarı çıkıyorum. = Zuerst mache ich meine Hausaufgaben, danach gehe ich raus.", "Önce temizlik yapıyoruz, en son çay içiyoruz. = Zuerst putzen wir, zum Schluss trinken wir Tee."),
      card("Ne kadar zamandır bekliyorsun? = Wie lange wartest du schon?", "Yarım saattir bekliyorum. = Ich warte schon seit einer halben Stunde.", "Yolculuk ne kadar sürüyor? = Wie lange dauert die Fahrt?"),
      card("Haftada iki kez spor yapıyorum. = Ich mache zweimal pro Woche Sport.", "Ayda bir ailemi ziyaret ediyorum. = Einmal im Monat besuche ich meine Familie.", "Neredeyse her gün yürüyüşe çıkıyorum. = Ich gehe fast jeden Tag spazieren."),
      card("Genellikle saat yedide akşam yemeği yiyoruz. = Normalerweise essen wir um sieben Uhr zu Abend.", "Bazen dışarıda yemek yiyoruz. = Manchmal essen wir auswärts.", "Nadiren televizyon izliyorum. = Ich sehe selten fern."),
      card("Ödevini bitirdiğinde dışarı çıkabilirsin. = Wenn du deine Hausaufgaben fertig hast, darfst du rausgehen.", "Eve geldiğimde önce dinleniyorum. = Wenn ich nach Hause komme, ruhe ich mich zuerst aus.", "Hava güzel olduğunda bisikletle işe gidiyorum. = Wenn das Wetter schön ist, fahre ich mit dem Fahrrad zur Arbeit."),
      card("Hafta içi çok az boş zamanım var. = Unter der Woche habe ich sehr wenig Freizeit.", "Hafta sonu genellikle uzun uyuyorum. = Am Wochenende schlafe ich meistens lange.", "Pazar günü ailecek kahvaltı yapıyoruz. = Am Sonntag frühstücken wir mit der ganzen Familie."),
    ]),
]);

// ── Tema 6: Alışveriş ve karşılaştırma ─────────────────────────────────
const t6 = theme("A2", 6, "Alışveriş ve karşılaştırma", [
  s(6, 1, "⚖️", "Daha … / en …", "Komparativ · Superlativ · als · wie",
    "Karşılaştırma: -er + als: Die Jacke ist teurer als der Mantel. Eşitlik: so … wie. En: am -sten: am billigsten. Düzensizler: gut – besser – am besten, viel – mehr – am meisten, gern – lieber – am liebsten.",
    [
      card("Bu ceket diğerinden daha pahalı. = Diese Jacke ist teurer als die andere.", "Bu telefon diğerinden daha ucuz. = Dieses Handy ist billiger als das andere.", "Bu masa diğerinden daha büyük. = Dieser Tisch ist größer als der andere."),
      card("Mavi pantolon siyahı kadar güzel. = Die blaue Hose ist so schön wie die schwarze.", "Bu kahve evdeki kadar iyi değil. = Dieser Kaffee ist nicht so gut wie zu Hause.", "Kız kardeşim benim kadar uzun. = Meine Schwester ist so groß wie ich."),
      card("Bu en ucuz model. = Das ist das billigste Modell.", "Bu en iyi restoran. = Das ist das beste Restaurant.", "Bu en güzel elbise. = Das ist das schönste Kleid."),
      card("Kırmızı olan en çok hoşuma gidiyor. = Die rote gefällt mir am besten.", "En çok çay içmeyi severim. = Am liebsten trinke ich Tee.", "En çok kim kazanıyor? = Wer verdient am meisten?"),
      card("Trenle gitmek arabayla gitmekten daha hızlı. = Mit dem Zug ist man schneller als mit dem Auto.", "Bisikletle gitmek otobüsten daha ucuz. = Mit dem Fahrrad ist es billiger als mit dem Bus.", "Uçakla gitmek en hızlısı. = Mit dem Flugzeug ist es am schnellsten."),
      card("Kahveyi çaydan daha çok severim. = Ich trinke lieber Kaffee als Tee.", "Kışı yazdan daha çok severim. = Ich mag den Winter lieber als den Sommer.", "Evde yemek yemeyi dışarıdan daha çok severim. = Ich esse lieber zu Hause als im Restaurant."),
      card("Bu daire eskisinden daha büyük ama daha pahalı. = Diese Wohnung ist größer als die alte, aber auch teurer.", "Yeni işim eskisinden daha ilginç. = Meine neue Arbeit ist interessanter als die alte.", "Bu yıl kış geçen yıldan daha soğuk. = Dieses Jahr ist der Winter kälter als letztes Jahr."),
      card("İsviçre'de her şey Türkiye'den daha pahalı. = In der Schweiz ist alles teurer als in der Türkei.", "Burada hava Türkiye'deki kadar sıcak değil. = Hier ist es nicht so warm wie in der Türkei.", "Büyük şehirlerde hayat daha stresli. = In großen Städten ist das Leben stressiger."),
    ]),
  s(6, 2, "🛍️", "Hangisi? Bu mu, şu mu?", "welcher · dieser · der/die/das + sıfat -e",
    "Belirli artikelden sonra sıfat çoğunlukla -e/-en alır: der blaue Pullover, die schwarze Jacke, das weiße Hemd; Akkusativ erkek: den blauen Pullover; çoğul: die neuen Schuhe.",
    [
      card("Hangi kazak hoşuna gidiyor? = Welcher Pullover gefällt dir?", "Hangi ceket hoşuna gidiyor? = Welche Jacke gefällt dir?", "Hangi elbise hoşuna gidiyor? = Welches Kleid gefällt dir?"),
      card("Mavi kazak hoşuma gidiyor. = Der blaue Pullover gefällt mir.", "Siyah ceket hoşuma gidiyor. = Die schwarze Jacke gefällt mir.", "Beyaz elbise hoşuma gidiyor. = Das weiße Kleid gefällt mir."),
      card("Mavi kazağı alıyorum. = Ich nehme den blauen Pullover.", "Siyah ceketi alıyorum. = Ich nehme die schwarze Jacke.", "Beyaz gömleği alıyorum. = Ich nehme das weiße Hemd."),
      card("Yeni ayakkabıları nasıl buluyorsun? = Wie findest du die neuen Schuhe?", "Yeni ayakkabılar çok rahat. = Die neuen Schuhe sind sehr bequem.", "Kırmızı ayakkabıları denemek istiyorum. = Ich möchte die roten Schuhe anprobieren."),
      card("Bu mu, yoksa şu mu? = Dieser hier oder der da? ≈ Diese hier oder die da? ≈ Dieses hier oder das da? § Eşya erkek (der), dişil (die) ya da nötr (das) olmasına göre değişir.", "Bu ceket şundan daha güzel. = Diese Jacke ist schöner als die da.", "Bu ayakkabılar bana tam oluyor. = Diese Schuhe passen mir genau."),
      card("Pencerenin yanındaki gri kanepeyi istiyorum. = Ich möchte das graue Sofa neben dem Fenster.", "Rafın üstündeki küçük lambayı istiyorum. = Ich möchte die kleine Lampe auf dem Regal.", "Vitrindeki kahverengi çantayı görebilir miyim? = Kann ich die braune Tasche im Schaufenster sehen?"),
      card("Uzun kollu bir gömlek arıyorum. = Ich suche ein Hemd mit langen Ärmeln.", "Ceplerin olduğu bir mont arıyorum. = Ich suche eine Jacke mit Taschen.", "Kapüşonlu bir ceket arıyorum. = Ich suche eine Jacke mit Kapuze."),
      card("Eski telefonumu satıyorum. = Ich verkaufe mein altes Handy.", "Yeni bilgisayarım çok hızlı. = Mein neuer Computer ist sehr schnell.", "Kırmızı arabamı çok seviyorum. = Ich liebe mein rotes Auto."),
    ]),
  s(6, 3, "📦", "Online alışveriş ve şikâyet", "bestellen · zurückschicken · ein … -er/-e/-es",
    "Belirsiz artikelden sonra sıfat: ein neuer Laptop, eine neue Jacke, ein neues Handy; Akkusativ erkek: einen neuen Laptop. Şikâyet: Leider ist … kaputt. Ich möchte … zurückschicken.",
    [
      card("İnternetten yeni bir dizüstü bilgisayar sipariş ettim. = Ich habe online einen neuen Laptop bestellt.", "İnternetten yeni bir ceket sipariş ettim. = Ich habe online eine neue Jacke bestellt.", "İnternetten yeni bir telefon sipariş ettim. = Ich habe online ein neues Handy bestellt."),
      card("Paket hâlâ gelmedi. = Das Paket ist noch nicht angekommen.", "Sipariş üç gündür yolda. = Die Bestellung ist seit drei Tagen unterwegs.", "Paket bugün gelmeli. = Das Paket soll heute ankommen."),
      card("Maalesef ekran bozuk. = Leider ist der Bildschirm kaputt.", "Maalesef ceket çok küçük. = Leider ist die Jacke zu klein.", "Maalesef yanlış renk geldi. = Leider habe ich die falsche Farbe bekommen."),
      card("Ürünü geri göndermek istiyorum. = Ich möchte den Artikel zurückschicken.", "Ayakkabıları değiştirmek istiyorum. = Ich möchte die Schuhe umtauschen.", "Paramı geri istiyorum. = Ich möchte mein Geld zurück."),
      card("Garantisi var mı? = Gibt es eine Garantie?", "Garanti iki yıl. = Die Garantie ist zwei Jahre.", "Kargo ücretsiz mi? = Ist der Versand kostenlos?"),
      card("Faturayı e-postayla alabilir miyim? = Kann ich die Rechnung per E-Mail bekommen?", "Faturayla ödemek istiyorum. = Ich möchte auf Rechnung bezahlen.", "Ödemeyi yaptım ama sipariş onaylanmadı. = Ich habe bezahlt, aber die Bestellung ist nicht bestätigt."),
      card("Daha iyi bir teklif buldum. = Ich habe ein besseres Angebot gefunden.", "İnternette her şey daha ucuz. = Im Internet ist alles billiger.", "Mağazada alışveriş yapmayı daha çok severim. = Ich kaufe lieber im Geschäft ein."),
      card("Kısa bir cevabınızı bekliyorum. = Ich freue mich auf eine kurze Antwort.", "Lütfen bana yeni bir ürün gönderin. = Bitte schicken Sie mir einen neuen Artikel.", "Bu durumdan hiç memnun değilim. = Ich bin mit dieser Situation gar nicht zufrieden."),
    ]),
]);

// ── Tema 7: Restoran ve davetler ───────────────────────────────────────
const t7 = theme("A2", 7, "Restoran ve davetler", [
  s(7, 1, "🍽️", "Restoranda", "Ich hätte gern … · Könnten Sie …? · sıfat sonları",
    "Kibar sipariş: Ich hätte gern … / Ich würde gern … nehmen. Sıfatlı isim: ein kaltes Wasser, einen großen Salat, eine heiße Suppe.",
    [
      card("Dört kişilik bir masa ayırtmak istiyorum. = Ich möchte einen Tisch für vier Personen reservieren.", "Cumartesi akşamı için iki kişilik bir masa istiyorum. = Ich hätte gern einen Tisch für zwei Personen am Samstagabend.", "Saat sekiz için bir masa ayırtabilir miyim? = Kann ich einen Tisch für acht Uhr reservieren?"),
      card("Büyük bir salata almak isterdim. = Ich hätte gern einen großen Salat. ≈ Ich möchte einen großen Salat. § „Ich möchte …“ (… istiyorum) da doğru; „Ich hätte gern …“ (… isterdim) biraz daha kibar.", "Sıcak bir çorba almak isterdim. = Ich hätte gern eine heiße Suppe. ≈ Ich möchte eine heiße Suppe. § „Ich möchte …“ (… istiyorum) da doğru; „Ich hätte gern …“ (… isterdim) biraz daha kibar.", "Soğuk bir su almak isterdim. = Ich hätte gern ein kaltes Wasser. ≈ Ich möchte ein kaltes Wasser. § „Ich möchte …“ (… istiyorum) da doğru; „Ich hätte gern …“ (… isterdim) biraz daha kibar."),
      card("Ne tavsiye edersiniz? = Was empfehlen Sie? ≈ Was können Sie empfehlen? § „Was können Sie empfehlen?“ (Ne tavsiye edebilirsiniz?) da çok kullanılır ve doğru kabul edilir.", "Bugünün yemeği ne? = Was ist das Tagesgericht?", "Vejetaryen yemekleriniz var mı? = Haben Sie vegetarische Gerichte?"),
      card("Bana biraz daha ekmek getirebilir misiniz? = Könnten Sie mir noch etwas Brot bringen?", "Bana bir çatal getirebilir misiniz? = Könnten Sie mir bitte eine Gabel bringen?", "Pencereyi kapatabilir misiniz? = Könnten Sie bitte das Fenster schließen?"),
      card("Et tam pişmemiş. = Das Fleisch ist nicht durch.", "Çorba soğuk. = Die Suppe ist kalt.", "Bunu sipariş etmedim. = Das habe ich nicht bestellt."),
      card("Yemek çok lezzetliydi, teşekkürler. = Das Essen war sehr lecker, danke.", "Her şey çok güzeldi. = Es hat alles sehr gut geschmeckt.", "Tatlı biraz fazla şekerliydi. = Der Nachtisch war ein bisschen zu süß."),
      card("Hesabı alabilir miyiz? = Können wir bitte die Rechnung haben? ≈ Können wir bitte bezahlen? ≈ Die Rechnung, bitte. § „Können wir bitte bezahlen?“ (Ödeyebilir miyiz?) ve „Die Rechnung, bitte.“ (Hesap lütfen) da hesabı istemenin doğru yolları.", "Hepsi birlikte mi, ayrı mı? = Zusammen oder getrennt?", "Yirmi beş olsun, üstü kalsın. = Fünfundzwanzig, stimmt so."),
      card("Bu akşam seni yemeğe davet ediyorum. = Heute Abend lade ich dich zum Essen ein.", "Bu sefer ben ödüyorum. = Diesmal bezahle ich.", "Bir dahaki sefere sen ödersin. = Nächstes Mal bezahlst du."),
    ]),
  s(7, 2, "🎂", "Davet ve kutlama", "einladen · zu + Dativ · zum Geburtstag",
    "„zu“ Dativ alır: zum (zu dem) Geburtstag, zur (zu der) Hochzeit. Dilek: Herzlichen Glückwunsch zum Geburtstag! Alles Gute! Davet: Ich lade dich zu … ein.",
    [
      card("Seni doğum günü partime davet ediyorum. = Ich lade dich zu meiner Geburtstagsparty ein.", "Sizi düğünümüze davet ediyoruz. = Wir laden Sie zu unserer Hochzeit ein.", "Seni cumartesi akşam yemeğine davet ediyoruz. = Wir laden dich am Samstag zum Abendessen ein."),
      card("Doğum günün kutlu olsun! = Herzlichen Glückwunsch zum Geburtstag! ≈ Alles Gute zum Geburtstag! § „Alles Gute zum Geburtstag!“ da aynı anlamda ve doğru.", "Düğününüz kutlu olsun! = Herzlichen Glückwunsch zur Hochzeit!", "Yeni işin hayırlı olsun! = Herzlichen Glückwunsch zur neuen Stelle!"),
      card("Davetin için çok teşekkürler, seve seve geliyorum. = Vielen Dank für die Einladung, ich komme gern.", "Davetiniz için teşekkürler, maalesef gelemiyorum. = Danke für die Einladung, leider kann ich nicht kommen.", "Belki biraz geç gelirim. = Ich komme vielleicht ein bisschen später."),
      card("Ne getirmemi istersin? = Was soll ich mitbringen?", "Bir salata getirebilirim. = Ich kann einen Salat mitbringen.", "Bir şey getirmene gerek yok. = Du musst nichts mitbringen."),
      card("Parti saat yedide başlıyor. = Die Party fängt um sieben Uhr an.", "Kutlama bahçede olacak. = Die Feier ist im Garten.", "Lütfen cumaya kadar haber ver. = Bitte sag bis Freitag Bescheid."),
      card("Ona ne hediye etsek? = Was schenken wir ihr? ≈ Was schenken wir ihm? § Hediye alan kadınsa „ihr“, erkekse „ihm“.", "Ona bir kitap hediye edelim. = Schenken wir ihr ein Buch. ≈ Schenken wir ihm ein Buch. § Hediye alan kadınsa „ihr“, erkekse „ihm“.", "Hediyeyi birlikte alalım mı? = Kaufen wir das Geschenk zusammen?"),
      card("Bayramda bütün aile bir araya geliyor. = An Feiertagen kommt die ganze Familie zusammen.", "Yılbaşını arkadaşlarla kutluyoruz. = Silvester feiern wir mit Freunden.", "Ramazan Bayramı'nda akrabalarımızı ziyaret ediyoruz. = Am Zuckerfest besuchen wir unsere Verwandten."),
      card("Parti çok güzeldi, çok eğlendik. = Die Party war super, wir hatten viel Spaß. ≈ Die Party ist super gewesen, wir haben viel Spaß gehabt.", "Geç saate kadar dans ettik. = Wir haben bis spät in die Nacht getanzt.", "Çok güzel bir akşam için teşekkürler. = Danke für den schönen Abend."),
    ]),
  s(7, 3, "👩‍🍳", "Yemek yapmak ve tarif", "zuerst · dann · Imperativ · man",
    "Tarif anlatırken „man“ ya da emir kipi: Zuerst schneidet man die Zwiebeln. / Schneide die Zwiebeln! Miktarlar: ein Esslöffel, eine Prise, 200 Gramm.",
    [
      card("Önce soğanları doğruyorsun. = Zuerst schneidet man die Zwiebeln.", "Önce patatesleri soyuyorsun. = Zuerst schält man die Kartoffeln.", "Önce suyu kaynatıyorsun. = Zuerst kocht man das Wasser."),
      card("Sonra eti tavaya koyuyorsun. = Dann gibt man das Fleisch in die Pfanne.", "Sonra sebzeleri tencereye koyuyorsun. = Dann gibt man das Gemüse in den Topf.", "Sonra makarnayı suya atıyorsun. = Dann gibt man die Nudeln ins Wasser."),
      card("On dakika pişir. = Lass es zehn Minuten kochen.", "Yirmi dakika fırında pişir. = Back es zwanzig Minuten im Ofen.", "Arada bir karıştır. = Rühr ab und zu um."),
      card("Biraz tuz ve biber ekle. = Gib ein bisschen Salz und Pfeffer dazu.", "İki yemek kaşığı yağ ekle. = Gib zwei Esslöffel Öl dazu.", "Bir tutam şeker ekle. = Gib eine Prise Zucker dazu."),
      card("Bu yemek için neye ihtiyacım var? = Was brauche ich für dieses Gericht?", "İki yüz gram una ihtiyacın var. = Du brauchst zweihundert Gramm Mehl.", "Üç yumurtaya ve biraz süte ihtiyacın var. = Du brauchst drei Eier und etwas Milch."),
      card("Mercimek çorbası nasıl yapılır? = Wie macht man Linsensuppe?", "Bunun tarifini bana verebilir misin? = Kannst du mir das Rezept geben?", "Bunu annemden öğrendim. = Das habe ich von meiner Mutter gelernt."),
      card("Yemek yapmayı çok severim, özellikle Türk yemekleri. = Ich koche sehr gern, besonders türkisches Essen.", "Hafta sonu genellikle ben yemek yaparım. = Am Wochenende koche meistens ich.", "Pek iyi yemek yapamam. = Ich kann nicht so gut kochen."),
      card("Fırın önceden ısıtılmalı. = Man muss den Ofen vorheizen.", "Et çok yumuşak olmalı. = Das Fleisch muss sehr weich sein.", "Yemek sıcak servis edilir. = Man serviert das Essen warm."),
    ]),
]);

// ── Tema 8: Şehir ve resmî işler ───────────────────────────────────────
const t8 = theme("A2", 8, "Şehir, yol ve resmî işler", [
  s(8, 1, "❔", "Dolaylı sorular", "Wissen Sie, wo …? · Können Sie mir sagen, wann …?",
    "Kibar sorularda soru yan cümle olur ve fiil sona gider: Wo ist die Post? → Wissen Sie, wo die Post ist? Evet/hayır sorusu „ob“ ile: Wissen Sie, ob die Post offen ist?",
    [
      card("Postanenin nerede olduğunu biliyor musun? = Weißt du, wo die Post ist?", "İstasyonun nerede olduğunu biliyor musunuz? = Wissen Sie, wo der Bahnhof ist?", "Eczanenin nerede olduğunu biliyor musunuz? = Wissen Sie, wo die Apotheke ist?"),
      card("Bana otobüsün ne zaman kalktığını söyleyebilir misiniz? = Können Sie mir sagen, wann der Bus abfährt?", "Bana müzenin ne zaman açıldığını söyleyebilir misiniz? = Können Sie mir sagen, wann das Museum öffnet?", "Bana dersin ne zaman başladığını söyleyebilir misin? = Kannst du mir sagen, wann der Kurs beginnt?"),
      card("Postanenin bugün açık olup olmadığını biliyor musunuz? = Wissen Sie, ob die Post heute geöffnet ist?", "Bu otobüsün merkeze gidip gitmediğini biliyor musunuz? = Wissen Sie, ob dieser Bus ins Zentrum fährt?", "Burada park etmenin serbest olup olmadığını biliyor musunuz? = Wissen Sie, ob man hier parken darf?"),
      card("Biletin ne kadar olduğunu bilmiyorum. = Ich weiß nicht, wie viel die Fahrkarte kostet.", "Nerede inmem gerektiğini bilmiyorum. = Ich weiß nicht, wo ich aussteigen muss.", "Belediyeye nasıl gidildiğini bilmiyorum. = Ich weiß nicht, wie man zum Rathaus kommt."),
      card("Bana belediyeye nasıl gidebileceğimi söyleyebilir misiniz? = Können Sie mir sagen, wie ich zum Rathaus komme?", "Bana hastaneye nasıl gidebileceğimi söyleyebilir misiniz? = Können Sie mir sagen, wie ich zum Krankenhaus komme?", "Bana en yakın bankanın nerede olduğunu söyleyebilir misiniz? = Können Sie mir sagen, wo die nächste Bank ist?"),
      card("Treni kaçırıp kaçırmadığımı bilmiyorum. = Ich weiß nicht, ob ich den Zug verpasst habe.", "Mağazanın pazar açık olup olmadığını bilmiyorum. = Ich weiß nicht, ob das Geschäft am Sonntag offen hat.", "Onun gelip gelmeyeceğini bilmiyorum. = Ich weiß nicht, ob er kommt."),
      card("Burada nereden bilet alabileceğimi merak ediyorum. = Ich frage mich, wo ich hier eine Fahrkarte kaufen kann.", "Bunun ne kadar süreceğini merak ediyorum. = Ich frage mich, wie lange das dauert.", "Neden bu kadar kalabalık olduğunu merak ediyorum. = Ich frage mich, warum es so voll ist."),
      card("Ne demek istediğinizi anlamadım. = Ich habe nicht verstanden, was Sie meinen.", "Ne dediğini duymadım. = Ich habe nicht gehört, was du gesagt hast.", "Kimin aradığını bilmiyorum. = Ich weiß nicht, wer angerufen hat."),
    ]),
  s(8, 2, "🚉", "Yolculuk ve yön", "wohin + Akk · wo + Dat · über, durch, entlang",
    "Hareket yönü Akkusativ: Ich fahre in die Stadt / ans Meer. Yer Dativ: Ich bin in der Stadt / am Meer. „durch“ (içinden), „über“ (üzerinden), „entlang“ (boyunca).",
    [
      card("Bu otobüs şehir merkezine gidiyor mu? = Fährt dieser Bus in die Stadtmitte?", "Bu tramvay istasyona gidiyor mu? = Fährt diese Straßenbahn zum Bahnhof?", "Bu tren havalimanına gidiyor mu? = Fährt dieser Zug zum Flughafen?"),
      card("Parkın içinden geçin. = Gehen Sie durch den Park.", "Köprünün üzerinden geçin. = Gehen Sie über die Brücke.", "Nehir boyunca yürüyün. = Gehen Sie den Fluss entlang."),
      card("İkinci trafik ışığından sonra sağa dönün. = Biegen Sie nach der zweiten Ampel rechts ab.", "Kiliseden sonra sola dönün. = Biegen Sie nach der Kirche links ab.", "Kavşakta sağa dönün. = Biegen Sie an der Kreuzung rechts ab."),
      card("Zürih'te aktarma yapmanız gerekiyor. = Sie müssen in Zürich umsteigen.", "İki durak sonra inmeniz gerekiyor. = Sie müssen nach zwei Haltestellen aussteigen.", "Hangi durakta inmem gerekiyor? = An welcher Haltestelle muss ich aussteigen?"),
      card("Tren on beş dakika gecikmeli. = Der Zug hat fünfzehn Minuten Verspätung.", "Bağlantı trenimi kaçırdım. = Ich habe meinen Anschluss verpasst.", "Tren bugün başka perondan kalkıyor. = Der Zug fährt heute von einem anderen Gleis ab."),
      card("Arabayı otoparka bıraktım. = Ich habe das Auto im Parkhaus abgestellt.", "Burada park edebilir miyim? = Darf ich hier parken?", "Trafik sıkışıklığı vardı, o yüzden geç kaldım. = Es gab einen Stau, deshalb bin ich zu spät gekommen."),
      card("Merkeze yürüyerek yirmi dakika sürüyor. = Ins Zentrum braucht man zu Fuß zwanzig Minuten.", "İşe trenle yarım saatte gidiyorum. = Zur Arbeit brauche ich mit dem Zug eine halbe Stunde.", "Oraya gitmek ne kadar sürer? = Wie lange braucht man bis dorthin?"),
      card("Aylık bir abonman almak istiyorum. = Ich möchte ein Monatsabonnement kaufen. ≈ Ich möchte eine Monatskarte kaufen. § İsviçre'de „Abonnement“, Almanya'da „Monatskarte“ denir; ikisi de doğru.", "Öğrenciler için indirim var mı? = Gibt es eine Ermäßigung für Studenten?", "Bileti uygulamadan da alabilirsiniz. = Sie können die Fahrkarte auch in der App kaufen."),
    ]),
  s(8, 3, "🏛️", "Resmî işler", "sich anmelden · beantragen · brauchen · um … zu",
    "Amaç bildirmek: um … zu + mastar sonda: Ich gehe zum Amt, um mich anzumelden. Resmî kalıplar: einen Antrag stellen, ein Formular ausfüllen, einen Termin vereinbaren.",
    [
      card("Belediyeye kayıt olmam gerekiyor. = Ich muss mich beim Einwohneramt anmelden.", "Yeni adresimi bildirmem gerekiyor. = Ich muss meine neue Adresse anmelden.", "Taşındıktan sonra iki hafta içinde kayıt olmalısınız. = Nach dem Umzug müssen Sie sich innerhalb von zwei Wochen anmelden."),
      card("Oturma izni için başvurmak istiyorum. = Ich möchte eine Aufenthaltsbewilligung beantragen. ≈ Ich möchte einen Aufenthaltstitel beantragen. § İsviçre'de „Aufenthaltsbewilligung“, Almanya'da „Aufenthaltstitel“ denir; ikisi de doğru.", "Yeni bir pasaport için başvurmak istiyorum. = Ich möchte einen neuen Pass beantragen.", "Çocuk parası için başvurmak istiyorum. = Ich möchte Kindergeld beantragen."),
      card("Hangi belgelere ihtiyacım var? = Welche Unterlagen brauche ich?", "Pasaportunuza ve kira sözleşmenize ihtiyacınız var. = Sie brauchen Ihren Pass und Ihren Mietvertrag.", "Bir vesikalık fotoğrafa da ihtiyacınız var. = Sie brauchen auch ein Passfoto."),
      card("Kaydolmak için belediyeye gidiyorum. = Ich gehe zum Amt, um mich anzumelden.", "Hesap açmak için bankaya gidiyorum. = Ich gehe zur Bank, um ein Konto zu eröffnen.", "Paket göndermek için postaneye gidiyorum. = Ich gehe zur Post, um ein Paket zu schicken."),
      card("Önce bir randevu almanız gerekiyor. = Sie müssen zuerst einen Termin vereinbaren.", "Randevuyu internetten alabilirsiniz. = Den Termin können Sie online vereinbaren.", "Sıra numarası almanız gerekiyor. = Sie müssen eine Nummer ziehen."),
      card("Bu formu doldurmama yardım edebilir misiniz? = Können Sie mir helfen, dieses Formular auszufüllen?", "Buraya ne yazmam gerekiyor? = Was muss ich hier eintragen?", "Formu imzalamayı unutmayın. = Vergessen Sie nicht, das Formular zu unterschreiben."),
      card("Başvurum ne kadar sürer? = Wie lange dauert mein Antrag?", "Belgeleri posta yoluyla alacaksınız. = Sie bekommen die Unterlagen per Post.", "Bunun ücreti ne kadar? = Wie hoch ist die Gebühr? ≈ Was kostet das? § „Was kostet das?“ (Bu ne kadar?) daha basit ve doğru kabul edilir."),
      card("Bir banka hesabı açmak istiyorum. = Ich möchte ein Bankkonto eröffnen.", "Kartımı kaybettim, bloke ettirmek istiyorum. = Ich habe meine Karte verloren und möchte sie sperren lassen.", "Bir havale yapmak istiyorum. = Ich möchte eine Überweisung machen."),
    ]),
]);

export const A2_THEMES_5_8: CumleTheme[] = [t5, t6, t7, t8];
