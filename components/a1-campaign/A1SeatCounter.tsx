"use client";

// Ocak dönemi kayıt sayacı (gerçek kayıtlardan, /api/a1-kurs/sayac). Kullanıcı kararı (17 Aralık 2026):
// "dönemin başlamasına kalan kişi". Kayıt sayısı A1_COURSE.seatShowFrom'a ulaşmadan sayı göstermez.

import { useEffect, useState } from "react";
import { A1_COURSE } from "@/lib/billing/a1-live-campaign";

export default function A1SeatCounter({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const [enrolled, setEnrolled] = useState<number | null>(null);
  useEffect(() => {
    fetch("/api/a1-kurs/sayac")
      .then((r) => r.json())
      .then((d) => setEnrolled(typeof d?.enrolled === "number" ? d.enrolled : null))
      .catch(() => {});
  }, []);

  const goal = A1_COURSE.seatGoal;
  const showNumbers = enrolled !== null && enrolled >= A1_COURSE.seatShowFrom;
  const left = enrolled === null ? goal : Math.max(0, goal - enrolled);
  const pct = enrolled === null ? 0 : Math.min(100, (enrolled / goal) * 100);
  const dark = tone === "dark";

  return (
    <div
      data-role="a1-seat-counter"
      className={`rounded-2xl p-3 ${dark ? "bg-white/15 text-white" : "border border-orange-200 bg-orange-50 text-orange-950"} ${className}`}
    >
      {showNumbers ? (
        <>
          <p className="flex items-center justify-between gap-2 text-sm font-black">
            <span>🔥 {A1_COURSE.termLabel}</span>
            <span className="tabular-nums">
              {enrolled} / {goal} kayıt
            </span>
          </p>
          <div className={`mt-2 h-2.5 overflow-hidden rounded-full ${dark ? "bg-white/20" : "bg-orange-100"}`}>
            <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-red-500" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1.5 text-xs font-bold">
            {left > 0 ? `Dönemin başlaması için son ${left} kişi!` : "Dönem doldu, kayıtlar sıradaki gruba alınıyor."}
          </p>
        </>
      ) : (
        <p className="text-sm font-black">
          🔥 {A1_COURSE.termLabel} kayıtları başladı · {A1_COURSE.termStart}nda başlıyor
        </p>
      )}
    </div>
  );
}
