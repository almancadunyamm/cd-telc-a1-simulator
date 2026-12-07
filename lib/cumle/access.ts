import type { FinoProgressMap } from "@/lib/fino/progress";
import { CUMLE_FREE_THEMES, cumleStations, cumleThemes } from "./index";
import type { CumleLevel, CumleTheme } from "./types";

// Cümle Çalışması erişimi — Fino ile Öğren ile aynı mantık:
// - O seviyede paketi olmayan öğrenciye o seviye kapalı (levelAccess = false).
// - Başlangıç paketinde ilk 6 tema, Gelişim / Zirve / canlı kursta hepsi açık (premium).
// - Duraklar sırayla açılır: bir durak geçilmeden sonraki açılmaz.

export const themeNeedsPremium = (t: CumleTheme) => t.no > CUMLE_FREE_THEMES;

export function isCumleUnlocked(progress: FinoProgressMap, level: CumleLevel, stationId: string, premium: boolean, levelAccess: boolean) {
  if (!levelAccess) return false;
  const seq = cumleStations(level);
  const i = seq.findIndex((s) => s.id === stationId);
  if (i < 0) return false;
  if (themeNeedsPremium(seq[i].theme) && !premium) return false;
  if (i === 0) return true;
  return !!progress[seq[i - 1].id];
}

export function cumleNext(progress: FinoProgressMap, level: CumleLevel, premium: boolean, levelAccess: boolean) {
  const seq = cumleStations(level);
  const done = seq.filter((s) => progress[s.id]).length;
  if (seq.length === 0) return { next: null, done, total: 0, reason: "empty" as const };
  if (!levelAccess) return { next: null, done, total: seq.length, reason: "level" as const };
  const next = seq.find((s) => !progress[s.id] && isCumleUnlocked(progress, level, s.id, premium, levelAccess)) || null;
  if (next) return { next, done, total: seq.length, reason: null };
  if (done < seq.length) return { next: null, done, total: seq.length, reason: "premium" as const };
  return { next: null, done, total: seq.length, reason: "finished" as const };
}

export { cumleThemes };
