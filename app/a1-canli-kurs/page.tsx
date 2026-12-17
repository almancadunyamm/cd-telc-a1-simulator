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
  title: "Sıfırdan Almanca A1 Canlı Online Kurs – Aylık 500 TL | Almanca Okulum",
  description:
    "4 ay, haftada 1 gün, 32 canlı ders. Sıfırdan Almanca A1 kursu: ders kayıtları, çalışma materyalleri, sınav hazırlığı. Aylık 500 TL, peşin ödemede 1.750 TL.",
  alternates: { canonical: `${SITE_URL}/a1-canli-kurs` },
  openGraph: {
    title: "Sıfırdan Almanca A1 Canlı Online Kurs – Almanca Okulum",
    description: "4 ay · haftada 1 gün · 32 canlı ders. Aylık 500 TL, peşin ödemede 1.750 TL.",
    url: `${SITE_URL}/a1-canli-kurs`,
    type: "website",
    images: [{ url: `${SITE_URL}/images/a1-canli-kurs-afis.jpg`, width: 1024, height: 1536 }],
  },
};

const STEPS = [
  { t: "Kayıt ol", d: "Adını, e-postanı ve şifreni gir; hesabın hemen açılır." },
  { t: "Ödeme yöntemini seç", d: "Peşin ödeme (banka havalesi) ya da kredi kartı." },
  {
    t: "Ödemeni tamamla",
    d: "Havalede dekontu WhatsApp'tan gönder. Kartla ödemede işlem güvenli ödeme sayfasında biter.",
  },
  { t: "Derse başla", d: "Ödemen onaylanınca kursun panelinde açılır, ders günü ve saati sana bildirilir." },
];

const ink = "#121D34";

export default function A1CanliKursPage() {
  const save = A1_CAMPAIGN_PRICES.total - A1_CAMPAIGN_PRICES.pesin;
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

      <section className="mx-auto max-w-5xl px-4 pb-6 pt-6 sm:pt-12">
        <p className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-orange-700">
          <span className="h-2 w-2 rounded-full bg-orange-500 motion-safe:animate-pulse" aria-hidden="true" />
          Canlı online kurs
        </p>
        <h1 className="mt-3 text-[2.1rem] font-black leading-[1.05] tracking-tight sm:text-6xl">
          Sıfırdan Almanca
          <span className="mt-1 block">
            <span className="text-orange-500">A1</span> <span className="text-[#224DE2]">Kursu</span>
          </span>
        </h1>
        <p className="mt-3 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
          Adım adım, planlı ve sınava yönelik eğitimle A1 seviyesini tamamlayın. Hedefiniz A1 sertifikası mı? Doğru
          yerdesiniz.
        </p>

        <ul className="mt-5 grid grid-cols-3 gap-2 sm:max-w-2xl sm:gap-3">
          {A1_CAMPAIGN_FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-[#DCE4F5] bg-white p-3 text-center sm:p-4">
              <p className="text-[11px] font-bold text-slate-500 sm:text-xs">{f.label}</p>
              <p className="mt-0.5 text-sm font-black leading-tight sm:text-lg">{f.value}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 pb-8 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-start">
        <div className="rounded-3xl border border-[#DCE4F5] bg-white p-5 sm:p-6">
          <h2 className="text-xl font-black">Kursta neler var?</h2>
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

        <aside
          aria-labelledby="ucret-baslik"
          className="rounded-3xl border-2 border-orange-200 bg-white p-5 shadow-lg sm:p-6 md:sticky md:top-4"
        >
          <h2 id="ucret-baslik" className="text-sm font-black uppercase tracking-wide text-slate-500">
            Kurs ücreti
          </h2>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="text-sm font-bold text-slate-500">Aylık</span>
            <span className="text-4xl font-black text-orange-500">{formatTL(A1_CAMPAIGN_PRICES.monthly)}</span>
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {A1_CAMPAIGN_PRICES.months} aylık toplam <b>{formatTL(A1_CAMPAIGN_PRICES.total)}</b>
          </p>

          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-start justify-between gap-3 rounded-2xl bg-emerald-50 p-3">
              <span>
                <span className="block font-black">🏦 Peşin ödeme (havale)</span>
                <span className="block text-xs text-emerald-800">{formatTL(save)} avantajlı</span>
              </span>
              <span className="shrink-0 text-lg font-black text-emerald-700">{formatTL(A1_CAMPAIGN_PRICES.pesin)}</span>
            </div>
            <div className="flex items-start justify-between gap-3 rounded-2xl bg-slate-50 p-3">
              <span>
                <span className="block font-black">💳 Kredi kartı</span>
                <span className="block text-xs text-slate-600">Taksit seçenekleri bankana göre</span>
              </span>
              <span className="shrink-0 text-lg font-black text-slate-800">{formatTL(A1_CAMPAIGN_PRICES.total)}</span>
            </div>
          </div>

          <CampaignCta />

          <a
            href={whatsappLink("Merhaba, A1 Canlı Online Kurs hakkında bilgi almak istiyorum.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-center text-sm font-bold text-slate-500 hover:text-slate-800"
          >
            Sorun mu var? WhatsApp'tan yaz →
          </a>
        </aside>
      </section>

      <section aria-labelledby="adim-baslik" className="mx-auto max-w-5xl px-4 pb-16">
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
    </main>
  );
}
