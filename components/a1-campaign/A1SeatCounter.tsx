"use client";

// Ocak dönemi kayıt sayacı (gerçek kayıtlardan, /api/a1-kurs/sayac). Kullanıcı kararı (17 Aralık 2026):
// hedef sayı (50) hiç görünmez; kalan yer 12'ye inene kadar yalnızca "kayıtlar devam ediyor",
// sonra gerçek kayıtlarla "Son N kişi!".

import { useEffect, useState } from "react";
import { A1_COURSE } from "@/lib/billing/a1-live-campaign";

export default function A1SeatCounter({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    fetch("/api/a1-kurs/sayac")
      .then((r) => r.json())
      .then((d) => setLeft(typeof d?.left === "number" ? d.left : null))
      .catch(() => {});
  }, []);

  const dark = tone === "dark";
  const max = A1_COURSE.seatShowLeft;

  return (
    <div
      data-role="a1-seat-counter"
      className={`rounded-2xl p-3 ${dark ? "bg-white/15 text-white" : "border border-orange-200 bg-orange-50 text-orange-950"} ${className}`}
    >
      {left === null ? (
        <p className="text-sm font-black">
          🔥 {A1_COURSE.termLabel} kayıtları devam ediyor · {A1_COURSE.termStart}nda başlıyor
        </p>
      ) : left > 0 ? (
        <>
          <p className="text-sm font-black">🔥 {A1_COURSE.termLabel} için son {left} kişi!</p>
          <div className={`mt-2 flex gap-1`} aria-hidden="true">
            {Array.from({ length: max }).map((_, i) => (
              <span
                key={i}
                className={`h-2.5 flex-1 rounded-full ${i < left ? "bg-gradient-to-r from-orange-400 to-red-500" : dark ? "bg-white/20" : "bg-orange-100"}`}
              />
            ))}
          </div>
        </>
      ) : (
        <p className="text-sm font-black">🔥 {A1_COURSE.termLabel} doldu, kayıtlar sıradaki gruba alınıyor.</p>
      )}
    </div>
  );
}
