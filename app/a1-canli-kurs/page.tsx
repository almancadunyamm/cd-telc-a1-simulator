import CampaignCta from "./CampaignCta";
import Footer from "@/app/components/Footer";
import A1SeatCounter from "@/components/a1-campaign/A1SeatCounter";
import Faq from "@/components/marketing/Faq";
import JsonLd from "@/components/marketing/JsonLd";
import SampleLesson from "@/components/marketing/SampleLesson";
import YoutubeComments from "@/components/reviews/YoutubeComments";
import { ReviewTeaser } from "@/components/reviews/ReviewList";
import SystemProof from "@/components/marketing/SystemProof";
import { A1_COURSE, formatTL, whatsappLink } from "@/lib/billing/a1-live-campaign";
import { A1_SALE_ACCESS_MONTHS, A1_SALE_PRICE } from "@/lib/billing/a1-sale";
import { ORGANIZATION_LD, SITE_URL, breadcrumbLd, faqLd, pageMeta, type QA } from "@/lib/seo";

const PATH = "/a1-canli-kurs";
const DESCRIPTION =
  "Rifat Hoca ile sıfırdan A1 canlı online Almanca kursu 26 Ocak'ta başlıyor: haftada 3 akşam, 56 ders, konuşturan ve yazdıran çalışma sistemi. Goethe ve ÖSD A1'e hazırlık. Örnek dersi izle.";
export const metadata = pageMeta({ path: PATH, title: "A1 Almanca Kursu Online, Canlı – Rifat Hoca ile 56 Ders | Almanca Okulum", description: DESCRIPTION });

const INCLUDED = [
  `${A1_COURSE.liveLessons} canlı ders: A1 konularının tamamı, sıfırdan`,
  `${A1_COURSE.examLessons} ders offline sınav hazırlığı, öğretmen rehberliğinde: Goethe, ÖSD ve telc A1 soru tipleri`,
  "Her dersin kaydı ve çalışma sayfaları",
  "Cümle Çalışması, Fino ile Öğren, Kelime Arenası ve Ustalık testleri",
  "Örnek deneme sınavları",
  "Kurs sonunda QR kodlu, doğrulanabilir katılım sertifikası",
];

const FAQ: QA[] = [
  {
    q: "Hiç Almanca bilmiyorum, katılabilir miyim?",
    a: "Evet. Kurs alfabe ve telaffuzdan başlar, A1'in sonuna kadar adım adım ilerler. Sayfadaki örnek ders A1'in ilk konusudur; düzeyini oradan görebilirsin.",
  },
  {
    q: "Derse katılamazsam ne olur?",
    a: "Her dersin kaydı paneline eklenir. Kaçırdığın dersi istediğin zaman izler, aynı konuyu panelde çalışırsın.",
  },
  {
    q: "Kurs ne zaman başlıyor?",
    a: `İlk ders 26 Ocak 2027 Salı, saat 20.00'de. Dersler Pazartesi, Salı ve Çarşamba akşamları ${A1_COURSE.hours} arasında (Türkiye saati), her akşam ${A1_COURSE.lessonsPerDay} ders olarak yapılır.`,
  },
  {
    q: "Kurs ne kadar sürüyor?",
    a: `Haftada ${A1_COURSE.lessonsPerWeek} dersle ${A1_COURSE.liveLessons} canlı konu dersi ${A1_COURSE.liveDuration} sürer. ${A1_COURSE.examLessons} derslik sınav hazırlığı offline'dır: öğretmenin yönlendirmesiyle kendi saatinde çalışırsın. Panelin ${A1_SALE_ACCESS_MONTHS} ay açık kalır.`,
  },
  {
    q: "Sınıflar kaç kişilik?",
    a: "Canlı derslerimiz ortalama 15–20 kişiyle yapılıyor. Anlamadığın yeri derste ve ders sonrasında hocana sorabilirsin.",
  },
  {
    q: "Aile birleşimi için uygun mu?",
    a: "Evet, kurs A1 sınavına hazırlar. Türkiye'den aile birleşimi başvurusunda Goethe ya da ÖSD A1 sınavını geçmen gerekir; kursun katılım sertifikası sınav belgesinin yerine geçmez.",
  },
  {
    q: "Ücrete neler dahil, taksit var mı?",
    a: `${formatTL(A1_SALE_PRICE)} kursun tamamıdır: ${A1_COURSE.totalLessons} ders, ders kayıtları ve ${A1_SALE_ACCESS_MONTHS} ay panel erişimi. Ödeme kredi kartıyla yapılır; taksit seçenekleri bankana göre değişir. Goethe veya ÖSD sınav ücreti dahil değildir.`,
  },
];

const COURSE_LD = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "A1 Canlı Online Almanca Kursu",
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  inLanguage: ["tr", "de"],
  educationalLevel: "A1",
  provider: { "@id": ORGANIZATION_LD["@id"], "@type": "EducationalOrganization", name: "Almanca Okulum", url: SITE_URL },
  offers: { "@type": "Offer", category: "Paid", price: A1_SALE_PRICE, priceCurrency: "TRY", url: `${SITE_URL}${PATH}` },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "Online",
    startDate: "2027-01-26",
    endDate: "2027-02-22",
    courseSchedule: { "@type": "Schedule", repeatFrequency: "Weekly", repeatCount: 5, byDay: ["https://schema.org/Monday", "https://schema.org/Tuesday", "https://schema.org/Wednesday"], startTime: "20:00", endTime: "22:00", scheduleTimezone: "Europe/Istanbul" },
    instructor: { "@type": "Person", name: "Rifat Hoca" },
  },
};

export default function A1CanliKursPage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F5F8FD] text-[#121D34]">
      <JsonLd data={[ORGANIZATION_LD, COURSE_LD, breadcrumbLd("A1 canlı online kurs", PATH), faqLd(FAQ)]} />
      <header className="border-b border-[#E3E9F5] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3 sm:py-4">
          <a href="/" className="shrink-0" aria-label="Almanca Okulum ana sayfa">
            <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-9 w-auto object-contain sm:h-11" />
          </a>
          <a href="/login" className="whitespace-nowrap rounded-xl border border-[#DCE4F5] px-3.5 py-2 text-[15px] font-bold text-[#224DE2] hover:border-[#224DE2] sm:px-5">
            Giriş yap
          </a>
        </div>
      </header>

      {/* Giriş: söz + gerçek ders */}
      <section className="mx-auto grid max-w-5xl gap-6 px-4 pb-10 pt-6 sm:pt-10 lg:grid-cols-2 lg:items-center lg:gap-10">
        <div>
          <h1 className="text-[2.1rem] font-black leading-[1.08] tracking-tight sm:text-5xl">
            A1 Almanca kursu: <span className="text-[#224DE2]">canlı ders, bol konuşma</span>
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            Rifat Hoca ile sıfırdan başla, haftada üç akşam canlı derste A1 konularını öğren. Dersten sonra sistemde aynı konuyu sesli söyler ve yazarsın;
            öğrenmeden sıradaki konuya geçmezsin.
          </p>
          <A1SeatCounter className="mt-4" />
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <a href="#ucret" className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#224DE2] px-6 text-base font-black text-white hover:bg-[#1a3fc0]">
              Kursa kayıt ol
            </a>
            <a
              href="/register?level=A1&package=starter&free=true"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl border-2 border-[#C9D6F3] bg-white px-6 text-base font-black text-[#224DE2] hover:border-[#224DE2]"
            >
              Önce sistemi ücretsiz gez
            </a>
          </div>
        </div>
        <SampleLesson />
      </section>

      <SystemProof />

      {/* İçerik + ücret */}
      <section id="ucret" className="mx-auto grid max-w-5xl scroll-mt-4 gap-6 px-4 pb-10 md:grid-cols-[minmax(0,1fr)_minmax(0,23rem)] md:items-start">
        <div>
          <h2 className="text-2xl font-black sm:text-3xl">Kursta neler var?</h2>
          <ul className="mt-4 space-y-3">
            {INCLUDED.map((f) => (
              <li key={f} className="flex items-start gap-3 text-base leading-6">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-sm font-black text-white" aria-hidden="true">
                  ✓
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex gap-4 rounded-3xl border border-[#DCE4F5] bg-white p-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#224DE2] text-xl font-black text-white" aria-hidden="true">
              RH
            </span>
            <div>
              <h2 className="text-lg font-black">Öğretmenin: Rifat Hoca</h2>
              <p className="mt-1 text-[15px] leading-6 text-slate-600">
                Dersleri kendisi anlatır. Tarzını merak ediyorsan yukarıdaki örnek dersi izle; canlı dersler de aynı anlatımla ilerler.
              </p>
            </div>
          </div>
        </div>

        <aside aria-labelledby="ucret-baslik" className="rounded-3xl border-2 border-[#C9D6F3] bg-white p-5 shadow-lg sm:p-6 md:sticky md:top-4">
          <h2 id="ucret-baslik" className="text-sm font-bold text-slate-500">
            A1 canlı online kurs
          </h2>
          <p className="mt-1 text-4xl font-black text-[#224DE2]" data-role="a1-price">
            {formatTL(A1_SALE_PRICE)}
          </p>
          <p className="mt-1 text-sm text-slate-600">Kursun tamamı · kartına göre taksit seçenekleri</p>
          <dl className="mt-4 divide-y divide-[#E3E9F5] border-y border-[#E3E9F5] text-[15px]">
            {[
              ["İlk ders", "26 Ocak 2027 Salı"],
              ["Günler", "Pzt, Sal, Çar"],
              ["Saat", `${A1_COURSE.hours} (Türkiye)`],
              ["Haftada", `${A1_COURSE.lessonsPerWeek} ders`],
              ["Canlı ders", `${A1_COURSE.liveLessons} ders`],
              ["Sınav hazırlığı", `${A1_COURSE.examLessons} ders, offline`],
              ["Toplam", `${A1_COURSE.totalLessons} ders`],
              ["Panel erişimi", `${A1_SALE_ACCESS_MONTHS} ay`],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 py-2.5">
                <dt className="text-slate-500">{k}</dt>
                <dd className="text-right font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <CampaignCta />
          <a
            href={whatsappLink("Merhaba, 26 Ocak'ta başlayan A1 canlı kurs hakkında bilgi almak istiyorum.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 flex min-h-12 items-center justify-center rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-5 text-center text-base font-black text-emerald-800 hover:bg-emerald-100"
          >
            WhatsApp&apos;tan soru sor
          </a>
        </aside>
      </section>

      <YoutubeComments className="!max-w-5xl" />
      <ReviewTeaser className="!max-w-5xl" />

      <Faq items={FAQ} />

      <p className="mx-auto max-w-5xl px-4 text-[15px] text-slate-600">
        Belgeyi vize için mi alacaksın?{" "}
        <a href="/aile-birlesimi-a1-almanca-kursu" className="font-bold text-[#224DE2] underline">
          Aile birleşimi A1 rehberi
        </a>{" "}
        ·{" "}
        <a href="/goethe-a1-sinavi-hazirlik" className="font-bold text-[#224DE2] underline">
          Goethe A1 sınavı
        </a>
      </p>
      <Footer />
    </main>
  );
}
