"use client";

// Herkese açık ana sayfa (2 Aralık 2026 tasarımı): kırık beyaz zemin, lacivert metin, marka mavisi.
import Footer from "../Footer";
import { A1_COURSE } from "@/lib/billing/a1-live-campaign";
import HomeHero from "./HomeHero";
import SampleLesson from "@/components/marketing/SampleLesson";
import YoutubeComments from "@/components/reviews/YoutubeComments";
import { ReviewTeaser } from "@/components/reviews/ReviewList";
import SystemProof from "@/components/marketing/SystemProof";
import FinoBand from "./FinoBand";
import { MASKOT } from "@/lib/maskot";
import { registerHref } from "./samples";
import FinoDemoButton from "./FinoDemoButton";
import { getDigitalPackageFeatures, type PackageFeature } from "@/lib/billing/package-features";

const C = { bg: "#F5F8FD", ink: "#121D34", brand: "#224DE2" };

const icon = (d: React.ReactNode) => (
  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#224DE2]" aria-hidden="true">
    {d}
  </span>
);

// Ana sayfada öğrenci panelinden dört öne çıkan özellik (açıklamalar tek cümle)
const FEATURES = [
  {
    title: "Video dersler",
    desc: "Seviyenin bütün konularını kendi hızında öğren.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M8 5v14l11-7-11-7Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Sınav hazırlığı",
    desc: "telc, Goethe ve ÖSD alıştırmalarını ve orijinaliyle birebir aynı dijital denemeleri çöz.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Cümle Çalışması",
    desc: "Cümleyi sesli söyle, sonra yaz; öğrenince ilerle.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 5h16v10H9l-5 4V5Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Kelime Arenası",
    desc: "Kelimeleri oyun oynayarak öğren.",
    icon: <span className="text-sm font-black">Aa</span>,
  },
];

// Ücretsiz Başlangıç paketleri: içerik paket kartlarıyla aynı kaynaktan (lib/billing/package-features).
// Üç seviyede aynı olan maddeler bir kez, farklı olanlar seviye kartında gösterilir.
const FREE_LEVELS = ["A1", "A2", "B1"] as const;
// Ana sayfada erişim süresi satırı gösterilmez (kullanıcı isteği); süre Fiyatlar sayfasında yazıyor.
const STARTER = Object.fromEntries(
  FREE_LEVELS.map((lv) => [lv, getDigitalPackageFeatures("starter", lv).filter((f) => f.icon !== "⏳")])
) as Record<
  (typeof FREE_LEVELS)[number],
  PackageFeature[]
>;
const STARTER_COMMON = STARTER.A1.filter((f) => FREE_LEVELS.every((lv) => STARTER[lv].some((g) => g.text === f.text)));
const STARTER_ONLY = Object.fromEntries(
  FREE_LEVELS.map((lv) => [lv, STARTER[lv].filter((f) => !STARTER_COMMON.some((c) => c.text === f.text))])
) as Record<(typeof FREE_LEVELS)[number], PackageFeature[]>;
const LEVEL_NAME = { A1: "Başlangıç", A2: "Temel", B1: "Orta" } as const;
// Ana sayfada kısa gösterim: uzun açıklama parantezleri ve tekrar eden sınav simülatörü cümlesi kısaltılır
function homeText(f: PackageFeature) {
  if (f.icon === "🎯") {
    const part = f.text.split(" — ")[1];
    return part ? `Sınav hazırlığı: ${part}` : "Sınav hazırlığı: yakında";
  }
  return f.text.replace(/\s*\([^)]*,[^)]*\)/g, "");
}

const WHATSAPP = `https://wa.me/905013434419?text=${encodeURIComponent("Merhaba, Almanca kurslarınız hakkında bilgi almak istiyorum.")}`;

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F5F8FD] text-[#121D34]" style={{ color: C.ink }}>
      <header className="border-b border-[#E3E9F5] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:py-4">
          <a href="/" className="shrink-0" aria-label="Almanca Okulum ana sayfa">
            <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-9 w-auto object-contain max-[380px]:h-8 sm:h-11" />
          </a>
          <nav aria-label="Ana menü" className="flex items-center gap-1 sm:gap-3">
            <a
              href="/register"
              className="whitespace-nowrap rounded-xl px-3 py-2 text-[15px] font-bold hover:bg-[#F5F8FD] max-[380px]:px-2 max-[380px]:text-sm sm:px-4"
            >
              Kayıt ol
            </a>
            <a
              href="/login"
              className="whitespace-nowrap rounded-xl border border-[#DCE4F5] px-3.5 py-2 text-[15px] font-bold text-[#224DE2] hover:border-[#224DE2] max-[380px]:px-2.5 max-[380px]:text-sm sm:px-5"
            >
              Giriş yap
            </a>
          </nav>
        </div>
      </header>

      {/* A1 canlı online kurs kampanyası (lib/billing/a1-live-campaign.ts) */}
      <section aria-label="A1 canlı online kurs" className="mx-auto max-w-6xl px-4 pt-3 sm:pt-5">
        <a
          href="/a1-canli-kurs"
          data-role="home-a1-live-banner"
          className="group flex flex-col gap-3 rounded-2xl bg-gradient-to-r from-[#224DE2] to-[#3B6CF5] p-4 text-white shadow-md sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          <span className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide">
              <span className="h-1.5 w-1.5 rounded-full bg-white motion-safe:animate-pulse" aria-hidden="true" />
              Canlı online kurs
            </span>
            <span className="mt-1.5 block text-lg font-black leading-tight sm:text-xl">Rifat Hoca ile sıfırdan A1 kursu</span>
            <span className="mt-0.5 block text-sm text-white/90">{A1_COURSE.termStart} başlıyor · haftada {A1_COURSE.daysPerWeek} akşam, {A1_COURSE.hours} · örnek dersi hemen izle</span>
          </span>
          <span className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-5 py-3 text-[15px] font-black text-[#224DE2] group-hover:bg-orange-50">
            Kursu incele →
          </span>
        </a>
      </section>

      <HomeHero />

      <SystemProof />

      <section aria-labelledby="ders-baslik" className="mx-auto max-w-6xl px-4 pb-12">
        <div className="grid gap-5 rounded-3xl border border-[#DCE4F5] bg-white p-4 sm:p-7 lg:grid-cols-2 lg:items-center lg:gap-10">
          <div>
            <h2 id="ders-baslik" className="text-2xl font-black sm:text-3xl">
              Karar vermeden önce dersi izle
            </h2>
            <p className="mt-2 text-base leading-7 text-slate-600">
              Rifat Hoca A1&apos;in ilk konusunu anlatıyor. Anlatımı beğenirsen ücretsiz hesap açıp aynı konuyu sistemde çalışabilirsin.
            </p>
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <a href="/a1-canli-kurs" className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#224DE2] px-5 font-black text-white hover:bg-[#1B3FBD]">
                A1 canlı kursu incele
              </a>
              <a href={registerHref("A1")} className="inline-flex min-h-12 items-center justify-center rounded-2xl border-2 border-[#C9D6F3] px-5 font-black text-[#224DE2] hover:border-[#224DE2]">
                Ücretsiz hesap aç
              </a>
            </div>
          </div>
          <SampleLesson />
        </div>
      </section>

      <YoutubeComments />
      <ReviewTeaser />

      <FinoBand />

      <section aria-labelledby="panel-baslik" className="mx-auto max-w-6xl px-4 pb-12">
        <h2 id="panel-baslik" className="text-2xl font-black sm:text-3xl">
          Öğrenci panelinde neler var?
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <li key={f.title} className="min-w-0 rounded-2xl border border-[#DCE4F5] bg-white p-3.5 sm:p-5">
              {icon(f.icon)}
              <p className="mt-2.5 font-black leading-tight sm:mt-3">{f.title}</p>
              <p className="mt-1 text-[13px] leading-snug text-slate-600 sm:text-sm">{f.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="paket-baslik" className="mx-auto max-w-6xl scroll-mt-4 px-4 pb-12">
        <h2 id="paket-baslik" className="text-2xl font-black sm:text-3xl">
          Ücretsiz başla
        </h2>
        <p className="mt-1 text-slate-600">Kredi kartı gerekmez. Her seviyede Başlangıç paketi ücretsiz.</p>

        {/* Üç seviyede ortak içerik (bir kez) */}
        <div className="relative mt-5 rounded-2xl border border-[#DCE4F5] bg-white p-4 sm:p-5">
          <img
            src={MASKOT.headImage}
            alt=""
            aria-hidden
            draggable={false}
            className="pointer-events-none absolute -top-5 right-4 h-12 w-12 select-none drop-shadow"
          />
          <p className="text-sm font-black text-[#224DE2]">Her seviyede</p>
          <ul className="mt-2 grid gap-x-6 gap-y-1.5 text-sm text-slate-700 sm:grid-cols-2">
            {STARTER_COMMON.map((f) => (
              <li key={f.text} className="flex gap-2">
                <span aria-hidden className="w-5 shrink-0 text-center">
                  {f.icon}
                </span>
                <span className="min-w-0">{homeText(f)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Seviye kartları: yalnızca o seviyeye özgü maddeler + kayıt */}
        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          {FREE_LEVELS.map((lv) => (
            <div key={lv} className="flex flex-col rounded-2xl border border-[#DCE4F5] bg-white p-4 sm:p-5">
              <p className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-[#224DE2]">{lv}</span>
                <span className="text-sm font-bold text-slate-500">{LEVEL_NAME[lv]}</span>
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                {STARTER_ONLY[lv].map((f) => (
                  <li key={f.text} className="flex gap-2">
                    <span aria-hidden className="w-5 shrink-0 text-center">
                      {f.icon}
                    </span>
                    <span className="min-w-0">{homeText(f)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-4">
                <a
                  href={registerHref(lv)}
                  data-role="free-start"
                  className="flex min-h-12 w-full items-center justify-center rounded-2xl bg-[#224DE2] px-5 text-sm font-black text-white hover:bg-[#1B3FBD]"
                >
                  {lv} ile ücretsiz başla
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col items-center gap-1 text-center">
          <p className="text-sm text-slate-600">Önce denemek mi istiyorsun?</p>
          <FinoDemoButton className="inline-flex min-h-11 items-center rounded-2xl border-2 border-orange-300 bg-orange-50 px-5 text-sm font-black text-orange-700 hover:bg-orange-100" />
          <span className="text-xs font-semibold text-slate-500">Kayıt gerekmez</span>
        </div>
      </section>

      <section aria-labelledby="destek-baslik" className="mx-auto max-w-6xl px-4 pb-16">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DCE4F5] bg-white p-5 sm:flex-row sm:items-center">
          <div>
            <h2 id="destek-baslik" className="text-xl font-black">
              Sorun mu var?
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">Kayıt, paketler veya sınav hazırlığıyla ilgili sorularını WhatsApp&apos;tan yaz.</p>
          </div>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-black text-white hover:bg-emerald-700"
          >
            WhatsApp destek
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
