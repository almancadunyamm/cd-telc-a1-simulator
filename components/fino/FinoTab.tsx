"use client";

import { useEffect, useState } from "react";
import { MASKOT } from "@/lib/maskot";
import { FINO_UNITS, unitSteps } from "@/lib/fino/units";
import type { FinoProgressMap } from "@/lib/fino/progress";
import FinoRunner from "./FinoRunner";

// Fino ile Öğren: duraklardan oluşan yol + durak oynatıcı.
// Bir durak, öncekiler bitince açılır; ünite sonunda sınav vardır.

export function finoNextStep(progress: FinoProgressMap) {
  for (const unit of FINO_UNITS) {
    const steps = unitSteps(unit);
    const doneCount = steps.filter((s) => progress[s.id]).length;
    const next = steps.find((s) => !progress[s.id]);
    if (next) {
      const title = next.kind === "exam" ? unit.exam.title : unit.stations.find((st) => st.id === next.id)?.title || "";
      return { unit, next, title, doneCount, total: steps.length };
    }
  }
  const last = FINO_UNITS[FINO_UNITS.length - 1];
  return { unit: last, next: null, title: "", doneCount: unitSteps(last).length, total: unitSteps(last).length };
}

const OFFSETS = ["translate-x-0", "translate-x-10", "translate-x-0", "-translate-x-10"];

export default function FinoTab({
  progress,
  onComplete,
  onOpenLesson,
  autoStart,
  onAutoStartHandled,
}: {
  progress: FinoProgressMap;
  onComplete: (stepId: string, stars: number, score?: number) => void;
  onOpenLesson?: (lessonNo: number) => void;
  autoStart?: boolean;
  onAutoStartHandled?: () => void;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [lockedMsg, setLockedMsg] = useState("");
  const info = finoNextStep(progress);

  // Tarayıcının geri tuşu açık durağı kapatır
  useEffect(() => {
    const onPop = () => {
      if (!window.history.state?.finoStep) setOpenId(null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const open = (id: string) => {
    setLockedMsg("");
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

  const openUnit = FINO_UNITS.find((u) => unitSteps(u).some((s) => s.id === openId));
  const openStation = openUnit?.stations.find((s) => s.id === openId);
  const openExam = openUnit && openUnit.exam.id === openId ? openUnit.exam : undefined;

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
                  onOpenLesson(n);
                }
              : undefined
          }
        />
      )}

      {/* Başlık kartı */}
      <div className="rounded-3xl bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 p-5 text-white shadow-lg">
        <p className="text-xs font-black uppercase tracking-widest text-white/80">🦊 {MASKOT.name} ile Öğren</p>
        <h2 className="mt-1 text-2xl font-black">
          {info.unit.level} · Ünite {info.unit.no}: {info.unit.title}
        </h2>
        <div className="mt-3 flex items-center gap-3">
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/30">
            <div className="h-full rounded-full bg-white transition-all" style={{ width: `${(info.doneCount / info.total) * 100}%` }} />
          </div>
          <span className="text-sm font-black">
            {info.doneCount}/{info.total}
          </span>
        </div>
        {info.next ? (
          <button
            type="button"
            onClick={() => open(info.next!.id)}
            className="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-white px-5 py-3 text-sm font-black text-orange-600 shadow-sm hover:bg-orange-50 active:scale-95"
          >
            {info.doneCount === 0 ? "▶ Başla" : `▶ Devam et: ${info.title}`}
          </button>
        ) : (
          <p className="mt-4 text-sm font-black">🏆 Bu üniteyi tamamladın! Yeni ünite çok yakında.</p>
        )}
      </div>

      {lockedMsg && (
        <p className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800">{lockedMsg}</p>
      )}

      {/* Yol */}
      {FINO_UNITS.map((unit) => {
        const steps = unitSteps(unit);
        return (
          <ol key={unit.id} className="mt-6 flex flex-col items-center gap-5">
            {steps.map((s, i) => {
              const done = !!progress[s.id];
              const unlocked = i === 0 || !!progress[steps[i - 1].id];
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
                    onClick={() => (unlocked ? open(s.id) : setLockedMsg("🔒 Bu durak, önceki durağı bitirince açılır."))}
                    aria-label={`${title}${done ? " (tamamlandı)" : unlocked ? "" : " (kilitli)"}`}
                    className={`relative flex h-20 w-20 items-center justify-center rounded-full text-3xl shadow-md transition active:scale-95 ${
                      done
                        ? "bg-emerald-500 ring-4 ring-emerald-200"
                        : current
                        ? "bg-orange-500 ring-4 ring-orange-200 motion-safe:animate-pulse"
                        : "bg-slate-200 grayscale"
                    }`}
                  >
                    <span aria-hidden>{unlocked ? emoji : "🔒"}</span>
                    {current && (
                      <span className="absolute -top-3 rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-orange-600 shadow">
                        BAŞLA
                      </span>
                    )}
                  </button>
                  <p className={`mt-2 text-center text-sm font-black ${unlocked ? "text-slate-900" : "text-slate-400"}`}>{title}</p>
                  <p lang="de" className="max-w-[14rem] text-center text-xs text-slate-500">{subtitle}</p>
                  {done && <p className="text-sm leading-none text-amber-400">{"★".repeat(starsN)}<span className="text-slate-300">{"★".repeat(3 - starsN)}</span></p>}
                </li>
              );
            })}
          </ol>
        );
      })}

      <div className="mx-auto mt-8 max-w-sm rounded-3xl border-2 border-dashed border-slate-200 bg-white/60 p-4 text-center">
        <p className="text-sm font-black text-slate-400">🔒 Ünite 2 · Sayılar ve saat</p>
        <p className="text-xs text-slate-400">Çok yakında</p>
      </div>
    </section>
  );
}
