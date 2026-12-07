import { A1_THEMES_1_4 } from "./a1-themes-1-4";
import { A1_THEMES_5_8 } from "./a1-themes-5-8";
import { A1_THEMES_9_12 } from "./a1-themes-9-12";
import { A1_WRITING, type CumleWriteTask } from "./a1-writing";
import { A2_THEMES_1_4 } from "./a2-themes-1-4";
import { A2_THEMES_5_8 } from "./a2-themes-5-8";
import { A2_THEMES_9_12 } from "./a2-themes-9-12";
import { A2_WRITING } from "./a2-writing";
import { B1_THEMES_1_4 } from "./b1-themes-1-4";
import { B1_THEMES_5_8 } from "./b1-themes-5-8";
import { B1_THEMES_9_12 } from "./b1-themes-9-12";
import { B1_WRITING } from "./b1-writing";
import type { CumleLevel, CumleStation, CumleTheme } from "./types";

export type { CumleWriteTask };
/** Durak sonu yazma görevleri (durak kimliğine göre) */
export const CUMLE_WRITING: Record<string, CumleWriteTask> = { ...A1_WRITING, ...A2_WRITING, ...B1_WRITING };

export * from "./types";

// İçerik seviye seviye eklenir. Henüz içeriği olmayan seviyede sekme "yakında" gösterir.
export const CUMLE_THEMES: Record<CumleLevel, CumleTheme[]> = {
  A1: [...A1_THEMES_1_4, ...A1_THEMES_5_8, ...A1_THEMES_9_12],
  A2: [...A2_THEMES_1_4, ...A2_THEMES_5_8, ...A2_THEMES_9_12],
  B1: [...B1_THEMES_1_4, ...B1_THEMES_5_8, ...B1_THEMES_9_12],
  B2: [],
};

export function cumleThemes(level: CumleLevel) {
  return CUMLE_THEMES[level] || [];
}

export function cumleStations(level: CumleLevel): (CumleStation & { theme: CumleTheme })[] {
  return cumleThemes(level).flatMap((t) => t.stations.map((s) => ({ ...s, theme: t })));
}

/** Başlangıç paketinde açık tema sayısı (Fino ile aynı mantık: ilk 6 tema) */
export const CUMLE_FREE_THEMES = 6;
export const CUMLE_PASS_RATIO = 0.8;
