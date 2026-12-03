import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase, toIstanbulDate } from "@/lib/documents/server";
import { requireStudent } from "@/lib/certificate/auth";
import { examGate } from "@/lib/certificate/gate";
import { gradeExam, newCertificateVerifyCode, parseLevel, publicCertificate } from "@/lib/certificate/server";

export const runtime = "nodejs";

// Belge sınavını puanlar (cevap anahtarı yalnızca sunucuda). Geçerse sertifika kaydı oluşur
// (ad / doğum bilgileri girilince indirilebilir).
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const auth = await requireStudent(req, body);
    if (auth instanceof NextResponse) return auth;
    const level = parseLevel(body?.level);
    if (!level) return NextResponse.json({ status: "error", reason: "Seviye geçersiz." }, { status: 400 });
    const blocked = await examGate(auth.username, level);
    if (blocked) return NextResponse.json({ status: "error", reason: blocked }, { status: 403 });

    const answers = body?.answers && typeof body.answers === "object" ? body.answers : {};
    const r = gradeExam(level, answers);
    const db = getServiceSupabase();
    const { data: attempt, error: aErr } = await db
      .from("certificate_exam_attempts")
      .insert({ username: auth.username, level, written: r.written, oral: r.oral, total: r.total, passed: r.passed })
      .select("id")
      .single();
    if (aErr) throw aErr;

    let certificate = null;
    if (r.passed) {
      const { data: cert, error: cErr } = await db
        .from("level_certificates")
        .insert({
          verify_code: await newCertificateVerifyCode(),
          username: auth.username,
          level,
          attempt_id: attempt.id,
          written: r.written,
          oral: r.oral,
          total: r.total,
          grade: r.grade,
          exam_date: toIstanbulDate(new Date()),
          status: "awaiting_info",
        })
        .select("*")
        .single();
      if (cErr) throw cErr;
      certificate = publicCertificate(cert);
    }
    return NextResponse.json({
      status: "success",
      passed: r.passed,
      written: r.written,
      oral: r.oral,
      writtenTotal: r.writtenTotal,
      oralTotal: r.oralTotal,
      total: r.total,
      grade: r.grade,
      certificate,
    });
  } catch (err) {
    console.error("[sertifika/sinav/teslim]", err);
    return NextResponse.json({ status: "error", reason: "Sınav değerlendirilemedi." }, { status: 500 });
  }
}
