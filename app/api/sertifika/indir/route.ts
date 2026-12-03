import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/documents/server";
import { requireStudent } from "@/lib/certificate/auth";
import { renderCertificateRow } from "@/lib/certificate/server";

export const runtime = "nodejs";

// Sertifika PDF'i (Türkçe veya Almanca), yalnızca sertifika sahibine.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const auth = await requireStudent(req, body);
    if (auth instanceof NextResponse) return auth;
    const id = String(body?.id || "");
    const language = body?.language === "de" ? "de" : "tr";
    if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ status: "error", reason: "Sertifika bulunamadı." }, { status: 400 });

    const { data: row } = await getServiceSupabase().from("level_certificates").select("*").eq("id", id).maybeSingle();
    if (!row || row.username !== auth.username) return NextResponse.json({ status: "error", reason: "Sertifika bulunamadı." }, { status: 404 });
    if (row.status !== "issued") return NextResponse.json({ status: "error", reason: "Önce sertifika bilgilerini gir." }, { status: 400 });

    const bytes = await renderCertificateRow(row, language);
    const name = `${language === "de" ? "Zertifikat" : "Sertifika"}-${row.level}-${row.participant_no}.pdf`;
    return new Response(Buffer.from(bytes), {
      status: 200,
      headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("[sertifika/indir]", err);
    return NextResponse.json({ status: "error", reason: "Sertifika oluşturulamadı." }, { status: 500 });
  }
}
