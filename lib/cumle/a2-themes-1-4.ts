import { card, station, theme, type CumleTheme } from "./types";

const s = (t: number, n: number, emoji: string, title: string, subtitle: string, tip: string, cards: ReturnType<typeof card>[]) =>
  station("A2", t, n, emoji, title, subtitle, tip, cards);

// ── Tema 1: Hayatım ────────────────────────────────────────────────────
const t1 = theme("A2", 1, "Hayatım ve geçmişim", [
  s(1, 1, "🧭", "Kendimi anlatıyorum", "seit · schon · seit wann?",
    "„seit“ geçmişte başlayıp hâlâ süren durum için kullanılır ve Almancada fiil Präsens'te kalır: Ich wohne seit drei Jahren in Basel. (Üç yıldır Basel'de oturuyorum.)",
    [
      card("Üç yıldır Basel'de oturuyorum. = Ich wohne seit drei Jahren in Basel.", "İki yıldır Münih'te oturuyorum. = Ich wohne seit zwei Jahren in München.", "Beş yıldır Zürih'te oturuyoruz. = Wir wohnen seit fünf Jahren in Zürich."),
      card("Ne zamandan beri Almanca öğreniyorsun? = Seit wann lernst du Deutsch?", "Ne zamandan beri burada çalışıyorsunuz? = Seit wann arbeiten Sie hier?", "Ne zamandan beri İsviçre'desin? = Seit wann bist du in der Schweiz?"),
      card("Altı aydır Almanca öğreniyorum. = Ich lerne seit sechs Monaten Deutsch.", "Bir yıldır bir dil kursuna gidiyorum. = Ich besuche seit einem Jahr einen Sprachkurs.", "Geçen yazdan beri Almanca öğreniyorum. = Ich lerne seit letztem Sommer Deutsch."),
      card("Aslen Ankara'lıyım ama şimdi Bern'de yaşıyorum. = Ich komme ursprünglich aus Ankara, aber jetzt lebe ich in Bern.", "Aslen Türkiye'liyim ama şimdi Almanya'da yaşıyorum. = Ich komme ursprünglich aus der Türkei, aber jetzt lebe ich in Deutschland.", "Aslen İzmir'liyim ama şimdi Viyana'da yaşıyorum. = Ich komme ursprünglich aus Izmir, aber jetzt lebe ich in Wien."),
      card("Burada çalıştığım için Almanca öğreniyorum. = Ich lerne Deutsch, weil ich hier arbeite.", "Burada yaşadığım için Almanca öğreniyorum. = Ich lerne Deutsch, weil ich hier lebe.", "Bir Almanca sınavına girmek istediğim için Almanca öğreniyorum. = Ich lerne Deutsch, weil ich eine Prüfung machen möchte."),
      card("İki çocuğum var; biri artık okula gidiyor. = Ich habe zwei Kinder; eins geht schon zur Schule.", "Bir kızım var; o anaokuluna gidiyor. = Ich habe eine Tochter; sie geht in den Kindergarten.", "Üç çocuğum var; en büyüğü on yaşında. = Ich habe drei Kinder; das älteste ist zehn Jahre alt."),
      card("Boş zamanımda çok kitap okurum ve yürüyüş yaparım. = In meiner Freizeit lese ich viel und gehe wandern.", "Boş zamanımda yemek yaparım ve arkadaşlarımla buluşurum. = In meiner Freizeit koche ich und treffe meine Freunde.", "Boş zamanımda spor yaparım ve müzik dinlerim. = In meiner Freizeit mache ich Sport und höre Musik."),
      card("Almancam henüz çok iyi değil ama her gün öğreniyorum. = Mein Deutsch ist noch nicht so gut, aber ich lerne jeden Tag.", "Henüz çok konuşamıyorum ama çok anlıyorum. = Ich kann noch nicht viel sprechen, aber ich verstehe viel.", "Almancam her ay daha iyi oluyor. = Mein Deutsch wird jeden Monat besser."),
    ]),
  s(1, 2, "📸", "Geçmişimi anlatıyorum", "Perfekt · vor … Jahren · als Kind",
    "Konuşmada geçmiş zaman Perfekt'tir: haben/sein + Partizip II sonda. „vor“ ile … önce: vor zwei Jahren. Ayrılabilen fiillerde -ge- ortaya girer: angefangen, umgezogen.",
    [
      card("İki yıl önce Almanya'ya taşındım. = Ich bin vor zwei Jahren nach Deutschland gezogen.", "Dört yıl önce İsviçre'ye taşındık. = Wir sind vor vier Jahren in die Schweiz gezogen.", "Geçen yıl Hamburg'a taşındım. = Ich bin letztes Jahr nach Hamburg gezogen."),
      card("Türkiye'de üniversitede okudum. = Ich habe in der Türkei an der Universität studiert.", "İstanbul'da ekonomi okudum. = Ich habe in Istanbul Wirtschaft studiert.", "Önce bir yıl İngiltere'de okudum. = Ich habe zuerst ein Jahr in England studiert."),
      card("Bir buçuk yıl önce Almanca kursuna başladım. = Ich habe vor anderthalb Jahren mit dem Deutschkurs angefangen.", "Geçen ay yeni bir işe başladım. = Ich habe letzten Monat eine neue Arbeit angefangen.", "Ocakta yoga kursuna başladım. = Ich habe im Januar mit einem Yogakurs angefangen."),
      card("Çocukken çok futbol oynadım. = Als Kind habe ich viel Fußball gespielt.", "Çocukken köyde yaşadım. = Als Kind habe ich auf dem Land gewohnt.", "Çocukken çok kitap okudum. = Als Kind habe ich viele Bücher gelesen."),
      card("Önce bir kafede çalıştım, sonra bir otelde. = Zuerst habe ich in einem Café gearbeitet, dann in einem Hotel.", "Önce bir fabrikada çalıştım, sonra bir ofiste. = Zuerst habe ich in einer Fabrik gearbeitet, dann in einem Büro.", "Önce bir okulda çalıştım, sonra bir hastanede. = Zuerst habe ich in einer Schule gearbeitet, dann in einem Krankenhaus."),
      card("Eşimle sekiz yıl önce tanıştım. = Ich habe meinen Mann vor acht Jahren kennengelernt. ≈ Ich habe meine Frau vor acht Jahren kennengelernt.", "Ben en iyi arkadaşımla okulda tanıştım. = Ich habe meinen besten Freund in der Schule kennengelernt. ≈ Ich habe meine beste Freundin in der Schule kennengelernt.", "Komşularımızla taşınma gününde tanıştık. = Wir haben unsere Nachbarn am Umzugstag kennengelernt."),
      card("2019'da evlendik. = Wir haben 2019 geheiratet.", "Kızım 2021'de doğdu. = Meine Tochter ist 2021 geboren.", "Oğlum geçen yıl okula başladı. = Mein Sohn ist letztes Jahr in die Schule gekommen."),
      card("İlk aylar zordu ama şimdi kendimi iyi hissediyorum. = Die ersten Monate waren schwer, aber jetzt fühle ich mich wohl. ≈ Die ersten Monate sind schwer gewesen, aber jetzt fühle ich mich wohl.", "Başta kimseyi tanımıyordum. = Am Anfang habe ich niemanden gekannt.", "Başta Almanca hiç anlamıyordum. = Am Anfang habe ich kein Deutsch verstanden."),
    ]),
  s(1, 3, "⏳", "Eskiden ve şimdi", "früher · heute · Präteritum: war, hatte, konnte, musste",
    "„sein, haben“ ve modal fiiller geçmişte genellikle Präteritum ile kullanılır: ich war, ich hatte, ich konnte, ich musste, ich wollte. Karşılaştırma: früher … – heute …",
    [
      card("Eskiden sigara içerdim, artık içmiyorum. = Früher habe ich geraucht, heute rauche ich nicht mehr.", "Eskiden çok televizyon izlerdim, bugün çok kitap okuyorum. = Früher habe ich viel ferngesehen, heute lese ich viel.", "Eskiden hiç spor yapmazdım, bugün her gün koşuyorum. = Früher habe ich nie Sport gemacht, heute jogge ich jeden Tag."),
      card("Eskiden arabam yoktu. = Früher hatte ich kein Auto. ≈ Früher habe ich kein Auto gehabt.", "Eskiden çok az zamanım vardı. = Früher hatte ich sehr wenig Zeit. ≈ Früher habe ich sehr wenig Zeit gehabt.", "Eskiden bir köpeğimiz vardı. = Früher hatten wir einen Hund. ≈ Früher haben wir einen Hund gehabt."),
      card("Çocukken çok utangaçtım. = Als Kind war ich sehr schüchtern. ≈ Als Kind bin ich sehr schüchtern gewesen.", "Gençken çok sporcuydum. = Als Jugendlicher war ich sehr sportlich. ≈ Als Jugendlicher bin ich sehr sportlich gewesen. ≈ Als Jugendliche war ich sehr sportlich.", "Eskiden bu şehir çok küçüktü. = Früher war diese Stadt sehr klein. ≈ Früher ist diese Stadt sehr klein gewesen."),
      card("Eskiden hiç Almanca konuşamıyordum. = Früher konnte ich gar kein Deutsch sprechen.", "Çocukken yüzemiyordum. = Als Kind konnte ich nicht schwimmen.", "Dün gelemedim çünkü hastaydım. = Gestern konnte ich nicht kommen, weil ich krank war. ≈ Gestern konnte ich nicht kommen, weil ich krank gewesen bin."),
      card("Dün çok uzun çalışmak zorunda kaldım. = Gestern musste ich sehr lange arbeiten.", "Okulda üniforma giymek zorundaydık. = In der Schule mussten wir eine Uniform tragen.", "Sabah erken kalkmak zorundaydım. = Ich musste am Morgen früh aufstehen."),
      card("Çocukken pilot olmak istiyordum. = Als Kind wollte ich Pilot werden. ≈ Als Kind wollte ich Pilotin werden.", "Aslında bugün yüzmeye gitmek istiyordum. = Eigentlich wollte ich heute schwimmen gehen.", "Seni aramak istedim ama vaktim yoktu. = Ich wollte dich anrufen, aber ich hatte keine Zeit. ≈ Ich wollte dich anrufen, aber ich habe keine Zeit gehabt."),
      card("Bugün her şey internetten yapılıyor. = Heute macht man alles im Internet.", "Bugün daha çok evden çalışıyorum. = Heute arbeite ich mehr von zu Hause.", "Bugün hayatım çok daha sakin. = Heute ist mein Leben viel ruhiger."),
      card("Eskiden şimdikinden daha mutluydum. = Früher war ich glücklicher als heute. ≈ Früher bin ich glücklicher gewesen als heute.", "Bugün eskisinden daha çok çalışıyorum. = Heute arbeite ich mehr als früher.", "Eskiden her şey daha ucuzdu. = Früher war alles billiger. ≈ Früher ist alles billiger gewesen."),
    ]),
]);

// ── Tema 2: İlişkiler ──────────────────────────────────────────────────
const t2 = theme("A2", 2, "İnsanlar ve ilişkiler", [
  s(2, 1, "🎁", "Kime? Neyi?", "Dativ + Akkusativ · schenken, geben, zeigen",
    "Bazı fiiller iki nesne alır: kime (Dativ) + neyi (Akkusativ). Ich schenke meiner Mutter Blumen. Dativ artikelleri: dem (der/das), der (die), den …n (çoğul). Zamir: mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen.",
    [
      card("Anneme çiçek hediye ediyorum. = Ich schenke meiner Mutter Blumen.", "Babama bir kitap hediye ediyorum. = Ich schenke meinem Vater ein Buch.", "Çocuklara oyuncak hediye ediyoruz. = Wir schenken den Kindern Spielzeug."),
      card("Ona ne hediye ediyorsun? (erkeğe) = Was schenkst du ihm?", "Ona ne hediye ediyorsun? (kadına) = Was schenkst du ihr?", "Onlara ne hediye ediyorsunuz? = Was schenkt ihr ihnen?"),
      card("Bana tuzu verebilir misin? = Kannst du mir bitte das Salz geben?", "Bana kalemi verebilir misiniz? = Können Sie mir bitte den Stift geben?", "Bana telefonunu verebilir misin? = Kannst du mir dein Handy geben?"),
      card("Sana dairemi gösteriyorum. = Ich zeige dir meine Wohnung.", "Size şehri gösteriyorum. = Ich zeige Ihnen die Stadt.", "Ona fotoğrafları gösteriyorum. (kadına) = Ich zeige ihr die Fotos."),
      card("Komşuma her gün yardım ediyorum. = Ich helfe meiner Nachbarin jeden Tag. ≈ Ich helfe meinem Nachbarn jeden Tag.", "Kardeşime ödevlerinde yardım ediyorum. = Ich helfe meinem Bruder bei den Hausaufgaben.", "Bana yardım edebilir misiniz? = Können Sie mir helfen?"),
      card("Hediyen için sana teşekkür ederim. = Ich danke dir für das Geschenk.", "Yardımınız için size teşekkür ederim. = Ich danke Ihnen für Ihre Hilfe.", "Ona davet için teşekkür ettim. (erkeğe) = Ich habe ihm für die Einladung gedankt."),
      card("Bu ceket bana ait değil. = Die Jacke gehört mir nicht.", "Bu araba kime ait? = Wem gehört das Auto?", "Bu çanta kız kardeşime ait. = Die Tasche gehört meiner Schwester."),
      card("Arkadaşıma bir mektup yazıyorum. = Ich schreibe meinem Freund einen Brief. ≈ Ich schreibe meiner Freundin einen Brief.", "Öğretmene bir e-posta yazıyorum. = Ich schreibe der Lehrerin eine E-Mail. ≈ Ich schreibe dem Lehrer eine E-Mail.", "Ebeveynlerime bir kartpostal gönderiyorum. = Ich schicke meinen Eltern eine Postkarte."),
    ]),
  s(2, 2, "💞", "Duygular ve beğeni", "gefallen · gefällt mir · schmecken · passen",
    "„gefallen, schmecken, passen, gehören, fehlen“ Dativ alır; Türkçedeki özne Almancada Dativ olur: Der Film gefällt mir. (Film hoşuma gidiyor.) Çoğulda fiil de çoğul: Die Schuhe gefallen mir.",
    [
      card("Yeni dairen hoşuma gidiyor. = Deine neue Wohnung gefällt mir.", "Yeni saç modelin hoşuma gidiyor. = Deine neue Frisur gefällt mir.", "Bu şehir bana çok hoş geliyor. = Diese Stadt gefällt mir sehr."),
      card("Bu ayakkabılar hoşuma gitmiyor. = Die Schuhe gefallen mir nicht.", "Bu renkler bana hoş gelmiyor. = Die Farben gefallen mir nicht.", "Filmler sana hoş geldi mi? = Haben dir die Filme gefallen?"),
      card("Yemek tadı nasıl? = Wie schmeckt dir das Essen?", "Çorba bana çok lezzetli geliyor. = Die Suppe schmeckt mir sehr gut.", "Kahve sana lezzetli gelmiyor mu? = Schmeckt dir der Kaffee nicht?"),
      card("Ailemi çok özlüyorum. = Meine Familie fehlt mir sehr.", "Türk yemeklerini özlüyorum. = Das türkische Essen fehlt mir.", "Seni çok özledim. = Du fehlst mir sehr. ≈ Ich vermisse dich sehr. § „Ich vermisse dich“ da doğru; „Du fehlst mir“ (Bana eksiksin) çok yaygın."),
      card("Pazartesi bana uyuyor. = Montag passt mir gut.", "Saat üç sana uyuyor mu? = Passt dir drei Uhr?", "Bu tarih bize uymuyor. = Der Termin passt uns nicht."),
      card("Ebeveynlerin nasıl? = Wie geht es deinen Eltern?", "Kızım artık daha iyi. = Meiner Tochter geht es jetzt besser.", "Büyükannem bugün iyi değil. = Meiner Oma geht es heute nicht gut."),
      card("Senin için çok seviniyorum. = Ich freue mich sehr für dich.", "Seni gördüğüme sevindim. = Ich freue mich, dich zu sehen.", "Doğum günü partisini dört gözle bekliyorum. = Ich freue mich auf die Geburtstagsparty."),
      card("Bu bana önemli. = Das ist mir wichtig.", "Bu bana çok pahalı. = Das ist mir zu teuer.", "Bu bana fark etmez. = Das ist mir egal."),
    ]),
  s(2, 3, "🗨️", "Birini anlatmak ve fikir bildirmek", "dass · finden · glauben · meinen",
    "Fikir söylerken yan cümle: Ich finde, dass … / Ich glaube, dass … „dass“ cümlesinde çekimli fiil sona gider: Ich glaube, dass er sehr nett ist.",
    [
      card("Bence o çok iyi kalpli. (erkek) = Ich finde, dass er sehr nett ist.", "Bence o çok zeki. (kadın) = Ich finde, dass sie sehr klug ist.", "Bence onlar çok yardımsever. = Ich finde, dass sie sehr hilfsbereit sind."),
      card("Sanırım o bugün gelmiyor. (erkek) = Ich glaube, dass er heute nicht kommt.", "Sanırım o yeni bir iş arıyor. (kadın) = Ich glaube, dass sie eine neue Arbeit sucht.", "Sanırım onlar tatilde. = Ich glaube, dass sie im Urlaub sind."),
      card("Bu kadar çok çalışman iyi değil bence. = Ich finde es nicht gut, dass du so viel arbeitest.", "Bize yardım etmen çok hoş. = Ich finde es sehr nett, dass du uns hilfst.", "Bugün gelememen çok yazık. = Es ist schade, dass du heute nicht kommen kannst."),
      card("Yeni meslektaşın nasıl biri? = Wie ist deine neue Kollegin? ≈ Wie ist dein neuer Kollege?", "Yeni komşun nasıl biri? = Wie ist dein neuer Nachbar? ≈ Wie ist deine neue Nachbarin?", "Yeni öğretmenin nasıl biri? = Wie ist deine neue Lehrerin? ≈ Wie ist dein neuer Lehrer?"),
      card("O biraz sessiz ama çok dürüst. (kadın) = Sie ist ein bisschen ruhig, aber sehr ehrlich.", "O çok komik ama biraz dağınık. (erkek) = Er ist sehr lustig, aber ein bisschen chaotisch.", "O çok çalışkan ve her zaman dakik. (kadın) = Sie ist sehr fleißig und immer pünktlich."),
      card("Onunla iyi anlaşıyorum. (erkek) = Ich verstehe mich gut mit ihm.", "Kız kardeşimle çok iyi anlaşıyorum. = Ich verstehe mich sehr gut mit meiner Schwester.", "Meslektaşlarımla pek iyi anlaşmıyorum. = Ich verstehe mich nicht so gut mit meinen Kollegen."),
      card("Haklısın. = Da hast du recht. ≈ Du hast recht.", "Bence öyle değil. = Das finde ich nicht.", "Ben de öyle düşünüyorum. = Das finde ich auch. ≈ Das glaube ich auch. § „glauben“ = sanmak, düşünmek; burada ikisi de doğru."),
      card("Bence arkadaşlık çok önemli. = Ich finde, dass Freundschaft sehr wichtig ist.", "Bence aile her şeyden önemli. = Ich finde, dass die Familie das Wichtigste ist.", "Bence iyi bir arkadaş her zaman dinler. = Ich finde, dass ein guter Freund immer zuhört."),
    ]),
]);

// ── Tema 3: Ev ve taşınma ──────────────────────────────────────────────
const t3 = theme("A2", 3, "Ev, taşınma ve komşular", [
  s(3, 1, "📦", "Nereye koyuyorum?", "stellen · legen · hängen + Akkusativ",
    "Yön (Wohin?) → Akkusativ: Ich stelle die Lampe neben das Sofa. Ich lege das Buch auf den Tisch. Ich hänge das Bild an die Wand. „in das“ = ins.",
    [
      card("Lambayı kanepenin yanına koyuyorum. = Ich stelle die Lampe neben das Sofa.", "Sandalyeyi masanın yanına koyuyorum. = Ich stelle den Stuhl neben den Tisch.", "Bitkiyi pencerenin önüne koyuyorum. = Ich stelle die Pflanze vor das Fenster."),
      card("Kitabı masanın üstüne koyuyorum. = Ich lege das Buch auf den Tisch.", "Anahtarları rafa koyuyorum. = Ich lege die Schlüssel auf das Regal.", "Battaniyeyi yatağın üstüne koyuyorum. = Ich lege die Decke auf das Bett."),
      card("Resmi duvara asıyorum. = Ich hänge das Bild an die Wand.", "Saati kapının üstüne asıyorum. = Ich hänge die Uhr über die Tür.", "Ceketi dolaba asıyorum. = Ich hänge die Jacke in den Schrank."),
      card("Kanepeyi nereye koyalım? = Wohin stellen wir das Sofa?", "Kitapları nereye koyalım? = Wohin legen wir die Bücher?", "Aynayı nereye asalım? = Wohin hängen wir den Spiegel?"),
      card("Bardakları dolaba koy lütfen. = Stell bitte die Gläser in den Schrank.", "Sütü buzdolabına koy lütfen. = Stell bitte die Milch in den Kühlschrank.", "Ayakkabıları kapının yanına koy lütfen. = Stell bitte die Schuhe neben die Tür."),
      card("Televizyonu oturma odasına koyuyoruz. = Wir stellen den Fernseher ins Wohnzimmer.", "Masayı mutfağa koyuyoruz. = Wir stellen den Tisch in die Küche.", "Yatağı yatak odasına koyuyoruz. = Wir stellen das Bett ins Schlafzimmer."),
      card("Telefonunu çantana koy. = Leg dein Handy in die Tasche.", "Gazeteyi masanın altına koyma! = Leg die Zeitung nicht unter den Tisch!", "Çantanı sandalyenin üstüne koyabilirsin. = Du kannst deine Tasche auf den Stuhl legen."),
      card("Valizimi yatağın altına koydum. = Ich habe meinen Koffer unter das Bett gestellt.", "Fotoğrafları duvara astım. = Ich habe die Fotos an die Wand gehängt.", "Kitapları rafa koydun mu? = Hast du die Bücher ins Regal gestellt?"),
    ]),
  s(3, 2, "🏡", "Nerede duruyor?", "stehen · liegen · hängen + Dativ",
    "Yer (Wo?) → Dativ: Die Lampe steht neben dem Sofa. Das Buch liegt auf dem Tisch. Das Bild hängt an der Wand. Yön fiilleri (stellen/legen) düzenli, yer fiilleri (stehen/liegen) düzensizdir.",
    [
      card("Lamba kanepenin yanında duruyor. = Die Lampe steht neben dem Sofa.", "Sandalye masanın yanında duruyor. = Der Stuhl steht neben dem Tisch.", "Bitki pencerenin önünde duruyor. = Die Pflanze steht vor dem Fenster."),
      card("Kitap masanın üstünde duruyor. = Das Buch liegt auf dem Tisch.", "Anahtarlar rafın üstünde duruyor. = Die Schlüssel liegen auf dem Regal.", "Kedi yatağın üstünde yatıyor. = Die Katze liegt auf dem Bett."),
      card("Resim duvarda asılı. = Das Bild hängt an der Wand.", "Lamba masanın üstünde asılı. = Die Lampe hängt über dem Tisch.", "Ceketim dolapta asılı. = Meine Jacke hängt im Schrank."),
      card("Gözlüğüm nerede? Masanın üstünde mi? = Wo ist meine Brille? Liegt sie auf dem Tisch?", "Anahtarım nerede? Çantanda mı? = Wo ist mein Schlüssel? Ist er in deiner Tasche?", "Telefonum nerede? Kanepenin üstünde mi? = Wo ist mein Handy? Liegt es auf dem Sofa?"),
      card("Araba garajda duruyor. = Das Auto steht in der Garage.", "Bisikletler bodrumda duruyor. = Die Fahrräder stehen im Keller.", "Çöp kutusu mutfakta, lavabonun altında. = Der Mülleimer steht in der Küche unter dem Waschbecken."),
      card("Dairem bir parkın yanında. = Meine Wohnung liegt neben einem Park.", "Evimiz istasyonun yakınında. = Unser Haus liegt in der Nähe vom Bahnhof.", "Süpermarket evimizin karşısında. = Der Supermarkt ist gegenüber von unserem Haus."),
      card("Çocuklar bahçede oynuyor. = Die Kinder spielen im Garten.", "Babam balkonda oturuyor. = Mein Vater sitzt auf dem Balkon.", "Annem mutfakta duruyor ve yemek yapıyor. = Meine Mutter steht in der Küche und kocht."),
      card("Kitaplar artık rafta duruyor. = Die Bücher stehen jetzt im Regal.", "Resim artık duvarda asılı. = Das Bild hängt jetzt an der Wand.", "Valiz hâlâ yatağın altında. = Der Koffer liegt noch unter dem Bett."),
    ]),
  s(3, 3, "🔑", "Taşınma ve komşular", "umziehen · mieten · ob · Hausordnung",
    "Evet/hayır sorusunu dolaylı sorarken „ob“ kullanılır, fiil sona gider: Ich möchte wissen, ob die Wohnung noch frei ist. Taşınmak: umziehen → Wir ziehen um. / Wir sind umgezogen.",
    [
      card("Gelecek ay taşınıyoruz. = Wir ziehen nächsten Monat um.", "Yazın taşınıyoruz. = Wir ziehen im Sommer um.", "Ne zaman taşınıyorsun? = Wann ziehst du um?"),
      card("Dairenin hâlâ boş olup olmadığını öğrenmek istiyorum. = Ich möchte wissen, ob die Wohnung noch frei ist.", "Evcil hayvana izin verilip verilmediğini öğrenmek istiyorum. = Ich möchte wissen, ob Haustiere erlaubt sind.", "Dairenin balkonu olup olmadığını öğrenmek istiyorum. = Ich möchte wissen, ob die Wohnung einen Balkon hat."),
      card("Dairede ısıtma ve elektrik dahil mi? = Sind Heizung und Strom in der Miete inklusive?", "Kira ek masraflar dahil ne kadar? = Wie hoch ist die Miete mit Nebenkosten?", "Depozito ne kadar? = Wie hoch ist die Kaution?"),
      card("Daireyi ne zaman görebilirim? = Wann kann ich die Wohnung besichtigen?", "Daireyi yarın görebilir miyiz? = Können wir die Wohnung morgen besichtigen?", "Daireyi cumartesi görmek istiyorum. = Ich möchte die Wohnung am Samstag besichtigen."),
      card("Taşınırken bize yardım edebilir misin? = Kannst du uns beim Umzug helfen?", "Taşınmak için bir kamyonet kiraladık. = Wir haben für den Umzug einen Transporter gemietet.", "Taşınma çok yorucuydu. = Der Umzug war sehr anstrengend."),
      card("Merhaba, ben yeni komşunuz. = Hallo, ich bin Ihre neue Nachbarin. ≈ Hallo, ich bin Ihr neuer Nachbar.", "Biz üçüncü kata taşındık. = Wir sind in den dritten Stock eingezogen.", "Bir şeye ihtiyacınız olursa kapımı çalın. = Wenn Sie etwas brauchen, klingeln Sie bei mir."),
      card("Saat ondan sonra müzik çok yüksek olmamalı. = Nach zehn Uhr darf die Musik nicht zu laut sein.", "Çöpü ayrıştırmak zorundayız. = Wir müssen den Müll trennen.", "Merdiven boşluğunda bisiklet bırakmak yasak. = Im Treppenhaus darf man keine Fahrräder abstellen."),
      card("Komşularım çok yardımsever. = Meine Nachbarn sind sehr hilfsbereit.", "Üst kattaki komşu çok gürültü yapıyor. = Der Nachbar über mir ist sehr laut.", "Tatildeyken komşum çiçeklerimi suluyor. = Wenn ich im Urlaub bin, gießt meine Nachbarin meine Blumen."),
    ]),
]);

// ── Tema 4: İş ─────────────────────────────────────────────────────────
const t4 = theme("A2", 4, "İş ve meslek", [
  s(4, 1, "💼", "İşimi anlatıyorum", "weil · denn · als + meslek",
    "Sebep bildirirken: weil (fiil sona) ya da denn (normal sıra). Ich arbeite gern hier, weil die Kollegen nett sind. = …, denn die Kollegen sind nett.",
    [
      card("Bir hastanede hemşire olarak çalışıyorum. = Ich arbeite als Krankenpfleger in einem Krankenhaus. ≈ Ich arbeite als Krankenschwester in einem Krankenhaus.", "Bir bankada danışman olarak çalışıyorum. = Ich arbeite als Berater in einer Bank. ≈ Ich arbeite als Beraterin in einer Bank.", "Bir restoranda aşçı olarak çalışıyorum. = Ich arbeite als Koch in einem Restaurant. ≈ Ich arbeite als Köchin in einem Restaurant."),
      card("Burada seve seve çalışıyorum çünkü meslektaşlarım çok iyi. = Ich arbeite gern hier, weil meine Kollegen sehr nett sind. ≈ Ich arbeite gern hier, denn meine Kollegen sind sehr nett. § „denn“ ile de doğru; „denn“den sonra fiil sona gitmez, „weil“den sonra sona gider.", "İşimi seviyorum çünkü çok çeşitli. = Ich mag meine Arbeit, weil sie sehr abwechslungsreich ist.", "İşimden memnunum çünkü maaş iyi. = Ich bin mit meiner Arbeit zufrieden, weil das Gehalt gut ist."),
      card("Haftada kırk saat çalışıyorum. = Ich arbeite vierzig Stunden pro Woche.", "Yarı zamanlı çalışıyorum. = Ich arbeite Teilzeit.", "Vardiyalı çalışıyorum. = Ich arbeite im Schichtdienst."),
      card("Sabah yedide işe başlıyorum ve dörtte bitiriyorum. = Ich fange um sieben Uhr an und höre um vier Uhr auf.", "Mesaim saat sekizde başlıyor. = Meine Arbeit beginnt um acht Uhr.", "Bazen fazla mesai yapmak zorundayım. = Manchmal muss ich Überstunden machen."),
      card("Görevim müşterilere danışmanlık yapmak. = Meine Aufgabe ist es, Kunden zu beraten.", "Siparişleri kontrol etmekten sorumluyum. = Ich bin für die Bestellungen verantwortlich.", "Her gün çok e-posta yazıyorum ve telefonla görüşüyorum. = Ich schreibe jeden Tag viele E-Mails und telefoniere viel."),
      card("İşe yorgun geldim çünkü dün geç yattım. = Ich bin müde zur Arbeit gekommen, weil ich gestern spät ins Bett gegangen bin.", "Bugün evden çalışıyorum çünkü oğlum hasta. = Heute arbeite ich von zu Hause, weil mein Sohn krank ist.", "Geç kaldım çünkü tren gecikti. = Ich bin zu spät gekommen, weil der Zug Verspätung hatte."),
      card("Patronum çok anlayışlı. = Meine Chefin ist sehr verständnisvoll. ≈ Mein Chef ist sehr verständnisvoll.", "Ekibimiz küçük ama çok iyi. = Unser Team ist klein, aber sehr gut.", "Ofisimiz şehir merkezinde. = Unser Büro ist im Stadtzentrum."),
      card("İşimin en güzel yanı insanlarla çalışmak. = Das Schönste an meiner Arbeit ist die Arbeit mit Menschen.", "İşimin dezavantajı uzun çalışma saatleri. = Der Nachteil an meiner Arbeit sind die langen Arbeitszeiten.", "İşimde en çok sevdiğim şey ekip. = Was mir an meiner Arbeit am besten gefällt, ist das Team."),
    ]),
  s(4, 2, "🔎", "İş arıyorum", "dass · sich bewerben · Erfahrung",
    "„sich bewerben um / bei“: Ich bewerbe mich um die Stelle bei Ihrer Firma. Deneyim: Ich habe Erfahrung in … / als … „dass“ cümlesinde fiil sona gider.",
    [
      card("Yeni bir iş arıyorum. = Ich suche eine neue Stelle. ≈ Ich suche eine neue Arbeit. § „Stelle“ = pozisyon, „Arbeit“ = iş; ikisi de doğru.", "Yarı zamanlı bir iş arıyorum. = Ich suche eine Teilzeitstelle.", "Ofiste bir iş arıyorum. = Ich suche eine Stelle im Büro."),
      card("Bu pozisyona başvurmak istiyorum. = Ich möchte mich um diese Stelle bewerben.", "Firmanıza başvuruyorum. = Ich bewerbe mich bei Ihrer Firma.", "Geçen hafta üç pozisyona başvurdum. = Ich habe mich letzte Woche um drei Stellen beworben."),
      card("Satışta beş yıllık deneyimim var. = Ich habe fünf Jahre Erfahrung im Verkauf.", "Bu alanda hiç deneyimim yok. = Ich habe keine Erfahrung in diesem Bereich.", "Garson olarak deneyimim var. = Ich habe Erfahrung als Kellner. ≈ Ich habe Erfahrung als Kellnerin."),
      card("İlanınızı internette okudum. = Ich habe Ihre Anzeige im Internet gelesen.", "İlanınızı gazetede gördüm. = Ich habe Ihre Anzeige in der Zeitung gesehen.", "Bir arkadaşım bana bu pozisyondan bahsetti. = Eine Freundin hat mir von dieser Stelle erzählt."),
      card("İyi Almanca ve İngilizce konuştuğumu düşünüyorum. = Ich denke, dass ich gut Deutsch und Englisch spreche.", "Ekip içinde iyi çalışabildiğimi düşünüyorum. = Ich glaube, dass ich gut im Team arbeiten kann.", "Bu iş için uygun olduğumu düşünüyorum. = Ich denke, dass ich für diese Stelle geeignet bin."),
      card("Ehliyetim var. = Ich habe einen Führerschein.", "Bilgisayar bilgim iyi. = Ich habe gute Computerkenntnisse.", "Esnek çalışabiliyorum. = Ich kann flexibel arbeiten."),
      card("Ne zaman başlayabilirsiniz? = Wann können Sie anfangen?", "Gelecek aydan itibaren başlayabilirim. = Ich kann ab nächstem Monat anfangen.", "Hemen başlayabilirim. = Ich kann sofort anfangen."),
      card("Sizden haber almayı umuyorum. = Ich freue mich auf Ihre Antwort.", "Sizi bir görüşmede tanımaktan memnun olurum. = Ich freue mich auf ein Gespräch mit Ihnen.", "Saygılarımla. = Mit freundlichen Grüßen."),
    ]),
  s(4, 3, "☎️", "İş yerinde iletişim", "Könnten Sie …? · Bescheid sagen · Termin",
    "İş yerinde kibar rica için Konjunktiv II: Könnten Sie mir helfen? Würden Sie bitte …? Haber vermek: Bescheid sagen / geben.",
    [
      card("Bana bu konuda yardım edebilir misiniz? = Könnten Sie mir dabei helfen?", "Bunu bana bir kez daha açıklayabilir misiniz? = Könnten Sie mir das noch einmal erklären?", "Raporu bana e-postayla gönderebilir misiniz? = Könnten Sie mir den Bericht per E-Mail schicken?"),
      card("Bayan Meier'le görüşebilir miyim? = Kann ich bitte mit Frau Meier sprechen?", "Bay Schmidt'e bağlayabilir misiniz? = Können Sie mich bitte mit Herrn Schmidt verbinden?", "Kim arıyor? = Wer ist am Apparat?"),
      card("Maalesef şu an toplantıda. = Sie ist leider gerade in einer Besprechung. ≈ Er ist leider gerade in einer Besprechung.", "Bir mesaj bırakmak ister misiniz? = Möchten Sie eine Nachricht hinterlassen?", "Sizi daha sonra geri arayabilir mi? = Kann sie Sie später zurückrufen? ≈ Kann er Sie später zurückrufen?"),
      card("Bana haber verir misin? = Sagst du mir bitte Bescheid?", "Planlar değişirse size haber veririm. = Ich gebe Ihnen Bescheid, wenn sich die Pläne ändern.", "Toplantı iptal olursa bana haber verin. = Sagen Sie mir Bescheid, wenn die Besprechung ausfällt."),
      card("Toplantı ne zaman başlıyor? = Wann fängt die Besprechung an?", "Toplantı bir saat ertelendi. = Die Besprechung wurde um eine Stunde verschoben.", "Toplantıya maalesef katılamıyorum. = Ich kann leider nicht an der Besprechung teilnehmen."),
      card("Yarın izin almak istiyorum. = Ich möchte morgen freinehmen.", "Haftaya izindeyim. = Nächste Woche habe ich Urlaub.", "Temmuzda iki hafta izin alabilir miyim? = Kann ich im Juli zwei Wochen Urlaub nehmen?"),
      card("Bugün hastayım ve gelemiyorum. = Ich bin heute krank und kann leider nicht kommen.", "Doktor raporunu yarın gönderiyorum. = Ich schicke die Krankmeldung morgen.", "Umarım pazartesi tekrar çalışabilirim. = Ich hoffe, dass ich am Montag wieder arbeiten kann."),
      card("Bu işi cumaya kadar bitirmeliyim. = Ich muss diese Aufgabe bis Freitag erledigen.", "Proje gelecek hafta bitiyor. = Das Projekt ist nächste Woche fertig.", "Biraz daha zamana ihtiyacım var. = Ich brauche noch ein bisschen mehr Zeit."),
    ]),
]);

export const A2_THEMES_1_4: CumleTheme[] = [t1, t2, t3, t4];
