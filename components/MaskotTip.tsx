"use client";

import { MASKOT } from "@/lib/maskot";

// Panelde bir bölüme girildiğinde tilki maskotu kısa bir yönlendirmeyle karşılar.
// Bölüme her girişte (component yeniden takıldığında) bir kez selam hareketi yapar.
export default function MaskotTip({
  greeting,
  message,
  pointDown = false,
  className = "mb-5 mt-6 sm:mt-4",
}: {
  greeting?: string;
  message: string;
  /** Balonun altında aşağıyı gösteren ok (örn. çalışma sayfasını işaret eder) */
  pointDown?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-end gap-3 ${className}`}>
      <style>{`
        @keyframes maskot-tip-wave {
          0% { transform: rotate(0deg) translateY(0); }
          20% { transform: rotate(-8deg) translateY(-5px); }
          40% { transform: rotate(7deg) translateY(-2px); }
          60% { transform: rotate(-5deg) translateY(-4px); }
          100% { transform: rotate(0deg) translateY(0); }
        }
        .maskot-tip-fox { animation: maskot-tip-wave 1.2s ease-in-out 0.15s 1 both; transform-origin: 50% 90%; }
        @keyframes maskot-tip-point { 0%,100% { transform: translateY(0); } 50% { transform: translateY(5px); } }
        .maskot-tip-point { animation: maskot-tip-point 1s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .maskot-tip-fox, .maskot-tip-point { animation: none; } }
      `}</style>
      <img
        src={MASKOT.foxImage}
        alt={MASKOT.foxAlt}
        draggable={false}
        className="maskot-tip-fox h-16 w-auto shrink-0 select-none sm:h-20"
      />
      <div className="relative mb-2 min-w-0 flex-1 rounded-3xl border border-orange-200 bg-white px-4 py-3 shadow-sm">
        <span
          aria-hidden
          className="absolute -left-2 bottom-4 h-4 w-4 rotate-45 border-b border-l border-orange-200 bg-white"
        />
        {greeting && <p className="text-xs font-black text-orange-600">{greeting}</p>}
        <p className="text-sm font-bold leading-snug text-slate-800 sm:text-[15px]">{message}</p>
        {pointDown && (
          <span aria-hidden className="maskot-tip-point absolute -bottom-7 left-1/2 -translate-x-1/2 text-2xl">
            👇
          </span>
        )}
      </div>
    </div>
  );
}
