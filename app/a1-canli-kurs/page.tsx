import type { Metadata } from "next";
import CampaignCta from "./CampaignCta";
import {
  A1_CAMPAIGN_FACTS,
  A1_CAMPAIGN_FEATURES,
  A1_CAMPAIGN_PRICES,
  formatTL,
  whatsappLink,
} from "@/lib/billing/a1-live-campaign";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://almancaokulum.com";

export const metadata: Metadata = {
  title: "Sıfırdan Almanca A1 Canlı Online Kurs | Almanca Okulum",
  description:
    "4 ay, haftada 1 gün, 32 canlı ders. Sıfırdan Almanca A1: uzman öğretmenle canlı dersler, ders kayıtları, sınav hazırlığı ve QR kodlu doğrulanabilir sertifika.",
  alternates: { canonical: `${SITE_URL}/a1-canli-kurs` },
  openGraph: {
    title: "Sıfırdan Almanca A1 Canlı Online Kurs – Almanca Okulum",
    description: "4 ay · haftada 1 gün · 32 canlı ders · sınav hazırlığı · QR kodlu doğrulanabilir sertifika.",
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
    d: "A1'in bütün konuları sırayla işlenir; kurs, telc, Goethe ve ÖSD A1 sınav formatına göre kurgulanmıştır.",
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
    q: "Kurs ne zaman başlıyor, ders saati ne?",
    a: "Ders günü ve saati kaydın onaylandıktan sonra sana bildirilir. Sorun için WhatsApp'tan bize yazabilirsin.",
  },
  {
    q: "Sertifika veriliyor mu?",
    a: "Evet. Kursu tamamlayan öğrencilere QR kodlu, internetten doğrulanabilir katılım sertifikası verilir. Resmî A1 sertifikası için telc, Goethe ya da ÖSD sınavına girmen gerekir; kurs seni bu sınava hazırlar.",
  },
  {
    q: "Kredi kartıyla taksit yapabilir miyim?",
    a: `Kartla ödemede ${formatTL(A1_CAMPAIGN_PRICES.card)} çekilir. Ödeme sayfasında kartına uygun taksit seçenekleri görünürse oradan seçebilirsin; görünmezse ödemeden sonra bankanın mobil uygulamasından taksitlendirebilirsin. ${A1_CAMPAIGN_PRICES.installments} taksitte aylık ${formatTL(A1_CAMPAIGN_PRICES.monthly)}'ye denk gelir.`,
  },
];

const STEPS = [
  { t: "Kayıt ol", d: "Adını, e-postanı ve şifreni gir; hesabın hemen açılır." },
  { t: "Ödeme yöntemini seç", d: "Peşin ödeme (banka havalesi) ya da kredi kartı." },
  { t: "Ödemeni tamamla", d: "Havalede dekontu WhatsApp'tan gönder. Kartla ödemede işlem güvenli ödeme sayfasında biter." },
  { t: "Derse başla", d: "Kaydın onaylanınca kursun panelinde açılır, ders günü ve saati sana bildirilir." },
];

const ink = "#121D34";

export default function A1CanliKursPage() {
  const save = A1_CAMPAIGN_PRICES.card - A1_CAMPAIGN_PRICES.pesin;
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
          Uzman öğretmenle canlı derslerde, planlı ve sınava yönelik bir programla A1 seviyesini 4 ayda tamamla. Ders
          kayıtları, çalışma materyalleri ve online testlerle her adımda yanındayız; kurs sonunda QR kodlu,
          doğrulanabilir sertifikanı al.
        </p>

        <ul className="mt-5 grid grid-cols-2 gap-2 sm:max-w-3xl sm:grid-cols-4 sm:gap-3">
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
            Kurs ücreti (4 ay)
          </h2>

          <div className="mt-3 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4">
            <p className="flex items-center justify-between gap-2">
              <span className="font-black">🏦 Peşin ödeme</span>
              <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-black text-white">
                {formatTL(save)} indirim
              </span>
            </p>
            <p className="mt-1 text-3xl font-black text-emerald-700">{formatTL(A1_CAMPAIGN_PRICES.pesin)}</p>
            <p className="text-xs text-emerald-900">Banka havalesi / EFT ile</p>
          </div>

          <div className="mt-2 rounded-2xl bg-slate-50 p-4">
            <p className="font-black">💳 Kredi kartı</p>
            <p className="mt-1 text-2xl font-black text-slate-800">{formatTL(A1_CAMPAIGN_PRICES.card)}</p>
            <p className="text-xs leading-5 text-slate-600">
              {A1_CAMPAIGN_PRICES.installments} taksitte aylık <b>{formatTL(A1_CAMPAIGN_PRICES.monthly)}</b>&apos;ye denk
              gelir. Taksiti ödeme sayfasında ya da sonra bankandan yapabilirsin.
            </p>
          </div>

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
