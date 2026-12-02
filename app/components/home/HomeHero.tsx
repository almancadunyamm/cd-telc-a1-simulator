"use client";

// Ana sayfa giriş alanı: Seviye → Sınav → Alıştırma.
// Masaüstünde örnek soru sağdaki "Öğrenci panelinden bir örnek" alanında, mobilde 3. adımda.
// Seçim adres satırında (?seviye=&sinav=) tutulur; geri dönüldüğünde korunur.

import { useEffect, useRef, useState } from "react";
import SampleQuestion from "./SampleQuestion";
import { EXAM_CHOICES, LEVEL_LABEL, loginHref, panelDeepLink, registerHref, type Lvl } from "./samples";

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
  const [examKey, setExamKey] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [showLevels, setShowLevels] = useState(false); // seviye seçiliyken 1. adıma geri dönüldü
  const headingRef = useRef<HTMLHeadingElement>(null);
  const levelBtns = useRef<Record<string, HTMLButtonElement | null>>({});
  const examBtns = useRef<Record<string, HTMLButtonElement | null>>({});
  const focusTarget = useRef<"heading" | "level" | "exam" | null>(null);

  const choices = level ? EXAM_CHOICES[level] : [];
  const choice = choices.find((c) => c.key === examKey) || null;
  const step = !level ? 1 : !choice ? 2 : 3;
  const effectiveStep = showLevels ? 1 : step;

  // Adres satırından seçimi geri yükle
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const lv = (q.get("seviye") || "").toUpperCase() as Lvl;
      if (LEVELS.includes(lv)) {
        setLevel(lv);
        const ex = q.get("sinav");
        if (ex && EXAM_CHOICES[lv].some((c) => c.key === ex)) setExamKey(ex);
      }
    } catch {
      /* yok say */
    }
    setReady(true);
  }, []);

  // Seçimi adres satırına yaz (geri tuşuyla dönüşte korunur)
  useEffect(() => {
    if (!ready) return;
    const q = new URLSearchParams(window.location.search);
    if (level) q.set("seviye", level);
    else q.delete("seviye");
    if (level && examKey) q.set("sinav", examKey);
    else q.delete("sinav");
    const qs = q.toString();
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  }, [level, examKey, ready]);

  // Adım değişince odak: ileri → yeni başlık, geri → son seçim
  useEffect(() => {
    const t = focusTarget.current;
    focusTarget.current = null;
    if (t === "heading") headingRef.current?.focus();
    else if (t === "level" && level) levelBtns.current[level]?.focus();
    else if (t === "exam" && examKey) examBtns.current[examKey]?.focus();
  }, [effectiveStep, level, examKey]);

  const pickLevel = (lv: Lvl) => {
    if (lv !== level) setExamKey(null);
    focusTarget.current = "heading";
    setLevel(lv);
  };
  const backToLevels = () => {
    focusTarget.current = "level";
    setExamKey(null);
    // seviye bilgisi korunur, sadece 1. adıma dönülür
    setShowLevels(true);
  };
  const pickExam = (key: string) => {
    focusTarget.current = "heading";
    setExamKey(key);
  };
  const backToExams = () => {
    focusTarget.current = "exam";
    const prev = examKey;
    setExamKey(null);
    // odak için son seçimi hatırla
    setTimeout(() => prev && examBtns.current[prev]?.focus(), 0);
  };

  const preview = choice?.sample ? choice : level && EXAM_CHOICES[level][0]?.sample ? EXAM_CHOICES[level][0] : DEFAULT_PREVIEW;
  const previewLevel: Lvl = choice?.sample ? level! : level && EXAM_CHOICES[level][0]?.sample ? level : "A2";
  const next = level && choice ? panelDeepLink(level, choice) : undefined;

  const anim = "motion-safe:animate-[fadeIn_.22s_ease-out]";

  return (
    <section className="bg-[#F5F8FD] text-[#121D34]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-12 pt-8 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] lg:items-start lg:gap-14 lg:pb-16">
        <div>
          <h1 className="text-[2.6rem] font-black leading-[1.02] tracking-tight sm:text-6xl">
            Almanca öğren.
            <span className="block text-[#224DE2]">Sınavına hazırlan.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            A1, A2 ve B1 için video dersler ve sınav alıştırmalarıyla kendi hızında çalış.
          </p>

          <div className="mt-6 rounded-[1.75rem] border border-[#DCE4F5] bg-white p-5 shadow-[0_20px_60px_-35px_rgba(18,29,52,0.35)] sm:p-7">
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
                <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-2xl font-black outline-none sm:text-3xl">
                  Seviyeni seç
                </h2>
                <p className="mt-1 text-slate-600">Örnek alıştırmayı ücretsiz incele.</p>
                <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
                  {LEVELS.map((lv) => (
                    <button
                      key={lv}
                      ref={(el) => {
                        levelBtns.current[lv] = el;
                      }}
                      type="button"
                      aria-pressed={level === lv}
                      onClick={() => {
                        setShowLevels(false);
                        pickLevel(lv);
                      }}
                      className={`rounded-2xl border px-1 py-4 text-center transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224DE2] sm:py-5 ${
                        level === lv ? "border-[#224DE2] bg-[#EAF0FE]" : "border-[#DCE4F5] bg-[#F5F8FD] hover:border-[#224DE2]"
                      }`}
                    >
                      <span className="block text-3xl font-black text-[#224DE2] sm:text-4xl">{lv}</span>
                      <span className="mt-0.5 block text-sm font-bold text-slate-600">{LEVEL_LABEL[lv]}</span>
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-sm text-slate-600">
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
                    <p className="mt-1 text-slate-600">Bir örnek alıştırmayı incele.</p>
                    <ul className="mt-4 space-y-2.5">
                      {choices.map((c) => (
                        <li key={c.key}>
                          <button
                            ref={(el) => {
                              examBtns.current[c.key] = el;
                            }}
                            type="button"
                            onClick={() => pickExam(c.key)}
                            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#DCE4F5] bg-white px-4 py-3 text-left transition hover:border-[#224DE2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224DE2]"
                          >
                            <span>
                              <span className="block text-lg font-black">{c.name}</span>
                              <span lang="de" className="block text-sm text-slate-600">
                                {c.part}
                              </span>
                            </span>
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#224DE2]">
                              <Arrow />
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}

            {effectiveStep === 3 && level && choice && (
              <div key="s3" className={anim}>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <button type="button" onClick={backToExams} className="text-sm font-black text-[#224DE2] hover:underline">
                    ← Sınavı değiştir
                  </button>
                  <span className="rounded-lg bg-[#EAF0FE] px-2.5 py-1 text-sm font-black text-[#224DE2]">
                    {choice.name} · {level}
                  </span>
                </div>
                <h2 ref={headingRef} tabIndex={-1} className="mt-3 text-2xl font-black outline-none sm:text-3xl">
                  Örnek alıştırma
                </h2>
                <p className="mt-1 text-slate-600 lg:hidden">Cevabını seç, sonra kontrol et.</p>
                <p className="mt-1 hidden text-slate-600 lg:block">Örnek soru sağdaki panelde: cevabını seç, sonra kontrol et.</p>

                {choice.sample && (
                  <div className="mt-4 lg:hidden">
                    <SampleQuestion level={level} choice={choice} />
                  </div>
                )}

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <a
                    href={choice.pdf}
                    download
                    className="flex min-h-12 items-center justify-center rounded-2xl border border-[#DCE4F5] bg-white px-3 text-center text-sm font-black text-[#224DE2] hover:border-[#224DE2]"
                  >
                    ↓ PDF indir
                  </a>
                  <a
                    href={registerHref(level, next)}
                    className="flex min-h-12 items-center justify-center rounded-2xl bg-[#224DE2] px-3 text-center text-sm font-black text-white hover:bg-[#1B3FBD]"
                  >
                    Ücretsiz üye ol
                  </a>
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  Tüm alıştırmaları dijital çözmek için hesap aç. Hesabın var mı?{" "}
                  <a href={loginHref(next)} className="font-black text-[#224DE2] hover:underline">
                    Giriş yap
                  </a>
                </p>
                <a href={choice.href} className="mt-2 inline-block text-sm font-bold text-slate-500 hover:text-[#121D34]">
                  <span lang="de">{choice.part}</span> bölüm sayfası →
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Masaüstü: öğrenci panelinden örnek */}
        <aside aria-label="Öğrenci panelinden bir örnek" className="hidden rounded-[2rem] bg-[#121D34] p-5 shadow-[0_30px_80px_-30px_rgba(18,29,52,0.6)] lg:block">
          <p className="px-1 pb-4 pt-1 font-bold text-white">Öğrenci panelinden bir örnek</p>
          <SampleQuestion level={previewLevel} choice={preview} label="Örnek alıştırma" />
        </aside>
      </div>
    </section>
  );
}
