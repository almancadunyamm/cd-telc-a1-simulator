"use client";

import { useEffect, useRef, useState } from "react";
import { MASKOT } from "@/lib/maskot";
import { FINO_LEVELS, FINO_UNITS, unitSteps, unitsOf, type FinoLevel } from "@/lib/fino/units";
import type { FinoProgressMap } from "@/lib/fino/progress";
import { buildJumpExam, finoNextStep, isStepUnlocked, jumpId, unitNeedsPremium } from "@/lib/fino/access";
import type { FinoExam } from "@/lib/fino/types";
import FinoRunner from "./FinoRunner";

export { finoNextStep };

// Fino ile Öğren: duraklardan oluşan yol + durak oynatıcı.
// Tüm ünitelerin durakları görünür (kilitliler soluk). Ünite başlıkları kaydırırken
// üstte sabit kalır. Henüz açılmamış ünitelerde "Buraya atla" sınavı vardır.

const OFFSETS = ["translate-x-0", "translate-x-10", "translate-x-0", "-translate-x-10"];

export default function FinoTab({
  progress,
  onComplete,
  onOpenLesson,
  autoStart,
  onAutoStartHandled,
  level,
  onLevelChange,
  premium,
  onUpsell,
  greeting,
  levelAccess,
  onLevelLocked,
}: {
  progress: FinoProgressMap;
  onComplete: (stepId: string, stars: number, score?: number) => void;
  onOpenLesson?: (lessonNo: number, level: FinoLevel) => void;
  autoStart?: boolean;
  onAutoStartHandled?: () => void;
  level: FinoLevel;
  onLevelChange: (level: FinoLevel) => void;
  /** Bu seviyede 7–12. üniteler açık mı (Gelişim / Zirve / canlı kurs) */
  premium: boolean;
  onUpsell?: () => void;
  /** Hangi seviyelerde paketi var (yoksa o seviyenin yolu kapalı) */
  levelAccess: Record<FinoLevel, boolean>;
  /** Paketi olmayan seviye için paket seçimine yönlendirme */
  onLevelLocked?: (level: FinoLevel) => void;
  /** Fino'nun balonundaki selam, örn. "Hallo, Fatih! 👋" */
  greeting?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  // Kilitli durağa dokununca uyarı, dokunulan durağın hemen altında çıkar
  const [lockedAt, setLockedAt] = useState<{ id: string; msg: string; action?: "jump" | "upsell" | "level" } | null>(null);
  useEffect(() => {
    if (!lockedAt) return;
    // Uyarı ekranın altında kaldıysa görünür olacak kadar kaydır
    window.requestAnimationFrame(() =>
      document.querySelector("[data-locked-bubble]")?.scrollIntoView({ block: "nearest", behavior: "smooth" })
    );
    const t = window.setTimeout(() => setLockedAt(null), 6000);
    return () => window.clearTimeout(t);
  }, [lockedAt]);
  const hasLevel = levelAccess[level];
  const info = finoNextStep(progress, level, premium, hasLevel);
  const hasFreeUnits = unitsOf(level).some((u) => !unitNeedsPremium(u));
  const isUnlocked = (id: string) => isStepUnlocked(progress, level, id, premium, hasLevel);
  const pickPackage = () => onLevelLocked?.(level);
  // Üstte sabit duran Fino + ilerleme kartının yüksekliği: ünite başlıkları hemen altına yapışır
  const stickyRef = useRef<HTMLDivElement>(null);
  const [stickyH, setStickyH] = useState(0);
  useEffect(() => {
    const el = stickyRef.current;
    if (!el) return;
    const update = () => setStickyH(el.getBoundingClientRect().height);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const [jumpExam, setJumpExam] = useState<FinoExam | null>(null);

  // Sekme açılınca / seviye değişince yol, sıradaki ünitenin başına kayar.
  // 1. ünitede sayfanın en üstüne döner: ana sayfadan gelince eski kaydırma
  // konumu kalmasın (yoksa 1. ünitenin durakları geçilip 2. ünite görünüyordu).
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (info.unit.no <= 1) window.scrollTo({ top: 0 });
      else document.getElementById(`fino-${info.unit.id}`)?.scrollIntoView({ block: "start" });
    }, 150);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, info.unit.id]);

  // Tarayıcının geri tuşu açık durağı kapatır
  useEffect(() => {
    const onPop = () => {
      if (!window.history.state?.finoStep) setOpenId(null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const open = (id: string, jump?: FinoExam) => {
    setLockedAt(null);
    setJumpExam(jump || null);
    setOpenId(id);
    window.history.pushState({ ...(window.history.state || {}), finoStep: id }, "");
  };
  const close = () => {
    if (window.history.state?.finoStep) window.history.back();
    else setOpenId(null);
  };

  // Ana sayfadaki "Devam et" düğmesi sıradaki durağı doğrudan açar
  useEffect(() => {
    // Panelin sekme geçmiş kaydından sonra açılsın diye bir sonraki turda
    if (autoStart && info.next) {
      const id = info.next.id;
      window.setTimeout(() => open(id), 0);
    }
    if (autoStart) onAutoStartHandled?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);

  const openUnit = FINO_UNITS.find((u) => unitSteps(u).some((s) => s.id === openId) || jumpId(u) === openId);
  const openStation = jumpExam ? undefined : openUnit?.stations.find((s) => s.id === openId);
  const openExam = jumpExam ? jumpExam : openUnit && openUnit.exam.id === openId ? openUnit.exam : undefined;

  return (
    <section className="mb-8">
      {openId && openUnit && (
        <FinoRunner
          key={openId}
          station={openStation}
          exam={openExam}
          onClose={close}
          onFinish={(stars, score) => onComplete(openId, stars, score)}
          onOpenLesson={
            onOpenLesson
              ? (n) => {
                  // Geçmişte geri gitmeden kapat (geri adımı sekmeyi yeniden değiştirmesin)
                  window.history.replaceState({ ...(window.history.state || {}), finoStep: undefined }, "");
                  setOpenId(null);
                  onOpenLesson(n, openUnit.level as FinoLevel);
                }
              : undefined
          }
        />
      )}

      {/* Üstte sabit: seviye sekmeleri + Fino'nun balonu + ilerleme kartı */}
      <div ref={stickyRef} className="sticky top-0 z-20 -mx-1 bg-slate-100/95 px-1 pb-2 pt-1 backdrop-blur">
        {/* Seviye seçimi */}
        <div className="mb-2 flex gap-2" role="tablist" aria-label="Seviye">
          {FINO_LEVELS.map((lv) => (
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
                level === lv ? "bg-orange-500 text-white shadow" : "border border-slate-200 bg-white text-slate-600 hover:bg-orange-50"
              }`}
            >
              {levelAccess[lv] ? "" : "🔒 "}
              {lv}
            </button>
          ))}
        </div>
        <style>{`
          @keyframes fino-tab-wave { 0%{transform:rotate(0)} 20%{transform:rotate(-8deg) translateY(-4px)} 40%{transform:rotate(7deg)} 60%{transform:rotate(-5deg) translateY(-3px)} 100%{transform:rotate(0)} }
          .fino-tab-fox { animation: fino-tab-wave 1.2s ease-in-out .15s 1 both; transform-origin: 50% 90%; }
          @keyframes fino-lock-pop { 0%{transform:translateY(14px) scale(.6);opacity:0} 55%{transform:translateY(-6px) scale(1.06);opacity:1} 75%{transform:translateY(0) rotate(-6deg)} 90%{transform:rotate(4deg)} 100%{transform:none} }
          @keyframes fino-lock-in { from{opacity:0;transform:translateX(-8px)} to{opacity:1;transform:none} }
          .fino-lock-fox { animation: fino-lock-pop .7s ease-out both; transform-origin: 50% 90%; }
          .fino-lock-bubble { animation: fino-lock-in .35s ease-out .15s both; }
          @media (prefers-reduced-motion: reduce) { .fino-tab-fox, .fino-lock-fox, .fino-lock-bubble { animation: none; } }
        `}</style>
        <div className="flex items-end gap-2">
          {/* Kilitli durakta Fino aşağıda konuşurken üstteki gizlenir (ekranda tek Fino); yeri korunur ki sayfa kaymasın */}
          <img
            src={MASKOT.foxImage}
            alt={lockedAt ? "" : MASKOT.name}
            aria-hidden={!!lockedAt}
            draggable={false}
            className={`fino-tab-fox h-14 w-auto shrink-0 select-none transition duration-300 ${lockedAt ? "invisible opacity-0" : "opacity-100"}`}
          />
          <div className="relative mb-1 min-w-0 flex-1 rounded-2xl border border-orange-200 bg-white px-3 py-2 shadow-sm">
            <span aria-hidden className="absolute -left-1.5 bottom-3 h-3 w-3 rotate-45 border-b border-l border-orange-200 bg-white" />
            {greeting && <p className="text-[11px] font-black text-orange-600">{greeting}</p>}
            <p className="text-[13px] font-bold leading-snug text-slate-800 sm:text-sm" aria-live="polite">
              {info.next
                ? info.doneCount === 0 && info.unit.no === 1
                  ? "Benimle adım adım öğren! Her durakta yeni kelimeler, bazen de bir kural var."
                  : `Sıradaki durağın: „${info.title}“. Hadi devam edelim!`
                : info.reason === "level"
                ? `${level} seviyesi için henüz paketin yok. ${level} paketini seçersen birlikte başlarız! 🎁`
                : info.blocked
                ? hasFreeUnits
                  ? "Başlangıç ünitelerini bitirdin, tebrikler! 🎉 Devamı Gelişim paketinde."
                  : `${level} ünitelerim Gelişim paketiyle açılıyor. Paketini yükseltince birlikte devam ederiz! 💎`
                : level === "B1"
                ? "Şimdilik bütün B1 duraklarını bitirdin! 🏆 Yeni duraklar derslerle birlikte gelecek."
                : `${level} yolunu tamamladın! 🏆`}
            </p>
          </div>
        </div>

        <div className="mt-2 rounded-2xl bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 px-4 py-3 text-white shadow-md">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-black sm:text-base">
                {info.unit.level} · Ünite {info.unit.no}: {info.unit.title}
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/30">
                  <div className="h-full rounded-full bg-white transition-all" style={{ width: `${(info.doneCount / info.total) * 100}%` }} />
                </div>
                <span className="text-xs font-black">
                  {info.doneCount}/{info.total}
                </span>
              </div>
            </div>
            {info.next ? (
              <button
                type="button"
                onClick={() => open(info.next!.id)}
                className="min-h-11 shrink-0 rounded-xl bg-white px-4 py-2 text-sm font-black text-orange-600 shadow-sm hover:bg-orange-50 active:scale-95"
              >
                {info.doneCount === 0 ? "▶ Başla" : "▶ Devam"}
              </button>
            ) : info.reason === "level" && onLevelLocked ? (
              <button
                type="button"
                onClick={pickPackage}
                className="min-h-11 shrink-0 rounded-xl bg-white px-4 py-2 text-sm font-black text-orange-600 shadow-sm hover:bg-orange-50"
              >
                🎁 Paket seç
              </button>
            ) : info.blocked && onUpsell ? (
              <button
                type="button"
                onClick={onUpsell}
                className="min-h-11 shrink-0 rounded-xl bg-white px-4 py-2 text-sm font-black text-orange-600 shadow-sm hover:bg-orange-50"
              >
                🚀 Gelişim
              </button>
            ) : (
              <span className="shrink-0 text-2xl" aria-hidden>
                🏆
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Yol: üniteler (tümü görünür; başlık kaydırırken üstte sabit kalır) */}
      {unitsOf(level).map((unit) => {
        const steps = unitSteps(unit);
        const doneN = steps.filter((x) => progress[x.id]).length;
        const unitDone = doneN === steps.length;
        const unitOpen = isUnlocked(steps[0].id);
        const lockedByLevel = !hasLevel;
        const needsPremium = hasLevel && unitNeedsPremium(unit) && !premium;
        const canJump = hasLevel && !unitOpen && !needsPremium && unit.no > 1;
        return (
          <div key={unit.id} id={`fino-${unit.id}`} className="mt-6" style={{ scrollMarginTop: stickyH + 8 }}>
            <div
              style={{ top: stickyH }}
              className={`sticky z-10 flex items-center gap-3 rounded-2xl border-2 px-4 py-3 shadow-sm ${
                unitDone
                  ? "border-emerald-300 bg-emerald-500 text-white"
                  : unitOpen
                  ? "border-orange-300 bg-orange-500 text-white"
                  : "border-slate-200 bg-slate-100 text-slate-500"
              }`}
            >
              <span className="text-xl" aria-hidden>
                {unitDone ? "✅" : unitOpen ? unit.stations[0].emoji : needsPremium ? "💎" : "🔒"}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-black uppercase tracking-widest opacity-80">
                  {unit.level} · Ünite {unit.no}
                  {needsPremium ? " · Gelişim paketi" : lockedByLevel ? ` · ${level} paketi gerekli` : ""}
                </span>
                <span className="block font-black">{unit.title}</span>
              </span>
              <span className="shrink-0 text-xs font-black opacity-80">
                {doneN}/{steps.length}
              </span>
            </div>

            {canJump && (
              <div className="mt-5 flex flex-col items-center">
                <span className="rounded-2xl border-2 border-violet-200 bg-white px-4 py-1.5 text-sm font-black text-violet-600 shadow-sm">
                  BURAYA ATLA!
                </span>
                <button
                  type="button"
                  onClick={() => open(jumpId(unit), buildJumpExam(level, unit.no))}
                  aria-label={`Ünite ${unit.no}'e atlama sınavı`}
                  className="mt-2 flex h-20 w-20 items-center justify-center rounded-full bg-violet-500 text-3xl text-white shadow-md ring-4 ring-violet-200 transition hover:bg-violet-600 active:scale-95"
                >
                  ⏩
                </button>
                <p className="mt-2 max-w-[16rem] text-center text-xs font-semibold text-slate-500">
                  Önceki konuları biliyorsan sınavı geç, buradan başla.
                </p>
              </div>
            )}

            {needsPremium && onUpsell && (
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={onUpsell}
                  className="rounded-2xl border-2 border-violet-200 bg-white px-4 py-2 text-sm font-black text-violet-700 shadow-sm hover:bg-violet-50"
                >
                  💎 Gelişim paketiyle aç
                </button>
              </div>
            )}

            <ol className="mt-5 flex flex-col items-center gap-5">
              {steps.map((s, i) => {
                const done = !!progress[s.id];
                const unlocked = isUnlocked(s.id);
                const current = unlocked && !done;
                const st = unit.stations.find((x) => x.id === s.id);
                const title = s.kind === "exam" ? unit.exam.title : st?.title;
                const subtitle = s.kind === "exam" ? `${unit.exam.questions.length} soru` : st?.subtitle;
                const emoji = s.kind === "exam" ? "📝" : st?.emoji;
                const starsN = progress[s.id]?.stars || 0;
                return (
                  <li key={s.id} className={`flex flex-col items-center ${OFFSETS[i % OFFSETS.length]}`}>
                    <button
                      type="button"
                      onClick={() => {
                        if (unlocked) return open(s.id);
                        if (lockedByLevel)
                          return setLockedAt({
                            id: s.id,
                            msg: `${level} seviyesi için henüz paketin yok. ${unitNeedsPremium(unit) ? `Bu ünite ${level} Gelişim paketiyle açılır.` : `Bu ünite ${level} Başlangıç paketiyle açılır.`}`,
                            action: onLevelLocked ? "level" : undefined,
                          });
                        if (needsPremium)
                          return setLockedAt({ id: s.id, msg: `Ünite ${unit.no} Gelişim paketiyle açılıyor. Paketini yükseltirsen burada devam ederiz!`, action: onUpsell ? "upsell" : undefined });
                        if (!unitOpen)
                          return setLockedAt({
                            id: s.id,
                            msg: `Ünite ${unit.no} henüz kapalı. Önceki ünitenin sınavını geç${canJump ? " ya da atlama sınavıyla hemen buradan başla" : ""}.`,
                            action: canJump ? "jump" : undefined,
                          });
                        const prevStep = steps[i - 1];
                        const prevTitle =
                          prevStep?.kind === "exam" ? unit.exam.title : unit.stations.find((x) => x.id === prevStep?.id)?.title;
                        setLockedAt({ id: s.id, msg: `Önce „${prevTitle}“ durağını bitirelim, sonra burası açılır.` });
                      }}
                      aria-label={`${title}${done ? " (tamamlandı)" : unlocked ? "" : " (kilitli)"}`}
                      className={`relative flex h-20 w-20 items-center justify-center rounded-full text-3xl shadow-md transition active:scale-95 ${
                        done
                          ? "bg-emerald-500 ring-4 ring-emerald-200"
                          : current
                          ? "bg-orange-500 ring-4 ring-orange-200"
                          : "bg-slate-200"
                      }`}
                    >
                      <span aria-hidden className={unlocked ? "" : "opacity-40 grayscale"}>
                        {emoji}
                      </span>
                      {current && (
                        <span className="absolute -top-3 rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-orange-600 shadow">
                          BAŞLA
                        </span>
                      )}
                    </button>
                    <p className={`mt-2 text-center text-sm font-black ${unlocked ? "text-slate-900" : "text-slate-400"}`}>{title}</p>
                    <p lang="de" className={`max-w-[14rem] text-center text-xs ${unlocked ? "text-slate-500" : "text-slate-400"}`}>
                      {subtitle}
                    </p>
                    {done && (
                      <p className="text-sm leading-none text-amber-400">
                        {"★".repeat(starsN)}
                        <span className="text-slate-300">{"★".repeat(3 - starsN)}</span>
                      </p>
                    )}
                    {lockedAt?.id === s.id && (
                      <div role="status" data-locked-bubble className="relative z-20 mt-3 flex w-80 max-w-[90vw] items-end gap-1.5">
                        <img
                          key={lockedAt.id + lockedAt.msg}
                          src={MASKOT.foxImage}
                          alt={MASKOT.name}
                          draggable={false}
                          className="fino-lock-fox h-16 w-auto shrink-0 select-none drop-shadow"
                        />
                        <div className="fino-lock-bubble relative min-w-0 flex-1 rounded-2xl border-2 border-amber-200 bg-amber-50 px-3.5 py-2.5 text-left shadow-lg">
                          <span aria-hidden className="absolute -left-2 bottom-4 h-3.5 w-3.5 rotate-45 border-b-2 border-l-2 border-amber-200 bg-amber-50" />
                          <p className="text-[11px] font-black text-orange-600">{MASKOT.name}</p>
                          <p className="text-sm font-bold leading-snug text-amber-900">{lockedAt.msg}</p>
                        {lockedAt.action === "jump" && (
                          <button
                            type="button"
                            onClick={() => open(jumpId(unit), buildJumpExam(level, unit.no))}
                            className="mt-2 rounded-xl bg-violet-500 px-4 py-2 text-sm font-black text-white hover:bg-violet-600"
                          >
                            ⏩ Atlama sınavına gir
                          </button>
                        )}
                        {lockedAt.action === "level" && onLevelLocked && (
                          <button
                            type="button"
                            onClick={pickPackage}
                            className="mt-2 rounded-xl bg-violet-500 px-4 py-2 text-sm font-black text-white hover:bg-violet-600"
                          >
                            🎁 {level} paketini seç
                          </button>
                        )}
                        {lockedAt.action === "upsell" && onUpsell && (
                          <button
                            type="button"
                            onClick={onUpsell}
                            className="mt-2 rounded-xl bg-violet-500 px-4 py-2 text-sm font-black text-white hover:bg-violet-600"
                          >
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

      {level === "B1" && (
        <div className="mx-auto mt-8 max-w-sm rounded-3xl border-2 border-dashed border-slate-200 bg-white/60 p-4 text-center">
          <p className="text-sm font-black text-slate-400">🛠️ B1 yolu büyümeye devam ediyor</p>
          <p className="text-xs text-slate-400">Kurs ilerledikçe yeni duraklar ve üniteler eklenecek.</p>
        </div>
      )}
    </section>
  );
}
