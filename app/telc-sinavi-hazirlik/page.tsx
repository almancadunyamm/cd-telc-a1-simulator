import SeoLanding, { InfoTable } from "@/components/marketing/SeoLanding";
import { pageMeta, type QA } from "@/lib/seo";

const PATH = "/telc-sinavi-hazirlik";
export const metadata = pageMeta({
  path: PATH,
  title: "telc Sınavına Hazırlık: A2 ve B1 Online Alıştırmalar | Almanca Okulum",
  description:
    "telc Almanca sınavına online hazırlan: A2 ve B1 için gerçek sınav düzeninde ücretsiz alıştırmalar, Türkçe açıklamalar, konuşma ve yazma çalışması.",
});

const FAQ: QA[] = [
  {
    q: "telc sınavı hangi durumda işe yarar?",
    a: "telc, Almanya'da birçok kurumun kabul ettiği bir Almanca sınavıdır. Hangi belgenin geçerli olduğuna başvurduğun kurum karar verir; sınava yazılmadan önce kuruma sor.",
  },
  {
    q: "Aile birleşimi vizesi için telc A1 alabilir miyim?",
    a: "Türkiye'den başvuruyorsan hayır. Almanya temsilcilikleri Türkiye'de alınan A1 belgelerinden yalnızca Goethe ve ÖSD'yi kabul ediyor.",
  },
  {
    q: "telc mi, Goethe mi daha kolay?",
    a: "İkisi de aynı Avrupa dil seviyelerini ölçer; soru düzenleri farklıdır. Kolaylığa göre değil, belgeyi isteyen kurumun hangisini kabul ettiğine göre seç.",
  },
  {
    q: "Alıştırmalar ücretsiz mi?",
    a: "Sınav Hazırlık sayfasındaki örnek bölümleri kayıt olmadan ücretsiz çözebilirsin. Tüm setler ve denemeler öğrenci panelindeki paketlerde yer alır.",
  },
];

export default function Page() {
  return (
    <SeoLanding
      path={PATH}
      crumb="telc sınavına hazırlık"
      h1="telc sınavına online hazırlık"
      lead="Gerçek sınav düzeninde bölüm bölüm çöz, yanlışının Türkçe açıklamasını oku, konuşma ve yazmayı sesli ve yazılı çalış."
      faq={FAQ}
      cta={{ href: "/sinav-hazirlik", label: "Ücretsiz alıştırma çöz" }}
      showCourse={false}
    >
      <section>
        <h2>Önce doğru sınavı seç</h2>
        <p>Sınav ücretini ödemeden önce belgeyi nerede kullanacağını netleştir.</p>
        <InfoTable
          head={["Amacın", "Bakman gereken"]}
          rows={[
            ["Türkiye'den aile birleşimi (A1)", <a key="a" href="/aile-birlesimi-a1-almanca-kursu">Goethe veya ÖSD A1; telc kabul edilmiyor</a>],
            ["Almanya'daki bir kurum için belge", "Kurumun kabul ettiği sınav listesi"],
            ["Seviyeni görmek", <a key="b" href="/almanca-seviye-tespit-sinavi">Ücretsiz seviye testi</a>],
          ]}
        />
      </section>
      <section>
        <h2>telc hazırlığında ne yapacaksın?</h2>
        <ul>
          <li>Okuma ve dil bilgisi (Sprachbausteine) bölümlerini gerçek sınav düzeninde çözersin.</li>
          <li>Yanlışlarının nedenini Türkçe okursun.</li>
          <li>Dinleme kayıtlarını dinleyip soruları cevaplarsın.</li>
          <li>Cümle Çalışması&apos;nda sınavda işine yarayan cümleleri sesli söyler ve yazarsın.</li>
        </ul>
        <p>
          <a href="/sinav-hazirlik">Sınav Hazırlık</a> sayfasından seviyeni ve sınavını seçip hemen başlayabilirsin.
        </p>
      </section>
    </SeoLanding>
  );
}
