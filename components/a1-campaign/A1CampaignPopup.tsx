"use client";

// Panel girişinde açılan A1 Canlı Online Kurs duyurusu (kullanıcı kararı, 17 Aralık 2026):
// BÜTÜN öğrencilere, her girişte (oturum başına bir kez); kalıcı gizleme yok, kapatılınca o oturumda açılmaz.
// A1 kursuna kayıtlı olanlar kayıt yerine davet mesajını görür ("Davet Et, Kazan" sekmesine gider).

import { useEffect, useState } from "react";
import { A1_COURSE, A1_MONTHLY_SLUG, formatTL } from "@/lib/billing/a1-live-campaign";
import A1SeatCounter from "./A1SeatCounter";

const ID = "a1-canli-kurs-2026-12-v2";

export default function A1CampaignPopup({
  userEmail,
  enrolled = false,
  onInvite,
}: {
  userEmail: string;
  /** A1 kursuna kayıtlı: kayıt yerine davet mesajı */
  enrolled?: boolean;
  /** "Davet Et, Kazan" sekmesini açar */
  onInvite?: () => void;
}) {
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
  const enrolledFlag = enrolled;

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
      localStorage.setItem("selected_product_slug", A1_MONTHLY_SLUG);
      localStorage.setItem("selectedProductSlug", A1_MONTHLY_SLUG);
      localStorage.setItem("pending_payment_slug", A1_MONTHLY_SLUG);
      localStorage.setItem("product_selected_at", String(Date.now()));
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
          <p className="mt-1 text-sm text-white/90">Uzman öğretmenle canlı derslerde 2 ayda A1&apos;i tamamla.</p>
          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/15 p-3">
            <span className="text-5xl font-black leading-none">{A1_COURSE.totalLessons}</span>
            <span className="text-sm font-bold leading-5">
              ders
              <span className="block text-xs font-semibold text-white/85">
                {A1_COURSE.liveLessons} canlı ders + {A1_COURSE.examLessons} ders sınav hazırlığı
              </span>
            </span>
          </div>
          {!enrolledFlag && <A1SeatCounter tone="dark" className="mt-2" />}
        </div>

        <div className="p-5">
          <ul className="grid grid-cols-3 gap-2 text-center">
            {[
              ["2 ay", "kurs süresi"],
              ["4 ders", "her hafta"],
              ["QR kodlu", "sertifika"],
            ].map(([v, l]) => (
              <li key={l} className="rounded-2xl bg-slate-50 p-2.5">
                <p className="text-sm font-black text-slate-900">{v}</p>
                <p className="text-[11px] text-slate-500">{l}</p>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-stretch gap-2">
            <div className="flex-1 rounded-2xl border border-slate-200 p-3">
              <p className="text-xs font-bold text-slate-500">Aylık</p>
              <p className="text-xl font-black text-[#224DE2]">{formatTL(A1_COURSE.monthly)}</p>
            </div>
            <div className="flex-1 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-3">
              <p className="text-xs font-bold text-emerald-800">Peşin</p>
              <p className="text-xl font-black text-emerald-700">{formatTL(A1_COURSE.pesin)}</p>
            </div>
          </div>

          <p className="mt-3 rounded-2xl bg-orange-50 p-3 text-sm leading-6 text-orange-950">
            🎁 <b>Arkadaşını getir:</b> davet ettiğin her arkadaş için {formatTL(A1_COURSE.referralReward)} kazan; arkadaşın
            da {formatTL(A1_COURSE.friendDiscount)} indirimle kaydolsun.
          </p>

          {enrolled ? (
            <>
              <p className="mt-4 rounded-2xl bg-emerald-50 p-3 text-center text-sm font-bold text-emerald-800">
                Kursa kayıtlısın 🎉 Şimdi arkadaşlarını davet et, her biri için {formatTL(A1_COURSE.referralReward)} kazan.
              </p>
              <button
                type="button"
                onClick={() => {
                  close();
                  onInvite?.();
                }}
                data-role="a1-popup-invite"
                className="mt-3 w-full rounded-2xl bg-[#25D366] px-5 py-4 text-base font-black text-white hover:bg-[#1ebe5a]"
              >
                🎁 Arkadaşlarımı davet et
              </button>
            </>
          ) : (
            <>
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
                Kursu incele
              </a>
            </>
          )}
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
