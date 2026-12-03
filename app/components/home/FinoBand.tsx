"use client";

// Ana sayfa: "Fino ile Öğren" kısa tanıtım kartı + kayıtsız deneme düğmesi.

import { MASKOT } from "@/lib/maskot";
import FinoDemoButton from "./FinoDemoButton";

export default function FinoBand() {
  return (
    <section aria-labelledby="fino-baslik" className="mx-auto max-w-6xl px-4 pb-10 sm:pb-12">
      <style>{`
        @keyframes fino-band-bob { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-5px) rotate(-2deg)} }
        .fino-band-fox { animation: fino-band-bob 3.2s ease-in-out infinite; transform-origin: 50% 90%; }
        @media (prefers-reduced-motion: reduce) { .fino-band-fox { animation: none; } }
      `}</style>
      <div className="flex items-center gap-3 rounded-[1.75rem] bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 px-4 py-3 text-white shadow-[0_24px_60px_-36px_rgba(234,88,12,0.9)] sm:gap-6 sm:p-6">
        <img
          src={MASKOT.foxImage}
          alt={MASKOT.foxAlt}
          width={96}
          height={104}
          draggable={false}
          className="fino-band-fox h-16 w-auto shrink-0 select-none drop-shadow-lg sm:h-28"
        />
        <div className="min-w-0 flex-1">
          <h2 id="fino-baslik" className="text-xl font-black leading-tight sm:text-3xl">
            Fino ile Öğren
          </h2>
          <p className="mt-1 text-sm font-semibold leading-snug text-white/95 sm:text-base">
            Fino’yla Almanca dinle, cümle kur ve sesli pratik yap.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 sm:mt-3 sm:flex-col sm:items-start sm:gap-1.5">
            <FinoDemoButton className="inline-flex min-h-10 items-center rounded-2xl bg-white px-4 text-sm font-black text-orange-600 shadow-sm transition hover:bg-orange-50 active:scale-[.98] sm:min-h-12 sm:px-5" />
            <span className="text-xs font-bold text-white/90">Kayıt gerekmez</span>
          </div>
        </div>
      </div>
    </section>
  );
}
