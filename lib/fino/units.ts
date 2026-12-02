import { a1Unit1 } from "./a1-unit1";
import { a1Unit2, a1Unit3, a1Unit4 } from "./a1-units-2-4";
import { a1Unit5, a1Unit6, a1Unit7, a1Unit8 } from "./a1-units-5-8";
import { a1Unit9, a1Unit10, a1Unit11, a1Unit12 } from "./a1-units-9-12";
import type { FinoUnit } from "./types";

// Fino ile Öğren üniteleri (sırayla). A1 üniteleri Ustalık temalarıyla ve
// A1 video derslerinin sırasıyla aynıdır (Ünite 1 → ders 1–3, Ünite 2 → ders 4–6 …).
// Yeni ünite eklemek için dosyasını oluşturup buraya ekle.
export const FINO_UNITS: FinoUnit[] = [
  a1Unit1,
  a1Unit2,
  a1Unit3,
  a1Unit4,
  a1Unit5,
  a1Unit6,
  a1Unit7,
  a1Unit8,
  a1Unit9,
  a1Unit10,
  a1Unit11,
  a1Unit12,
];

/** Ünitedeki tüm adımlar sırayla: duraklar + ünite sınavı */
export function unitSteps(unit: FinoUnit): { id: string; kind: "station" | "exam" }[] {
  return [...unit.stations.map((s) => ({ id: s.id, kind: "station" as const })), { id: unit.exam.id, kind: "exam" as const }];
}

/** Tüm ünitelerin adımları tek sırada (kilit açma bu sıraya göre) */
export function allSteps(): { id: string; kind: "station" | "exam"; unitId: string }[] {
  return FINO_UNITS.flatMap((u) => unitSteps(u).map((s) => ({ ...s, unitId: u.id })));
}
