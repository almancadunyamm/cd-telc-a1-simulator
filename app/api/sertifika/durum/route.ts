import { NextRequest, NextResponse } from "next/server";
import { getEligibility, getServiceSupabase, isDocumentSystemConfigured, normalizeUsername } from "@/lib/documents/server";
import { CERT_LEVELS, RETRY_HOURS } from "@/lib/certificate/config";
import { isExamReady } from "@/lib/certificate/exam-bank";
import { publicCertificate } from "@/lib/certificate/server";

export const runtime = "nodejs";

// Öğrencinin sertifika durumu: hangi seviyede sınav hazır, paket uygun mu, sertifikaları, sonraki deneme zamanı.
// Kişisel veri (ad, doğum bilgisi) döndürmez.
export async function POST(req: NextRequest) {
  try {
    if (!isDocumentSystemConfigured()) return NextResponse.json({ status: "unavailable" });
    const body = await req.json().catch(() => ({}));
    const username = normalizeUsername(body?.username);
    if (!username) return NextResponse.json({ status: "error", reason: "Kullanıcı bulunamadı." }, { status: 400 });

    const db = getServiceSupabase();
    const [elig, certs, attempts] = await Promise.all([
      getEligibility(username),
      db.from("level_certificates").select("*").eq("username", username).neq("status", "revoked"),
      db.from("certificate_exam_attempts").select("level, passed, created_at").eq("username", username).order("created_at", { ascending: false }).limit(30),
    ]);
    if (certs.error) throw certs.error;
    if (attempts.error) throw attempts.error;

    const examReady: Record<string, boolean> = {};
    const packageOk: Record<string, boolean> = {};
    const nextAttemptAt: Record<string, string | null> = {};
    for (const lv of CERT_LEVELS) {
      examReady[lv] = isExamReady(lv);
      packageOk[lv] = elig.levels.some((l) => l.level === lv && l.active);
      const last = (attempts.data || []).find((a: any) => a.level === lv);
      const next = last ? new Date(new Date(last.created_at).getTime() + RETRY_HOURS * 3600_000) : null;
      nextAttemptAt[lv] = next && next.getTime() > Date.now() ? next.toISOString() : null;
    }
    return NextResponse.json({
      status: "success",
      examReady,
      packageOk,
      nextAttemptAt,
      certificates: (certs.data || []).map(publicCertificate),
    });
  } catch (err) {
    console.error("[sertifika/durum]", err);
    return NextResponse.json({ status: "error", reason: "Sertifika bilgisi alınamadı." }, { status: 500 });
  }
}
