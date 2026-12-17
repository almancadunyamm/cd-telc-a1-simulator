import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";
import { isDocumentSystemConfigured } from "@/lib/documents/server";
import { getA1Status } from "@/lib/a1-course/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// A1 canlı kurs durumu (aylık plan, sonraki ödeme, davet edilen arkadaşlar).
// Kimlik yalnızca imzalı sunucu oturum çerezinden alınır.
export async function GET(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return NextResponse.json({ status: "error", reason: "Sistem şu an kullanılamıyor." }, { status: 503 });
  const email = verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
  if (!email) return NextResponse.json({ status: "unauth" });
  const claimed = String(req.nextUrl.searchParams.get("u") || "").trim().toLowerCase();
  if (claimed && claimed !== email) return NextResponse.json({ status: "mismatch" });
  try {
    const data = await getA1Status(email);
    return NextResponse.json({ status: "success", ...data }, { headers: { "Cache-Control": "no-store" } });
  } catch (err: any) {
    console.error("[api/a1-kurs]", err?.message || err);
    return NextResponse.json({ status: "error", reason: "Bilgiler alınamadı." }, { status: 500 });
  }
}
