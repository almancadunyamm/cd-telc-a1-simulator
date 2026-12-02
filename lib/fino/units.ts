import { a1Unit1 } from "./a1-unit1";
import type { FinoUnit } from "./types";

// Fino ile Öğren üniteleri (sırayla). Yeni ünite eklemek için dosyasını oluşturup buraya ekle.
export const FINO_UNITS: FinoUnit[] = [a1Unit1];

/** Ünitedeki tüm adımlar sırayla: duraklar + ünite sınavı */
export function unitSteps(unit: FinoUnit): { id: string; kind: "station" | "exam" }[] {
  return [...unit.stations.map((s) => ({ id: s.id, kind: "station" as const })), { id: unit.exam.id, kind: "exam" as const }];
}
