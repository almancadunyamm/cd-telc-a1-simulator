"use client";

import "@fontsource/nunito/800.css";

// Ana sayfa giriş alanı: Seviye → Sınav → (sınavın Teil 1 bölüm sayfası).
// Sınav satırı doğrudan bölüm sayfasına gider (PDF indir / dijital çöz / video dersler).
// Masaüstünde sağda "Öğrenci panelinden bir örnek" (gerçek içerikten tek örnek soru).
// Her adım ayrı bir tarayıcı geçmişi kaydıdır (geri tuşu bir önceki adıma döner); seviye adres satırında (?seviye=).

import { useEffect, useRef, useState } from "react";
import SampleQuestion from "./SampleQuestion";
import { EXAM_CHOICES, LEVEL_LABEL, registerHref, type Lvl } from "./samples";
import { MASKOT } from "@/lib/maskot";

const LEVELS: Lvl[] = ["A1", "A2", "B1"];
const STEP_LABELS = ["Seviye", "Sınav", "Alıştırma"];
const DEFAULT_PREVIEW = EXAM_CHOICES.A2[0];

const Arrow = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function HomeHero() {
  const [level, setLevel] = useState<Lvl | null>(null);
  const [ready, setReady] = useState(false);
  const [showLevels, setShowLevels] = useState(false); // seviye seçiliyken 1. adıma geri dönüldü
  const headingRef = useRef<HTMLHeadingElement>(null);
  const levelBtns = useRef<Record<string, HTMLButtonElement | null>>({});
  const focusTarget = useRef<"heading" | "level" | null>(null);

  const choices = level ? EXAM_CHOICES[level] : [];
  const effectiveStep = !level || showLevels ? 1 : 2;

  // Tarayıcı geçmişi: her adım ayrı bir geçmiş kaydıdır, telefonun / tarayıcının geri tuşu
  // bir önceki adıma döner. Kayıt: history.state.hh = { lvl, s } (s: 1 seviye, 2 sınav).
  type HH = { lvl: Lvl | null; s: 1 | 2; fromStep1?: boolean };
  const apply = (hh: HH | null) => {
    setLevel(hh?.lvl ?? null);
    setShowLevels(!!hh && hh.s === 1 && !!hh.lvl);
  };
  const urlFor = (hh: HH) => (hh.s === 2 && hh.lvl ? `${window.location.pathname}?seviye=${hh.lvl}` : window.location.pathname);

  // İlk açılış: varsa geçmiş kaydından, yoksa adres satırından (?seviye=)
  useEffect(() => {
    const saved = window.history.state?.hh as HH | undefined;
    if (saved) {
      apply(saved);
    } else {
      const lv = (new URLSearchParams(window.location.search).get("seviye") || "").toUpperCase() as Lvl;
      const hh: HH = LEVELS.includes(lv) ? { lvl: lv, s: 2 } : { lvl: null, s: 1 };
      apply(hh);
      window.history.replaceState({ ...window.history.state, hh }, "", urlFor(hh));
    }
    const onPop = (e: PopStateEvent) => {
      const hh = (e.state?.hh as HH | undefined) ?? null;
      focusTarget.current = hh && hh.s === 1 && hh.lvl ? "level" : "heading";
      apply(hh);
    };
    window.addEventListener("popstate", onPop);
    setReady(true);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const pushStep = (hh: HH) => {
    window.history.pushState({ ...window.history.state, hh }, "", urlFor(hh));
  };

  // Adım değişince odak: ileri → yeni başlık, geri → son seçilen seviye
  useEffect(() => {
    const t = focusTarget.current;
    focusTarget.current = null;
    if (t === "heading") headingRef.current?.focus();
    else if (t === "level" && level) levelBtns.current[level]?.focus();
  }, [effectiveStep, level]);

  const pickLevel = (lv: Lvl) => {
    focusTarget.current = "heading";
    setLevel(lv);
    setShowLevels(false);
    if (ready) pushStep({ lvl: lv, s: 2, fromStep1: true });
  };
  const backToLevels = () => {
    const cur = window.history.state?.hh as HH | undefined;
    if (cur?.s === 2 && cur.fromStep1) {
      // Bu adıma 1. adımdan gelindiyse tarayıcının geri adımıyla aynı şey
      window.history.back();
      return;
    }
    focusTarget.current = "level";
    setShowLevels(true);
    pushStep({ lvl: level, s: 1 });
  };

  const preview = level && EXAM_CHOICES[level][0]?.sample ? EXAM_CHOICES[level][0] : DEFAULT_PREVIEW;
  const previewLevel: Lvl = level && EXAM_CHOICES[level][0]?.sample ? level : "A2";

  const anim = "motion-safe:animate-[fadeIn_.22s_ease-out]";

  return (
    <section className="bg-[#F5F8FD] text-[#121D34]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-4 pt-4 sm:pb-12 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] lg:items-start lg:gap-14 lg:pb-16">
        <div>
          <h1
            className="text-[2.15rem] leading-[1.05] tracking-tight sm:text-6xl"
            style={{ fontFamily: "'Nunito', ui-rounded, system-ui, sans-serif", fontWeight: 800 }}
          >
            Online Almanca kursu:
            <span className="block text-[#224DE2]">dinle, söyle, yaz</span>
          </h1>
          {/* Maskot: sistemi birkaç cümleyle anlatır */}
          <div className="mt-3 flex max-w-xl items-end gap-3 sm:mt-5">
            <style>{`
              @keyframes home-fox-wave {
                0% { transform: rotate(0deg) translateY(0); }
                15% { transform: rotate(-8deg) translateY(-6px); }
                30% { transform: rotate(7deg) translateY(-3px); }
                45% { transform: rotate(-6deg) translateY(-5px); }
                60% { transform: rotate(4deg) translateY(-1px); }
                100% { transform: rotate(0deg) translateY(0); }
              }
              .home-fox { animation: home-fox-wave 1.4s ease-in-out 0.3s 1 both; transform-origin: 50% 90%; }
              @media (prefers-reduced-motion: reduce) { .home-fox { animation: none; } }
            `}</style>
            <img
              key={`fox-${effectiveStep}-${level ?? ""}`}
              src={MASKOT.foxImage}
              alt={MASKOT.foxAlt}
              width={96}
              height={104}
              draggable={false}
              className="home-fox h-16 w-auto shrink-0 select-none sm:h-24"
            />
            <div className="relative mb-2 min-w-0 flex-1 rounded-3xl border border-[#DCE4F5] bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-[0_12px_30px_-20px_rgba(18,29,52,0.4)]">
              <span aria-hidden className="absolute -left-2 bottom-4 h-4 w-4 rotate-45 border-b border-l border-[#DCE4F5] bg-white" />
              <p className="text-sm font-semibold leading-snug text-slate-700 sm:text-base" aria-live="polite">
                {effectiveStep === 1 ? (
                  <>
                    <span className="font-black text-[#224DE2]">Hallo, ben {MASKOT.name}!</span> Seviyeni seç, ücretsiz{" "}
                    <span className="hidden sm:inline">bir sınav </span>alıştırma<span className="hidden sm:inline">sı</span> dene.
                  </>
                ) : choices.length === 0 ? (
                  <>
                    <span className="font-black text-[#224DE2]">{level}, harika!</span> Bu seviyenin sınav alıştırmaları
                    hazırlanıyor. Ücretsiz {level} Başlangıç ile video derslere hemen başlayabilirsin.
                  </>
                ) : (
                  <>
                    <span className="font-black text-[#224DE2]">{level}, harika!</span> Şimdi gireceğin sınavı seç. Seni
                    ilk bölümün alıştırmalarına götüreceğim.
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-[1.75rem] border border-[#DCE4F5] bg-white p-4 shadow-[0_20px_60px_-35px_rgba(18,29,52,0.35)] sm:mt-6 sm:p-7">
            {/* Adım göstergesi */}
            <ol className="grid grid-cols-3 gap-3" aria-label="Adımlar">
              {STEP_LABELS.map((label, i) => {
                const n = i + 1;
                const done = n < effectiveStep;
                const active = n === effectiveStep;
                return (
                  <li key={label} aria-current={active ? "step" : undefined}>
                    <span className={`block h-1 rounded-full ${n <= effectiveStep ? "bg-[#224DE2]" : "bg-[#E3E9F5]"}`} />
                    <span className={`mt-2 flex items-center gap-1.5 text-sm font-bold ${n <= effectiveStep ? "text-[#224DE2]" : "text-slate-500"}`}>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${
                          done || active ? "bg-[#224DE2] text-white" : "bg-[#E3E9F5] text-slate-600"
                        }`}
                        aria-hidden="true"
                      >
                        {done ? "✓" : n}
                      </span>
                      {label}
                      {done && <span className="sr-only"> (tamamlandı)</span>}
                    </span>
                  </li>
                );
              })}
            </ol>

            {effectiveStep === 1 && (
              <div key="s1" className={anim}>
                <h2 ref={headingRef} tabIndex={-1} className="mt-3 text-xl font-black outline-none sm:mt-5 sm:text-3xl">
                  Seviyeni seç
                </h2>
                <p className="mt-1 hidden text-slate-600 sm:block">Örnek alıştırmayı ücretsiz incele.</p>
                <div className="mt-3 grid grid-cols-3 gap-2.5 sm:gap-3">
                  {LEVELS.map((lv) => (
                    <button
                      key={lv}
                      ref={(el) => {
                        levelBtns.current[lv] = el;
                      }}
                      type="button"
                      aria-pressed={level === lv}
                      onClick={() => pickLevel(lv)}
                      className={`rounded-2xl border px-1 py-2 text-center transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224DE2] sm:py-5 ${
                        level === lv ? "border-[#224DE2] bg-[#EAF0FE]" : "border-[#DCE4F5] bg-[#F5F8FD] hover:border-[#224DE2]"
                      }`}
                    >
                      <span className="block text-2xl font-black text-[#224DE2] sm:text-4xl">{lv}</span>
                      <span className="block text-xs font-bold text-slate-600 sm:mt-0.5 sm:text-sm">{LEVEL_LABEL[lv]}</span>
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm text-slate-600 sm:mt-4">
                  Seviyeni bilmiyor musun?{" "}
                  <a href="/almanca-seviye-tespit-sinavi" className="font-black text-[#224DE2] hover:underline">
                    Seviye testi
                  </a>
                </p>
              </div>
            )}

            {effectiveStep === 2 && level && (
              <div key="s2" className={anim}>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <button type="button" onClick={backToLevels} className="text-sm font-black text-[#224DE2] hover:underline">
                    ← Seviyeyi değiştir
                  </button>
                  <span className="rounded-lg bg-[#EAF0FE] px-2.5 py-1 text-sm font-black text-[#224DE2]">{level}</span>
                </div>
                <h2 ref={headingRef} tabIndex={-1} className="mt-3 text-2xl font-black outline-none sm:text-3xl">
                  Hangi sınava hazırlanıyorsun?
                </h2>
                {choices.length === 0 ? (
                  <div className="mt-4 rounded-2xl border border-dashed border-[#C9D6F3] bg-[#F5F8FD] p-5">
                    <p className="font-black">{level} Sınav Hazırlık bölümü hazırlanıyor</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      telc, Goethe ve ÖSD {level} alıştırmaları çok yakında burada. Şimdilik ücretsiz {level} Başlangıç paketiyle video
                      derslere, çalışma sayfalarına ve Kelime Arenası&apos;na başlayabilirsin.
                    </p>
                    <a
                      href={registerHref(level)}
                      className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-[#224DE2] px-5 py-2.5 text-sm font-black text-white hover:bg-[#1B3FBD]"
                    >
                      Ücretsiz {level} ile başla
                    </a>
                  </div>
                ) : (
                  <>
                    <p className="mt-1 text-slate-600">Sınavını seç: çalışma sayfasını indir, dijital çözmeye başla.</p>
                    <ul className="mt-4 space-y-2.5">
                      {choices.map((c) => (
                        <li key={c.key}>
                          <a
                            href={c.startHref}
                            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#DCE4F5] bg-white px-4 py-3 text-left transition hover:border-[#224DE2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224DE2]"
                          >
                            <span>
                              <span className="block text-lg font-black">{c.name}</span>
                              <span lang="de" className="block text-sm text-slate-600">
                                {c.startPart}
                              </span>
                            </span>
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#224DE2]">
                              <Arrow />
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}

          </div>
        </div>

        {/* Masaüstü: öğrenci panelinden örnek */}
        <aside aria-label="Öğrenci panelinden bir örnek" className="hidden rounded-[2rem] bg-[#121D34] p-5 shadow-[0_30px_80px_-30px_rgba(18,29,52,0.6)] lg:block">
          <p className="px-1 pb-4 pt-1 font-bold text-white">Öğrenci panelinden bir örnek</p>
          <SampleQuestion level={previewLevel} choice={preview} label="Örnek alıştırma" withFino />
        </aside>
      </div>
    </section>
  );
}
