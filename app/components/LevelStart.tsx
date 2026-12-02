"use client";

// Ana sayfa başlangıç akışı: 1) seviye seç → 2) sınav seç → Teil 1 kayıt olmadan çözülür,
// Teil 2'ye geçerken ücretsiz kayıt daveti çıkar.

import { useState } from "react";

type Lvl = "A1" | "A2" | "B1";

type Choice = { key: string; name: string; full: string; part: string; href: string; note: string };

// Bağlantılar exams-config'teki ilk bölümlerin adresleriyle aynı olmalı (teilSlug).
const CHOICES: Record<Lvl, Choice[]> = {
  A1: [], // A1 Sınav Hazırlık içeriği hazırlanıyor; hazır olunca A2/B1 gibi buraya eklenecek
  A2: [
    { key: "telc", name: "telc", full: "telc Deutsch A2", part: "Lesen, Teil 1", href: "/sinav-hazirlik/a2/telc/lesen-teil-1", note: "Türkçe açıklamalı çözüm" },
    { key: "goethe", name: "Goethe", full: "Goethe-Zertifikat A2", part: "Lesen, Teil 1", href: "/sinav-hazirlik/a2/goethe/lesen-teil-1", note: "Türkçe açıklamalı çözüm" },
    { key: "osd", name: "ÖSD", full: "ÖSD Zertifikat A2", part: "Lesen, Aufgabe 1", href: "/sinav-hazirlik/a2/osd/lesen-aufgabe-1", note: "Türkçe açıklamalı çözüm" },
  ],
  B1: [
    { key: "telc", name: "telc", full: "telc Deutsch B1 · Zertifikat Deutsch", part: "Leseverstehen, Teil 1", href: "/sinav-hazirlik/b1/telc/leseverstehen-teil-1", note: "Türkçe açıklamalı çözüm" },
    { key: "goethe", name: "Goethe", full: "Goethe-Zertifikat B1", part: "Lesen, Teil 1", href: "/sinav-hazirlik/b1/goethe/lesen-teil-1", note: "Türkçe açıklamalı çözüm" },
    { key: "osd", name: "ÖSD", full: "ÖSD Zertifikat Deutsch Österreich B1", part: "Lesen, Aufgabe 1", href: "/sinav-hazirlik/b1/osd/lesen-aufgabe-1", note: "Türkçe açıklamalı çözüm" },
  ],
};

const LEVELS: { lvl: Lvl; label: string; on: string; off: string }[] = [
  { lvl: "A1", label: "Başlangıç", on: "bg-yellow-400 text-slate-950 ring-yellow-300", off: "hover:border-yellow-300 hover:bg-yellow-50" },
  { lvl: "A2", label: "Temel", on: "bg-emerald-600 text-white ring-emerald-300", off: "hover:border-emerald-300 hover:bg-emerald-50" },
  { lvl: "B1", label: "Orta", on: "bg-purple-600 text-white ring-purple-300", off: "hover:border-purple-300 hover:bg-purple-50" },
];

const EXAM_COLOR: Record<string, string> = {
  telc: "from-sky-600 to-blue-700",
  goethe: "from-emerald-600 to-teal-700",
  osd: "from-rose-600 to-red-700",
};

export default function LevelStart() {
  const [level, setLevel] = useState<Lvl | null>(null);

  const theme = LEVELS.find((l) => l.lvl === level);

  // Adım göstergesi: 1 Seviye → 2 Sınav → 3 Başla
  const Steps = () => (
    <ol className="mx-auto flex max-w-md items-center justify-center gap-2 text-xs font-black">
      {["Seviye", "Sınav", "Başla"].map((label, i) => {
        const step = i + 1;
        const current = level ? 2 : 1;
        const done = step < current;
        const active = step === current;
        return (
          <li key={label} className="flex items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full ${
                done ? "bg-emerald-500 text-white" : active ? "bg-slate-950 text-white" : "bg-slate-200 text-slate-500"
              }`}
            >
              {done ? "✓" : step}
            </span>
            <span className={active ? "text-slate-900" : "text-slate-400"}>{label}</span>
            {step < 3 && <span className="h-px w-6 bg-slate-300 sm:w-10" />}
          </li>
        );
      })}
    </ol>
  );

  return (
    <div className="mx-auto mt-6 max-w-4xl rounded-[2rem] border border-slate-200 bg-white/85 p-5 shadow-[0_30px_90px_-30px_rgba(37,99,235,0.45)] backdrop-blur-xl sm:p-8">
      <p className="text-center text-xs font-black uppercase tracking-[0.2em] text-blue-600">Kayıt olmadan ücretsiz dene</p>
      <div className="mt-3">
        <Steps />
      </div>

      {!level ? (
        <div key="step1" className="animate-[fadeIn_.25s_ease-out]">
          <h2 className="mt-5 text-center text-2xl font-black text-slate-950 sm:text-3xl">Seviyeni seç</h2>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {LEVELS.map((l) => (
              <button
                key={l.lvl}
                type="button"
                onClick={() => setLevel(l.lvl)}
                className={`rounded-3xl border-2 border-slate-200 bg-white px-2 py-4 text-center text-slate-900 transition hover:-translate-y-0.5 hover:shadow-md sm:py-6 ${l.off}`}
              >
                <span className="block text-3xl font-black sm:text-4xl">{l.lvl}</span>
                <span className="mt-1 block text-xs font-bold text-slate-500 sm:text-sm">{l.label}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-slate-500">
            Seviyeni bilmiyor musun?{" "}
            <a href="/almanca-seviye-tespit-sinavi" className="font-black text-blue-600 hover:underline">
              🎯 Ücretsiz seviye testi
            </a>
          </p>
        </div>
      ) : (
        <div key="step2" className="animate-[fadeIn_.25s_ease-out]">
          <div className="mt-5 flex items-center justify-between gap-3">
            <button type="button" onClick={() => setLevel(null)} className="text-sm font-bold text-slate-500 hover:text-slate-900">
              ← Seviyeyi değiştir
            </button>
            <span className={`rounded-full px-3 py-1 text-sm font-black ring-2 ${theme?.on || ""}`}>
              {level} · {theme?.label}
            </span>
          </div>
          <h2 className="mt-3 text-center text-2xl font-black text-slate-950 sm:text-3xl">Hangi sınava hazırlanıyorsun?</h2>
          {CHOICES[level].length === 0 ? (
            <div className="mx-auto mt-5 max-w-xl rounded-3xl border-2 border-dashed border-yellow-300 bg-yellow-50 p-6 text-center">
              <p className="text-4xl">🛠️</p>
              <p className="mt-2 text-lg font-black text-slate-900">{level} Sınav Hazırlık bölümü hazırlanıyor</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                telc, Goethe ve ÖSD {level} alıştırmaları çok yakında burada. Şimdilik ücretsiz üye olup {level}{" "}video derslerine, çalışma sayfalarına ve Kelime
                Arenası&apos;na hemen başlayabilirsin.
              </p>
              <a
                href={`/register?level=${level}&package=starter&free=true`}
                className="mt-4 inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-black text-white hover:bg-blue-700"
              >
                🎁 Ücretsiz {level} üyeliğiyle başla
              </a>
            </div>
          ) : (
            <>
              <p className="mt-1 text-center text-sm text-slate-600">
                Seçince Teil 1 açılır: çalışma sayfasını ücretsiz indir, dijital çözmek için ücretsiz üye ol.
              </p>
              <div className={`mt-5 grid gap-3 ${CHOICES[level].length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                {CHOICES[level].map((c) => (
                  <a
                    key={c.key}
                    href={c.href}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className={`bg-gradient-to-r ${EXAM_COLOR[c.key]} px-5 py-5 text-white`}>
                      <p className="text-3xl font-black">{c.name}</p>
                      <p className="text-xs font-semibold opacity-90">{c.full}</p>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <p lang="de" className="text-sm font-black text-slate-900">{c.part}</p>
                      <span className="mt-4 inline-flex items-center justify-center rounded-full bg-blue-600 px-4 py-2.5 text-sm font-black text-white transition group-hover:bg-blue-700">
                        Başla →
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}
          <p className="mt-5 text-center text-xs text-slate-500">
            Zaten üye misin?{" "}
            <a href="/login" className="font-black text-slate-700 hover:underline">Giriş yap</a>
          </p>
        </div>
      )}
    </div>
  );
}
