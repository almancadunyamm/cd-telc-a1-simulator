import type { CumleLesson } from "./types";
import { B1_LESSONS } from "./b1";
import { B1_LESSONS_T1_4 } from "./b1-t1-4";
import { B1_LESSONS_T5_8 } from "./b1-t5-8";
import { B1_LESSONS_T9_12 } from "./b1-t9-12";
import { A1_LESSONS_T1_4 } from "./a1-t1-4";
import { A1_LESSONS_T5_8 } from "./a1-t5-8";
import { A1_LESSONS_T9_12 } from "./a1-t9-12";
import { A2_LESSONS_T1_4 } from "./a2-t1-4";
import { A2_LESSONS_T5_8 } from "./a2-t5-8";
import { A2_LESSONS_T9_12 } from "./a2-t9-12";

export type { CumleLesson } from "./types";

export const CUMLE_LESSONS: CumleLesson[] = [
  ...A1_LESSONS_T1_4,
  ...A1_LESSONS_T5_8,
  ...A1_LESSONS_T9_12,
  ...A2_LESSONS_T1_4,
  ...A2_LESSONS_T5_8,
  ...A2_LESSONS_T9_12,
  ...B1_LESSONS, ...B1_LESSONS_T1_4, ...B1_LESSONS_T5_8, ...B1_LESSONS_T9_12];
const ALL = CUMLE_LESSONS;
const BY_ID = new Map(ALL.map((l) => [l.stationId, l]));

/** Durağın konu anlatımı (yoksa null). */
export function getCumleLesson(stationId: string): CumleLesson | null {
  return BY_ID.get(stationId) ?? null;
}

/** Durağın indirilebilir çalışma sayfası (PDF) adresi; yoksa null. */
export function cumleWorksheetUrl(stationId: string): string | null {
  return BY_ID.has(stationId) ? `/calisma-sayfalari/cumle/${stationId}.pdf` : null;
}

export type WorksheetTier = "starter" | "practice" | "master";
const TIER_RANK: Record<WorksheetTier, number> = { starter: 1, practice: 2, master: 3 };

/**
 * Gramer çalışma sayfalarının paket kademesi (Çalışma Sayfaları menüsü + Cümle durağı):
 * Başlangıç → Tema 1–6 (Cümle'deki ücretsiz temalarla aynı) · Gelişim → Tema 7–9 · Zirve → Tema 10–12.
 */
export function worksheetTier(themeNo: number): WorksheetTier {
  return themeNo <= 6 ? "starter" : themeNo <= 9 ? "practice" : "master";
}

/** Öğrencinin o seviyedeki paketi bu temanın çalışma sayfasını açıyor mu? */
export function canOpenWorksheet(pkg: WorksheetTier | undefined | null, themeNo: number): boolean {
  return !!pkg && TIER_RANK[pkg] >= TIER_RANK[worksheetTier(themeNo)];
}

/** Bir seviyedeki çalışma sayfası olan durakların kimlikleri. */
export function lessonsForLevel(level: string): CumleLesson[] {
  const p = `${level.toLowerCase()}-cumle-`;
  return CUMLE_LESSONS.filter((l) => l.stationId.startsWith(p));
}
