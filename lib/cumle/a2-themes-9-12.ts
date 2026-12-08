import { card, station, theme, type CumleTheme } from "./types";

const s = (t: number, n: number, emoji: string, title: string, subtitle: string, tip: string, cards: ReturnType<typeof card>[]) =>
  station("A2", t, n, emoji, title, subtitle, tip, cards);

// ── Tema 9: Sağlık ─────────────────────────────────────────────────────
const t9 = theme("A2", 9, "Sağlık ve tavsiyeler", [
  s(9, 1, "🩺", "Şikâyetlerimi anlatıyorum", "seit · sich verletzen · mir ist …",
    "Ne zamandan beri: seit + Dativ (seit drei Tagen, seit einer Woche). Yaralanma: sich verletzen / sich (Dat) etwas brechen: Ich habe mir den Arm gebrochen.",
    [
      card("Üç gündür boğazım ağrıyor. = Ich habe seit drei Tagen Halsschmerzen.", "Bir haftadır öksürüyorum. = Ich habe seit einer Woche Husten.", "Dünden beri ateşim var. = Ich habe seit gestern Fieber."),
      card("Futbolda ayağımı yaraladım. = Ich habe mich beim Fußball am Fuß verletzt.", "Bisikletten düştüm ve kolumu kırdım. = Ich bin vom Fahrrad gefallen und habe mir den Arm gebrochen.", "Mutfakta parmağımı kestim. = Ich habe mich in der Küche in den Finger geschnitten."),
      card("Geceleri iyi uyuyamıyorum. = Ich kann nachts nicht gut schlafen.", "Hiç iştahım yok. = Ich habe überhaupt keinen Appetit.", "Sürekli yorgunum. = Ich bin ständig müde."),
      card("Sabahları başım dönüyor. = Morgens ist mir schwindlig.", "Yemekten sonra midem bulanıyor. = Nach dem Essen ist mir schlecht.", "Bütün gün üşüyorum. = Mir ist den ganzen Tag kalt."),
      card("Sırtım ağrıyor çünkü bütün gün masa başında oturuyorum. = Mein Rücken tut weh, weil ich den ganzen Tag am Schreibtisch sitze.", "Başım ağrıyor çünkü az uyudum. = Ich habe Kopfschmerzen, weil ich wenig geschlafen habe.", "Gözlerim ağrıyor çünkü çok ekrana bakıyorum. = Meine Augen tun weh, weil ich viel auf den Bildschirm schaue."),
      card("Penisiline alerjim var. = Ich bin allergisch gegen Penicillin.", "Çiçek tozlarına alerjim var. = Ich habe eine Pollenallergie.", "Düzenli olarak ilaç kullanıyorum. = Ich nehme regelmäßig Medikamente."),
      card("Doktor bana antibiyotik yazdı. = Der Arzt hat mir ein Antibiotikum verschrieben.", "Doktor bana bir hafta rapor verdi. = Die Ärztin hat mich eine Woche krankgeschrieben.", "Doktor beni bir uzmana sevk etti. = Der Arzt hat mich zu einem Facharzt überwiesen."),
      card("Kendimi şimdiden daha iyi hissediyorum. = Ich fühle mich schon besser.", "Ateşim düştü. = Das Fieber ist gesunken.", "Ağrılar neredeyse geçti. = Die Schmerzen sind fast weg."),
    ]),
  s(9, 2, "💡", "Tavsiye vermek", "sollte · Du solltest … · An deiner Stelle …",
    "Tavsiye için Konjunktiv II: du solltest, Sie sollten + mastar sonda: Du solltest mehr Wasser trinken. Ya da: An deiner Stelle würde ich … / Es wäre gut, wenn …",
    [
      card("Daha çok su içmelisin. = Du solltest mehr Wasser trinken.", "Daha çok uyumalısın. = Du solltest mehr schlafen.", "Daha az kahve içmelisin. = Du solltest weniger Kaffee trinken."),
      card("Doktora gitmelisiniz. = Sie sollten zum Arzt gehen.", "Birkaç gün evde kalmalısınız. = Sie sollten ein paar Tage zu Hause bleiben.", "Sigarayı bırakmalısınız. = Sie sollten mit dem Rauchen aufhören."),
      card("Yerinde olsam hemen doktora giderdim. = An deiner Stelle würde ich sofort zum Arzt gehen.", "Yerinde olsam biraz dinlenirdim. = An deiner Stelle würde ich mich ein bisschen ausruhen.", "Yerinde olsam bu akşam dışarı çıkmazdım. = An deiner Stelle würde ich heute Abend nicht ausgehen."),
      card("Daha çok spor yapsan iyi olur. = Es wäre gut, wenn du mehr Sport machen würdest.", "Erken yatsan iyi olur. = Es wäre gut, wenn du früher ins Bett gehen würdest.", "Daha sağlıklı beslensen iyi olur. = Es wäre gut, wenn du dich gesünder ernähren würdest."),
      card("Ne yapmalıyım? = Was soll ich machen?", "Bana bir tavsiye verebilir misin? = Kannst du mir einen Tipp geben?", "Sen olsan ne yapardın? = Was würdest du an meiner Stelle machen?"),
      card("Ateşin varsa evde kal. = Wenn du Fieber hast, bleib zu Hause.", "Başın ağrıyorsa biraz dışarı çık. = Wenn du Kopfschmerzen hast, geh ein bisschen an die frische Luft.", "Ağrılar geçmezse doktora git. = Wenn die Schmerzen nicht weggehen, geh zum Arzt."),
      card("Bu iyi bir fikir, deneyeceğim. = Das ist eine gute Idee, das probiere ich.", "Bunu zaten denedim ama işe yaramadı. = Das habe ich schon probiert, aber es hat nicht geholfen.", "Tavsiyen için teşekkürler! = Danke für den Tipp!"),
      card("Sağlıklı kalmak için her gün yürüyorum. = Um gesund zu bleiben, gehe ich jeden Tag spazieren.", "Kilo vermek için daha az şeker yiyorum. = Um abzunehmen, esse ich weniger Zucker.", "Stresi azaltmak için yoga yapıyorum. = Um Stress abzubauen, mache ich Yoga."),
    ]),
  s(9, 3, "🏥", "Doktorda ve eczanede", "Wie oft? · vor/nach dem Essen · dürfen nicht",
    "İlaç kullanımı: dreimal täglich, vor dem Essen, nach dem Essen, auf nüchternen Magen. Yasak: Sie dürfen keinen Alkohol trinken.",
    [
      card("Bu ilacı ne sıklıkla almalıyım? = Wie oft muss ich das Medikament nehmen?", "Tabletleri yemekten önce mi sonra mı almalıyım? = Soll ich die Tabletten vor oder nach dem Essen nehmen?", "Ne kadar süre almalıyım? = Wie lange muss ich es nehmen?"),
      card("Günde iki kez bir tablet alın. = Nehmen Sie zweimal täglich eine Tablette.", "Sabah ve akşam yemekten sonra alın. = Nehmen Sie sie morgens und abends nach dem Essen.", "Bu damlaları günde üç kez alın. = Nehmen Sie diese Tropfen dreimal am Tag."),
      card("Bu ilacı alırken alkol içmemelisiniz. = Während Sie das Medikament nehmen, dürfen Sie keinen Alkohol trinken.", "İki hafta spor yapmamalısınız. = Sie dürfen zwei Wochen keinen Sport machen.", "Araba kullanmamalısınız. = Sie dürfen nicht Auto fahren."),
      card("Yan etkileri var mı? = Hat das Medikament Nebenwirkungen?", "Yan etki olarak yorgunluk yapabilir. = Es kann müde machen.", "Prospektüsü dikkatlice okuyun. = Lesen Sie den Beipackzettel genau."),
      card("Baş ağrısına karşı bir şeyiniz var mı? = Haben Sie etwas gegen Kopfschmerzen?", "Öksürüğe karşı bir şurubunuz var mı? = Haben Sie einen Saft gegen Husten?", "Bunun için reçete gerekiyor mu? = Brauche ich dafür ein Rezept?"),
      card("Bir sonraki randevu ne zaman? = Wann ist der nächste Termin?", "İki hafta sonra kontrole gelin. = Kommen Sie in zwei Wochen zur Kontrolle.", "Kan tahlili yaptırmanız gerekiyor. = Sie müssen eine Blutuntersuchung machen lassen."),
      card("Sağlık sigortam var. = Ich bin krankenversichert.", "Sigortam bunu karşılıyor mu? = Bezahlt meine Krankenkasse das?", "Faturayı sigortaya gönderiyorum. = Ich schicke die Rechnung an die Krankenkasse."),
      card("Acilde iki saat beklemek zorunda kaldım. = Ich musste in der Notaufnahme zwei Stunden warten.", "Ambulans çok çabuk geldi. = Der Krankenwagen ist sehr schnell gekommen.", "Bir gece hastanede kalmak zorunda kaldım. = Ich musste eine Nacht im Krankenhaus bleiben."),
    ]),
]);

// ── Tema 10: Seyahat ───────────────────────────────────────────────────
const t10 = theme("A2", 10, "Seyahat ve tatil", [
  s(10, 1, "🏖️", "Tatil anlatmak", "Perfekt · waren · in die Berge / am Meer",
    "Nereye (Akk): ans Meer, in die Berge, aufs Land. Nerede (Dat): am Meer, in den Bergen, auf dem Land. Tatili anlatırken Perfekt ve war/hatte birlikte kullanılır.",
    [
      card("Geçen yaz İtalya'daydık. = Letzten Sommer waren wir in Italien. ≈ Letzten Sommer sind wir in Italien gewesen.", "Geçen kış Avusturya'daydık. = Letzten Winter waren wir in Österreich. ≈ Letzten Winter sind wir in Österreich gewesen.", "Bayramda Türkiye'deydik. = An den Feiertagen waren wir in der Türkei. ≈ An den Feiertagen sind wir in der Türkei gewesen."),
      card("İki hafta deniz kenarındaydık. = Wir waren zwei Wochen am Meer. ≈ Wir sind zwei Wochen am Meer gewesen.", "Bir hafta dağlardaydık. = Wir waren eine Woche in den Bergen. ≈ Wir sind eine Woche in den Bergen gewesen.", "Hafta sonu kırsaldaydık. = Am Wochenende waren wir auf dem Land. ≈ Am Wochenende sind wir auf dem Land gewesen."),
      card("Her gün denizde yüzdük. = Wir sind jeden Tag im Meer geschwommen.", "Çok yürüyüş yaptık. = Wir sind viel gewandert.", "Birçok müze gezdik. = Wir haben viele Museen besichtigt."),
      card("Otel çok güzeldi ama biraz pahalıydı. = Das Hotel war sehr schön, aber ein bisschen teuer. ≈ Das Hotel ist sehr schön gewesen, aber ein bisschen teuer.", "Yemek harikaydı. = Das Essen war fantastisch. ≈ Das Essen ist fantastisch gewesen.", "Hava maalesef pek iyi değildi. = Das Wetter war leider nicht so gut. ≈ Das Wetter ist leider nicht so gut gewesen."),
      card("Tatilde ne yaptın? = Was hast du im Urlaub gemacht?", "Tatilin nasıl geçti? = Wie war dein Urlaub? ≈ Wie ist dein Urlaub gewesen?", "Nerede kaldınız? = Wo habt ihr übernachtet?"),
      card("Küçük bir pansiyonda kaldık. = Wir haben in einer kleinen Pension übernachtet.", "Bir kamp alanında kaldık. = Wir haben auf einem Campingplatz übernachtet.", "Arkadaşlarımızın yanında kaldık. = Wir haben bei Freunden übernachtet."),
      card("Havalimanında valizimi kaybettim. = Am Flughafen habe ich meinen Koffer verloren.", "Uçağımız üç saat rötar yaptı. = Unser Flug hatte drei Stunden Verspätung. ≈ Unser Flug hat drei Stunden Verspätung gehabt.", "Pasaportumu otelde unuttum. = Ich habe meinen Pass im Hotel vergessen."),
      card("Bu tatili hiç unutmayacağım. = Diesen Urlaub werde ich nie vergessen.", "Gelecek yıl tekrar oraya gitmek istiyoruz. = Nächstes Jahr wollen wir wieder dorthin fahren.", "Çok dinlendik. = Wir haben uns sehr gut erholt."),
    ]),
  s(10, 2, "🗺️", "Seyahat planlamak", "werden · wollen · möchten · Wie wäre es mit …?",
    "Gelecek planı için Präsens + zaman ifadesi yeter: Nächsten Sommer fahren wir nach Spanien. Kesin gelecek: werden + mastar. Öneri: Wie wäre es mit …? / Wir könnten …",
    [
      card("Gelecek yaz İspanya'ya gideceğiz. = Nächsten Sommer fahren wir nach Spanien. ≈ Nächsten Sommer werden wir nach Spanien fahren. § „werden“ ile gelecek zaman da doğru; Almancada planlar çoğunlukla Präsens + zaman ifadesiyle söylenir.", "Gelecek ay Paris'e uçacağız. = Nächsten Monat fliegen wir nach Paris. ≈ Nächsten Monat werden wir nach Paris fliegen. § „werden“ ile gelecek zaman da doğru; Almancada planlar çoğunlukla Präsens + zaman ifadesiyle söylenir.", "Noel'de ailemi ziyaret edeceğim. = An Weihnachten besuche ich meine Familie. ≈ An Weihnachten werde ich meine Familie besuchen. § „werden“ ile gelecek zaman da doğru; Almancada planlar çoğunlukla Präsens + zaman ifadesiyle söylenir."),
      card("Dağlara gitmeye ne dersin? = Wie wäre es mit einem Urlaub in den Bergen?", "Hafta sonu Bern'e gitmeye ne dersin? = Wie wäre es mit einem Wochenende in Bern?", "Trenle gitmeye ne dersin? = Wie wäre es mit dem Zug?"),
      card("Gölde bir tekne turu yapabiliriz. = Wir könnten eine Bootsfahrt auf dem See machen.", "Bir araba kiralayabiliriz. = Wir könnten ein Auto mieten.", "Eski şehri gezebiliriz. = Wir könnten die Altstadt besichtigen."),
      card("Uçak biletlerini erkenden almalıyız. = Wir sollten die Flugtickets früh buchen.", "Oteli şimdiden ayırtmalıyız. = Wir sollten das Hotel schon jetzt reservieren.", "Pasaportunun hâlâ geçerli olup olmadığını kontrol etmelisin. = Du solltest prüfen, ob dein Pass noch gültig ist."),
      card("Deniz manzaralı bir oda istiyorum. = Ich möchte ein Zimmer mit Meerblick.", "Kahvaltı dahil bir oda istiyorum. = Ich möchte ein Zimmer mit Frühstück.", "Sessiz bir oda istiyorum. = Ich möchte ein ruhiges Zimmer."),
      card("Kaç gece kalmak istiyorsunuz? = Wie viele Nächte möchten Sie bleiben?", "Üç gece kalmak istiyoruz. = Wir möchten drei Nächte bleiben.", "Pazartesiden cumaya kadar kalıyoruz. = Wir bleiben von Montag bis Freitag."),
      card("Hava güzel olursa sahile gideriz. = Wenn das Wetter schön ist, gehen wir an den Strand.", "Yağmur yağarsa müzeye gideriz. = Wenn es regnet, gehen wir ins Museum.", "Vaktimiz olursa Viyana'ya da gideriz. = Wenn wir Zeit haben, fahren wir auch nach Wien."),
      card("Ben daha çok deniz tatilini severim. = Ich mache lieber Urlaub am Meer.", "Şehir gezilerini doğa tatilinden daha çok severim. = Ich mag Städtereisen lieber als Urlaub in der Natur.", "En çok dağlarda yürümeyi severim. = Am liebsten wandere ich in den Bergen."),
    ]),
  s(10, 3, "🏨", "Otelde sorunlar", "funktionieren · Leider … · Könnten Sie …?",
    "Şikâyet: Leider funktioniert … nicht. / Das Zimmer ist zu … Rica: Könnten Sie bitte …? Würden Sie bitte …? Mir wäre es lieber, wenn …",
    [
      card("Maalesef klima çalışmıyor. = Leider funktioniert die Klimaanlage nicht.", "Maalesef televizyon çalışmıyor. = Leider funktioniert der Fernseher nicht.", "Maalesef Wi-Fi çalışmıyor. = Leider funktioniert das WLAN nicht."),
      card("Oda çok gürültülü, başka bir odanız var mı? = Das Zimmer ist zu laut. Haben Sie ein anderes Zimmer?", "Oda çok küçük, daha büyük bir odanız var mı? = Das Zimmer ist zu klein. Haben Sie ein größeres Zimmer?", "Oda temiz değil. = Das Zimmer ist nicht sauber."),
      card("Biri gelebilir mi lütfen? = Könnte bitte jemand vorbeikommen?", "Havluları değiştirebilir misiniz? = Könnten Sie bitte die Handtücher wechseln?", "Bana bir battaniye daha getirebilir misiniz? = Könnten Sie mir noch eine Decke bringen?"),
      card("Beni sabah yedide uyandırabilir misiniz? = Könnten Sie mich bitte um sieben Uhr wecken?", "Bana bir taksi çağırabilir misiniz? = Könnten Sie mir bitte ein Taxi rufen?", "Bavullarımı odaya getirebilir misiniz? = Könnten Sie meine Koffer aufs Zimmer bringen?"),
      card("Rezervasyonumda bir hata var. = In meiner Reservierung ist ein Fehler.", "İki kişilik oda ayırtmıştım, tek kişilik değil. = Ich hatte ein Doppelzimmer gebucht, kein Einzelzimmer.", "Kahvaltı dahil olmalıydı. = Das Frühstück sollte inklusive sein."),
      card("Daha geç çıkış yapabilir miyim? = Kann ich später auschecken?", "Bavullarımı burada bırakabilir miyim? = Kann ich mein Gepäck hier lassen?", "Saat kaçta odadan çıkmam gerekiyor? = Bis wann muss ich das Zimmer verlassen?"),
      card("Konaklamadan çok memnun kaldık. = Wir waren mit dem Aufenthalt sehr zufrieden.", "Personel çok yardımseverdi. = Das Personal war sehr hilfsbereit.", "Kahvaltı daha çeşitli olabilirdi. = Das Frühstück könnte abwechslungsreicher sein."),
      card("Geri ödeme talep etmek istiyorum. = Ich möchte eine Rückerstattung beantragen.", "Müdürle görüşebilir miyim? = Kann ich bitte mit dem Manager sprechen?", "Bu durumdan hiç memnun değilim. = Ich bin mit dieser Situation gar nicht zufrieden."),
    ]),
]);

// ── Tema 11: Medya ve iletişim ─────────────────────────────────────────
const t11 = theme("A2", 11, "Medya, iletişim ve bağlaçlar", [
  s(11, 1, "📱", "Telefon ve internet", "deshalb · trotzdem · aber",
    "„deshalb“ (bu yüzden) ve „trotzdem“ (yine de) cümlenin başında olunca fiil hemen arkadan gelir: Ich habe keine Zeit, deshalb rufe ich dich später an.",
    [
      card("Telefonumun şarjı bitti, bu yüzden seni arayamadım. = Mein Akku war leer, deshalb konnte ich dich nicht anrufen.", "İnternetim yoktu, bu yüzden e-postanı okumadım. = Ich hatte kein Internet, deshalb habe ich deine E-Mail nicht gelesen.", "Çok meşguldüm, bu yüzden cevap vermedim. = Ich war sehr beschäftigt, deshalb habe ich nicht geantwortet."),
      card("Hava kötüydü, yine de yürüyüşe çıktık. = Das Wetter war schlecht, trotzdem sind wir spazieren gegangen.", "Çok yorgundum, yine de partiye gittim. = Ich war sehr müde, trotzdem bin ich zur Party gegangen.", "Az zamanım var, yine de sana yardım ediyorum. = Ich habe wenig Zeit, trotzdem helfe ich dir."),
      card("Her gün yaklaşık iki saat telefona bakıyorum. = Ich schaue jeden Tag ungefähr zwei Stunden auf mein Handy.", "Haberleri genelde internetten okuyorum. = Die Nachrichten lese ich meistens im Internet.", "Akşamları dizi izlemeyi severim. = Abends schaue ich gern Serien."),
      card("Sana bir mesaj yazdım ama cevap vermedin. = Ich habe dir eine Nachricht geschrieben, aber du hast nicht geantwortet.", "Seni aradım ama ulaşamadım. = Ich habe dich angerufen, aber ich habe dich nicht erreicht.", "Sana fotoğrafları gönderdim, aldın mı? = Ich habe dir die Fotos geschickt. Hast du sie bekommen?"),
      card("Şifremi unuttum. = Ich habe mein Passwort vergessen.", "Uygulama çalışmıyor. = Die App funktioniert nicht.", "Bilgisayarım çok yavaş. = Mein Computer ist sehr langsam."),
      card("Sosyal medyayı az kullanıyorum çünkü çok zaman alıyor. = Ich nutze soziale Medien wenig, weil sie viel Zeit kosten.", "Ailemle görüntülü konuşuyorum çünkü onlar Türkiye'de. = Ich mache Videoanrufe mit meiner Familie, weil sie in der Türkei lebt.", "Kitapları e-okuyucuda okuyorum çünkü daha pratik. = Ich lese Bücher auf dem E-Reader, weil das praktischer ist."),
      card("Telefonsuz bir gün düşünemiyorum. = Ich kann mir einen Tag ohne Handy nicht vorstellen.", "Bazen telefonu kapatıyorum. = Manchmal mache ich das Handy aus.", "Çocuklar çok fazla telefona bakıyor. = Die Kinder schauen zu viel aufs Handy."),
      card("Bana mesaj atar mısın? = Schreibst du mir eine Nachricht?", "Seni daha sonra geri arayacağım. = Ich rufe dich später zurück.", "Numaranı bana gönderir misin? = Schickst du mir deine Nummer?"),
    ]),
  s(11, 2, "👤", "Kim, hangi? İlgi cümleleri", "der/die/das, den · Relativsatz",
    "İlgi cümlesi bir ismi açıklar; zamir ismin cinsine ve cümledeki görevine göre seçilir, fiil sona gider: Das ist der Mann, der neben mir wohnt. Das ist der Film, den ich gesehen habe.",
    [
      card("Bu, yanımda oturan adam. = Das ist der Mann, der neben mir wohnt.", "Bu, benimle çalışan kadın. = Das ist die Frau, die mit mir arbeitet.", "Bu, bahçede oynayan çocuk. = Das ist das Kind, das im Garten spielt."),
      card("Dün izlediğim film çok iyiydi. = Der Film, den ich gestern gesehen habe, war sehr gut.", "Okuduğum kitap çok ilginçti. = Das Buch, das ich gelesen habe, war sehr interessant.", "Aldığım ceket çok sıcak. = Die Jacke, die ich gekauft habe, ist sehr warm."),
      card("Türkçe konuşan bir doktor arıyorum. = Ich suche einen Arzt, der Türkisch spricht.", "Merkeze yakın bir daire arıyorum. = Ich suche eine Wohnung, die in der Nähe vom Zentrum liegt.", "Hızlı olan bir bilgisayar istiyorum. = Ich möchte einen Computer, der schnell ist."),
      card("Bu, sana bahsettiğim restoran. = Das ist das Restaurant, von dem ich dir erzählt habe.", "Bu, tatilde tanıştığım arkadaşım. = Das ist meine Freundin, die ich im Urlaub kennengelernt habe. ≈ Das ist mein Freund, den ich im Urlaub kennengelernt habe.", "Bu, her gün bindiğim otobüs. = Das ist der Bus, den ich jeden Tag nehme."),
      card("Dün gelen paket benim mi? = Ist das Paket, das gestern gekommen ist, für mich?", "Masada duran telefon kimin? = Wem gehört das Handy, das auf dem Tisch liegt?", "Az önce arayan kadın kimdi? = Wer war die Frau, die gerade angerufen hat?"),
      card("Kızımın çok seyahat eden bir arkadaşı var. = Meine Tochter hat eine Freundin, die viel reist.", "Üç dil konuşan bir meslektaşım var. = Ich habe einen Kollegen, der drei Sprachen spricht.", "Yemek yapmayı seven bir komşum var. = Ich habe eine Nachbarin, die gern kocht."),
      card("Herkesin tanıdığı bir şarkıcı. = Er ist ein Sänger, den alle kennen.", "Çok sevdiğim bir şehir. = Das ist eine Stadt, die ich sehr mag.", "Hiç unutmadığım bir gün. = Das ist ein Tag, den ich nie vergesse."),
      card("En sevdiğim dizi, aile hakkında olan dizi. = Meine Lieblingsserie ist die Serie, die von einer Familie erzählt.", "Bu, en çok izlenen program. = Das ist die Sendung, die am meisten gesehen wird.", "Bu, herkesin konuştuğu haber. = Das ist die Nachricht, über die alle sprechen."),
    ]),
  s(11, 3, "📰", "Fikir ve tartışma", "obwohl · weil · einerseits … andererseits",
    "„obwohl“ (… olmasına rağmen) yan cümle kurar, fiil sona: Obwohl ich müde bin, lerne ich noch. Fikir: Meiner Meinung nach … Artı/eksi: einerseits … andererseits …",
    [
      card("Yorgun olmama rağmen hâlâ çalışıyorum. = Obwohl ich müde bin, lerne ich noch.", "Hasta olmasına rağmen işe gitti. = Obwohl er krank war, ist er zur Arbeit gegangen.", "Pahalı olmasına rağmen ceketi aldım. = Obwohl die Jacke teuer war, habe ich sie gekauft."),
      card("Bence internet çok faydalı. = Meiner Meinung nach ist das Internet sehr nützlich.", "Bence çocuklar çok fazla ekrana bakıyor. = Meiner Meinung nach schauen Kinder zu viel auf Bildschirme.", "Bence gazete okumak hâlâ önemli. = Meiner Meinung nach ist es immer noch wichtig, Zeitung zu lesen."),
      card("Bir yandan pratik, öte yandan pahalı. = Einerseits ist es praktisch, andererseits ist es teuer.", "Bir yandan şehirde yaşamak güzel, öte yandan çok gürültülü. = Einerseits ist das Leben in der Stadt schön, andererseits ist es sehr laut.", "Bir yandan evden çalışmak rahat, öte yandan yalnız hissediyorum. = Einerseits ist Homeoffice bequem, andererseits fühle ich mich allein."),
      card("Bunun avantajı, her zaman ulaşılabilir olmak. = Der Vorteil ist, dass man immer erreichbar ist.", "Bunun dezavantajı, çok zaman kaybetmek. = Der Nachteil ist, dass man viel Zeit verliert.", "En büyük sorun, insanların daha az konuşması. = Das größte Problem ist, dass die Menschen weniger miteinander sprechen."),
      card("Sana katılıyorum. = Ich bin deiner Meinung. ≈ Da stimme ich dir zu. § „Da stimme ich dir zu.“ da katılıyorum demek; doğru kabul edilir.", "Sana katılmıyorum. = Ich bin nicht deiner Meinung.", "Belki haklısın ama … = Du hast vielleicht recht, aber …"),
      card("Ben de aynı şekilde düşünüyorum çünkü … = Ich sehe das genauso, weil …", "Ben farklı düşünüyorum çünkü … = Ich sehe das anders, weil …", "Bu konuda emin değilim. = Da bin ich mir nicht sicher."),
      card("Senin fikrin ne? = Was ist deine Meinung? ≈ Was meinst du? § „Was meinst du?“ (Ne düşünüyorsun?) daha kısa ve günlük; doğru kabul edilir.", "Bu konuda ne düşünüyorsunuz? = Was denken Sie darüber?", "Sence bu iyi bir fikir mi? = Findest du, dass das eine gute Idee ist?"),
      card("Örneğin ben her gün haber dinliyorum. = Ich höre zum Beispiel jeden Tag Nachrichten.", "Benim ülkemde birçok insan televizyon izliyor. = In meinem Heimatland sehen viele Menschen fern.", "Kendi deneyimime göre bu doğru değil. = Nach meiner Erfahrung stimmt das nicht."),
    ]),
]);

// ── Tema 12: Gelecek ve dilekler ───────────────────────────────────────
const t12 = theme("A2", 12, "Planlar, dilekler ve gelecek", [
  s(12, 1, "🎯", "Planlarım", "werden · vorhaben · zu + mastar",
    "Gelecek: werden + mastar sonda: Ich werde nächstes Jahr die Prüfung machen. Plan: Ich habe vor, … zu … / Ich plane, … zu …",
    [
      card("Gelecek yıl B1 sınavına gireceğim. = Nächstes Jahr werde ich die B1-Prüfung machen.", "Gelecek ay yeni bir kursa başlayacağım. = Nächsten Monat werde ich einen neuen Kurs anfangen.", "Yazın ehliyet alacağım. = Im Sommer werde ich den Führerschein machen."),
      card("Daha büyük bir daire bulmayı planlıyorum. = Ich habe vor, eine größere Wohnung zu finden.", "İş değiştirmeyi planlıyorum. = Ich habe vor, die Stelle zu wechseln.", "Gelecek yıl Japonya'ya gitmeyi planlıyoruz. = Wir haben vor, nächstes Jahr nach Japan zu reisen."),
      card("Her gün yirmi yeni kelime öğrenmeye çalışıyorum. = Ich versuche, jeden Tag zwanzig neue Wörter zu lernen.", "Daha az şeker yemeye çalışıyorum. = Ich versuche, weniger Zucker zu essen.", "Her hafta bir kitap okumaya çalışıyorum. = Ich versuche, jede Woche ein Buch zu lesen."),
      card("Bu hafta sonu ne yapmayı düşünüyorsun? = Was hast du dieses Wochenende vor?", "Yarın için planın var mı? = Hast du morgen schon etwas vor?", "Gelecek yıl için ne planlıyorsun? = Was planst du für nächstes Jahr?"),
      card("Bu akşam dışarı çıkmaya hiç hevesim yok. = Ich habe heute Abend keine Lust auszugehen.", "Sinemaya gitmeye çok hevesliyim. = Ich habe große Lust, ins Kino zu gehen.", "Yeni bir şey öğrenmek için hevesliyim. = Ich habe Lust, etwas Neues zu lernen."),
      card("Almancamı geliştirmek istiyorum çünkü burada çalışmak istiyorum. = Ich möchte mein Deutsch verbessern, weil ich hier arbeiten möchte.", "Daha çok spor yapmak istiyorum çünkü sağlıklı olmak istiyorum. = Ich möchte mehr Sport machen, weil ich gesund bleiben möchte.", "Para biriktirmek istiyorum çünkü bir araba almak istiyorum. = Ich möchte Geld sparen, weil ich ein Auto kaufen möchte."),
      card("Sınavı geçmek için çok çalışmam gerekiyor. = Um die Prüfung zu bestehen, muss ich viel lernen.", "İş bulmak için iyi Almanca konuşmam gerekiyor. = Um eine Arbeit zu finden, muss ich gut Deutsch sprechen.", "Zamanında varmak için erken çıkmamız gerekiyor. = Um pünktlich anzukommen, müssen wir früh losfahren."),
      card("Bir yıl sonra muhtemelen başka bir şehirde yaşayacağım. = In einem Jahr werde ich wahrscheinlich in einer anderen Stadt wohnen.", "Beş yıl sonra kendi işimi kurmuş olmak istiyorum. = In fünf Jahren möchte ich eine eigene Firma haben.", "Umarım yakında akıcı Almanca konuşabilirim. = Ich hoffe, dass ich bald fließend Deutsch sprechen kann."),
    ]),
  s(12, 2, "🌠", "Dilekler ve hayaller", "würde gern · hätte gern · wäre gern · wenn ich …, würde ich …",
    "Dilek: Ich würde gern … / Ich hätte gern … / Ich wäre gern … Gerçek olmayan koşul: Wenn ich mehr Zeit hätte, würde ich mehr reisen.",
    [
      card("Bir gün dünyayı gezmek isterdim. = Ich würde gern einmal um die Welt reisen.", "Piyano çalmayı öğrenmek isterdim. = Ich würde gern Klavier spielen lernen.", "Deniz kenarında yaşamak isterdim. = Ich würde gern am Meer wohnen."),
      card("Daha çok boş zamanım olsun isterdim. = Ich hätte gern mehr Freizeit.", "Bahçeli bir evim olsun isterdim. = Ich hätte gern ein Haus mit Garten.", "Bir köpeğim olsun isterdim. = Ich hätte gern einen Hund."),
      card("Daha sporcu biri olmak isterdim. = Ich wäre gern sportlicher.", "Şu an tatilde olmak isterdim. = Ich wäre jetzt gern im Urlaub.", "Daha sabırlı olmak isterdim. = Ich wäre gern geduldiger."),
      card("Daha çok zamanım olsaydı daha çok seyahat ederdim. = Wenn ich mehr Zeit hätte, würde ich mehr reisen.", "Daha çok param olsaydı yeni bir araba alırdım. = Wenn ich mehr Geld hätte, würde ich ein neues Auto kaufen.", "Bahçemiz olsaydı sebze yetiştirirdik. = Wenn wir einen Garten hätten, würden wir Gemüse anbauen."),
      card("Zengin olsaydım çalışmazdım. = Wenn ich reich wäre, würde ich nicht arbeiten.", "Yorgun olmasaydım seninle gelirdim. = Wenn ich nicht so müde wäre, würde ich mitkommen.", "Hava güzel olsaydı piknik yapardık. = Wenn das Wetter schön wäre, würden wir ein Picknick machen."),
      card("Piyangoyu kazansaydın ne yapardın? = Was würdest du machen, wenn du im Lotto gewinnen würdest?", "Bir gün izin olsaydı ne yapardın? = Was würdest du machen, wenn du einen Tag frei hättest?", "Nerede yaşamak isterdin? = Wo würdest du gern wohnen?"),
      card("Keşke daha iyi Almanca konuşabilsem. = Wenn ich nur besser Deutsch sprechen könnte!", "Keşke daha çok vaktim olsa. = Wenn ich nur mehr Zeit hätte!", "Keşke ailem daha yakında yaşasa. = Wenn meine Familie nur näher wohnen würde!"),
      card("Senin yerinde olmak isterdim. = Ich wäre gern an deiner Stelle.", "Bunu çok isterdim ama maalesef olmuyor. = Das würde ich sehr gern machen, aber leider geht es nicht.", "Bir dahaki sefere mutlaka gelirim. = Nächstes Mal komme ich auf jeden Fall."),
    ]),
  s(12, 3, "✉️", "Kişisel mektup ve mesaj", "Liebe/Lieber · weil · dass · Viele Grüße",
    "Kişisel mektup: Lieber Tom, / Liebe Anna, … Viele Grüße / Liebe Grüße. Resmî: Sehr geehrte Frau …, / Sehr geehrter Herr …, … Mit freundlichen Grüßen.",
    [
      card("Sevgili Anna, mesajın için çok teşekkürler. = Liebe Anna, vielen Dank für deine Nachricht.", "Sevgili Tom, uzun zamandır yazmadığım için özür dilerim. = Lieber Tom, entschuldige, dass ich so lange nicht geschrieben habe.", "Sevgili Maria, nasılsın? = Liebe Maria, wie geht es dir?"),
      card("Sana yazıyorum çünkü bir sorum var. = Ich schreibe dir, weil ich eine Frage habe.", "Sana yazıyorum çünkü sana bir haber vermek istiyorum. = Ich schreibe dir, weil ich dir etwas erzählen möchte.", "Bu mesajı yazıyorum çünkü yardımına ihtiyacım var. = Ich schreibe diese Nachricht, weil ich deine Hilfe brauche."),
      card("Seni gelecek hafta ziyaret etmek istiyorum. = Ich möchte dich nächste Woche besuchen.", "Cumartesi vaktin olup olmadığını öğrenmek istiyorum. = Ich möchte wissen, ob du am Samstag Zeit hast.", "Bana ne zaman vaktin olduğunu yazabilir misin? = Kannst du mir schreiben, wann du Zeit hast?"),
      card("Sınavı geçtiğimi sana söylemek istiyorum. = Ich möchte dir sagen, dass ich die Prüfung bestanden habe.", "Yeni bir iş bulduğumu duyurmak istiyorum. = Ich möchte dir erzählen, dass ich eine neue Stelle gefunden habe.", "Yakında taşınacağımızı sana bildirmek istiyorum. = Ich möchte dir mitteilen, dass wir bald umziehen."),
      card("Maalesef partine gelemiyorum çünkü çalışmam gerekiyor. = Leider kann ich nicht zu deiner Party kommen, weil ich arbeiten muss.", "Maalesef cumartesi gelemiyorum çünkü hastayım. = Leider kann ich am Samstag nicht kommen, weil ich krank bin.", "Maalesef derse gelemedim çünkü otobüs gelmedi. = Leider konnte ich nicht zum Kurs kommen, weil der Bus nicht gekommen ist."),
      card("Çok yazık, ama başka bir gün buluşabiliriz. = Das ist sehr schade, aber wir können uns an einem anderen Tag treffen.", "Bir dahaki sefere mutlaka geliyorum. = Nächstes Mal komme ich bestimmt.", "Bunun için çok üzgünüm. = Das tut mir sehr leid."),
      card("Cevabını sabırsızlıkla bekliyorum. = Ich freue mich auf deine Antwort.", "Yakında görüşmek üzere! = Bis bald!", "Ailene selamlar! = Viele Grüße an deine Familie!"),
      card("Sevgiler, Elif = Liebe Grüße, Elif", "Saygılarımla, Mehmet Yılmaz = Mit freundlichen Grüßen, Mehmet Yılmaz", "Selamlar, Can = Viele Grüße, Can"),
    ]),
]);

export const A2_THEMES_9_12: CumleTheme[] = [t9, t10, t11, t12];
