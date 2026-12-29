import SeoLanding, { InfoTable } from "@/components/marketing/SeoLanding";
import { A1_COURSE, formatTL } from "@/lib/billing/a1-live-campaign";
import { A1_SALE_PRICE } from "@/lib/billing/a1-sale";
import { getPricedProduct } from "@/lib/billing/pricing";
import { pageMeta, type QA } from "@/lib/seo";

const PATH = "/online-almanca-kursu";
export const metadata = pageMeta({
  path: PATH,
  title: "Online Almanca Kursu: Canlı Ders + Konuşturan Sistem | Almanca Okulum",
  description:
    "Evden online Almanca kursu: Rifat Hoca ile canlı dersler, ders kayıtları, seni konuşturan ve yazdıran çalışma sistemi. A1, A2, B1. Örnek dersi kayıt olmadan izle.",
});

const price = (slug: string) => formatTL((getPricedProduct(slug)?.amountKurus ?? 0) / 100);

const FAQ: QA[] = [
  {
    q: "Online Almanca kursu işe yarar mı?",
    a: "Derse katılmak tek başına yetmez; öğrendiğini söylemen ve yazman gerekir. Bizde her konuyu dersten sonra panelde sesli ve yazılı çalışırsın. Sana uyup uymadığını görmek için önce örnek dersi izle ve ücretsiz hesapla sistemi dene.",
  },
  {
    q: "Dersler canlı mı, kayıt mı?",
    a: "Canlı kursta dersler canlı yapılır ve kaydı panele eklenir. Dijital paketlerde ise hazır video derslerle kendi hızında ilerlersin.",
  },
  {
    q: "Hangi seviyeden başlamalıyım?",
    a: "Hiç bilmiyorsan A1'den başla. Daha önce çalıştıysan ücretsiz seviye testini çöz, sonucuna göre karar ver.",
  },
  {
    q: "Telefondan çalışabilir miyim?",
    a: "Evet. Dersler ve bütün çalışmalar telefon, tablet ve bilgisayar tarayıcısında açılır.",
  },
];

export default function Page() {
  return (
    <SeoLanding
      path={PATH}
      crumb="Online Almanca kursu"
      h1="Evden, konuşarak Almanca öğren"
      lead="Online Almanca kursumuzda dersi hocadan dinler, sonra sistemde aynı konuyu söyleyip yazarsın. Karar vermeden önce örnek dersi izle, paneli ücretsiz gez."
      faq={FAQ}
      secondary={{ href: "/register?level=A1&package=starter&free=true", label: "Sistemi ücretsiz dene" }}
    >
      <section>
        <h2>Canlı kurs mu, dijital paket mi?</h2>
        <InfoTable
          head={["", "A1 canlı kurs", "Dijital paket"]}
          rows={[
            ["Kime uygun?", "Hocayla, planlı ilerlemek isteyene", "Kendi hızında çalışmak isteyene"],
            ["Dersler", `Rifat Hoca ile ${A1_COURSE.liveLessons} canlı ders + ${A1_COURSE.examLessons} ders sınav hazırlığı`, "Hazır video dersler"],
            ["Soru sorma", "Derste hocaya", "Panelden ve WhatsApp'tan"],
            ["Konuşma ve yazma çalışması", "Var", "Var"],
            ["Başlangıç", `${A1_COURSE.termStart}, ${A1_COURSE.hours}`, "Hemen"],
            ["Seviyeler", "A1", "A1, A2, B1"],
            ["Fiyat", formatTL(A1_SALE_PRICE), `Başlangıç ücretsiz, Gelişim ${price("a1-practice")}, Zirve ${price("a1-master")}`],
          ]}
        />
        <p>
          Dijital paketlerin içeriğini <a href="/fiyatlar">Fiyatlar</a> sayfasında, canlı kursu{" "}
          <a href="/a1-canli-kurs">A1 canlı online kurs</a> sayfasında bulabilirsin.
        </p>
      </section>
      <section>
        <h2>Bir haftan nasıl geçer?</h2>
        <ul>
          <li>Pazartesi, Salı ve Çarşamba akşamı canlı derse katılırsın; her akşam üç ders.</li>
          <li>Aynı konunun cümlelerini Cümle Çalışması&apos;nda sesli söyler ve yazarsın.</li>
          <li>Kelimeleri Kelime Arenası&apos;nda oyunla tekrar edersin.</li>
          <li>Ustalık testini geçince sıradaki tema açılır.</li>
        </ul>
      </section>
      <section>
        <h2>Neden öğreniyorsun?</h2>
        <p>
          Eşinin yanına gideceksen <a href="/aile-birlesimi-a1-almanca-kursu">aile birleşimi A1 kursu</a>, sınava gireceksen{" "}
          <a href="/goethe-a1-sinavi-hazirlik">Goethe A1</a> veya <a href="/telc-sinavi-hazirlik">telc hazırlık</a> sayfasından devam et.
        </p>
      </section>
    </SeoLanding>
  );
}
