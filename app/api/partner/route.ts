import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";
import { isDocumentSystemConfigured } from "@/lib/documents/server";
import { getPartnerData, requestPayout } from "@/lib/ao-partner/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Davet Et, Kazan – ortağın kendi verileri. Kimlik yalnızca imzalı sunucu oturum çerezinden alınır;
// tarayıcıdan gelen kullanıcı adı yalnızca "aynı kişi mi" kontrolü için kullanılır, asla kimlik olarak değil.
function sessionEmail(req: NextRequest): string | null {
  return verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
}

export async function GET(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return NextResponse.json({ status: "error", reason: "Sistem şu an kullanılamıyor." }, { status: 503 });
  const email = sessionEmail(req);
  if (!email) return NextResponse.json({ status: "unauth" });
  const claimed = String(req.nextUrl.searchParams.get("u") || "").trim().toLowerCase();
  if (claimed && claimed !== email) return NextResponse.json({ status: "mismatch" });
  try {
    const data = await getPartnerData(email);
    return NextResponse.json({ status: "success", email, ...data }, { headers: { "Cache-Control": "no-store" } });
  } catch (err: any) {
    console.error("[api/partner GET]", err?.message || err);
    return NextResponse.json({ status: "error", reason: "Bilgiler alınamadı." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return NextResponse.json({ status: "error", reason: "Sistem şu an kullanılamıyor." }, { status: 503 });
  const email = sessionEmail(req);
  if (!email) return NextResponse.json({ status: "unauth" }, { status: 401 });
  try {
    const body = await req.json().catch(() => ({}));
    if (body?.action !== "payout") return NextResponse.json({ status: "error", reason: "Geçersiz işlem." }, { status: 400 });
    const r = await requestPayout(email, body?.fullName, body?.iban);
    if (!r.ok) return NextResponse.json({ status: "error", reason: r.reason }, { status: 400 });
    return NextResponse.json({ status: "success", payoutNo: r.payoutNo, amount: r.amount });
  } catch (err: any) {
    console.error("[api/partner POST]", err?.message || err);
    return NextResponse.json({ status: "error", reason: "Ödeme talebi oluşturulamadı." }, { status: 500 });
  }
}
