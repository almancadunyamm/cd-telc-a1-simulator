import type { FinoProgressMap } from "./progress";
import type { FinoExam, FinoExercise, FinoUnit } from "./types";
import { allSteps, unitSteps, unitsOf, type FinoLevel } from "./units";

// Fino erişim kuralları
// - Paket mantığı panelin geri kalanıyla aynı: o seviyede hiç paketi olmayan öğrenciye
//   o seviyenin Fino yolu kapalıdır (levelAccess = false).
// - Başlangıç paketinde ilk 6 ünite, Gelişim / Zirve / canlı kursta 1–12 açıktır (premium).
// - Adımlar sırayla açılır. "Buraya atla" sınavı geçilirse o ünite (ve öncekiler)
//   ara konular bitirilmeden açılır.

export const FREE_UNITS = 6;
export const JUMP_QUESTION_COUNT = 12;
export const JUMP_PASS_SCORE = 10;

export const jumpId = (unit: FinoUnit) => `${unit.id}-jump`;

export function unitNeedsPremium(unit: FinoUnit) {
  return unit.no > FREE_UNITS;
}

/** Bu seviyede atlama sınavıyla açılmış en ileri ünite numarası (yoksa 0) */
export function maxJumpedUnit(progress: FinoProgressMap, level: FinoLevel) {
  return unitsOf(level).reduce((m, u) => (progress[jumpId(u)] ? Math.max(m, u.no) : m), 0);
}

export function isStepUnlocked(
  progress: FinoProgressMap,
  level: FinoLevel,
  stepId: string,
  premium: boolean,
  levelAccess = true
) {
  if (!levelAccess) return false;
  const seq = allSteps(level);
  const i = seq.findIndex((s) => s.id === stepId);
  if (i < 0) return false;
  const unit = unitsOf(level).find((u) => u.id === seq[i].unitId)!;
  if (unitNeedsPremium(unit) && !premium) return false;
  if (i === 0) return true;
  const isFirstOfUnit = unitSteps(unit)[0].id === stepId;
  if (isFirstOfUnit && maxJumpedUnit(progress, level) >= unit.no) return true;
  return !!progress[seq[i - 1].id];
}

export function finoNextStep(progress: FinoProgressMap, level: FinoLevel = "A1", premium = true, levelAccess = true) {
  const units = unitsOf(level);
  if (!levelAccess) {
    const first = units[0];
    const steps = unitSteps(first);
    return {
      unit: first,
      next: null,
      title: "",
      doneCount: steps.filter((s) => progress[s.id]).length,
      total: steps.length,
      blocked: true,
      reason: "level" as const,
    };
  }
  const startNo = Math.max(1, maxJumpedUnit(progress, level));
  const ordered = [...units.filter((u) => u.no >= startNo), ...units.filter((u) => u.no < startNo)];
  for (const unit of ordered) {
    const steps = unitSteps(unit);
    const next = steps.find((s) => !progress[s.id] && isStepUnlocked(progress, level, s.id, premium));
    if (next) {
      const title = next.kind === "exam" ? unit.exam.title : unit.stations.find((st) => st.id === next.id)?.title || "";
      return { unit, next, title, doneCount: steps.filter((s) => progress[s.id]).length, total: steps.length, blocked: false, reason: null };
    }
  }
  // Açık adım kalmadı: ya her şey bitti ya da sıradaki ünite paket gerektiriyor
  const blockedUnit = units.find((u) => unitSteps(u).some((s) => !progress[s.id]));
  if (blockedUnit) {
    const steps = unitSteps(blockedUnit);
    return {
      unit: blockedUnit,
      next: null,
      title: "",
      doneCount: steps.filter((s) => progress[s.id]).length,
      total: steps.length,
      blocked: true,
      reason: "premium" as const,
    };
  }
  const last = units[units.length - 1];
  return { unit: last, next: null, title: "", doneCount: unitSteps(last).length, total: unitSteps(last).length, blocked: false, reason: null };
}

function shuffled<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Ünite atlama sınavı: önceki ünitelerin sınav sorularından ve durak alıştırmalarından
 * 12 soru (son iki üniteden ağırlıklı), geçmek için en az 10 doğru. İpucu yok.
 */
export function buildJumpExam(level: FinoLevel, unitNo: number): FinoExam {
  const prev = unitsOf(level).filter((u) => u.no < unitNo);
  const fromUnit = (u: FinoUnit): FinoExercise[] => [
    ...u.exam.questions,
    ...u.stations.flatMap((s) => s.exercises.filter((e) => e.type !== "match")),
  ];
  const recent = shuffled(prev.slice(-2).flatMap(fromUnit));
  const older = shuffled(prev.slice(0, -2).flatMap(fromUnit));
  const pick: FinoExercise[] = [];
  const takeRecent = older.length > 0 ? 6 : JUMP_QUESTION_COUNT;
  pick.push(...recent.slice(0, takeRecent));
  pick.push(...older.slice(0, JUMP_QUESTION_COUNT - pick.length));
  if (pick.length < JUMP_QUESTION_COUNT) pick.push(...recent.slice(takeRecent, takeRecent + JUMP_QUESTION_COUNT - pick.length));
  const target = unitsOf(level).find((u) => u.no === unitNo);
  return {
    id: target ? jumpId(target) : `${level.toLowerCase()}-u${unitNo}-jump`,
    title: `Ünite ${unitNo}'e atlama sınavı`,
    intro: `Ünite ${unitNo}'den başlamak istiyorsun! Önceki ünitelerden karışık ${JUMP_QUESTION_COUNT} soru soracağım. Geçmek için en az ${JUMP_PASS_SCORE} doğru gerekiyor ve ipucu yok. Kolay değil, başarılar! 💪`,
    passScore: JUMP_PASS_SCORE,
    passText: `Tebrikler! Ünite ${unitNo} ve öncesi artık açık. İstediğin yerden devam edebilirsin! 🚀`,
    failText: `Bu sefer olmadı. Geçmek için ${JUMP_PASS_SCORE} doğru gerekiyordu. Biraz tekrar edip yeniden deneyebilir ya da baştan ilerleyebilirsin. 💪`,
    questions: shuffled(pick),
  };
}
