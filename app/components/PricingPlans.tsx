"use client";

// Dijital paket kartları (Başlangıç ücretsiz, Gelişim, Zirve). /digital-simulation ve /fiyatlar kullanır.
import { useState } from "react";

// Paket fiyatları (ana sayfadaki fiyat şeridi de buradan okur).
export const PLAN_PRICES = { practice: "₺1.890", master: "₺2.490" };

// Ustalık testi tema sayısı seviyeye göre değişir (B1 henüz hazırlanıyor)
const MASTERY_THEMES_BY_LEVEL: Record<string, number | null> = { A1: 12, A2: 12, B1: null };
function masteryLabel(level: string, starter: boolean) {
  const total = MASTERY_THEMES_BY_LEVEL[level];
  if (!total) return "Ustalık Testleri (yakında)";
  return `Ustalık Testleri (${starter ? Math.min(6, total) : total} tema)`;
}

export default function PricingPlans({ showPaid }: { showPaid: boolean }) {
  const [starterLevel, setStarterLevel] = useState<"A1" | "A2" | "B1">("A1");
  const [practiceLevel, setPracticeLevel] = useState<"A1" | "A2" | "B1">("A1");
  const [masterLevel, setMasterLevel] = useState<"A1" | "A2" | "B1">("A1");
  return (
      <section id="paketler" className="relative overflow-hidden bg-white px-4 py-24">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.10),transparent_35%)]" />

  <div className="relative mx-auto max-w-7xl">
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-black uppercase tracking-[0.25em] text-blue-700">
        Dijital paketler
      </p>

      <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
        TELC hazırlığını seviyene göre başlat.
      </h2>

      <p className="mt-4 text-base leading-7 text-slate-600">
        {showPaid
          ? "Başlangıç ile sınav sistemini tanı, Gelişim ile video ders ve materyalleri aç, Zirve ile tam hazırlık sistemine geç."
          : "Seviyeni seç ve ücretsiz Başlangıç paketiyle hemen öğrenci paneline gir. Kredi kartı gerekmez."}
      </p>
    </div>

    <div className={showPaid ? "mt-12 grid gap-6 lg:grid-cols-3" : "mx-auto mt-12 grid max-w-md gap-6"}>
      {[
        {
          name: "Başlangıç",
          slug: `${starterLevel.toLowerCase()}-starter`,
          price: "Ücretsiz",
          badge: `${starterLevel} Başlangıç`,
          highlight: false,
          features: [
            "Tema bazlı ilerleme",
            "18 video ders erişimi",
            masteryLabel(starterLevel, true),
            "Kelime Arenası (6 tema)",
            "Temel TELC hazırlık alanı",
            "3 ay erişim",
          ],
        },
        {
          name: "Gelişim",
          slug: `${practiceLevel.toLowerCase()}-practice`,
          price: PLAN_PRICES.practice,
          badge: `${practiceLevel} Gelişim`,
          highlight: true,
          features: [
            "Tema bazlı ilerleme",
            "56 video ders erişimi (bütün konular)",
            masteryLabel(practiceLevel, false),
            "Kelime Arenası (12 tema)",
            "2 adet Goethe ve TELC uyumlu dijital deneme",
            "6 ay erişim",
          ],
        },
        {
          name: "Zirve",
          slug: `${masterLevel.toLowerCase()}-master`,
          price: PLAN_PRICES.master,
          badge: `${masterLevel} Zirve`,
          highlight: false,
          features: [
            "Tema bazlı ilerleme",
            "56 video ders erişimi (bütün konular)",
            masteryLabel(masterLevel, false),
            "Kelime Arenası (12 tema)",
            "10 adet Goethe ve TELC uyumlu dijital deneme",
            "Zirve materyal sistemi",
            "12 ay erişim",
          ],
        },
      ].filter((plan) => showPaid || plan.name === "Başlangıç").map((plan) => (
        <div
          key={plan.name}
          className={`relative rounded-[40px] border p-7 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
            plan.highlight
              ? "border-blue-300 bg-slate-950 text-white ring-4 ring-blue-100"
              : "border-slate-200 bg-white text-slate-950"
          }`}
        >
          {plan.highlight && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-5 py-2 text-xs font-black text-white shadow-lg">
              En Popüler
            </div>
          )}

          <p
            className={`text-xs font-black uppercase tracking-[0.2em] ${
              plan.highlight ? "text-blue-300" : "text-blue-700"
            }`}
          >
            {plan.badge}
          </p>

          <h3 className="mt-4 text-3xl font-black">{plan.name}</h3>

          <p
            className={`mt-5 text-5xl font-black ${
              plan.highlight ? "text-white" : "text-blue-700"
            }`}
          >
            {plan.price}
          </p>

          <div
            className={`mt-6 rounded-3xl p-5 ${
              plan.highlight ? "bg-white/10" : "bg-blue-50"
            }`}
          >
            <p className="text-sm font-black">
              {plan.name === "Başlangıç"
                ? `${starterLevel} dijital başlangıç ücretsiz`
                : plan.name === "Gelişim"
                ? "Video ders + deneme sistemi"
                : "Tam dijital hazırlık"}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
  {(["A1", "A2", "B1"] as const).map((level) => {
    const isStarter = plan.name === "Başlangıç";
    const isPractice = plan.name === "Gelişim";

    const activeLevel = isStarter
      ? starterLevel
      : isPractice
      ? practiceLevel
      : masterLevel;

    return (
      <button
        key={level}
        type="button"
        onClick={() => {
          if (isStarter) setStarterLevel(level);
          else if (isPractice) setPracticeLevel(level);
          else setMasterLevel(level);
        }}
        className={`rounded-full px-4 py-3 text-sm font-black transition ${
          activeLevel === level
            ? "bg-orange-500 text-white shadow-lg"
            : plan.highlight
            ? "bg-white/10 text-white hover:bg-white/20"
            : "bg-orange-50 text-orange-700 hover:bg-orange-100"
        }`}
      >
        {level}
      </button>
    );
  })}
</div>
          <ul className="mt-6 space-y-3 text-sm font-semibold">
            {plan.features.map((feature) => (
              <li key={feature}>✓ {feature}</li>
            ))}
          </ul>

          <a
  href={
  plan.name === "Başlangıç"
    ? `/register?level=${starterLevel}&package=starter&free=true`
    : "/register"
}
  onClick={() => {
    localStorage.setItem("selected_product_slug", plan.slug);
    localStorage.setItem("selectedProductSlug", plan.slug);
    localStorage.setItem("pending_payment_slug", plan.slug);
    localStorage.setItem("product_selected_at", String(Date.now()));
  }}
  className={`mt-8 inline-flex w-full justify-center rounded-full px-6 py-4 text-sm font-black transition ${
    plan.highlight
      ? "bg-blue-600 text-white hover:bg-blue-500"
      : "bg-slate-950 text-white hover:bg-slate-800"
  }`}
>
  {plan.name === "Başlangıç" ? "Ücretsiz Başla" : "Paketi Seç"}
</a>
        </div>
      ))}
    </div>

    {!showPaid && (
      <p className="mx-auto mt-6 max-w-md text-center text-sm leading-6 text-slate-500">
        Daha fazla video ders ve deneme sınavı istersen, panel içinden dilediğin zaman paketini yükseltebilirsin.
      </p>
    )}

    <div className="mt-12 text-center">
      <p className="text-sm text-slate-500">Sadece konuşma pratiği yapmak mı istiyorsun?</p>
      <a
        href="/konusma-kulubu"
        className="mt-3 inline-flex rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-black text-slate-800 hover:bg-slate-50"
      >
        Sadece Konuşma Kulübü
      </a>
    </div>
  </div>
</section>
  );
}
