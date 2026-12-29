import SeoLanding, { InfoTable } from "@/components/marketing/SeoLanding";
import { pageMeta, type QA } from "@/lib/seo";

const PATH = "/aile-birlesimi-a1-almanca-kursu";
export const metadata = pageMeta({
  path: PATH,
  title: "Aile Birleşimi A1 Almanca Kursu (Online, Canlı) | Almanca Okulum",
  description:
    "Aile birleşimi vizesi için A1 Almanca: hangi sertifika geçerli, sınavda ne sorulur, nasıl hazırlanılır? Rifat Hoca ile canlı online A1 kursu ve ücretsiz örnek ders.",
});

const FAQ: QA[] = [
  {
    q: "Aile birleşimi için telc A1 sertifikası geçerli mi?",
    a: "Türkiye'de alınan A1 belgelerinden Almanya temsilcilikleri yalnızca Goethe-Institut (Start Deutsch 1) ve ÖSD (Grundstufe Deutsch 1) sertifikalarını kabul ediyor. Türkiye'de alınan telc A1 aile birleşimi başvurusunda kabul edilmiyor.",
  },
  {
    q: "Sizin verdiğiniz sertifika vize için yeterli mi?",
    a: "Hayır. Kursumuzun sertifikası kursu tamamladığını gösterir, vize başvurusunda A1 sınav belgesinin yerine geçmez. Vize için Goethe ya da ÖSD A1 sınavını geçmen gerekir; kurs seni bu sınava hazırlar.",
  },
  {
    q: "A1 sertifikası ne kadar süre geçerli?",
    a: "Büyükelçiliğin eş vizesi bilgi notuna göre sertifikanın veriliş tarihi, başvuru sırasında 12 aydan eski olmamalı. Sınavı randevunu düşünerek planla.",
  },
  {
    q: "Hiç Almanca bilmiyorum, bu kursla başlayabilir miyim?",
    a: "Evet. Kurs alfabeden başlar. Dersi canlı izler, kaçırdığın dersin kaydını panelden açar, sonra aynı konuyu konuşarak ve yazarak çalışırsın.",
  },
  {
    q: "Dil şartından muaf olabilir miyim?",
    a: "Bazı durumlarda istisna var; örneğin eşin AB Mavi Kart sahibi olması gibi. Durumunu başvurmadan önce Almanya temsilciliğinin sayfasından kontrol et.",
  },
];

export default function Page() {
  return (
    <SeoLanding
      path={PATH}
      crumb="Aile birleşimi A1 kursu"
      h1="Aile birleşimi için A1 Almanca kursu"
      lead="Eşinin yanına gitmek için A1 belgesine ihtiyacın var ve sıfırdan başlıyorsun. Rifat Hoca'nın canlı dersleriyle öğren, sistemde söyleyerek ve yazarak çalış, Goethe ya da ÖSD sınavına hazır gir."
      faq={FAQ}
    >
      <section>
        <h2>Hangi A1 belgesi geçerli?</h2>
        <p>
          Sınava yazılmadan önce buna bak. Türkiye&apos;de alınan A1 belgelerinden aile birleşimi vizesi için yalnızca ikisi kabul ediliyor:
        </p>
        <InfoTable
          head={["Sınav", "Türkiye'den başvuruda"]}
          rows={[
            ["Goethe-Zertifikat A1: Start Deutsch 1", "✓ Kabul ediliyor"],
            ["ÖSD A1: Grundstufe Deutsch 1", "✓ Kabul ediliyor"],
            ["telc Deutsch A1 (Türkiye'de alınan)", "✗ Kabul edilmiyor"],
          ]}
        />
        <p>
          Belge, başvuru günü 12 aydan eski olmamalı. Şartlar değişebilir; başvurudan önce{" "}
          <a href="https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2769600-2769600" rel="noopener noreferrer" target="_blank">
            Büyükelçiliğin eş vizesi bilgi notunu
          </a>{" "}
          kontrol et.
        </p>
      </section>
      <section>
        <h2>Sınavda seni ne bekliyor?</h2>
        <p>Goethe A1 sınavı dört bölümden oluşur ve günlük hayattaki basit durumları ölçer:</p>
        <ul>
          <li>
            <b>Dinleme (20 dakika):</b> kısa konuşmalar, telefon mesajları ve anonslar.
          </li>
          <li>
            <b>Okuma (25 dakika):</b> kısa notlar, ilanlar ve tabelalar.
          </li>
          <li>
            <b>Yazma (20 dakika):</b> basit bir form doldurmak ve kısa bir mesaj yazmak.
          </li>
          <li>
            <b>Konuşma (15 dakika, grup hâlinde):</b> kendini tanıtmak, soru sorup cevaplamak, birinden bir şey rica etmek.
          </li>
        </ul>
        <p>
          Bölümlerin ayrıntısı için <a href="/goethe-a1-sinavi-hazirlik">Goethe A1 sınavına hazırlık</a> sayfasına bak.
        </p>
      </section>
      <section>
        <h2>En çok konuşma ve yazma zorlar</h2>
        <p>
          Ders videosu izlemek anlamayı geliştirir, ama sınavda kendi cümleni kurman istenir. Bu yüzden panelimizde Türkçe cümleyi görür,
          Almancasını sesli söylersin; duraklar bir yazma göreviyle biter. Sınava, cümle kurmaya alışmış olarak girersin.
        </p>
      </section>
    </SeoLanding>
  );
}
