"use client";

import { useMemo, useState } from "react";
import { cumleThemes } from "@/lib/cumle";
import { canOpenWorksheet, cumleWorksheetUrl, lessonsForLevel, worksheetTier, type WorksheetTier } from "@/lib/cumle/lessons";

// Çalışma Sayfaları menüsündeki ayrı bölüm: Cümle Çalışması durak başı gramer çalışma sayfaları (PDF).
// Paket kademesi: Başlangıç → Tema 1–6 · Gelişim → Tema 7–9 · Zirve → Tema 10–12.

const TIERS: { key: WorksheetTier; label: string; range: string }[] = [
  { key: "starter", label: "Başlangıç", range: "Tema 1–6" },
  { key: "practice", label: "Gelişim", range: "Tema 7–9" },
  { key: "master", label: "Zirve", range: "Tema 10–12" },
];

export default function GrammarWorksheets({
  level,
  pkg,
  levelAccess,
  accessExpired,
  onUpsell,
}: {
  level: "A1" | "A2" | "B1";
  /** Öğrencinin bu seviyedeki paketi (yoksa undefined). */
  pkg?: WorksheetTier;
  levelAccess: boolean;
  accessExpired: boolean;
  onUpsell: (tier: WorksheetTier) => void;
}) {
  const lessons = useMemo(() => lessonsForLevel(level), [level]);
  const readyLevels = (["A1", "A2", "B1"] as const).filter((lv) => lessonsForLevel(lv).length > 0);
  const themes = useMemo(() => cumleThemes(level), [level]);
  const [openTheme, setOpenTheme] = useState<number | null>(null);
  const have = new Set(lessons.map((l) => l.stationId));
  const titleOf = new Map(lessons.map((l) => [l.stationId, l.title]));

  if (lessons.length === 0) {
    return (
      <div className="mt-6 rounded-3xl border border-indigo-100 bg-indigo-50 p-6 text-center" data-role="grammar-soon">
        <p className="text-3xl" aria-hidden>
          🛠️
        </p>
        <h3 className="mt-2 text-lg font-black text-slate-900">{level} gramer çalışma sayfaları yakında</h3>
        <p className="mt-1 text-sm text-slate-600">Bu seviyenin konu anlatımları ve alıştırmaları hazırlanıyor.{readyLevels.length > 0 && ` Şimdilik ${readyLevels.join(" ve ")} çalışma sayfaları yayında.`}</p>
      </div>
    );
  }

  return (
    <div className="mt-6" data-role="grammar-worksheets">
      <p className="text-sm leading-6 text-slate-600">
        Cümle Çalışması'ndaki her durağın konu anlatımı, alıştırmaları ve cevap anahtarı. İstersen indirip yazdır, kâğıt üzerinde çalış.
      </p>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {TIERS.map((tier) => {
          const tierThemes = themes.filter((t) => worksheetTier(t.no) === tier.key);
          const tierOpen = levelAccess && !accessExpired && canOpenWorksheet(pkg, tierThemes[0]?.no ?? 1);
          const count = tierThemes.reduce((s, t) => s + t.stations.filter((st) => have.has(st.id)).length, 0);
          return (
            <div key={tier.key} className="flex min-w-0 flex-col rounded-3xl border border-slate-200 bg-slate-50 p-4" data-role={`grammar-tier-${tier.key}`}>
              <div className="mb-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-black text-slate-900">{tier.label}</h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {tier.range} · {count} çalışma sayfası
                  </p>
                </div>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${tierOpen ? "bg-emerald-100 text-emerald-700" : "bg-indigo-50 text-indigo-700"}`}>
                  {tierOpen ? "Açık" : tier.key === "starter" ? "Kilitli" : "Premium"}
                </span>
              </div>

              <div className="space-y-2">
                {tierThemes.map((t) => {
                  const expanded = openTheme === t.no;
                  return (
                    <div key={t.no} className="rounded-2xl border border-slate-200 bg-white">
                      <button
                        type="button"
                        onClick={() => setOpenTheme(expanded ? null : t.no)}
                        aria-expanded={expanded}
                        className="flex w-full items-center gap-2 px-3 py-2.5 text-left"
                      >
                        <span className="text-lg" aria-hidden>
                          {t.stations[0]?.emoji ?? "📘"}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] font-black uppercase tracking-wider text-slate-400">Tema {t.no}</span>
                          <span className="block truncate text-sm font-black text-slate-800">{t.title}</span>
                        </span>
                        <span className="text-slate-400" aria-hidden>
                          {expanded ? "▴" : "▾"}
                        </span>
                      </button>
                      {expanded && (
                        <ul className="space-y-1.5 border-t border-slate-100 p-2">
                          {t.stations.map((st, i) => {
                            const url = cumleWorksheetUrl(st.id);
                            const title = titleOf.get(st.id) ?? st.title;
                            const common = "flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-sm";
                            if (!url) {
                              return (
                                <li key={st.id} className={`${common} text-slate-400`}>
                                  <span aria-hidden>⏳</span>
                                  <span className="min-w-0 flex-1 truncate">Durak {i + 1}: {st.title}</span>
                                  <span className="text-xs">yakında</span>
                                </li>
                              );
                            }
                            return (
                              <li key={st.id}>
                                {tierOpen ? (
                                  <a href={url} target="_blank" rel="noopener" download data-role="grammar-ws-link" className={`${common} bg-emerald-50/60 hover:bg-emerald-50`}>
                                    <span aria-hidden>📄</span>
                                    <span className="min-w-0 flex-1">
                                      <span className="block truncate font-bold text-slate-800">Durak {i + 1}: {title}</span>
                                      <span className="block truncate text-xs text-slate-500">{st.subtitle}</span>
                                    </span>
                                    <span className="shrink-0 text-xs font-black text-emerald-700">PDF ↓</span>
                                  </a>
                                ) : (
                                  <button type="button" onClick={() => onUpsell(tier.key)} data-role="grammar-ws-locked" className={`${common} hover:bg-yellow-50`}>
                                    <span aria-hidden>🔒</span>
                                    <span className="min-w-0 flex-1">
                                      <span className="block truncate font-bold text-slate-600">Durak {i + 1}: {title}</span>
                                      <span className="block truncate text-xs text-slate-400">{st.subtitle}</span>
                                    </span>
                                  </button>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>

              {!tierOpen && levelAccess && tier.key !== "starter" && (
                <button
                  type="button"
                  onClick={() => onUpsell(tier.key)}
                  className="mt-3 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-400 px-4 py-3 text-sm font-black text-slate-950 shadow hover:from-yellow-300 hover:to-orange-300"
                >
                  {tier.label} paketini incele
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
