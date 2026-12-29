import type { Metadata } from "next";
import PricingPlans from "../components/PricingPlans";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Fiyatlar – Dijital Başlangıç ücretsiz, Gelişim ve Zirve paketleri | Almanca Okulum",
  description:
    "Almanca Okulum dijital paketleri: Başlangıç ücretsiz (kredi kartı gerekmez), Gelişim ve Zirve paketlerinin fiyatları ve içerikleri. A1, A2 ve B1 seviyeleri.",
  alternates: { canonical: "https://www.almancaokulum.com/fiyatlar" },
};

export default function FiyatlarPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <a href="/" className="flex items-center gap-3">
          <img src="/images/logo.png" alt="Almanca Okulum" className="h-16 w-auto object-contain" />
        </a>
        <nav className="flex items-center gap-2">
          <a href="/" className="hidden rounded-xl px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 sm:inline-flex">Ana Sayfa</a>
          <a href="/register" className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 sm:px-4 sm:text-sm">Kayıt Ol</a>
          <a href="/login" className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800">Giriş Yap</a>
        </nav>
      </header>

      <section className="mx-auto max-w-3xl px-4 pt-6 text-center">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-blue-700">Fiyatlar</p>
        <h1 className="mt-3 text-4xl font-black leading-tight md:text-5xl">
          Dijital Başlangıç <span className="text-emerald-600">ücretsiz.</span>
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Seviyeni seç, ücretsiz Başlangıç paketiyle hemen başla; kredi kartı gerekmez. Daha fazla video ders ve deneme sınavı
          istediğinde Gelişim veya Zirve paketine geçebilirsin. Fiyatlar seviye başınadır.
        </p>
      </section>

      <PricingPlans showPaid />
      <Footer />
    </main>
  );
}
