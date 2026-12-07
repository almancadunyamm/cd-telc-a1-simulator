import { card, station, theme, type CumleTheme } from "./types";

const s = (t: number, n: number, emoji: string, title: string, subtitle: string, tip: string, cards: ReturnType<typeof card>[]) =>
  station("B1", t, n, emoji, title, subtitle, tip, cards);

// ── Tema 9: Medya ve teknoloji ─────────────────────────────────────────
const t9 = theme("B1", 9, "Medya ve teknoloji", [
  s(9, 1, "💻", "Teknoloji ve günlük hayat", "darauf · davon · worauf · wovon",
    "Edatlı fiillerde şeylerden söz ederken da(r)- + edat: Ich warte darauf. Ich träume davon. Soru: Worauf wartest du? Wovon träumst du? İnsanlar için: Auf wen wartest du?",
    [
      card("Akıllı telefonum olmadan yaşayamam. = Ohne mein Smartphone kann ich nicht leben.", "İnternet olmadan çalışamam. = Ohne Internet kann ich nicht arbeiten.", "Bilgisayarım olmadan ders çalışamam. = Ohne meinen Computer kann ich nicht lernen."),
      card("Yeni telefonun gelmesini bekliyorum. = Ich warte darauf, dass mein neues Handy kommt.", "Güncellemenin bitmesini bekliyorum. = Ich warte darauf, dass das Update fertig ist.", "Paketin teslim edilmesini bekliyorum. = Ich warte darauf, dass das Paket geliefert wird."),
      card("Ne bekliyorsun? = Worauf wartest du?", "Neyi hayal ediyorsun? = Wovon träumst du?", "Neden bahsediyorsun? = Wovon sprichst du?"),
      card("Ondan hiç haberim yoktu. = Davon wusste ich nichts.", "Buna inanmıyorum. = Daran glaube ich nicht.", "Bundan eminim. = Davon bin ich überzeugt."),
      card("Fotoğraflarımı buluta kaydediyorum. = Ich speichere meine Fotos in der Cloud.", "Şifrelerimi düzenli olarak değiştiriyorum. = Ich ändere meine Passwörter regelmäßig.", "Önemli dosyaların yedeğini alıyorum. = Ich mache eine Sicherung von wichtigen Dateien."),
      card("Teknoloji hayatı kolaylaştırıyor ama bağımlılık da yapabiliyor. = Technik macht das Leben leichter, aber sie kann auch süchtig machen.", "İnternet sayesinde her şeye hızlıca ulaşabiliyoruz. = Dank des Internets können wir alles schnell finden.", "Yapay zekâ birçok mesleği değiştirecek. = Künstliche Intelligenz wird viele Berufe verändern."),
      card("Ebeveynlerime görüntülü konuşmanın nasıl yapıldığını açıkladım. = Ich habe meinen Eltern erklärt, wie ein Videoanruf funktioniert.", "Büyükanneme bir uygulamanın nasıl kullanıldığını gösterdim. = Ich habe meiner Oma gezeigt, wie man eine App benutzt.", "Meslektaşıma bu programın nasıl çalıştığını açıkladım. = Ich habe meinem Kollegen erklärt, wie dieses Programm funktioniert."),
      card("Çocukların ne kadar süre ekrana baktığını kontrol etmek önemli. = Es ist wichtig zu kontrollieren, wie lange Kinder auf Bildschirme schauen.", "Hangi bilgilerin doğru olduğunu anlamak bazen zor. = Manchmal ist es schwer zu erkennen, welche Informationen richtig sind.", "Verilerimizin nerede saklandığını bilmiyoruz. = Wir wissen nicht, wo unsere Daten gespeichert werden."),
    ]),
  s(9, 2, "📰", "Haberler ve sosyal medya", "Passiv · berichten über · es heißt, dass …",
    "Haber dili: Es wird berichtet, dass … / In der Zeitung steht, dass … / Laut einer Studie … „berichten über + Akk“: Die Zeitung berichtet über den Streik.",
    [
      card("Gazete grevden bahsediyor. = Die Zeitung berichtet über den Streik.", "Haberler seçimlerden bahsediyor. = Die Nachrichten berichten über die Wahlen.", "Televizyon kazadan bahsetti. = Das Fernsehen hat über den Unfall berichtet."),
      card("Gazetede fiyatların artacağı yazıyor. = In der Zeitung steht, dass die Preise steigen werden.", "Haberlerde yarın kar yağacağı söylendi. = In den Nachrichten wurde gesagt, dass es morgen schneit.", "İnternette yeni bir yasa çıkacağı yazıyor. = Im Internet steht, dass es ein neues Gesetz geben wird."),
      card("Bir araştırmaya göre gençler günde dört saat internette geçiriyor. = Laut einer Studie verbringen Jugendliche täglich vier Stunden im Internet.", "Bir ankete göre insanların çoğu haberleri internetten okuyor. = Laut einer Umfrage lesen die meisten Menschen die Nachrichten online.", "Uzmanlara göre çok fazla sosyal medya mutsuz ediyor. = Laut Experten macht zu viel Social Media unglücklich."),
      card("Sosyal medyada çok fazla yanlış haber yayılıyor. = In den sozialen Medien werden viele Falschnachrichten verbreitet.", "Bu video bir milyondan fazla izlendi. = Dieses Video wurde über eine Million Mal angesehen.", "Fotoğraflarım izinsiz paylaşıldı. = Meine Fotos wurden ohne Erlaubnis geteilt."),
      card("Bir haberin doğru olup olmadığını her zaman kontrol etmeliyiz. = Wir sollten immer prüfen, ob eine Nachricht stimmt.", "Kaynağın güvenilir olup olmadığına dikkat etmelisin. = Du solltest darauf achten, ob die Quelle seriös ist.", "Her şeye hemen inanmamalıyız. = Wir sollten nicht alles sofort glauben."),
      card("Haberleri genelde sabah radyodan dinliyorum. = Die Nachrichten höre ich meistens morgens im Radio.", "Ben gazeteyi tablette okuyorum. = Ich lese die Zeitung auf dem Tablet.", "Haberleri takip etmek için birkaç uygulama kullanıyorum. = Um die Nachrichten zu verfolgen, benutze ich mehrere Apps."),
      card("Sosyal medyanın avantajı, insanların kolayca iletişim kurabilmesi. = Der Vorteil von Social Media ist, dass Menschen leicht kommunizieren können.", "Dezavantajı ise çok zaman kaybettirmesi. = Der Nachteil ist aber, dass man viel Zeit verliert.", "Bence sosyal medya ölçülü kullanılmalı. = Meiner Meinung nach sollte man soziale Medien in Maßen nutzen."),
      card("Çocuklar sosyal medyayı kaç yaşından itibaren kullanmalı? = Ab welchem Alter sollten Kinder soziale Medien nutzen?", "Bence on altı yaşından önce olmamalı. = Meiner Meinung nach nicht vor sechzehn Jahren.", "Bu ebeveynlere bağlı. = Das hängt von den Eltern ab."),
    ]),
  s(9, 3, "🎙️", "Fikir bildirmek ve tartışmak", "Ich bin der Meinung, dass … · Das sehe ich anders",
    "Tartışma kalıpları: Ich bin der Meinung, dass … / Ich bin davon überzeugt, dass … / Da muss ich widersprechen. / Das ist ein guter Punkt, aber … / Was hältst du davon?",
    [
      card("Evden çalışmanın geleceğin modeli olduğu görüşündeyim. = Ich bin der Meinung, dass Homeoffice das Modell der Zukunft ist.", "Okullarda daha fazla bilgisayar dersi olması gerektiği görüşündeyim. = Ich bin der Meinung, dass es in Schulen mehr Informatikunterricht geben sollte.", "Herkesin iki dil bilmesi gerektiği görüşündeyim. = Ich bin der Meinung, dass jeder zwei Sprachen sprechen sollte."),
      card("Teknolojinin bizi daha yalnız yaptığına inanıyorum. = Ich bin davon überzeugt, dass Technik uns einsamer macht.", "Eğitimin en önemli şey olduğuna inanıyorum. = Ich bin davon überzeugt, dass Bildung das Wichtigste ist.", "Bu planın işe yarayacağına inanıyorum. = Ich bin davon überzeugt, dass dieser Plan funktioniert."),
      card("Bu konuda ne düşünüyorsun? = Was hältst du davon?", "Bu öneri hakkında ne düşünüyorsunuz? = Was halten Sie von diesem Vorschlag?", "Sence bu adil mi? = Findest du das fair?"),
      card("Bu iyi bir nokta ama ben farklı düşünüyorum. = Das ist ein guter Punkt, aber ich sehe das anders.", "Burada sana itiraz etmem gerekiyor. = Da muss ich dir widersprechen.", "Kısmen haklısın. = Da hast du teilweise recht."),
      card("Bir örnek vereyim: Benim kızım her gün iki saat oyun oynuyor. = Ich gebe ein Beispiel: Meine Tochter spielt jeden Tag zwei Stunden.", "Örneğin benim ülkemde bu çok farklı. = In meinem Heimatland ist das zum Beispiel ganz anders.", "Kendi deneyimimden biliyorum ki bu zor. = Aus eigener Erfahrung weiß ich, dass das schwer ist."),
      card("Bir yandan anlıyorum, öte yandan bu çözüm çok pahalı. = Einerseits verstehe ich das, andererseits ist diese Lösung sehr teuer.", "Hem avantajları hem de dezavantajları var. = Es gibt sowohl Vorteile als auch Nachteile.", "Bunun hem iyi hem de kötü tarafları var. = Das hat sowohl gute als auch schlechte Seiten."),
      card("Özetle, bence çocuklar için sınırlar önemli. = Zusammenfassend finde ich, dass Grenzen für Kinder wichtig sind.", "Sonuç olarak her şeyin ölçülüsünün iyi olduğu söylenebilir. = Abschließend kann man sagen, dass alles in Maßen gut ist.", "Son olarak şunu söylemek istiyorum: … = Zum Schluss möchte ich noch sagen: …"),
      card("Bu konuda bir uzlaşmaya varabilir miyiz? = Können wir uns in diesem Punkt einigen?", "Belki bir orta yol bulabiliriz. = Vielleicht können wir einen Kompromiss finden.", "Sanırım aynı fikirde değiliz ama bu da sorun değil. = Ich glaube, wir sind nicht einer Meinung, aber das ist auch okay."),
    ]),
]);

// ── Tema 10: Çevre ve toplum ───────────────────────────────────────────
const t10 = theme("B1", 10, "Çevre ve toplum", [
  s(10, 1, "🌍", "Çevre koruma", "man sollte · damit · um … zu",
    "Öneri: Man sollte … / Man könnte … / Es wäre besser, wenn … Amaç: damit (farklı özne) – um … zu (aynı özne): Ich fahre Rad, um die Umwelt zu schützen.",
    [
      card("Çevreyi korumak için bisiklete biniyorum. = Ich fahre Fahrrad, um die Umwelt zu schützen.", "Su tasarrufu yapmak için kısa duş alıyorum. = Ich dusche kurz, um Wasser zu sparen.", "Plastik çöpü azaltmak için bez çanta kullanıyorum. = Ich benutze eine Stofftasche, um Plastikmüll zu vermeiden."),
      card("Herkes daha az araba kullanmalı. = Man sollte weniger Auto fahren.", "Herkes daha az et yemeli. = Man sollte weniger Fleisch essen.", "Herkes enerji tasarrufu yapmalı. = Man sollte Energie sparen."),
      card("Daha fazla ağaç dikilebilir. = Man könnte mehr Bäume pflanzen.", "Çatılara güneş panelleri kurulabilir. = Man könnte Solaranlagen auf die Dächer bauen.", "Toplu taşıma ücretsiz yapılabilir. = Man könnte die öffentlichen Verkehrsmittel kostenlos machen."),
      card("Herkes çöpü ayırsa daha iyi olurdu. = Es wäre besser, wenn alle den Müll trennen würden.", "Daha az uçağa binsek daha iyi olurdu. = Es wäre besser, wenn wir weniger fliegen würden.", "Ürünler daha uzun dayansa daha iyi olurdu. = Es wäre besser, wenn die Produkte länger halten würden."),
      card("Çocuklarımız temiz bir dünyada yaşasın diye bir şeyler yapmalıyız. = Wir müssen etwas tun, damit unsere Kinder in einer sauberen Welt leben.", "İnsanlar bilgilensin diye bir kampanya yapılıyor. = Es wird eine Kampagne gemacht, damit die Menschen informiert sind.", "Hayvanlar korunsun diye yeni yasalar çıkarıldı. = Es wurden neue Gesetze gemacht, damit die Tiere geschützt werden."),
      card("İklim değişikliği en büyük sorunlardan biri. = Der Klimawandel ist eines der größten Probleme.", "Her yıl daha fazla aşırı hava olayı yaşanıyor. = Jedes Jahr gibt es mehr extreme Wetterereignisse.", "Buzullar giderek eriyor. = Die Gletscher schmelzen immer mehr."),
      card("Çöpler her hafta toplanıyor ve geri dönüştürülüyor. = Der Müll wird jede Woche abgeholt und recycelt.", "Eski piller özel kutulara atılmalı. = Alte Batterien müssen in spezielle Behälter geworfen werden.", "Cam şişeler renklerine göre ayrılıyor. = Glasflaschen werden nach Farben getrennt."),
      card("Küçük adımlar da önemli. = Auch kleine Schritte sind wichtig.", "Herkes kendi payına düşeni yapmalı. = Jeder sollte seinen Beitrag leisten.", "Tek başına dünyayı kurtaramazsın ama bir şeyler yapabilirsin. = Allein kannst du die Welt nicht retten, aber du kannst etwas tun."),
    ]),
  s(10, 2, "🏛️", "Toplum ve gelecek", "werden (Futur) · wahrscheinlich · vermutlich",
    "Gelecek tahmini: werden + mastar, çoğunlukla „wahrscheinlich, vermutlich, bestimmt“ ile: In zwanzig Jahren werden wir wahrscheinlich weniger arbeiten.",
    [
      card("Yirmi yıl sonra muhtemelen daha az çalışacağız. = In zwanzig Jahren werden wir wahrscheinlich weniger arbeiten.", "Gelecekte muhtemelen daha çok insan şehirlerde yaşayacak. = In Zukunft werden wahrscheinlich mehr Menschen in Städten leben.", "On yıl sonra arabalar muhtemelen kendi kendine gidecek. = In zehn Jahren werden Autos wahrscheinlich selbst fahren."),
      card("Fiyatlar muhtemelen artmaya devam edecek. = Die Preise werden vermutlich weiter steigen.", "Nüfus muhtemelen yaşlanacak. = Die Bevölkerung wird vermutlich älter werden.", "Birçok iş muhtemelen robotlar tarafından yapılacak. = Viele Arbeiten werden vermutlich von Robotern gemacht werden."),
      card("Bence gelecekte herkes evden çalışacak. = Ich glaube, dass in Zukunft alle von zu Hause arbeiten werden.", "Bence yeni teknolojiler hayatımızı kolaylaştıracak. = Ich glaube, dass neue Technologien unser Leben leichter machen werden.", "Bence insanlar daha bilinçli tüketecek. = Ich glaube, dass die Menschen bewusster konsumieren werden."),
      card("Yaşlıların bakımı büyük bir sorun haline geliyor. = Die Pflege von älteren Menschen wird zu einem großen Problem.", "Kiralar birçok aile için çok yüksek hale geldi. = Die Mieten sind für viele Familien zu hoch geworden.", "Yalnızlık birçok insan için sorun oluyor. = Einsamkeit wird für viele Menschen zum Problem."),
      card("Hükümet daha fazla uygun fiyatlı konut inşa etmeli. = Die Regierung sollte mehr bezahlbare Wohnungen bauen.", "Devlet aileleri daha çok desteklemeli. = Der Staat sollte Familien mehr unterstützen.", "Göçmenlere daha fazla dil kursu sunulmalı. = Man sollte Migranten mehr Sprachkurse anbieten."),
      card("Yaşlı insanların yalnız kalmaması için ne yapılabilir? = Was kann man tun, damit ältere Menschen nicht allein sind?", "Gençlerin iş bulması için ne yapılmalı? = Was sollte man tun, damit junge Leute eine Arbeit finden?", "Herkesin eşit fırsatlara sahip olması için ne yapılabilir? = Was kann man tun, damit alle die gleichen Chancen haben?"),
      card("Ben gönüllü olarak mültecilere Almanca öğretiyorum. = Ich unterrichte ehrenamtlich Geflüchtete in Deutsch.", "Mahallemizde ihtiyaç sahiplerine yemek dağıtıyoruz. = In unserem Viertel verteilen wir Essen an Bedürftige.", "Bir dernekte çocuklara ödevlerinde yardım ediyorum. = In einem Verein helfe ich Kindern bei den Hausaufgaben."),
      card("Herkesin bir şeyler katkıda bulunabileceğine inanıyorum. = Ich bin davon überzeugt, dass jeder etwas beitragen kann.", "Toplumun birlikte çalışması gerekiyor. = Die Gesellschaft muss zusammenarbeiten.", "Birbirimize daha çok yardım etmeliyiz. = Wir sollten einander mehr helfen."),
    ]),
  s(10, 3, "🗳️", "Öneriler ve çözümler", "Ich schlage vor, … · Wie wäre es, wenn …?",
    "Öneri sunmak: Ich schlage vor, dass … / Ich schlage vor, … zu … / Wie wäre es, wenn wir …? / Wir könnten doch … Kabul / ret: Das ist eine gute Idee. / Das halte ich für schwierig.",
    [
      card("Komşularla bir bahçe kurmayı öneriyorum. = Ich schlage vor, mit den Nachbarn einen Garten anzulegen.", "Bir sonraki toplantıyı online yapmayı öneriyorum. = Ich schlage vor, die nächste Besprechung online zu machen.", "Masrafları paylaşmayı öneriyorum. = Ich schlage vor, die Kosten zu teilen."),
      card("Herkesin bir şey getirmesini öneriyorum. = Ich schlage vor, dass jeder etwas mitbringt.", "Okulun daha fazla spor dersi sunmasını öneriyorum. = Ich schlage vor, dass die Schule mehr Sportunterricht anbietet.", "Belediyenin daha fazla bank koymasını öneriyorum. = Ich schlage vor, dass die Stadt mehr Bänke aufstellt."),
      card("Bir mahalle şenliği düzenlesek nasıl olur? = Wie wäre es, wenn wir ein Straßenfest organisieren?", "Hafta sonu birlikte parkı temizlesek nasıl olur? = Wie wäre es, wenn wir am Wochenende zusammen den Park aufräumen?", "Bir WhatsApp grubu kursak nasıl olur? = Wie wäre es, wenn wir eine WhatsApp-Gruppe gründen?"),
      card("Bu harika bir fikir, hemen başlayalım! = Das ist eine tolle Idee, fangen wir gleich an!", "Bunu zor buluyorum çünkü çok vakit alır. = Das halte ich für schwierig, weil es viel Zeit kostet.", "Bu fikir iyi ama bütçemiz yok. = Die Idee ist gut, aber wir haben kein Budget."),
      card("Kim neyi üstleniyor? = Wer übernimmt was?", "Ben davetiyeleri üstlenirim. = Ich übernehme die Einladungen.", "Sen içecekleri getirebilir misin? = Kannst du dich um die Getränke kümmern?"),
      card("Bir sonraki adımda ne yapmalıyız? = Was sollten wir als Nächstes tun?", "Önce bir plan yapalım, sonra görevleri dağıtalım. = Lass uns zuerst einen Plan machen, dann verteilen wir die Aufgaben.", "Bir sonraki hafta tekrar buluşalım. = Lass uns nächste Woche wieder treffen."),
      card("Buna ne dersin: cumartesi saat onda başlayalım. = Was hältst du davon: Wir fangen am Samstag um zehn Uhr an.", "Sana bir öneride bulunmak istiyorum. = Ich möchte dir einen Vorschlag machen.", "Başka bir önerin var mı? = Hast du einen anderen Vorschlag?"),
      card("Tamam, öyle yapalım. = Gut, dann machen wir es so.", "Anlaştık! = Abgemacht!", "Harika, o zaman cumartesi görüşürüz. = Super, dann sehen wir uns am Samstag."),
    ]),
]);

// ── Tema 11: Kültür ve boş zaman ───────────────────────────────────────
const t11 = theme("B1", 11, "Kültür ve boş zaman", [
  s(11, 1, "🎭", "Kültür etkinlikleri", "Adjektivdeklination · der beste · ein spannender",
    "Artikelsiz sıfat çekimi: gutes Essen, frischer Fisch, kaltes Wetter. Belirli artikelle: der spannende Film. Belirsiz: ein spannender Film. En: der beste, das schönste.",
    [
      card("Dün çok heyecanlı bir film izledik. = Gestern haben wir einen sehr spannenden Film gesehen.", "Geçen hafta çok ilginç bir sergiye gittik. = Letzte Woche waren wir in einer sehr interessanten Ausstellung.", "Dün akşam çok güzel bir konser dinledik. = Gestern Abend haben wir ein sehr schönes Konzert gehört."),
      card("Bu, şimdiye kadar gördüğüm en iyi tiyatro oyunuydu. = Das war das beste Theaterstück, das ich je gesehen habe.", "Bu, şimdiye kadar okuduğum en heyecanlı kitaptı. = Das war das spannendste Buch, das ich je gelesen habe.", "Bu, şimdiye kadar gittiğim en güzel konserdi. = Das war das schönste Konzert, auf dem ich je war."),
      card("Oyuncular harikaydı ama hikâye biraz sıkıcıydı. = Die Schauspieler waren toll, aber die Geschichte war etwas langweilig.", "Müzik çok güzeldi ama salon çok kalabalıktı. = Die Musik war sehr schön, aber der Saal war sehr voll.", "Sergi ilginçti ama biletler çok pahalıydı. = Die Ausstellung war interessant, aber die Eintrittskarten waren sehr teuer."),
      card("Bu filmi herkese tavsiye edebilirim. = Diesen Film kann ich jedem empfehlen.", "Bu kitabı okumanı mutlaka tavsiye ederim. = Ich empfehle dir unbedingt, dieses Buch zu lesen.", "Bu restoranı tavsiye etmezdim. = Dieses Restaurant würde ich nicht empfehlen."),
      card("Film gerçek bir hikâyeye dayanıyor. = Der Film basiert auf einer wahren Geschichte.", "Kitap savaştan sonraki zamanı anlatıyor. = Das Buch erzählt von der Zeit nach dem Krieg.", "Oyun iki kardeş hakkında. = Das Stück handelt von zwei Geschwistern."),
      card("Taze ekmek ve sıcak kahve olmadan bir sabah düşünemiyorum. = Ich kann mir einen Morgen ohne frisches Brot und heißen Kaffee nicht vorstellen.", "İyi müzik ve güzel insanlarla bir akşam harika olur. = Ein Abend mit guter Musik und netten Leuten ist wunderbar.", "Soğuk havada sıcak çay içmeyi severim. = Bei kaltem Wetter trinke ich gern heißen Tee."),
      card("Şehrimizde her yaz büyük bir müzik festivali var. = In unserer Stadt gibt es jeden Sommer ein großes Musikfestival.", "Bu hafta sonu ücretsiz bir açık hava sineması var. = Dieses Wochenende gibt es ein kostenloses Open-Air-Kino.", "Müzeler ayın ilk pazarı ücretsiz. = Die Museen sind am ersten Sonntag im Monat kostenlos."),
      card("Kültür hayatı burada Türkiye'dekinden farklı. = Das kulturelle Leben ist hier anders als in der Türkei.", "Burada tiyatroya gitmek çok yaygın. = Hier ist es sehr üblich, ins Theater zu gehen.", "Türk filmlerini özlüyorum. = Ich vermisse die türkischen Filme."),
    ]),
  s(11, 2, "🏃", "Hobiler ve dernekler", "seit · Mitglied sein · sich anmelden für",
    "Dernek hayatı: Mitglied in einem Verein sein, sich für einen Kurs anmelden, an etwas teilnehmen. Uzun süren: seit + Dativ ile Präsens: Ich spiele seit fünf Jahren Gitarre.",
    [
      card("Beş yıldır bir futbol kulübünün üyesiyim. = Ich bin seit fünf Jahren Mitglied in einem Fußballverein.", "İki yıldır bir korodayım. = Ich singe seit zwei Jahren in einem Chor.", "Geçen yıldan beri bir yürüyüş grubuna katılıyorum. = Seit letztem Jahr mache ich bei einer Wandergruppe mit."),
      card("Bir fotoğraf kursuna kaydoldum. = Ich habe mich für einen Fotokurs angemeldet.", "Bir dans kursuna kaydolmak istiyorum. = Ich möchte mich für einen Tanzkurs anmelden.", "Maraton için kaydoldun mu? = Hast du dich für den Marathon angemeldet?"),
      card("Gelecek ay bir yarışmaya katılıyorum. = Nächsten Monat nehme ich an einem Wettbewerb teil.", "Okulun tiyatro grubuna katılıyorum. = Ich nehme an der Theatergruppe der Schule teil.", "Hafta sonu bir atölyeye katıldım. = Am Wochenende habe ich an einem Workshop teilgenommen."),
      card("Bu hobi beni rahatlatıyor. = Dieses Hobby entspannt mich.", "Resim yapmak stresimi azaltıyor. = Malen hilft mir, Stress abzubauen.", "Bahçe işleri bana çok iyi geliyor. = Gartenarbeit tut mir sehr gut."),
      card("Bir dernekte yeni insanlarla tanışmak kolay. = In einem Verein ist es leicht, neue Leute kennenzulernen.", "Bir hobi sayesinde birçok arkadaş edindim. = Durch ein Hobby habe ich viele Freunde gefunden.", "Ortak bir hobi insanları birleştirir. = Ein gemeinsames Hobby verbindet Menschen."),
      card("Çocukluğumdan beri satranç oynuyorum. = Ich spiele seit meiner Kindheit Schach.", "Okuldan beri resim yapıyorum. = Ich male seit der Schulzeit.", "Taşındığımızdan beri bahçeyle uğraşıyorum. = Seitdem wir umgezogen sind, kümmere ich mich um den Garten."),
      card("Daha çok vaktim olsaydı enstrüman çalmayı öğrenirdim. = Wenn ich mehr Zeit hätte, würde ich ein Instrument lernen.", "Daha cesur olsaydım tiyatro oynardım. = Wenn ich mutiger wäre, würde ich Theater spielen.", "Daha yakın olsaydı her hafta yüzmeye giderdim. = Wenn es näher wäre, würde ich jede Woche schwimmen gehen."),
      card("Boş zamanımın çoğunu ailemle geçiriyorum. = Den größten Teil meiner Freizeit verbringe ich mit meiner Familie.", "Hafta içi hobilerim için çok az vaktim var. = Unter der Woche habe ich sehr wenig Zeit für meine Hobbys.", "Tatilde nihayet kitap okumaya vaktim oluyor. = Im Urlaub habe ich endlich Zeit zum Lesen."),
    ]),
  s(11, 3, "🎉", "Gelenekler ve bayramlar", "Präteritum · feiern · es ist Tradition, dass …",
    "Gelenekleri anlatırken: Bei uns ist es Tradition, dass … / Man feiert … mit … Geçmiş hatıralarda Präteritum: Als Kind freute ich mich immer auf das Zuckerfest.",
    [
      card("Bizde bayramda büyüklerin elini öpmek gelenektir. = Bei uns ist es Tradition, dass man an Feiertagen den Älteren die Hand küsst.", "Bizde yeni yılda bütün aile bir araya gelir. = Bei uns kommt an Silvester die ganze Familie zusammen.", "Bizde düğünler üç gün sürer. = Bei uns dauern Hochzeiten drei Tage."),
      card("Çocukken bayramı her zaman dört gözle beklerdim. = Als Kind freute ich mich immer auf das Fest.", "Çocukken bayramda yeni kıyafetler giyerdik. = Als Kind trugen wir an Feiertagen neue Kleider.", "Çocukken büyükannemin evinde toplanırdık. = Als Kind trafen wir uns bei meiner Oma."),
      card("Burada Noel çok büyük bir bayram. = Hier ist Weihnachten ein sehr großes Fest.", "Burada Paskalya'da yumurta boyanır. = Hier bemalt man an Ostern Eier.", "Burada 1 Ağustos'ta milli bayram kutlanır. = Hier wird am 1. August der Nationalfeiertag gefeiert."),
      card("Ramazan Bayramı'nı burada da kutluyoruz. = Das Zuckerfest feiern wir auch hier.", "Bayramda arkadaşlarımızı yemeğe davet ediyoruz. = An Feiertagen laden wir unsere Freunde zum Essen ein.", "Bayram için tatlı yapıyoruz. = Für das Fest backen wir Süßigkeiten."),
      card("Her iki kültürün bayramlarını kutlamayı güzel buluyorum. = Ich finde es schön, die Feste beider Kulturen zu feiern.", "Çocuklarımın her iki kültürü de tanımasını istiyorum. = Ich möchte, dass meine Kinder beide Kulturen kennenlernen.", "Farklı gelenekleri öğrenmek çok ilginç. = Es ist sehr interessant, andere Traditionen kennenzulernen."),
      card("Geçen Noel'de ilk kez bir Alman ailesinin yanındaydık. = Letztes Weihnachten waren wir zum ersten Mal bei einer deutschen Familie.", "Masa çok güzel hazırlanmıştı. = Der Tisch war sehr schön gedeckt.", "Herkes birbirine hediye verdi. = Alle schenkten einander etwas."),
      card("Bayramda ailemi çok özlüyorum. = An Feiertagen vermisse ich meine Familie sehr.", "Bu yıl bayramda Türkiye'ye gidemiyoruz. = Dieses Jahr können wir an den Feiertagen nicht in die Türkei fahren.", "Ailemle görüntülü konuşarak bayramlaşıyoruz. = Wir feiern mit unserer Familie per Videoanruf."),
      card("Senin ülkende en önemli bayram hangisi? = Welches ist das wichtigste Fest in deinem Land?", "Bu bayramı nasıl kutluyorsunuz? = Wie feiert ihr dieses Fest?", "Bu bayramda özel bir yemek var mı? = Gibt es an diesem Fest ein besonderes Essen?"),
    ]),
]);

// ── Tema 12: Sınav kalıpları ───────────────────────────────────────────
const t12 = theme("B1", 12, "Sınav kalıpları: yazma ve konuşma", [
  s(12, 1, "✉️", "Yarı resmî mektup", "Liebe Frau … · Ich wollte Sie fragen, ob …",
    "B1 sınavında üç tür mektup gelir: arkadaşa (Liebe/Lieber …, du), tanıdık birine yarı resmî (Liebe Frau Meier, Sie), resmî (Sehr geehrte …). Hitap ve kapanış uyumlu olmalı.",
    [
      card("Sevgili Bayan Meier, uzun zamandır görüşemedik. = Liebe Frau Meier, wir haben uns lange nicht gesehen.", "Sevgili Bay Wagner, davetiniz için çok teşekkür ederim. = Lieber Herr Wagner, vielen Dank für Ihre Einladung.", "Sevgili Bayan Brunner, umarım iyisinizdir. = Liebe Frau Brunner, ich hoffe, es geht Ihnen gut."),
      card("Size gelecek cumartesi vaktiniz olup olmadığını sormak istedim. = Ich wollte Sie fragen, ob Sie nächsten Samstag Zeit haben.", "Size kedime bakıp bakamayacağınızı sormak istedim. = Ich wollte Sie fragen, ob Sie auf meine Katze aufpassen können.", "Size bana yardım edip edemeyeceğinizi sormak istedim. = Ich wollte Sie fragen, ob Sie mir helfen könnten."),
      card("Maalesef toplantıya gelemiyorum çünkü bir doktor randevum var. = Leider kann ich nicht zur Versammlung kommen, weil ich einen Arzttermin habe.", "Maalesef kursa katılamıyorum çünkü o gün çalışmam gerekiyor. = Leider kann ich an dem Kurs nicht teilnehmen, weil ich an dem Tag arbeiten muss.", "Maalesef partinize gelemiyoruz çünkü tatildeyiz. = Leider können wir nicht zu Ihrer Feier kommen, weil wir im Urlaub sind."),
      card("Başka bir tarih önerebilir miyim? = Darf ich einen anderen Termin vorschlagen?", "Belki gelecek hafta buluşabiliriz. = Vielleicht können wir uns nächste Woche treffen.", "Size uyarsa salı akşamı gelebilirim. = Wenn es Ihnen passt, kann ich am Dienstagabend kommen."),
      card("Size bir haber vermek istiyorum: Bir bebeğimiz oldu! = Ich möchte Ihnen eine Neuigkeit mitteilen: Wir haben ein Baby bekommen!", "Size iyi bir haberim var: Sınavı geçtim! = Ich habe eine gute Nachricht für Sie: Ich habe die Prüfung bestanden!", "Size bildirmek isterim ki gelecek ay taşınıyoruz. = Ich möchte Ihnen mitteilen, dass wir nächsten Monat umziehen."),
      card("Yardımınız için çok teşekkür ederim, bunu hiç unutmayacağım. = Vielen Dank für Ihre Hilfe, das werde ich nie vergessen.", "Bize gösterdiğiniz anlayış için teşekkür ederim. = Vielen Dank für Ihr Verständnis.", "Bu kadar sabırlı olduğunuz için teşekkür ederim. = Danke, dass Sie so geduldig waren."),
      card("Cevabınızı bekliyorum. = Ich freue mich auf Ihre Antwort.", "Yakında görüşmek dileğiyle. = Ich hoffe, wir sehen uns bald.", "Ailenize selamlar. = Viele Grüße an Ihre Familie."),
      card("Sevgiler, Selin = Herzliche Grüße, Selin", "Selamlar, Murat = Viele Grüße, Murat", "Saygılarımla, Ayşe Demir = Mit freundlichen Grüßen, Ayşe Demir"),
    ]),
  s(12, 2, "🎤", "Sunum yapmak", "Zuerst möchte ich … · Kommen wir nun zu … · Zum Schluss",
    "Sunum yapısı: Giriş (Thema), kendi deneyimin, ülkendeki durum, artılar/eksiler + fikrin, kapanış. Geçiş kalıpları: Zuerst … / Danach … / Kommen wir nun zu … / Zum Schluss …",
    [
      card("Bugün size evden çalışma konusunu sunmak istiyorum. = Heute möchte ich Ihnen das Thema Homeoffice präsentieren.", "Sunumumun konusu: Çocuklar için sosyal medya. = Das Thema meiner Präsentation ist: Social Media für Kinder.", "Size bugün sağlıklı beslenme hakkında bir şeyler anlatmak istiyorum. = Ich möchte Ihnen heute etwas über gesunde Ernährung erzählen."),
      card("Sunumum dört bölümden oluşuyor. = Meine Präsentation besteht aus vier Teilen.", "Önce kendi deneyimlerimi anlatacağım. = Zuerst erzähle ich von meinen eigenen Erfahrungen.", "Sonra ülkemdeki durumu açıklayacağım. = Danach erkläre ich die Situation in meinem Heimatland."),
      card("Kendi deneyimim şöyle: İki yıldır evden çalışıyorum. = Meine eigene Erfahrung ist folgende: Ich arbeite seit zwei Jahren im Homeoffice.", "Benim ülkemde bu konu henüz çok yaygın değil. = In meinem Heimatland ist dieses Thema noch nicht so verbreitet.", "Türkiye'de birçok insan bunu farklı görüyor. = In der Türkei sehen viele Menschen das anders."),
      card("Şimdi avantajlara ve dezavantajlara geçelim. = Kommen wir nun zu den Vor- und Nachteilen.", "En büyük avantaj esneklik. = Der größte Vorteil ist die Flexibilität.", "Bir dezavantajı ise meslektaşlarla daha az temas. = Ein Nachteil ist aber der geringere Kontakt zu Kollegen."),
      card("Bana göre avantajlar dezavantajlardan daha ağır basıyor. = Meiner Meinung nach überwiegen die Vorteile.", "Kişisel görüşüm şu: … = Meine persönliche Meinung ist: …", "Bence her iki modelin karışımı en iyisi. = Ich finde, eine Mischung aus beiden Modellen ist am besten."),
      card("Son olarak, beni dinlediğiniz için teşekkür ederim. = Zum Schluss möchte ich mich für Ihre Aufmerksamkeit bedanken.", "Sorularınız varsa memnuniyetle cevaplarım. = Wenn Sie Fragen haben, beantworte ich sie gern.", "İlginiz için teşekkürler. = Vielen Dank für Ihre Aufmerksamkeit."),
      card("Sunumunu çok ilginç buldum. = Ich fand deine Präsentation sehr interessant.", "Özellikle kendi ülkenden verdiğin örnek hoşuma gitti. = Besonders gut hat mir das Beispiel aus deinem Heimatland gefallen.", "Bir sorum var: Sence bu ileride değişecek mi? = Ich habe eine Frage: Glaubst du, dass sich das in Zukunft ändern wird?"),
      card("Bu soruyu anlamadım, tekrar edebilir misiniz? = Ich habe die Frage nicht verstanden. Können Sie sie bitte wiederholen?", "Güzel bir soru, bunu biraz düşünmem gerekiyor. = Das ist eine gute Frage, darüber muss ich kurz nachdenken.", "Bu konuda maalesef pek bilgim yok. = Darüber weiß ich leider nicht so viel."),
    ]),
  s(12, 3, "🗣️", "Birlikte plan yapmak", "Sollen wir …? · Was meinst du? · Einverstanden",
    "Sınavdaki „birlikte bir şey planlama“ görevinde: öneri yap, partnerin önerisine tepki ver, uzlaş. Wollen wir …? / Sollen wir …? / Das ist eine gute Idee, aber … / Einverstanden!",
    [
      card("Meslektaşımız için bir veda partisi düzenleyelim mi? = Sollen wir für unsere Kollegin eine Abschiedsparty organisieren? ≈ Sollen wir für unseren Kollegen eine Abschiedsparty organisieren?", "Sınıfla bir gezi planlayalım mı? = Sollen wir mit der Klasse einen Ausflug planen?", "Komşumuza taşınmada yardım edelim mi? = Sollen wir unserem Nachbarn beim Umzug helfen?"),
      card("Ne zaman buluşalım? Cuma sana uyar mı? = Wann treffen wir uns? Passt dir Freitag?", "Nerede yapalım? Bizim evde mi, bir restoranda mı? = Wo machen wir das? Bei uns zu Hause oder in einem Restaurant?", "Kaç kişiyi davet edelim? = Wie viele Leute laden wir ein?"),
      card("Bence bir restoran daha pratik, çünkü kimse yemek yapmak zorunda kalmaz. = Ich finde ein Restaurant praktischer, weil dann niemand kochen muss.", "Bence evde yapmak daha kişisel ve daha ucuz. = Ich finde es zu Hause persönlicher und auch billiger.", "Bence cumartesi daha iyi, çünkü herkesin vakti var. = Ich finde Samstag besser, weil dann alle Zeit haben."),
      card("İyi fikir, ama bence bu çok pahalı. = Gute Idee, aber ich finde das zu teuer.", "Haklısın, öyle yapalım. = Du hast recht, so machen wir es.", "Hmm, emin değilim. Başka bir öneri yapayım mı? = Hm, ich bin nicht sicher. Darf ich einen anderen Vorschlag machen?"),
      card("Ben pastayı getirebilirim, sen de içecekleri alır mısın? = Ich kann den Kuchen mitbringen. Kaufst du die Getränke?", "Ben davetiyeleri yazarım, sen de odayı süsler misin? = Ich schreibe die Einladungen. Dekorierst du den Raum?", "Ben müziği hallederim, sen de yemeği organize eder misin? = Ich kümmere mich um die Musik. Organisierst du das Essen?"),
      card("Hediye için herkesten on frank toplayalım. = Lass uns von allen zehn Franken für das Geschenk sammeln.", "Ortak bir hediye alalım. = Lass uns ein gemeinsames Geschenk kaufen.", "Ona bir kitap ve çiçek alalım. = Lass uns ihr ein Buch und Blumen kaufen."),
      card("Tamam, o zaman özetleyelim: Cumartesi saat yedide, bizim evde. = Gut, dann fassen wir zusammen: Samstag um sieben Uhr bei uns.", "Yani sen içecekleri, ben de pastayı getiriyorum. = Also, du bringst die Getränke mit und ich den Kuchen.", "Her şeyi konuştuk sanırım. = Ich glaube, wir haben alles besprochen."),
      card("Anlaştık! = Einverstanden!", "Harika, çok güzel olacak! = Super, das wird bestimmt schön!", "O zaman cumartesi görüşürüz! = Dann bis Samstag!"),
    ]),
]);

export const B1_THEMES_9_12: CumleTheme[] = [t9, t10, t11, t12];
