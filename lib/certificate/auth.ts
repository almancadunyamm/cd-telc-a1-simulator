// Sertifika API'leri için ortak giriş kontrolü (öğrenci hesabı + şifre, sunucuda doğrulanır).
import { NextResponse } from "next/server";
import {
  NOT_CONFIGURED_MESSAGE,
  getClientIp,
  isDocumentSystemConfigured,
  normalizeUsername,
  verifyStudentPassword,
} from "@/lib/documents/server";
import { clearAttempts, recordFailedAttempt, tooManyAttempts } from "@/lib/documents/render";

export async function requireStudent(req: Request, body: any): Promise<{ username: string } | NextResponse> {
  if (!isDocumentSystemConfigured()) {
    return NextResponse.json({ status: "error", reason: NOT_CONFIGURED_MESSAGE }, { status: 503 });
  }
  const username = normalizeUsername(body?.username);
  if (!username) return NextResponse.json({ status: "error", reason: "Kullanıcı bulunamadı." }, { status: 400 });
  const key = `${getClientIp(req.headers)}|cert|${username}`;
  if (tooManyAttempts(key)) {
    return NextResponse.json({ status: "error", reason: "Çok fazla hatalı deneme. Lütfen 15 dakika sonra tekrar deneyin." }, { status: 429 });
  }
  if (!(await verifyStudentPassword(username, String(body?.password || "")))) {
    recordFailedAttempt(key);
    return NextResponse.json({ status: "error", reason: "Hesap şifren hatalı." }, { status: 401 });
  }
  clearAttempts(key);
  return { username };
}
