"use client";

// Panel girişinde açılan A1 Canlı Online Kurs duyurusu: canlı kurs öğrencisi olmayanlara, oturum başına bir kez.
// 29 Aralık 2026: fiyat canlı kurs listesinden (9.900 TL), davet kampanyası kaldırıldı.

import { useEffect, useState } from "react";
import { A1_COURSE, formatTL } from "@/lib/billing/a1-live-campaign";
import { A1_SALE_ACCESS_MONTHS, A1_SALE_PRICE, selectA1Course } from "@/lib/billing/a1-sale";
import A1SeatCounter from "./A1SeatCounter";

const ID = "a1-canli-kurs-2026-12-v3";

export default function A1CampaignPopup({ userEmail }: { userEmail: string }) {
  const [open, setOpen] = useState(false);
  const keySession = `campaign_closed_${ID}:${userEmail}`;

  useEffect(() => {
    if (!userEmail) return;
    try {
      if (sessionStorage.getItem(keySession)) return;
    } catch {
      /* yok say */
    }
    const t = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(t);
  }, [userEmail, keySession]);

  if (!open) return null;

  const close = (_forever?: boolean) => {
    try {
      sessionStorage.setItem(keySession, "1");
    } catch {
      /* yok say */
    }
    setOpen(false);
  };

  const register = () => {
    try {
      selectA1Course();
      sessionStorage.setItem(keySession, "1");
    } catch {
      /* yok say */
    }
    window.location.href = "/payment/pending";
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="a1-popup-title"
      data-role="a1-campaign-popup"
    >
      <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
        <div className="relative bg-gradient-to-br from-[#224DE2] to-[#3B6CF5] px-5 pb-5 pt-6 text-white">
          <button
            type="button"
            onClick={() => close()}
            aria-label="Kapat"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-lg font-black hover:bg-white/25"
          >
            ✕
          </button>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide">
            <span className="h-1.5 w-1.5 rounded-full bg-white motion-safe:animate-pulse" aria-hidden="true" />
            Yeni · Canlı online kurs
          </p>
          <h2 id="a1-popup-title" className="mt-2 text-2xl font-black leading-tight">
            Sıfırdan Almanca A1 Kursu
          </h2>
          <p className="mt-1 text-sm text-white/90">Rifat Hoca ile A1 konularını canlı derslerde öğren.</p>
          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/15 p-3">
            <span className="text-5xl font-black leading-none">{A1_COURSE.totalLessons}</span>
            <span className="text-sm font-bold leading-5">
              ders
              <span className="block text-xs font-semibold text-white/85">
                {A1_COURSE.liveLessons} canlı ders + {A1_COURSE.examLessons} ders offline sınav hazırlığı
              </span>
            </span>
          </div>
          <A1SeatCounter tone="dark" className="mt-2" />
        </div>

        <div className="p-5">
          <ul className="grid grid-cols-3 gap-2 text-center">
            {[
              ["3 akşam", "Pzt, Sal, Çar"],
              ["20.00–22.00", "ders saati"],
              ["QR kodlu", "sertifika"],
            ].map(([v, l]) => (
              <li key={l} className="rounded-2xl bg-slate-50 p-2.5">
                <p className="text-sm font-black text-slate-900">{v}</p>
                <p className="text-[11px] text-slate-500">{l}</p>
              </li>
            ))}
          </ul>

          <div className="mt-4 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-3">
            <p className="text-2xl font-black text-emerald-700">{formatTL(A1_SALE_PRICE)}</p>
            <p className="text-xs text-emerald-900">
              Kursun tamamı · {A1_SALE_ACCESS_MONTHS} ay panel erişimi · kartına göre taksit seçenekleri
            </p>
          </div>

              <button
                type="button"
                onClick={register}
                data-role="a1-popup-register"
                className="mt-4 w-full rounded-2xl bg-[#224DE2] px-5 py-4 text-base font-black text-white hover:bg-[#1a3fc0]"
              >
                Hemen kayıt ol →
              </button>
              <a
                href="/a1-canli-kurs"
                className="mt-2 block w-full rounded-2xl border border-slate-300 px-5 py-3 text-center text-sm font-black text-slate-700 hover:bg-slate-50"
              >
                Örnek dersi izle
              </a>
          <button
            type="button"
            onClick={() => close()}
            className="mt-3 block w-full text-center text-xs font-bold text-slate-500 hover:text-slate-800"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
