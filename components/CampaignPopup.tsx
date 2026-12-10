"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GELISIM_CAMPAIGN, isCampaignActive } from "@/lib/billing/campaign";
import { getPricedProduct } from "@/lib/billing/pricing";
import { getDigitalPackageFeatures } from "@/lib/billing/package-features";

// Panel girişinde açılan süreli Gelişim kampanyası penceresi (%50, 15 gün).
// Gösterim: kampanya süresince her girişte (oturum başına bir kez). "Kapat" o oturum için,
// "Bir daha gösterme" kalıcı olarak gizler. Gelişim/Zirve'si olan seviyeler listelenmez.

type Level = "A1" | "A2" | "B1";
type Pkg = "starter" | "practice" | "master" | undefined | null;

const LEVELS: Level[] = ["A1", "A2", "B1"];
const ACCESS_MONTHS = 6;
const tl = (kurus: number) => `₺${Math.round(kurus / 100).toLocaleString("tr-TR")}`;

function useCountdown(endsAt: string) {
  const [left, setLeft] = useState("");
  useEffect(() => {
    const calc = () => {
      const diff = new Date(endsAt).getTime() - Date.now();
      if (diff <= 0) return setLeft("");
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      setLeft(d > 0 ? `${d} gün ${h} saat` : `${h} saat ${m} dakika`);
    };
    calc();
    const t = setInterval(calc, 30000);
    return () => clearInterval(t);
  }, [endsAt]);
  return left;
}

export default function CampaignPopup({
  userEmail,
  levelPackages,
  defaultLevel,
  onBuy,
}: {
  userEmail: string;
  /** Seviyedeki paket (yoksa undefined) */
  levelPackages: Partial<Record<string, Pkg>>;
  defaultLevel?: string;
  onBuy: (slug: string) => void;
}) {
  const c = GELISIM_CAMPAIGN;
  const keyHide = `campaign_hide_${c.id}:${userEmail}`;
  const keySession = `campaign_closed_${c.id}:${userEmail}`;
  // Panel her render'da yeni nesne verir; karşılaştırma için metin anahtar kullanılır
  const eligibleKey = LEVELS.filter((lv) => levelPackages[lv] !== "practice" && levelPackages[lv] !== "master").join(",");
  const eligible = useMemo(() => (eligibleKey ? (eligibleKey.split(",") as Level[]) : []), [eligibleKey]);
  const decided = useRef(false);
  const [open, setOpen] = useState(false);
  const [level, setLevel] = useState<Level>("A1");
  const left = useCountdown(c.endsAt);

  useEffect(() => {
    if (decided.current || !userEmail || !isCampaignActive(c) || eligible.length === 0) return;
    decided.current = true;
    try {
      if (localStorage.getItem(keyHide) || sessionStorage.getItem(keySession)) return;
    } catch {}
    setLevel(eligible.includes(defaultLevel as Level) ? (defaultLevel as Level) : eligible[0]);
    setOpen(true);
  }, [userEmail, eligible, defaultLevel, keyHide, keySession, c]);

  if (!open) return null;

  const slug = `${level.toLowerCase()}-practice`;
  const product = getPricedProduct(slug);
  if (!product?.listAmountKurus) return null;
  const monthly = tl(product.amountKurus / ACCESS_MONTHS);
  const hasStarter = levelPackages[level] === "starter";
  // Başlangıç'ı olan öğrenciye sadece Gelişim'le gelen yenilikler; olmayana tüm içerik
  const features = getDigitalPackageFeatures("practice", level).filter((f) => !hasStarter || f.plus);

  const close = (forever = false) => {
    try {
      sessionStorage.setItem(keySession, "1");
      if (forever) localStorage.setItem(keyHide, "1");
    } catch {}
    setOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[9998] flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-label="Gelişim paketinde %50 indirim" data-role="campaign-popup">
      <div className="max-h-[94vh] w-full max-w-md overflow-y-auto rounded-t-[2rem] bg-white shadow-2xl sm:rounded-[2rem]">
        <div className="relative bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 px-6 pb-6 pt-5 text-white">
          <button type="button" onClick={() => close()} aria-label="Kapat" data-role="campaign-close-x" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-lg font-black hover:bg-white/30">
            ✕
          </button>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-white/80">🎉 15 güne özel kampanya</p>
          <h2 className="mt-2 pr-10 text-2xl font-black leading-tight">Gelişim paketi şimdi %{c.percent} indirimli!</h2>
          {left && (
            <p className="mt-3 inline-flex rounded-full bg-black/20 px-3 py-1 text-xs font-black" data-role="campaign-countdown">
              ⏳ Kampanyanın bitmesine {left}
            </p>
          )}
        </div>

        <div className="px-6 pb-6 pt-5">
          {eligible.length > 1 && (
            <div className="mb-4 flex gap-1 rounded-2xl bg-slate-100 p-1" role="tablist" aria-label="Seviye">
              {eligible.map((lv) => (
                <button
                  key={lv}
                  type="button"
                  role="tab"
                  aria-selected={level === lv}
                  onClick={() => setLevel(lv)}
                  className={`flex-1 rounded-xl px-3 py-2 text-sm font-black ${level === lv ? "bg-white text-slate-900 shadow" : "text-slate-500"}`}
                >
                  {lv}
                </button>
              ))}
            </div>
          )}

          <div className="rounded-3xl border-2 border-orange-200 bg-orange-50 p-4 text-center" data-role="campaign-price">
            <p className="text-sm font-black text-slate-500">
              {level} Gelişim · {ACCESS_MONTHS} ay erişim
            </p>
            <p className="mt-1 flex items-center justify-center gap-2">
              <span className="text-lg font-black text-slate-400 line-through">{tl(product.listAmountKurus)}</span>
              <span className="rounded-full bg-red-500 px-2.5 py-0.5 text-xs font-black text-white">%{c.percent} indirim</span>
            </p>
            <p className="text-4xl font-black text-orange-600">{tl(product.amountKurus)}</p>
            <p className="mt-1 text-sm font-bold text-slate-600">
              Aylık karşılığı yaklaşık <b className="text-slate-900">{monthly}</b>
            </p>
            <p className="mt-1 text-xs text-slate-500">Ödeme tek seferde alınır, aylık ödeme yoktur.</p>
          </div>

          <h3 className="mt-5 text-base font-black text-slate-900">Gelişim'e geçince neler kazanırsın?</h3>
          <ul className="mt-2 grid gap-2">
            {features.map((f, i) => (
              <li key={i} className="flex gap-2.5 rounded-2xl bg-slate-50 px-3 py-2 text-sm leading-snug text-slate-700">
                <span aria-hidden className="text-lg leading-none">{f.icon}</span>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => {
              close();
              onBuy(slug);
            }}
            data-role="campaign-buy"
            className="mt-5 w-full rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 px-5 py-4 text-base font-black text-white shadow-lg hover:opacity-90"
          >
            🚀 {level} Gelişim'e %{c.percent} indirimle geç
          </button>
          <button type="button" onClick={() => close()} data-role="campaign-close" className="mt-2 w-full rounded-2xl border border-slate-200 px-5 py-3 text-sm font-black text-slate-600 hover:bg-slate-50">
            Şimdi değil
          </button>
          <button type="button" onClick={() => close(true)} data-role="campaign-hide" className="mt-1 w-full py-2 text-xs font-bold text-slate-400 hover:text-slate-600">
            Bir daha gösterme
          </button>
          <p className="mt-2 text-center text-[11px] leading-4 text-slate-400">
            Kampanya 24 Aralık 2026 saat 23:59'a kadar geçerlidir. Fiyatlar seviye başınadır. Zirve paketi kampanyaya dahil değildir.
          </p>
        </div>
      </div>
    </div>
  );
}
