"use client";
import { PUBLIC_PAID_PRICES_VISIBLE } from "@/lib/site-flags";
import PricingPlans from "../components/PricingPlans";
export default function DigitalSimulationPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-white px-4 py-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(14,165,233,0.14),transparent_28%)]" />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <img
  src="/images/icon.png"
  alt="Almanca Okulum"
  className="h-16 w-auto"
/>
            <div>
              <p className="text-lg font-black">Almanca Okulum</p>
              <p className="text-xs text-slate-500">TELC Digital Simulator</p>
            </div>
          </a>

          <a
            href="/login"
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
          >
            Giriş Yap
          </a>
        </header>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 pb-14 pt-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-blue-700">
              TELC Dijital Simülasyon
            </p>

            <h1 className="mt-4 text-4xl font-black leading-[1.02] tracking-tight md:text-6xl">
              Gerçek TELC sınavını
              <span className="block text-blue-700">önceden deneyimle.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
              Dijital denemeler, ders anlatım videoları, konuşma pratiği ve performans
              analiziyle sınava daha güvenli hazırlan.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#paketler"
                className="rounded-full bg-blue-600 px-7 py-4 text-center text-sm font-black text-white shadow-xl shadow-blue-600/20 hover:bg-blue-700"
              >
                {PUBLIC_PAID_PRICES_VISIBLE ? "Paketleri İncele" : "Ücretsiz Başla"}
              </a>

              <a
                href="/"
                className="rounded-full border border-slate-200 bg-white px-7 py-4 text-center text-sm font-black text-slate-800 hover:bg-slate-50"
              >
                Ana Sayfaya Dön
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-blue-400/20 blur-3xl" />
            <img
              src="/images/digital-telc-a1-hero.png"
              alt="TELC A1 dijital sınav simülasyonu"
              className="relative h-[420px] w-full rounded-[40px] object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      <PricingPlans showPaid={PUBLIC_PAID_PRICES_VISIBLE} />
<section className="relative overflow-hidden bg-slate-950 px-4 py-24 text-white">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.28),transparent_30%),radial-gradient(circle_at_85%_40%,rgba(14,165,233,0.18),transparent_30%)]" />

  <div className="relative mx-auto max-w-5xl text-center">
    <p className="text-xs font-black uppercase tracking-[0.25em] text-blue-300">
      Sınava girmeden önce kendini gör
    </p>

    <h2 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
      TELC sınav ücretini riske atmadan önce
      <span className="block text-blue-300">
        dijital hazırlığını tamamla.
      </span>
    </h2>

    <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300">
      Deneme çöz, video derslerle konuları pekiştir, speaking görevleriyle
      pratiğini artır ve sınava daha güvenli gir.
    </p>

    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
      <a
        href="#paketler"
        className="rounded-full bg-blue-600 px-8 py-4 text-sm font-black text-white shadow-xl shadow-blue-600/30 hover:bg-blue-500"
      >
        {PUBLIC_PAID_PRICES_VISIBLE ? "Dijital Paketleri İncele" : "Ücretsiz Başla"}
      </a>

      <a
        href="/"
        className="rounded-full border border-white/15 bg-white/10 px-8 py-4 text-sm font-black text-white backdrop-blur hover:bg-white/15"
      >
        Ana Sayfaya Dön
      </a>
    </div>
  </div>  
</section>
    </main>
  );
}