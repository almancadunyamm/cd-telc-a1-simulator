"use client";

import { useEffect, useState } from "react";
import { MASKOT } from "@/lib/maskot";
import type { FinoProgressMap } from "@/lib/fino/progress";
import { CUMLE_FREE_THEMES, CUMLE_LEVELS, cumleStations, type CumleLevel } from "@/lib/cumle";
import { cumleNext, cumleThemes, isCumleUnlocked, themeNeedsPremium } from "@/lib/cumle/access";
import CumleRunner from "./CumleRunner";
import { canOpenWorksheet, worksheetTier, type WorksheetTier } from "@/lib/cumle/lessons";

// Cümle Çalışması: A1–B2 sekmeleri, temalara ayrılmış duraklar (Fino ile Öğren yolu gibi).

const OFFSETS = ["translate-x-0", "translate-x-10", "translate-x-0", "-translate-x-10"];

export default function CumleTab({
  progress,
  onComplete,
  level,
  onLevelChange,
  premium,
  levelAccess,
  onUpsell,
  onLevelLocked,
  worksheetPkg,
}: {
  progress: FinoProgressMap;
  onComplete: (stationId: string, stars: number, score?: number) => void;
  level: CumleLevel;
  onLevelChange: (level: CumleLevel) => void;
  /** Bu seviyede 7–12. temalar açık mı (Gelişim / Zirve / canlı kurs) */
  premium: boolean;
  levelAccess: Record<CumleLevel, boolean>;
  onUpsell?: () => void;
  onLevelLocked?: (level: CumleLevel) => void;
  /** Gramer çalışma sayfaları için bu seviyedeki paket (starter / practice / master) */
  worksheetPkg?: WorksheetTier;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [lockedAt, setLockedAt] = useState<{ id: string; msg: string; action?: "upsell" | "level" } | null>(null);
  const hasLevel = levelAccess[level];
  const themes = cumleThemes(level);
  const info = cumleNext(progress, level, premium, hasLevel);
  const stations = cumleStations(level);
  const open = stations.find((s) => s.id === openId);

  useEffect(() => {
    if (!lockedAt) return;
    window.requestAnimationFrame(() => document.querySelector("[data-cumle-locked]")?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
    const t = window.setTimeout(() => setLockedAt(null), 6000);
    return () => window.clearTimeout(t);
  }, [lockedAt]);

  // Tarayıcının geri tuşu açık durağı kapatır
  useEffect(() => {
    const onPop = () => {
      if (!window.history.state?.cumleStep) setOpenId(null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const openStation = (id: string) => {
    setLockedAt(null);
    setOpenId(id);
    window.history.pushState({ ...(window.history.state || {}), cumleStep: id }, "");
  };
  const close = () => {
    if (window.history.state?.cumleStep) window.history.back();
    else setOpenId(null);
  };

  const bubble =
    info.reason === "empty"
      ? `${level} cümle kartlarını hazırlıyorum! Bu sırada hazır seviyelerle çalışabilirsin. 🛠️`
      : info.reason === "level"
      ? `${level} seviyesi için henüz paketin yok. ${level} paketini seçersen birlikte başlarız! 🎁`
      : info.reason === "premium"
      ? `İlk ${CUMLE_FREE_THEMES} temayı bitirdin, tebrikler! 🎉 Devamı Gelişim paketinde.`
      : info.reason === "finished"
      ? `${level} cümlelerinin hepsini bitirdin! Artık bu seviyede rahatça konuşabilirsin. 🏆`
      : info.done === 0
      ? "Türkçe cümleyi görünce Almancasını söyle, sonra kartı çevir. Her durakta yeni kalıplar var!"
      : `Sıradaki durağın: „${info.next?.title}“. Hadi devam!`;

  return (
    <section className="relative" data-role="cumle-tab">
      {open && (
        <CumleRunner
          key={openId}
          station={open}
          themeTitle={`${level} · Tema ${open.theme.no}: ${open.theme.title}`}
          onClose={close}
          onFinish={(stars, score) => onComplete(open.id, stars, score)}
          worksheetOpen={canOpenWorksheet(worksheetPkg, open.theme.no)}
          worksheetTierLabel={worksheetTier(open.theme.no) === "master" ? "Zirve" : worksheetTier(open.theme.no) === "practice" ? "Gelişim" : "Başlangıç"}
          onWorksheetLocked={onUpsell}
        />
      )}

      <div className="sticky top-0 z-20 -mx-1 bg-slate-100/95 px-1 pb-2 pt-1 backdrop-blur">
        <div className="mb-2 flex gap-2" role="tablist" aria-label="Seviye">
          {CUMLE_LEVELS.map((lv) => {
            const empty = cumleThemes(lv).length === 0;
            return (
              <button
                key={lv}
                type="button"
                role="tab"
                aria-selected={level === lv}
                onClick={() => {
                  setLockedAt(null);
                  onLevelChange(lv);
                }}
                className={`rounded-full px-4 py-1.5 text-sm font-black transition ${
                  level === lv ? "bg-indigo-600 text-white shadow" : "border border-slate-200 bg-white text-slate-600 hover:bg-indigo-50"
                }`}
              >
                {!empty && !levelAccess[lv] ? "🔒 " : ""}
                {lv}
                {empty && <span className="ml-1 text-[10px] font-bold opacity-70">yakında</span>}
              </button>
            );
          })}
        </div>
        <div className="flex items-end gap-2">
          <img src={MASKOT.foxImage} alt={MASKOT.name} draggable={false} className="h-14 w-auto shrink-0 select-none" />
          <div className="relative mb-1 min-w-0 flex-1 rounded-2xl border border-indigo-100 bg-white px-3 py-2 shadow-sm">
            <span aria-hidden className="absolute -left-1.5 bottom-3 h-3 w-3 rotate-45 border-b border-l border-indigo-100 bg-white" />
            <p className="text-[13px] font-bold leading-snug text-slate-800 sm:text-sm" aria-live="polite">
              {bubble}
            </p>
          </div>
        </div>
        {info.total > 0 && (
          <div className="mt-2 rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-600 px-4 py-3 text-white shadow-md">
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-black sm:text-base">✍️ {level} Cümle Çalışması</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/30">
                    <div className="h-full rounded-full bg-white transition-all" style={{ width: `${(info.done / info.total) * 100}%` }} />
                  </div>
                  <span className="text-xs font-black">
                    {info.done}/{info.total}
                  </span>
                </div>
              </div>
              {info.next ? (
                <button
                  type="button"
                  onClick={() => openStation(info.next!.id)}
                  data-role="cumle-continue"
                  className="min-h-11 shrink-0 rounded-xl bg-white px-4 py-2 text-sm font-black text-indigo-700 shadow-sm hover:bg-indigo-50 active:scale-95"
                >
                  {info.done === 0 ? "▶ Başla" : "▶ Devam"}
                </button>
              ) : info.reason === "level" && onLevelLocked ? (
                <button type="button" onClick={() => onLevelLocked(level)} className="min-h-11 shrink-0 rounded-xl bg-white px-4 py-2 text-sm font-black text-indigo-700 shadow-sm">
                  🎁 Paket seç
                </button>
              ) : info.reason === "premium" && onUpsell ? (
                <button type="button" onClick={onUpsell} className="min-h-11 shrink-0 rounded-xl bg-white px-4 py-2 text-sm font-black text-indigo-700 shadow-sm">
                  🚀 Gelişim
                </button>
              ) : (
                <span className="shrink-0 text-2xl" aria-hidden>
                  🏆
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {themes.length === 0 && (
        <div className="mx-auto mt-8 max-w-sm rounded-3xl border-2 border-dashed border-indigo-200 bg-white/70 p-6 text-center">
          <p className="text-3xl" aria-hidden>
            🛠️
          </p>
          <p className="mt-2 font-black text-slate-700">{level} cümle kartları hazırlanıyor</p>
          <p className="mt-1 text-sm text-slate-500">Seviye seviye ekleniyor. Bu sırada hazır olan seviyelerle çalışabilirsin.</p>
          <button type="button" onClick={() => onLevelChange("A1")} className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-black text-white">
            A1'e git
          </button>
        </div>
      )}

      {themes.map((t) => {
        const doneN = t.stations.filter((s) => progress[s.id]).length;
        const tDone = doneN === t.stations.length;
        const tOpen = isCumleUnlocked(progress, level, t.stations[0].id, premium, hasLevel);
        const needsPremium = hasLevel && themeNeedsPremium(t) && !premium;
        return (
          <div key={t.id} className="mt-6">
            <div
              className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 shadow-sm ${
                tDone ? "border-emerald-300 bg-emerald-500 text-white" : tOpen ? "border-indigo-300 bg-indigo-600 text-white" : "border-slate-200 bg-slate-100 text-slate-500"
              }`}
            >
              <span className="text-xl" aria-hidden>
                {tDone ? "✅" : tOpen ? t.stations[0].emoji : needsPremium ? "💎" : "🔒"}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-black uppercase tracking-widest opacity-80">
                  {level} · Tema {t.no}
                  {needsPremium ? " · Gelişim paketi" : !hasLevel ? ` · ${level} paketi gerekli` : ""}
                </span>
                <span className="block font-black">{t.title}</span>
              </span>
              <span className="shrink-0 text-xs font-black opacity-80">
                {doneN}/{t.stations.length}
              </span>
            </div>
            <ol className="mt-5 flex flex-col items-center gap-5">
              {t.stations.map((st, i) => {
                const done = !!progress[st.id];
                const unlocked = isCumleUnlocked(progress, level, st.id, premium, hasLevel);
                const current = unlocked && !done;
                const starsN = progress[st.id]?.stars || 0;
                return (
                  <li key={st.id} className={`flex flex-col items-center ${OFFSETS[i % OFFSETS.length]}`}>
                    <button
                      type="button"
                      data-role="cumle-station"
                      onClick={() => {
                        if (unlocked) return openStation(st.id);
                        if (!hasLevel)
                          return setLockedAt({ id: st.id, msg: `${level} seviyesi için henüz paketin yok.`, action: onLevelLocked ? "level" : undefined });
                        if (needsPremium)
                          return setLockedAt({ id: st.id, msg: `Tema ${t.no} Gelişim paketiyle açılıyor. Paketini yükseltirsen burada devam ederiz!`, action: onUpsell ? "upsell" : undefined });
                        const seq = cumleStations(level);
                        const prev = seq[seq.findIndex((x) => x.id === st.id) - 1];
                        setLockedAt({ id: st.id, msg: `Önce „${prev?.title}“ durağını geçelim, sonra burası açılır.` });
                      }}
                      aria-label={`${st.title}${done ? " (tamamlandı)" : unlocked ? "" : " (kilitli)"}`}
                      className={`relative flex h-20 w-20 items-center justify-center rounded-full text-3xl shadow-md transition active:scale-95 ${
                        done ? "bg-emerald-500 ring-4 ring-emerald-200" : current ? "bg-indigo-600 ring-4 ring-indigo-200" : "bg-slate-200"
                      }`}
                    >
                      <span aria-hidden className={unlocked ? "" : "opacity-40 grayscale"}>
                        {st.emoji}
                      </span>
                      {current && <span className="absolute -top-3 rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-indigo-700 shadow">BAŞLA</span>}
                    </button>
                    <p className={`mt-2 text-center text-sm font-black ${unlocked ? "text-slate-900" : "text-slate-400"}`}>{st.title}</p>
                    <p lang="de" className={`max-w-[14rem] text-center text-xs ${unlocked ? "text-slate-500" : "text-slate-400"}`}>
                      {st.subtitle}
                    </p>
                    {done && (
                      <p className="text-sm leading-none text-amber-400">
                        {"★".repeat(starsN)}
                        <span className="text-slate-300">{"★".repeat(3 - starsN)}</span>
                      </p>
                    )}
                    {lockedAt?.id === st.id && (
                      <div role="status" data-cumle-locked className="relative z-10 mt-3 flex w-80 max-w-[90vw] items-end gap-1.5">
                        <img src={MASKOT.foxImage} alt={MASKOT.name} draggable={false} className="h-16 w-auto shrink-0 select-none drop-shadow" />
                        <div className="relative min-w-0 flex-1 rounded-2xl border-2 border-amber-200 bg-amber-50 px-3.5 py-2.5 text-left shadow-lg">
                          <span aria-hidden className="absolute -left-2 bottom-4 h-3.5 w-3.5 rotate-45 border-b-2 border-l-2 border-amber-200 bg-amber-50" />
                          <p className="text-[11px] font-black text-orange-600">{MASKOT.name}</p>
                          <p className="text-sm font-bold leading-snug text-amber-900">{lockedAt.msg}</p>
                          {lockedAt.action === "level" && onLevelLocked && (
                            <button type="button" onClick={() => onLevelLocked(level)} className="mt-2 rounded-xl bg-violet-500 px-4 py-2 text-sm font-black text-white">
                              🎁 {level} paketini seç
                            </button>
                          )}
                          {lockedAt.action === "upsell" && onUpsell && (
                            <button type="button" onClick={onUpsell} className="mt-2 rounded-xl bg-violet-500 px-4 py-2 text-sm font-black text-white">
                              💎 Gelişim paketini incele
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        );
      })}
    </section>
  );
}
