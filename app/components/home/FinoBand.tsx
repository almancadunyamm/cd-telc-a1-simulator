"use client";

// Ana sayfa: "Fino ile Öğren" tanıtım bandı (panelin duraklı öğrenme bölümü).
// Sağdaki küçük yol, paneldeki Fino yolunun sadeleştirilmiş bir görüntüsüdür.

import { useState } from "react";
import dynamic from "next/dynamic";
import { MASKOT } from "@/lib/maskot";
import { FINO_DEMO_STATION } from "@/lib/fino/demo";
import { registerHref } from "./samples";

// Deneme durağı: paneldeki durak oynatıcının aynısı (yalnızca açılınca yüklenir)
const FinoRunner = dynamic(() => import("@/components/fino/FinoRunner"), { ssr: false });

const PATH = [
  { icon: "👋", label: "Kelimeler", state: "done" },
  { icon: "📘", label: "Kısa kural", state: "done" },
  { icon: "🔊", label: "Sesli alıştırma", state: "done" },
  { icon: "🎤", label: "Sen söyle", state: "now" },
  { icon: "🏆", label: "Ünite sınavı", state: "next" },
] as const;

const POINTS = [
  { icon: "🧩", text: "Her durakta yeni kelimeler ve kısa bir kural" },
  { icon: "🔊", text: "Almancasını dinle, anlamını seç, cümle kur" },
  { icon: "🎤", text: "Cümleyi sesli söyle, sistem telaffuzunu kontrol etsin" },
  { icon: "🏆", text: "Ünite sınavını geç, sıradaki ünite açılsın" },
];

export default function FinoBand() {
  const [demo, setDemo] = useState(false);
  return (
    <section aria-labelledby="fino-baslik" className="mx-auto max-w-6xl px-4 pb-12">
      <style>{`
        @keyframes fino-band-bob { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-6px) rotate(-2deg)} }
        @keyframes fino-band-pulse { 0%{box-shadow:0 0 0 0 rgba(255,255,255,.7)} 100%{box-shadow:0 0 0 14px rgba(255,255,255,0)} }
        .fino-band-fox { animation: fino-band-bob 3.2s ease-in-out infinite; transform-origin: 50% 90%; }
        .fino-band-now { animation: fino-band-pulse 1.6s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { .fino-band-fox, .fino-band-now { animation: none; } }
      `}</style>
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 p-5 text-white shadow-[0_30px_80px_-40px_rgba(234,88,12,0.8)] sm:p-8">
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
        <div aria-hidden className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-white/10" />

        <div className="relative grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-end gap-3">
              <img
                src={MASKOT.foxImage}
                alt={MASKOT.foxAlt}
                width={110}
                height={120}
                draggable={false}
                className="fino-band-fox h-24 w-auto shrink-0 select-none drop-shadow-lg sm:h-28"
              />
              <div className="relative mb-3 rounded-3xl bg-white px-4 py-3 text-slate-800 shadow-lg">
                <span aria-hidden className="absolute -left-2 bottom-4 h-4 w-4 rotate-45 bg-white" />
                <p className="text-[15px] font-bold leading-snug sm:text-base">
                  Benimle adım adım öğren! Her gün birkaç durak, birkaç dakika.
                </p>
              </div>
            </div>

            <p className="mt-5 text-xs font-black uppercase tracking-[0.2em] text-white/80">Öğrenci panelinde</p>
            <h2 id="fino-baslik" className="mt-1 text-2xl font-black leading-tight sm:text-4xl">
              Fino ile Öğren
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {POINTS.map((p) => (
                <li key={p.text} className="flex items-start gap-2 rounded-2xl bg-white/15 px-3 py-2.5 text-sm font-bold backdrop-blur-sm">
                  <span aria-hidden>{p.icon}</span>
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDemo(true)}
                className="inline-flex min-h-12 items-center rounded-2xl bg-blue-600 px-5 text-sm font-black text-white shadow-md transition hover:bg-blue-700 active:scale-[.98]"
              >
                ▶ Fino&apos;yla 30 saniye dene
              </button>
              <a
                href="#paket-baslik"
                className="inline-flex min-h-12 items-center rounded-2xl bg-white px-5 text-sm font-black text-orange-600 shadow-sm transition hover:bg-orange-50 active:scale-[.98]"
              >
                Ücretsiz başla →
              </a>
            </div>
            <p className="mt-2 text-xs font-bold text-white/85">Kayıt gerekmez · 3 kısa adım · sesli söyleme dahil</p>
          </div>

          {/* Paneldeki yolun küçük görüntüsü */}
          <div aria-hidden className="mx-auto w-full max-w-xs rounded-[1.75rem] bg-white/15 p-4 backdrop-blur-sm">
            <div className="rounded-2xl bg-white px-4 py-3 text-slate-800 shadow-sm">
              <p className="text-[11px] font-black uppercase tracking-widest text-orange-500">A1 · Ünite 1</p>
              <p className="font-black">Tanışma</p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-orange-100">
                <div className="h-full w-3/5 rounded-full bg-orange-500" />
              </div>
            </div>
            <ol className="mt-4 flex flex-col items-center gap-3">
              {PATH.map((n, k) => (
                <li key={n.label} className="flex flex-col items-center" style={{ transform: `translateX(${[0, -34, -10, 28, 0][k]}px)` }}>
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-full text-2xl shadow-md ${
                      n.state === "done"
                        ? "bg-white font-black text-emerald-600"
                        : n.state === "now"
                        ? "fino-band-now bg-blue-600 ring-4 ring-white"
                        : "bg-white/40 grayscale"
                    }`}
                  >
                    {n.state === "done" ? "✓" : n.icon}
                  </span>
                  <span className="mt-1 text-xs font-black text-white drop-shadow">{n.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      {demo && (
        <FinoRunner
          station={FINO_DEMO_STATION}
          onClose={() => setDemo(false)}
          onFinish={() => {}}
          finishCta={{ label: "Devamı panelde: ücretsiz başla →", href: registerHref("A1") }}
        />
      )}
    </section>
  );
}
