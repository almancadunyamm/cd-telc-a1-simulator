import { a1Unit1 } from "./a1-unit1";
import { a1Unit2, a1Unit3, a1Unit4 } from "./a1-units-2-4";
import { a1Unit5, a1Unit6, a1Unit7, a1Unit8 } from "./a1-units-5-8";
import { a1Unit9, a1Unit10, a1Unit11, a1Unit12 } from "./a1-units-9-12";
import { a2Unit1, a2Unit2, a2Unit3, a2Unit4 } from "./a2-units-1-4";
import { a2Unit5, a2Unit6, a2Unit7, a2Unit8 } from "./a2-units-5-8";
import { a2Unit9, a2Unit10, a2Unit11, a2Unit12 } from "./a2-units-9-12";
import { b1Unit1, b1Unit2, b1Unit3, b1Unit4, b1Unit5, b1Unit6 } from "./b1-units-1-6";
import { b1Unit7, b1Unit8, b1Unit9, b1Unit10, b1Unit11, b1Unit12 } from "./b1-units-7-12";
import type { FinoUnit } from "./types";

export type FinoLevel = "A1" | "A2" | "B1";
export const FINO_LEVELS: FinoLevel[] = ["A1", "A2", "B1"];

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
  a2Unit1,
  a2Unit2,
  a2Unit3,
  a2Unit4,
  a2Unit5,
  a2Unit6,
  a2Unit7,
  a2Unit8,
  a2Unit9,
  a2Unit10,
  a2Unit11,
  a2Unit12,
  // B1: "B1 Kursu 2026" devam ediyor; Ünite 12 yeni derslerle büyüyecek
  b1Unit1,
  b1Unit2,
  b1Unit3,
  b1Unit4,
  b1Unit5,
  b1Unit6,
  b1Unit7,
  b1Unit8,
  b1Unit9,
  b1Unit10,
  b1Unit11,
  b1Unit12,
];

/** Bir seviyenin üniteleri (sırayla) */
export function unitsOf(level: FinoLevel): FinoUnit[] {
  return FINO_UNITS.filter((u) => u.level === level);
}

/** Ünitedeki tüm adımlar sırayla: duraklar + ünite sınavı */
export function unitSteps(unit: FinoUnit): { id: string; kind: "station" | "exam" }[] {
  return [...unit.stations.map((s) => ({ id: s.id, kind: "station" as const })), { id: unit.exam.id, kind: "exam" as const }];
}

/** Bir seviyedeki tüm adımlar tek sırada (kilit açma bu sıraya göre; her seviye kendi içinde) */
export function allSteps(level: FinoLevel): { id: string; kind: "station" | "exam"; unitId: string }[] {
  return unitsOf(level).flatMap((u) => unitSteps(u).map((s) => ({ ...s, unitId: u.id })));
}
