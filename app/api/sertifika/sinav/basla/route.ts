import { NextRequest, NextResponse } from "next/server";
import { requireStudent } from "@/lib/certificate/auth";
import { examGate } from "@/lib/certificate/gate";
import { parseLevel, publicQuestions } from "@/lib/certificate/server";

export const runtime = "nodejs";

// Belge sınavının sorularını (cevap anahtarı olmadan) döner.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const auth = await requireStudent(req, body);
    if (auth instanceof NextResponse) return auth;
    const level = parseLevel(body?.level);
    if (!level) return NextResponse.json({ status: "error", reason: "Seviye geçersiz." }, { status: 400 });
    const blocked = await examGate(auth.username, level);
    if (blocked) return NextResponse.json({ status: "error", reason: blocked }, { status: 403 });
    return NextResponse.json({ status: "success", questions: publicQuestions(level) });
  } catch (err) {
    console.error("[sertifika/sinav/basla]", err);
    return NextResponse.json({ status: "error", reason: "Sınav açılamadı." }, { status: 500 });
  }
}
