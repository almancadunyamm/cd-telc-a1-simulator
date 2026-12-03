// Kurs tamamlama sertifikası — sunucu yardımcıları (puanlama, uygunluk, PDF).
import { getEligibility, getServiceSupabase, generateVerifyCode, toIstanbulDate } from "@/lib/documents/server";
import { renderCertificatePdf, type CertificateLanguage } from "@/lib/documents/certificate-pdf";
import { formatDateDot } from "@/lib/documents/config";
import { buildVerifyUrl } from "@/lib/documents/render";
import { getExamBank } from "./exam-bank";
import {
  CERT_LEVELS,
  GRADE_LABEL,
  ORAL_MAX,
  ORAL_TOTAL,
  PASS_RATIO,
  WRITTEN_MAX,
  WRITTEN_TOTAL,
  gradeFor,
  type CertGrade,
  type CertLevel,
  type PublicCertQuestion,
} from "./config";

export function parseLevel(v: unknown): CertLevel | null {
  const s = String(v || "").toUpperCase();
  return (CERT_LEVELS as string[]).includes(s) ? (s as CertLevel) : null;
}

// Sınava girebilmek için: o seviyede aktif Gelişim / Zirve / canlı kurs (öğrenci belgesiyle aynı kural).
// Not: %100 ilerleme şartı panelde kontrol edilir; asıl kapı sunucuda puanlanan sınavdır.
export async function hasCertificatePackage(username: string, level: CertLevel): Promise<boolean> {
  const e = await getEligibility(username);
  return e.levels.some((l) => l.level === level && l.active);
}

export function publicQuestions(level: CertLevel): PublicCertQuestion[] | null {
  const bank = getExamBank(level);
  if (!bank) return null;
  const out: PublicCertQuestion[] = [];
  bank.written.forEach((qs, i) => qs.forEach((q) => out.push({ id: q.id, part: `w${i}`, prompt: q.prompt, text: q.text, audioText: q.audioText, options: q.options })));
  bank.oral.forEach((qs, i) => qs.forEach((q) => out.push({ id: q.id, part: `o${i}`, prompt: q.prompt, text: q.text, audioText: q.audioText, options: q.options })));
  return out;
}

const half = (n: number) => Math.round(n * 2) / 2;

export function gradeExam(level: CertLevel, answers: Record<string, number>) {
  const bank = getExamBank(level);
  if (!bank) throw new Error("Sınav hazır değil.");
  const score = (qs: { id: string; answer: number }[], max: number) =>
    qs.length ? half((qs.filter((q) => Number(answers?.[q.id]) === q.answer).length / qs.length) * max) : 0;
  const written = bank.written.map((qs, i) => score(qs, WRITTEN_MAX[i]));
  const oral = bank.oral.map((qs, i) => score(qs, ORAL_MAX[i]));
  const wSum = written.reduce((a, b) => a + b, 0);
  const oSum = oral.reduce((a, b) => a + b, 0);
  const total = wSum + oSum;
  const passed = wSum >= WRITTEN_TOTAL * PASS_RATIO && oSum >= ORAL_TOTAL * PASS_RATIO;
  return { written, oral, writtenTotal: wSum, oralTotal: oSum, total, passed, grade: gradeFor(total) as CertGrade };
}

export async function newCertificateVerifyCode(): Promise<string> {
  const db = getServiceSupabase();
  for (let i = 0; i < 5; i++) {
    const code = generateVerifyCode(12);
    const [a, b] = await Promise.all([
      db.from("level_certificates").select("id").eq("verify_code", code).maybeSingle(),
      db.from("student_documents").select("id").eq("verify_code", code).maybeSingle(),
    ]);
    if (!a.data && !b.data) return code;
  }
  throw new Error("Doğrulama kodu üretilemedi.");
}

export function publicCertificate(row: any) {
  return {
    id: row.id,
    level: row.level,
    status: row.status,
    total: Number(row.total),
    grade: row.grade,
    gradeTr: GRADE_LABEL[row.grade as CertGrade]?.tr || row.grade,
    examDate: row.exam_date,
    issuedAt: row.issued_at,
    hasInfo: Boolean(row.first_name && row.last_name && row.birth_date && row.birth_place),
  };
}

export async function renderCertificateRow(row: any, language: CertificateLanguage): Promise<Uint8Array> {
  const written = (row.written || []).map(Number);
  const oral = (row.oral || []).map(Number);
  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
  return renderCertificatePdf({
    language,
    level: row.level,
    lastName: row.last_name,
    firstName: row.first_name,
    birthDate: formatDateDot(row.birth_date),
    birthPlace: row.birth_place,
    written: { total: sum(written), parts: [written[0], written[1], written[2], written[3]] },
    oral: { total: sum(oral), parts: [oral[0], oral[1], oral[2]] },
    sum: Number(row.total),
    grade: GRADE_LABEL[row.grade as CertGrade]?.[language] || row.grade,
    examDate: formatDateDot(row.exam_date),
    participantNo: row.participant_no,
    issueDate: formatDateDot(toIstanbulDate(row.issued_at || row.created_at)),
    verifyUrl: buildVerifyUrl(row.verify_code),
    revoked: row.status === "revoked",
  });
}
