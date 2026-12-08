import type { CumleLesson } from "./types";
import { B1_LESSONS } from "./b1";
import { B1_LESSONS_T1_4 } from "./b1-t1-4";
import { B1_LESSONS_T5_8 } from "./b1-t5-8";
import { B1_LESSONS_T9_12 } from "./b1-t9-12";

export type { CumleLesson } from "./types";

export const CUMLE_LESSONS: CumleLesson[] = [...B1_LESSONS, ...B1_LESSONS_T1_4, ...B1_LESSONS_T5_8, ...B1_LESSONS_T9_12];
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
