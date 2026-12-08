import { card, station, theme, type CumleTheme } from "./types";

const s = (t: number, n: number, emoji: string, title: string, subtitle: string, tip: string, cards: ReturnType<typeof card>[]) =>
  station("A1", t, n, emoji, title, subtitle, tip, cards);

// ── Tema 9: Alışveriş ve giyim ─────────────────────────────────────────
const t9 = theme("A1", 9, "Alışveriş ve giyim", [
  s(9, 1, "👕", "Giysiler ve renkler", "suchen · Haben Sie … in Blau?",
    "Mağazada: Ich suche eine Jacke. Renk sorarken: Haben Sie das in Blau? Beden: Welche Größe haben Sie? – Ich habe Größe 38.",
    [
      card("Bir ceket arıyorum. = Ich suche eine Jacke.", "Bir pantolon arıyorum. = Ich suche eine Hose.", "Bir çift ayakkabı arıyorum. = Ich suche ein Paar Schuhe."),
      card("Bunun mavisi var mı? = Haben Sie das in Blau?", "Bunun siyahı var mı? = Haben Sie das in Schwarz?", "Bunun kırmızısı var mı? = Haben Sie das in Rot?"),
      card("Bedeniniz kaç? = Welche Größe haben Sie?", "Ben 38 beden giyiyorum. = Ich habe Größe 38.", "Ayakkabı numaram 42. = Ich habe Schuhgröße 42."),
      card("Bu gömlek ne kadar? = Was kostet das Hemd? ≈ Wie viel kostet das Hemd? § İkisi de aynı soru ve doğru.", "Bu elbise ne kadar? = Was kostet das Kleid? ≈ Wie viel kostet das Kleid? § İkisi de aynı soru ve doğru.", "Bu ayakkabılar ne kadar? = Was kosten die Schuhe? ≈ Wie viel kosten die Schuhe? § İkisi de aynı soru ve doğru."),
      card("Mavi bir kazak istiyorum. = Ich möchte einen blauen Pullover.", "Beyaz bir tişört istiyorum. = Ich möchte ein weißes T-Shirt.", "Siyah bir mont istiyorum. = Ich möchte eine schwarze Jacke."),
      card("En sevdiğin renk ne? = Was ist deine Lieblingsfarbe?", "En sevdiğim renk yeşil. = Meine Lieblingsfarbe ist Grün.", "Gri sevmiyorum. = Ich mag Grau nicht."),
      card("Kışın mont giyiyorum. = Im Winter trage ich eine Jacke.", "Yazın şort giyiyorum. = Im Sommer trage ich Shorts.", "İşte takım elbise giyiyor. = Bei der Arbeit trägt er einen Anzug."),
      card("Sadece bakıyorum, teşekkürler. = Ich schaue nur, danke.", "Size yardım edebilir miyim? = Kann ich Ihnen helfen?", "Evet, bir şapka arıyorum. = Ja, ich suche einen Hut."),
    ]),
  s(9, 2, "🪞", "Denemek ve beğenmek", "anprobieren · passen · gefallen",
    "„gefallen“ ve „passen“ Dativ ister: Die Jacke gefällt mir. Die Hose passt mir nicht. Fazla: zu groß, zu klein, zu teuer.",
    [
      card("Bunu deneyebilir miyim? = Kann ich das anprobieren?", "Bu ceketi deneyebilir miyim? = Kann ich die Jacke anprobieren?", "Bu ayakkabıları deneyebilir miyim? = Kann ich die Schuhe anprobieren?"),
      card("Deneme kabinleri nerede? = Wo sind die Umkleidekabinen?", "Ayna nerede? = Wo ist der Spiegel?", "Kasa nerede? = Wo ist die Kasse?"),
      card("Ceket hoşuma gidiyor. = Die Jacke gefällt mir.", "Elbise çok hoşuma gidiyor. = Das Kleid gefällt mir sehr.", "Renk hoşuma gitmiyor. = Die Farbe gefällt mir nicht."),
      card("Pantolon bana olmuyor. = Die Hose passt mir nicht.", "Gömlek tam oluyor. = Das Hemd passt gut.", "Ayakkabılar tam oluyor. = Die Schuhe passen perfekt."),
      card("Bu çok büyük. = Das ist zu groß.", "Bu çok küçük. = Das ist zu klein.", "Bu çok pahalı. = Das ist zu teuer."),
      card("Bir beden büyüğü var mı? = Haben Sie das eine Nummer größer?", "Bir beden küçüğü var mı? = Haben Sie das eine Nummer kleiner?", "Başka bir renk var mı? = Haben Sie das in einer anderen Farbe?"),
      card("Kazak nasıl? = Wie findest du den Pullover?", "Bence çok güzel. = Ich finde ihn sehr schön.", "Bence biraz uzun. = Ich finde ihn ein bisschen lang."),
      card("Bu sana çok yakışıyor. = Das steht dir sehr gut.", "Bu renk sana yakışıyor. = Die Farbe steht dir gut.", "Bu bana yakışmıyor. = Das steht mir nicht."),
    ]),
  s(9, 3, "💳", "Ödeme ve iade", "zahlen · nehmen · umtauschen",
    "Kararını söylerken: Ich nehme die Jacke. Ödeme: Kann ich mit Karte zahlen? – bar: bar zahlen. Değişim: umtauschen (ayrılabilir).",
    [
      card("Ceketi alıyorum. = Ich nehme die Jacke.", "Ayakkabıları alıyorum. = Ich nehme die Schuhe.", "Bunu alıyorum. = Das nehme ich."),
      card("Kartla ödeyebilir miyim? = Kann ich mit Karte zahlen?", "Nakit ödüyorum. = Ich zahle bar.", "Telefonla ödeyebilir miyim? = Kann ich mit dem Handy bezahlen?"),
      card("İndirim var mı? = Gibt es einen Rabatt?", "Bu indirimde mi? = Ist das im Angebot?", "Hepsi yüzde yirmi indirimli. = Alles ist zwanzig Prozent billiger."),
      card("Bunu değiştirebilir miyim? = Kann ich das umtauschen?", "Bunu iade edebilir miyim? = Kann ich das zurückgeben?", "Bu bozuk. = Das ist kaputt."),
      card("Fişiniz var mı? = Haben Sie den Kassenbon?", "Evet, işte fiş. = Ja, hier ist der Kassenbon.", "Maalesef fişim yok. = Leider habe ich keinen Kassenbon."),
      card("Bunu paketleyebilir misiniz? = Können Sie das bitte einpacken?", "Bu bir hediye. = Das ist ein Geschenk.", "Bir poşet alabilir miyim? = Kann ich eine Tüte haben?"),
      card("Mağaza saat kaçta kapanıyor? = Wann schließt das Geschäft?", "Mağaza pazar günü açık mı? = Ist das Geschäft am Sonntag geöffnet?", "Saat dokuzda açılıyor. = Es öffnet um neun Uhr."),
      card("Maalesef bu çok pahalı. Teşekkürler. = Das ist mir leider zu teuer. Danke.", "Biraz daha düşüneyim. = Ich überlege es mir noch.", "Yarın tekrar gelirim. = Ich komme morgen wieder."),
    ]),
]);

// ── Tema 10: Sağlık ────────────────────────────────────────────────────
const t10 = theme("A1", 10, "Sağlık ve beden", [
  s(10, 1, "🤒", "Neren ağrıyor?", "weh tun · Schmerzen · Fieber",
    "Ağrıyı anlatmanın iki yolu: Mein Kopf tut weh. = Ich habe Kopfschmerzen. Çoğulda „tun“: Meine Füße tun weh.",
    [
      card("Başım ağrıyor. = Ich habe Kopfschmerzen. ≈ Mein Kopf tut weh. § İki yapı da doğru: „Ich habe …schmerzen“ ya da „Mein … tut weh“.", "Karnım ağrıyor. = Ich habe Bauchschmerzen. ≈ Mein Bauch tut weh. § İki yapı da doğru: „Ich habe …schmerzen“ ya da „Mein … tut weh“.", "Boğazım ağrıyor. = Ich habe Halsschmerzen. ≈ Mein Hals tut weh. § İki yapı da doğru: „Ich habe …schmerzen“ ya da „Mein … tut weh“."),
      card("Sırtım ağrıyor. = Mein Rücken tut weh. ≈ Ich habe Rückenschmerzen. § İki yapı da doğru: „Ich habe …schmerzen“ ya da „Mein … tut weh“.", "Dişim ağrıyor. = Mein Zahn tut weh. ≈ Ich habe Zahnschmerzen. § İki yapı da doğru: „Ich habe …schmerzen“ ya da „Mein … tut weh“.", "Kulağım ağrıyor. = Mein Ohr tut weh. ≈ Ich habe Ohrenschmerzen. § İki yapı da doğru: „Ich habe …schmerzen“ ya da „Mein … tut weh“."),
      card("Ayaklarım ağrıyor. = Meine Füße tun weh.", "Gözlerim ağrıyor. = Meine Augen tun weh.", "Bacaklarım ağrıyor. = Meine Beine tun weh."),
      card("Ateşim var. = Ich habe Fieber.", "Öksürüğüm var. = Ich habe Husten.", "Nezleyim. = Ich habe Schnupfen."),
      card("Hastayım. = Ich bin krank.", "Kendimi iyi hissetmiyorum. = Ich fühle mich nicht gut.", "Çok yorgunum. = Ich bin sehr müde."),
      card("Neren ağrıyor? = Was tut dir weh?", "Nereniz ağrıyor? = Was tut Ihnen weh?", "Ne oldu? = Was ist los?"),
      card("Geçmiş olsun! = Gute Besserung!", "Umarım yakında iyileşirsin. = Ich hoffe, es geht dir bald besser.", "Evde kal ve dinlen. = Bleib zu Hause und ruh dich aus."),
      card("Midem bulanıyor. = Mir ist schlecht.", "Başım dönüyor. = Mir ist schwindlig.", "Üşüyorum. = Mir ist kalt."),
    ]),
  s(10, 2, "🩺", "Doktorda", "müssen · dürfen · nehmen Sie …",
    "müssen = zorunda olmak, dürfen = izinli olmak. İkinci fiil sona: Sie müssen im Bett bleiben. Sie dürfen nicht rauchen.",
    [
      card("Doktora gitmem gerekiyor. = Ich muss zum Arzt gehen. ≈ Ich muss zum Arzt.", "Diş hekimine gitmem gerekiyor. = Ich muss zum Zahnarzt gehen. ≈ Ich muss zum Zahnarzt.", "Hastaneye gitmesi gerekiyor. (erkek) = Er muss ins Krankenhaus."),
      card("Yatakta kalmalısınız. = Sie müssen im Bett bleiben.", "Çok su içmelisiniz. = Sie müssen viel Wasser trinken.", "Üç gün dinlenmelisiniz. = Sie müssen sich drei Tage ausruhen."),
      card("Sigara içmemelisiniz. = Sie dürfen nicht rauchen.", "Spor yapmamalısınız. = Sie dürfen keinen Sport machen.", "Alkol içmemelisiniz. = Sie dürfen keinen Alkohol trinken."),
      card("Bu tabletleri günde üç kez alın. = Nehmen Sie die Tabletten dreimal am Tag.", "Bu ilacı yemekten sonra alın. = Nehmen Sie das Medikament nach dem Essen.", "Bu şuruptan sabah ve akşam alın. = Nehmen Sie den Saft morgens und abends."),
      card("Size bir reçete yazıyorum. = Ich schreibe Ihnen ein Rezept.", "Reçeteyle eczaneye gidin. = Gehen Sie mit dem Rezept zur Apotheke.", "Bu ilaç reçetesiz. = Das Medikament ist rezeptfrei."),
      card("Ne zamandan beri ağrınız var? = Seit wann haben Sie Schmerzen?", "Üç günden beri. = Seit drei Tagen.", "Dünden beri. = Seit gestern."),
      card("Sağlık kartınızı alabilir miyim? = Kann ich bitte Ihre Versichertenkarte haben?", "Lütfen bekleme odasında oturun. = Bitte nehmen Sie im Wartezimmer Platz.", "Doktor sizi çağırıyor. = Der Arzt ruft Sie auf. ≈ Sie sind jetzt dran. § „Sie sind jetzt dran.“ (Sıra sizde) aynı durumda söylenir; doğru kabul edilir."),
      card("Bir rapora ihtiyacım var. = Ich brauche eine Krankmeldung.", "İşe gidebilir miyim? = Darf ich arbeiten gehen?", "Ne zaman tekrar gelmeliyim? = Wann muss ich wiederkommen?"),
    ]),
  s(10, 3, "📞", "Randevu ve haber vermek", "einen Termin · krank sein · absagen",
    "Telefonda randevu: Ich möchte einen Termin. İşe/kursa haber verirken: Ich bin krank und kann heute nicht kommen.",
    [
      card("Bir randevu almak istiyorum. = Ich möchte einen Termin.", "Doktor Weber'den randevu almak istiyorum. = Ich möchte einen Termin bei Doktor Weber.", "Bugün için randevu alabilir miyim? = Kann ich heute einen Termin bekommen?"),
      card("Yarın saat onda gelebilir misiniz? = Können Sie morgen um zehn Uhr kommen?", "Evet, bu bana uyar. = Ja, das passt mir gut.", "Hayır, maalesef bu saat bana uymuyor. = Nein, die Zeit passt mir leider nicht."),
      card("Randevumu iptal etmek istiyorum. = Ich möchte meinen Termin absagen.", "Randevumu ertelemek istiyorum. = Ich möchte meinen Termin verschieben.", "Randevuma gelemiyorum. = Ich kann nicht zu meinem Termin kommen."),
      card("Hastayım ve bugün gelemiyorum. = Ich bin krank und kann heute nicht kommen.", "Oğlum hasta, evde kalmam gerekiyor. = Mein Sohn ist krank, ich muss zu Hause bleiben.", "Bugün kursa gelemiyorum. = Ich kann heute nicht zum Kurs kommen."),
      card("Doktor bana üç gün rapor verdi. = Der Arzt hat mich drei Tage krankgeschrieben.", "Raporu yarın getiriyorum. = Ich bringe die Krankmeldung morgen.", "Pazartesi tekrar geliyorum. = Am Montag komme ich wieder."),
      card("Acil durum! = Das ist ein Notfall!", "Lütfen ambulans çağırın! = Rufen Sie bitte einen Krankenwagen!", "Yardım edin! = Hilfe!"),
      card("Nöbetçi eczane nerede? = Wo ist die Notapotheke?", "Hafta sonu hangi doktor açık? = Welcher Arzt hat am Wochenende geöffnet?", "Acil servis nerede? = Wo ist die Notaufnahme?"),
      card("Şimdi daha iyiyim. = Jetzt geht es mir besser.", "Artık ateşim yok. = Ich habe kein Fieber mehr.", "Yarın tekrar çalışabilirim. = Morgen kann ich wieder arbeiten."),
    ]),
]);

// ── Tema 11: Geçmiş ────────────────────────────────────────────────────
const t11 = theme("A1", 11, "Dün ne yaptın?", [
  s(11, 1, "⏪", "Perfekt – haben", "Ich habe … gemacht",
    "Perfekt = haben / sein + Partizip II (cümlenin sonunda). Çoğu fiil „haben“ alır: Ich habe Pizza gegessen. Was hast du gestern gemacht?",
    [
      card("Dün ne yaptın? = Was hast du gestern gemacht?", "Hafta sonu ne yaptınız? = Was haben Sie am Wochenende gemacht?", "Tatilde ne yaptın? = Was hast du im Urlaub gemacht?"),
      card("Dün çok çalıştım. = Ich habe gestern viel gearbeitet.", "Dün Almanca öğrendim. = Ich habe gestern Deutsch gelernt.", "Dün yemek yaptım. = Ich habe gestern gekocht."),
      card("Akşam pizza yedim. = Am Abend habe ich Pizza gegessen.", "Kahvaltıda çay içtim. = Zum Frühstück habe ich Tee getrunken.", "Öğlen salata yedik. = Mittags haben wir Salat gegessen."),
      card("Bir kitap okudum. = Ich habe ein Buch gelesen.", "Bir film izledim. = Ich habe einen Film gesehen.", "Bir mektup yazdım. = Ich habe einen Brief geschrieben."),
      card("Annemi aradım. = Ich habe meine Mutter angerufen.", "Alışveriş yaptım. = Ich habe eingekauft.", "Odamı topladım. = Ich habe mein Zimmer aufgeräumt."),
      card("Hafta sonu arkadaşlarımla buluştum. = Am Wochenende habe ich meine Freunde getroffen.", "Ailemi ziyaret ettim. = Ich habe meine Familie besucht.", "Futbol oynadık. = Wir haben Fußball gespielt."),
      card("İyi uyudun mu? = Hast du gut geschlafen?", "Evet, çok iyi uyudum. = Ja, ich habe sehr gut geschlafen.", "Hayır, kötü uyudum. = Nein, ich habe schlecht geschlafen."),
      card("Anahtarımı kaybettim. = Ich habe meinen Schlüssel verloren.", "Telefonumu unuttum. = Ich habe mein Handy vergessen.", "Otobüsü kaçırdım. = Ich habe den Bus verpasst."),
    ]),
  s(11, 2, "🚶", "Perfekt – sein", "Ich bin … gefahren",
    "Hareket ve değişim bildiren fiiller „sein“ alır: gehen, fahren, fliegen, kommen, aufstehen, bleiben. Ich bin nach Berlin gefahren.",
    [
      card("Dün sinemaya gittim. = Gestern bin ich ins Kino gegangen.", "Dün parka gittik. = Gestern sind wir in den Park gegangen.", "Dün markete gittim. = Gestern bin ich in den Supermarkt gegangen."),
      card("Hafta sonu Berlin'e gittim. = Am Wochenende bin ich nach Berlin gefahren.", "Yazın Türkiye'ye uçtuk. = Im Sommer sind wir in die Türkei geflogen.", "Trenle Zürih'e gittim. = Ich bin mit dem Zug nach Zürich gefahren."),
      card("Bugün saat altıda kalktım. = Heute bin ich um sechs Uhr aufgestanden.", "Saat kaçta kalktın? = Wann bist du aufgestanden?", "Geç kalktım. = Ich bin spät aufgestanden."),
      card("Dün evde kaldım. = Gestern bin ich zu Hause geblieben.", "Hafta sonu evde kaldık. = Am Wochenende sind wir zu Hause geblieben.", "O dün evde kaldı. (kadın) = Sie ist gestern zu Hause geblieben."),
      card("Ne zaman geldin? = Wann bist du gekommen?", "Dün akşam geldim. = Ich bin gestern Abend gekommen.", "Otobüs geç geldi. = Der Bus ist spät gekommen."),
      card("Almanya'ya ne zaman geldin? = Wann bist du nach Deutschland gekommen?", "İki yıl önce geldim. = Ich bin vor zwei Jahren gekommen.", "Geçen yıl taşındık. = Wir sind letztes Jahr umgezogen."),
      card("Hiç Paris'e gittin mi? = Bist du schon einmal in Paris gewesen?", "Evet, iki kez gittim. = Ja, ich bin schon zweimal dort gewesen.", "Hayır, hiç gitmedim. = Nein, ich bin noch nie dort gewesen."),
      card("Sabah koştum. = Ich bin am Morgen gelaufen. ≈ Ich bin am Morgen gejoggt. § „joggen“ da (spor için) koşmak demek; doğru kabul edilir.", "Gölde yüzdük. = Wir sind im See geschwommen.", "Bisikletle işe gittim. = Ich bin mit dem Fahrrad zur Arbeit gefahren."),
    ]),
  s(11, 3, "📜", "war ve hatte", "Wie war …? · Ich hatte …",
    "„sein“ ve „haben“ geçmişte genelde Präteritum kullanılır: ich war, du warst, er war · ich hatte, du hattest, er hatte.",
    [
      card("Hafta sonun nasıldı? = Wie war dein Wochenende? ≈ Wie ist dein Wochenende gewesen?", "Tatiliniz nasıldı? = Wie war Ihr Urlaub? ≈ Wie ist Ihr Urlaub gewesen?", "Parti nasıldı? = Wie war die Party? ≈ Wie ist die Party gewesen?"),
      card("Çok güzeldi. = Es war sehr schön. ≈ Es ist sehr schön gewesen.", "Biraz sıkıcıydı. = Es war ein bisschen langweilig. ≈ Es ist ein bisschen langweilig gewesen.", "Harikaydı! = Es war super! ≈ Es ist super gewesen!"),
      card("Dün hastaydım. = Gestern war ich krank. ≈ Gestern bin ich krank gewesen.", "Geçen hafta Hamburg'daydım. = Letzte Woche war ich in Hamburg. ≈ Letzte Woche bin ich in Hamburg gewesen.", "Dün evde değildim. = Gestern war ich nicht zu Hause. ≈ Gestern bin ich nicht zu Hause gewesen."),
      card("Neredeydin? = Wo warst du? ≈ Wo bist du gewesen?", "Dün neredeydiniz? = Wo waren Sie gestern? ≈ Wo sind Sie gestern gewesen?", "Çocuklar neredeydi? = Wo waren die Kinder? ≈ Wo sind die Kinder gewesen?"),
      card("Zamanım yoktu. = Ich hatte keine Zeit. ≈ Ich habe keine Zeit gehabt.", "Çok işim vardı. = Ich hatte viel Arbeit. ≈ Ich habe viel Arbeit gehabt.", "Ateşim vardı. = Ich hatte Fieber. ≈ Ich habe Fieber gehabt."),
      card("Doğum gününü kutladın mı? = Hast du deinen Geburtstag gefeiert?", "Doğum günümde çok misafirim vardı. = An meinem Geburtstag hatte ich viele Gäste. ≈ An meinem Geburtstag habe ich viele Gäste gehabt.", "Çok güzel bir gündü. = Das war ein sehr schöner Tag. ≈ Das ist ein sehr schöner Tag gewesen."),
      card("Hava çok güzeldi. = Das Wetter war sehr schön. ≈ Das Wetter ist sehr schön gewesen.", "Çok soğuktu. = Es war sehr kalt. ≈ Es ist sehr kalt gewesen.", "Otel çok pahalıydı. = Das Hotel war sehr teuer. ≈ Das Hotel ist sehr teuer gewesen."),
      card("Çocukken bir köpeğim vardı. = Als Kind hatte ich einen Hund. ≈ Als Kind habe ich einen Hund gehabt.", "Çocukken çok utangaçtım. = Als Kind war ich sehr schüchtern. ≈ Als Kind bin ich sehr schüchtern gewesen.", "Eskiden arabam yoktu. = Früher hatte ich kein Auto. ≈ Früher habe ich kein Auto gehabt."),
    ]),
]);

// ── Tema 12: Seyahat ve hava ───────────────────────────────────────────
const t12 = theme("A1", 12, "Seyahat ve hava durumu", [
  s(12, 1, "🌦️", "Hava nasıl?", "Es regnet · Es ist kalt",
    "Hava durumunda özne hep „es“: Es regnet. Es schneit. Es ist warm. Mevsimler: im Frühling, im Sommer, im Herbst, im Winter.",
    [
      card("Hava nasıl? = Wie ist das Wetter?", "Bugün hava nasıl? = Wie ist das Wetter heute?", "Orada hava nasıl? = Wie ist das Wetter dort?"),
      card("Yağmur yağıyor. = Es regnet.", "Kar yağıyor. = Es schneit.", "Güneş parlıyor. = Die Sonne scheint."),
      card("Hava sıcak. = Es ist warm.", "Hava soğuk. = Es ist kalt.", "Hava çok sıcak. = Es ist sehr heiß."),
      card("Rüzgâr var. = Es ist windig.", "Hava bulutlu. = Es ist bewölkt.", "Hava güzel. = Das Wetter ist schön."),
      card("Bugün kaç derece? = Wie viel Grad sind es heute?", "Yirmi derece. = Es sind zwanzig Grad.", "Sıfırın altında beş derece. = Es sind minus fünf Grad."),
      card("Yarın yağmur yağacak. = Morgen regnet es.", "Hafta sonu güneşli olacak. = Am Wochenende ist es sonnig.", "Yarın hava daha soğuk olacak. = Morgen wird es kälter."),
      card("Yazı severim. = Ich mag den Sommer.", "Kışı sevmem. = Ich mag den Winter nicht.", "Sonbaharda çok yağmur yağıyor. = Im Herbst regnet es viel."),
      card("Şemsiyeni al! = Nimm deinen Regenschirm mit!", "Ceketini giy, hava soğuk! = Zieh deine Jacke an, es ist kalt!", "Güneş kremi unutma! = Vergiss die Sonnencreme nicht!"),
    ]),
  s(12, 2, "🧳", "Tatil planı", "nach · in die · möchten",
    "Ülke ve şehirlere: nach Italien, nach Berlin. Artikelli ülkelere ve denize/dağa: in die Türkei, in die Schweiz, ans Meer, in die Berge.",
    [
      card("Yazın İtalya'ya gitmek istiyorum. = Im Sommer möchte ich nach Italien fahren.", "Yazın İspanya'ya uçmak istiyorum. = Im Sommer möchte ich nach Spanien fliegen.", "Tatilde Viyana'ya gitmek istiyorum. = Im Urlaub möchte ich nach Wien fahren."),
      card("Türkiye'ye uçuyoruz. = Wir fliegen in die Türkei.", "İsviçre'ye gidiyoruz. = Wir fahren in die Schweiz.", "Denize gidiyoruz. = Wir fahren ans Meer."),
      card("Dağlara gitmeyi severim. = Ich fahre gern in die Berge.", "Denizde yüzmeyi severim. = Ich schwimme gern im Meer.", "Şehirleri gezmeyi severim. = Ich besichtige gern Städte."),
      card("Tatile ne zaman gidiyorsun? = Wann fährst du in den Urlaub?", "Tatile nereye gidiyorsunuz? = Wohin fahren Sie in den Urlaub?", "Ne kadar kalıyorsun? = Wie lange bleibst du?"),
      card("İki hafta kalıyoruz. = Wir bleiben zwei Wochen.", "Bir hafta kalıyorum. = Ich bleibe eine Woche.", "Sadece üç gün kalıyoruz. = Wir bleiben nur drei Tage."),
      card("Kiminle gidiyorsun? = Mit wem fährst du?", "Ailemle gidiyorum. = Ich fahre mit meiner Familie.", "Arkadaşlarımla gidiyorum. = Ich fahre mit meinen Freunden."),
      card("Pasaportunu unutma! = Vergiss deinen Pass nicht!", "Valizimi hazırlıyorum. = Ich packe meinen Koffer.", "Bileti internetten aldım. = Ich habe das Ticket online gekauft."),
      card("İyi tatiller! = Schönen Urlaub!", "İyi yolculuklar! = Gute Reise!", "Bana bir kartpostal gönder! = Schick mir eine Postkarte!"),
    ]),
  s(12, 3, "🏨", "Otelde ve istasyonda", "reservieren · Gleis · Zimmer",
    "Otelde: Ich habe ein Zimmer reserviert. İstasyonda: Wann fährt der Zug nach …? Von welchem Gleis? Kibar rica: Können Sie …?",
    [
      card("Bir oda ayırttım. = Ich habe ein Zimmer reserviert.", "Adıma bir rezervasyon var. = Ich habe eine Reservierung auf meinen Namen.", "İki kişilik bir oda ayırttık. = Wir haben ein Doppelzimmer reserviert."),
      card("Boş odanız var mı? = Haben Sie ein Zimmer frei?", "Tek kişilik bir oda istiyorum. = Ich möchte ein Einzelzimmer.", "Bir gecelik bir oda istiyorum. = Ich möchte ein Zimmer für eine Nacht."),
      card("Oda bir gece ne kadar? = Was kostet das Zimmer pro Nacht?", "Kahvaltı dahil mi? = Ist das Frühstück inklusive?", "Kahvaltı saat kaçta? = Wann gibt es Frühstück?"),
      card("Oda numaranız 205. = Ihre Zimmernummer ist 205.", "İşte anahtarınız. = Hier ist Ihr Schlüssel.", "Wi-Fi şifresi ne? = Wie ist das WLAN-Passwort?"),
      card("Münih treni ne zaman kalkıyor? = Wann fährt der Zug nach München?", "Bir sonraki tren ne zaman? = Wann fährt der nächste Zug?", "Tren ne zaman varıyor? = Wann kommt der Zug an?"),
      card("Tren hangi perondan kalkıyor? = Von welchem Gleis fährt der Zug?", "Tren 4. perondan kalkıyor. = Der Zug fährt von Gleis 4.", "Peron 7 nerede? = Wo ist Gleis 7?"),
      card("Klima çalışmıyor. = Die Klimaanlage funktioniert nicht.", "Duşta sıcak su yok. = Die Dusche hat kein warmes Wasser.", "Oda çok gürültülü. = Das Zimmer ist zu laut."),
      card("Bavulumu burada bırakabilir miyim? = Kann ich meinen Koffer hier lassen?", "Bana bir taksi çağırabilir misiniz? = Können Sie mir ein Taxi rufen?", "Saat kaçta çıkış yapmam gerekiyor? = Wann muss ich auschecken?"),
    ]),
]);

export const A1_THEMES_9_12: CumleTheme[] = [t9, t10, t11, t12];
