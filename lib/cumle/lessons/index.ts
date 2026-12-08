import type { CumleLesson } from "./types";
import { B1_LESSONS } from "./b1";

export type { CumleLesson } from "./types";

const ALL: CumleLesson[] = [...B1_LESSONS];
const BY_ID = new Map(ALL.map((l) => [l.stationId, l]));

/** Durağın konu anlatımı (yoksa null). */
export function getCumleLesson(stationId: string): CumleLesson | null {
  return BY_ID.get(stationId) ?? null;
}
