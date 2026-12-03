"use client";

// Herkese açık ana sayfa (2 Aralık 2026 tasarımı): kırık beyaz zemin, lacivert metin, marka mavisi.
import Footer from "../Footer";
import HomeHero from "./HomeHero";
import FinoBand from "./FinoBand";
import { MASKOT } from "@/lib/maskot";
import { registerHref } from "./samples";

const C = { bg: "#F5F8FD", ink: "#121D34", brand: "#224DE2" };

const icon = (d: React.ReactNode) => (
  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#224DE2]" aria-hidden="true">
    {d}
  </span>
);

const FEATURES = [
  {
    title: "Video dersler",
    desc: "Seviyenin bütün konuları, kendi hızında.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M8 5v14l11-7-11-7Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Çalışma sayfaları",
    desc: "İndir, yazdır, tekrar et.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="6" y="3" width="12" height="18" rx="2" />
        <path d="M9 8h6M9 12h6M9 16h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Sınav alıştırmaları",
    desc: "telc, Goethe ve ÖSD formatında çöz.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 7h14M5 12h14M5 17h14" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Kelime Arenası",
    desc: "Kelimeleri oyunla öğren.",
    icon: <span className="text-sm font-black">Aa</span>,
  },
  {
    title: "Dijital sınav simülatörü",
    desc: "Orijinal sınavla birebir aynı formatta deneme sınavı.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Ustalık testleri",
    desc: "Her temayı bitirince kendini sına.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    title: "Konuşma pratiği",
    desc: "Konuşma görevleriyle sınava hazırlan.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 5h16v10H9l-5 4V5Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "İlerleme takibi",
    desc: "Nerede olduğunu her zaman gör.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 19V11M12 19V5M19 19v-6" strokeLinecap="round" />
      </svg>
    ),
  },
];

const WHATSAPP = `https://wa.me/905013434419?text=${encodeURIComponent("Merhaba, Almanca kurslarınız hakkında bilgi almak istiyorum.")}`;

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F5F8FD] text-[#121D34]" style={{ color: C.ink }}>
      <header className="border-b border-[#E3E9F5] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4">
          <a href="/" className="shrink-0" aria-label="Almanca Okulum ana sayfa">
            <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-9 w-auto object-contain max-[380px]:h-8 sm:h-11" />
          </a>
          <nav aria-label="Ana menü" className="flex items-center gap-1 sm:gap-3">
            <a href="/sinav-hazirlik" className="hidden rounded-xl px-3 py-2 text-[15px] font-bold hover:bg-[#F5F8FD] md:inline-flex">
              Sınav hazırlığı
            </a>
            <a href="/fiyatlar" className="rounded-xl px-2.5 py-2 text-[15px] font-bold hover:bg-[#F5F8FD] max-[380px]:px-1.5 max-[380px]:text-sm sm:px-3">
              Fiyatlar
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

      <HomeHero />

      <FinoBand />

      <section aria-labelledby="panel-baslik" className="mx-auto max-w-6xl px-4 pb-12">
        <h2 id="panel-baslik" className="text-2xl font-black sm:text-3xl">
          Öğrenci panelinde neler var?
        </h2>
        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <li key={f.title} className="rounded-2xl border border-[#DCE4F5] bg-white p-4 sm:p-5">
              {icon(f.icon)}
              <p className="mt-3 font-black">{f.title}</p>
              <p className="mt-0.5 text-sm text-slate-600">{f.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="paket-baslik" className="mx-auto max-w-6xl px-4 pb-12">
        <h2 id="paket-baslik" className="text-2xl font-black sm:text-3xl">
          Ücretsiz başla
        </h2>
        <p className="mt-1 text-slate-600">Kredi kartı gerekmez. Her seviyede Başlangıç paketi ücretsiz.</p>
        <div className="mt-5 grid gap-3 lg:grid-cols-3">
          <div className="group relative flex flex-col rounded-2xl border-2 border-[#224DE2] bg-white p-5">
            {/* Fino kartın köşesinden göz atar */}
            <img
              src={MASKOT.headImage}
              alt=""
              aria-hidden
              draggable={false}
              className="pointer-events-none absolute -top-5 right-4 h-12 w-12 select-none drop-shadow transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-6"
            />
            <p className="text-sm font-black text-[#224DE2]">A1 · Başlangıç</p>
            <p className="mt-1 text-xl font-black">A1 Başlangıç paketi ücretsiz</p>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
              <li>✓ Video dersler</li>
              <li>✓ Fino ile Öğren (ilk 6 ünite)</li>
              <li>✓ Çalışma sayfaları</li>
              <li>✓ Kelime Arenası</li>
              <li>✓ Ustalık testleri</li>
              <li>✓ 3 ay erişim</li>
            </ul>
            <a
              href={registerHref("A1")}
              className="mt-5 inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#224DE2] px-5 text-sm font-black text-white hover:bg-[#1B3FBD]"
            >
              A1 ile ücretsiz başla
            </a>
          </div>
          {(["A2", "B1"] as const).map((lv) => (
            <div key={lv} className="flex flex-col rounded-2xl border border-[#DCE4F5] bg-white p-5">
              <p className="text-sm font-black text-[#224DE2]">{lv === "A2" ? "A2 · Temel" : "B1 · Orta"}</p>
              <p className="mt-1 text-xl font-black">{lv} Başlangıç ücretsiz</p>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                <li>✓ Video dersler</li>
                <li>✓ Fino ile Öğren (ilk 6 ünite)</li>
                <li>✓ Çalışma sayfaları</li>
                <li>✓ Kelime Arenası</li>
                <li>✓ Sınav Hazırlık alıştırmaları (telc · Goethe · ÖSD)</li>
                <li>✓ 3 ay erişim</li>
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <a
                  href={registerHref(lv)}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#224DE2] px-4 text-sm font-black text-white hover:bg-[#1B3FBD]"
                >
                  {lv} ile ücretsiz başla
                </a>
              </div>
            </div>
          ))}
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
