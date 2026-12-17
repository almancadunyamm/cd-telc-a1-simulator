import type { Metadata } from "next";
import CampaignCta from "./CampaignCta";
import FriendInviteNotice from "./FriendInviteNotice";
import A1SeatCounter from "@/components/a1-campaign/A1SeatCounter";
import {
  A1_CAMPAIGN_FACTS,
  A1_CAMPAIGN_FEATURES,
  A1_COURSE,
  formatTL,
  whatsappLink,
} from "@/lib/billing/a1-live-campaign";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://almancaokulum.com";

export const metadata: Metadata = {
  title: "Sıfırdan Almanca A1 Canlı Online Kurs – 2 Ayda 56 Ders | Almanca Okulum",
  description:
    "2 ayda A1: haftada 4 ders, 32 canlı ders + 24 ders sınav hazırlığı = toplam 56 ders. Uzman öğretmenle canlı dersler, ders kayıtları ve QR kodlu doğrulanabilir sertifika. Aylık 2.000 TL, peşin 3.500 TL.",
  alternates: { canonical: `${SITE_URL}/a1-canli-kurs` },
  openGraph: {
    title: "Sıfırdan Almanca A1 Canlı Online Kurs – Almanca Okulum",
    description: "2 ayda A1 · toplam 56 ders · QR kodlu sertifika. Bu linkle kaydolana ilk ödemede 500 TL indirim.",
    url: `${SITE_URL}/a1-canli-kurs`,
    type: "website",
  },
};

const WHY = [
  {
    icon: "🎥",
    t: "Canlı ve etkileşimli dersler",
    d: "Öğretmeninle aynı anda dersteysin: soru sorarsın, konuşursun, anında düzeltme alırsın.",
  },
  {
    icon: "🗺️",
    t: "Planlı, sınav odaklı program",
    d: "Haftada 4 dersle A1'in bütün konuları 2 ayda tamamlanır; 24 derslik sınav hazırlığı telc, Goethe ve ÖSD A1 formatına göre kurgulanmıştır.",
  },
  {
    icon: "📚",
    t: "Ders bitince de yanındayız",
    d: "Ders kayıtları, PDF özetler, kelime çalışmaları ve online testlerle her gün tekrar edersin.",
  },
  {
    icon: "🎓",
    t: "Doğrulanabilir sertifika",
    d: "Kursu tamamlayınca QR kodlu sertifikan hazırlanır; işveren ya da kurumlar QR'ı okutup sertifikanı doğrulayabilir.",
  },
];

const CAN_DO = [
  "Kendini ve aileni tanıtmak, basit sorular sorup cevaplamak",
  "Alışverişte, restoranda ve yol sorarken günlük kalıpları kullanmak",
  "Saat, tarih ve randevu konuşmak; basit form doldurmak",
  "Kısa ilanları, tabelaları ve mesajları anlamak",
  "Kısa e-posta ve mesaj yazmak",
  "A1 sınavının Lesen, Hören, Schreiben ve Sprechen bölümlerine hazır olmak",
];

const FAQ = [
  {
    q: "Hiç Almanca bilmiyorum, katılabilir miyim?",
    a: "Evet. Kurs tamamen sıfırdan başlar; alfabe ve telaffuzdan başlayarak A1'in sonuna kadar adım adım ilerler.",
  },
  {
    q: "Derse katılamazsam ne olur?",
    a: "Her dersin kaydı paneline eklenir. Kaçırdığın dersi istediğin zaman izleyip konuyu tamamlayabilirsin.",
  },
  {
    q: "Kurs ne zaman başlıyor?",
    a: `Yeni dönem ${A1_COURSE.termStart}nda başlıyor. Kesin başlangıç günü ve ders saatleri kayıt olan öğrencilere ayrıca bildirilir. Sorun için WhatsApp'tan bize yazabilirsin.`,
  },
  {
    q: "Sınıflar kaç kişilik?",
    a: "Canlı derslerimiz ortalama 15–20 kişiyle yapılıyor. Anlamadığın yerlerde ders sırasında ve ders sonrasında her zaman hocanla etkileşim kurabilir, soru sorabilirsin.",
  },
  {
    q: "Sertifika veriliyor mu?",
    a: "Evet. Kursu tamamlayan öğrencilere QR kodlu, internetten doğrulanabilir katılım sertifikası verilir. Resmî A1 sertifikası için telc, Goethe ya da ÖSD sınavına girmen gerekir; kurs seni bu sınava hazırlar.",
  },
  {
    q: "Aylık ödeme nasıl oluyor?",
    a: `İlk ay kayıt olurken kartından ${formatTL(A1_COURSE.monthly)} çekilir. 1. ay bitmeden panelinde hatırlatma çıkar; tek tuşla 2. ayı ödersin. Ödemezsen ${A1_COURSE.graceDays} gün ek süren olur, sonra kurs erişimin durur; ödediğinde kaldığın yerden devam edersin.`,
  },
  {
    q: "Peşin ödersem ne kazanırım?",
    a: `Kursun tamamı (2 ay, ${A1_COURSE.totalLessons} ders) ${formatTL(A1_COURSE.pesin)}: aylık ödemeye göre ${formatTL(A1_COURSE.total - A1_COURSE.pesin)} daha avantajlı. Kartla ödemede taksit seçenekleri bankana göre değişir.`,
  },
  {
    q: "Arkadaşımı getirirsem ne olur?",
    a: `Ödemeden sonra panelinde sana özel bir davet linki çıkar. Bu linkle gelen arkadaşın ilk ödemesinde ${formatTL(A1_COURSE.friendDiscount)} indirim alır; sen de kursa katılan her arkadaşın için ${formatTL(A1_COURSE.referralReward)} kazanırsın. Kazanç, arkadaşının ödemesinden 7 gün (iade süresi) sonra kesinleşir ve IBAN'ına ödenir.`,
  },
];

const STEPS = [
  { t: "Kayıt ol", d: "Adını, e-postanı ve şifreni gir; hesabın hemen açılır." },
  { t: "Ödeme planını seç", d: "Aylık 2.000 TL ya da peşin 3.500 TL; ödeme kredi kartıyla, güvenli ödeme sayfasında." },
  { t: "Arkadaşını davet et", d: "Panelindeki davet linkini paylaş; her arkadaşın için 1.000 TL kazan, arkadaşın 500 TL indirim alsın." },
  { t: "Derse başla", d: "Kaydın onaylanınca kursun panelinde açılır, ders günü ve saati sana bildirilir." },
];

const ink = "#121D34";

export default function A1CanliKursPage() {
  const save = A1_COURSE.total - A1_COURSE.pesin;
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F5F8FD]" style={{ color: ink }}>
      <header className="border-b border-[#E3E9F5] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3 sm:py-4">
          <a href="/" className="shrink-0" aria-label="Almanca Okulum ana sayfa">
            <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-9 w-auto object-contain sm:h-11" />
          </a>
          <a
            href="/login"
            className="whitespace-nowrap rounded-xl border border-[#DCE4F5] px-3.5 py-2 text-[15px] font-bold text-[#224DE2] hover:border-[#224DE2] sm:px-5"
          >
            Giriş yap
          </a>
        </div>
      </header>

      {/* Giriş */}
      <section className="mx-auto max-w-5xl px-4 pb-6 pt-6 sm:pt-12">
        <p className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-orange-700">
          <span className="h-2 w-2 rounded-full bg-orange-500 motion-safe:animate-pulse" aria-hidden="true" />
          Canlı online kurs · Yeni dönem
        </p>
        <h1 className="mt-3 text-[2.1rem] font-black leading-[1.05] tracking-tight sm:text-6xl">
          Sıfırdan Almanca
          <span className="mt-1 block">
            <span className="text-orange-500">A1</span> <span className="text-[#224DE2]">Kursu</span>
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Uzman öğretmenle canlı derslerde, planlı ve sınava yönelik bir programla A1 seviyesini 2 ayda tamamla:
          haftada 4 ders, toplam 56 ders. Ders kayıtları, çalışma materyalleri ve online testlerle her adımda
          yanındayız; kurs sonunda QR kodlu, doğrulanabilir sertifikanı al.
        </p>

        <div className="mt-5 flex items-center gap-3 rounded-3xl bg-gradient-to-r from-orange-500 to-orange-400 p-4 text-white shadow-md sm:inline-flex sm:pr-8">
          <span className="text-5xl font-black leading-none sm:text-6xl">{A1_COURSE.totalLessons}</span>
          <span className="text-sm font-bold leading-5 sm:text-base">
            ders
            <span className="block text-xs font-semibold text-white/90 sm:text-sm">
              {A1_COURSE.liveLessons} canlı ders + {A1_COURSE.examLessons} ders sınav hazırlığı
            </span>
          </span>
        </div>

        <A1SeatCounter className="mt-3 sm:max-w-md" />

        <ul className="mt-3 grid grid-cols-2 gap-2 sm:max-w-3xl sm:grid-cols-4 sm:gap-3">
          {A1_CAMPAIGN_FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-[#DCE4F5] bg-white p-3 text-center sm:p-4">
              <p className="text-[11px] font-bold text-slate-500 sm:text-xs">{f.label}</p>
              <p className="mt-0.5 text-base font-black leading-tight sm:text-lg">{f.value}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Neden bu kurs + ücret kartı */}
      <section className="mx-auto grid max-w-5xl gap-4 px-4 pb-8 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-start">
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-black sm:text-2xl">Neden bu kurs?</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {WHY.map((w) => (
                <li key={w.t} className="rounded-2xl border border-[#DCE4F5] bg-white p-4">
                  <span className="text-2xl" aria-hidden="true">
                    {w.icon}
                  </span>
                  <p className="mt-1.5 font-black leading-tight">{w.t}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{w.d}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#DCE4F5] bg-white p-5 sm:p-6">
            <h2 className="text-xl font-black">Kursa neler dahil?</h2>
            <ul className="mt-3 space-y-2.5">
              {A1_CAMPAIGN_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[15px] leading-6">
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-sm font-black text-white"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside
          aria-labelledby="ucret-baslik"
          className="rounded-3xl border-2 border-orange-200 bg-white p-5 shadow-lg sm:p-6 md:sticky md:top-4"
        >
          <h2 id="ucret-baslik" className="text-sm font-black uppercase tracking-wide text-slate-500">
            Kurs ücreti
          </h2>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="text-4xl font-black text-[#224DE2]">{formatTL(A1_COURSE.monthly)}</span>
            <span className="text-sm font-bold text-slate-500">/ ay</span>
          </p>
          <p className="text-sm text-slate-600">
            {A1_COURSE.months} ay · {A1_COURSE.totalLessons} ders · toplam {formatTL(A1_COURSE.total)}
          </p>

          <div className="mt-3 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-3.5">
            <p className="flex items-center justify-between gap-2">
              <span className="font-black">⭐ Peşin ödeme</span>
              <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-black text-white">
                {formatTL(save)} avantaj
              </span>
            </p>
            <p className="mt-0.5 text-2xl font-black text-emerald-700">{formatTL(A1_COURSE.pesin)}</p>
            <p className="text-xs text-emerald-900">Kursun tamamı, kredi kartıyla</p>
          </div>

          <div className="mt-2 rounded-2xl bg-orange-50 p-3.5 text-sm leading-6 text-orange-950">
            <p className="font-black">🎁 Arkadaşını getir, {formatTL(A1_COURSE.referralReward)} kazan!</p>
            <p className="text-xs leading-5">Arkadaşın da {formatTL(A1_COURSE.friendDiscount)} indirimle kaydolur.</p>
          </div>

          <FriendInviteNotice discount={A1_COURSE.friendDiscount} />
          <A1SeatCounter className="mt-2" />

          <CampaignCta />

          <a
            href={whatsappLink("Merhaba, A1 Canlı Online Kurs hakkında bilgi almak istiyorum.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-center text-sm font-bold text-slate-500 hover:text-slate-800"
          >
            Sorun mu var? WhatsApp&apos;tan yaz →
          </a>
        </aside>
      </section>

      {/* Kurs sonunda */}
      <section aria-labelledby="sonunda-baslik" className="mx-auto max-w-5xl px-4 pb-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#224DE2] to-[#3B6CF5] p-5 text-white sm:p-8">
          <h2 id="sonunda-baslik" className="text-xl font-black sm:text-2xl">
            Kurs sonunda neler yapabileceksin?
          </h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {CAN_DO.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-[15px] leading-6">
                <span className="mt-0.5 font-black text-orange-300" aria-hidden="true">
                  ✓
                </span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-white/10 p-4 sm:flex-row sm:items-center">
            <span className="text-3xl" aria-hidden="true">
              🎓
            </span>
            <p className="text-sm leading-6">
              <b>QR kodlu, doğrulanabilir sertifika:</b> Kursu tamamladığında adına sertifika hazırlanır. Sertifikadaki
              QR kod okutulunca belgenin gerçek olduğu Almanca Okulum sitesinde doğrulanır.
            </p>
          </div>
        </div>
      </section>

      {/* Arkadaşını getir */}
      <section aria-labelledby="davet-baslik" className="mx-auto max-w-5xl px-4 pb-8">
        <div className="rounded-3xl border-2 border-orange-200 bg-white p-5 sm:p-8">
          <p className="text-xs font-black uppercase tracking-wide text-orange-600">Arkadaşını getir</p>
          <h2 id="davet-baslik" className="mt-1 text-2xl font-black sm:text-3xl">
            Her arkadaşın için {formatTL(A1_COURSE.referralReward)} kazan 🎁
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-7 text-slate-600">
            Almanca birlikte öğrenince daha kolay. Kaydolunca panelinde sana özel bir davet linki çıkar; eşine, kardeşine,
            arkadaşına WhatsApp&apos;tan tek dokunuşla gönderirsin. 4 arkadaş getirirsen kursunun parası geri gelir.
          </p>
          <ol className="mt-5 grid gap-3 sm:grid-cols-3">
            <li className="rounded-2xl bg-orange-50 p-4">
              <p className="text-2xl" aria-hidden="true">🔗</p>
              <p className="mt-1 font-black">Linkini paylaş</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Panelindeki &quot;WhatsApp&apos;tan davet et&quot; butonuyla.</p>
            </li>
            <li className="rounded-2xl bg-orange-50 p-4">
              <p className="text-2xl" aria-hidden="true">🤝</p>
              <p className="mt-1 font-black">Arkadaşın {formatTL(A1_COURSE.friendDiscount)} indirim alır</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Senin linkinle kaydolursa ilk ödemesinde.</p>
            </li>
            <li className="rounded-2xl bg-orange-50 p-4">
              <p className="text-2xl" aria-hidden="true">💸</p>
              <p className="mt-1 font-black">Sen {formatTL(A1_COURSE.referralReward)} kazanırsın</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Kursa katılan her arkadaşın için; IBAN&apos;ına ödenir.</p>
            </li>
          </ol>
          <div className="mt-5 grid grid-cols-5 items-end gap-1.5 sm:max-w-md" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((n) => (
              <div key={n} className="text-center">
                <div
                  className={`mx-auto rounded-t-lg ${n === 4 ? "bg-emerald-500" : "bg-gradient-to-t from-emerald-500 to-emerald-300"}`}
                  style={{ height: `${6 + n * 16}px` }}
                />
                <p className="mt-1 text-[11px] font-black text-slate-700">{n} arkadaş</p>
                <p className={`text-[11px] font-bold ${n === 4 ? "text-emerald-600" : "text-slate-500"}`}>
                  +{formatTL(n * A1_COURSE.referralReward)}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-500">
            Kazanç, arkadaşının ilk kurs ödemesinden 7 gün (iade süresi) sonra kesinleşir. İlk ödeme talebi için en az 2
            arkadaşın kesinleşmiş olmalı.
          </p>
        </div>
      </section>

      {/* Kayıt adımları */}
      <section aria-labelledby="adim-baslik" className="mx-auto max-w-5xl px-4 pb-8">
        <h2 id="adim-baslik" className="text-xl font-black sm:text-2xl">
          Nasıl kayıt olurum?
        </h2>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-[#DCE4F5] bg-white p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#224DE2] text-sm font-black text-white">
                {i + 1}
              </span>
              <p className="mt-2 font-black">{s.t}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* SSS */}
      <section aria-labelledby="sss-baslik" className="mx-auto max-w-5xl px-4 pb-16">
        <h2 id="sss-baslik" className="text-xl font-black sm:text-2xl">
          Sık sorulan sorular
        </h2>
        <div className="mt-3 space-y-2">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-[#DCE4F5] bg-white p-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-black">
                {f.q}
                <span className="shrink-0 text-slate-400 transition group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-2 text-sm leading-6 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Çalışma yaklaşımımızı merak ediyorsan:{" "}
          <a href="/basari-hikayeleri" className="font-bold text-[#224DE2] hover:underline">
            Başarı yaklaşımımız →
          </a>
        </p>
      </section>
    </main>
  );
}
