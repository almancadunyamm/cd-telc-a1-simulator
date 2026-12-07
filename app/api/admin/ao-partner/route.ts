import { NextRequest, NextResponse } from "next/server";
import { checkAdminSecret, getClientIp, isDocumentSystemConfigured } from "@/lib/documents/server";
import { adminCancelCommission, adminMarkPaid, adminOverview, adminReject } from "@/lib/ao-partner/server";
import { clearFailures, recordFailure, tooManyAttempts } from "@/lib/ao-partner/preview-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Davet Et, Kazan – yönetici işlemleri. Her istekte sunucuda yönetici belge şifresi (ADMIN_DOCUMENT_SECRET) kontrol edilir.
export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return NextResponse.json({ status: "error", reason: "Sistem yapılandırılmamış." }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  const key = `${getClientIp(req.headers)}|ao-admin`;
  if (tooManyAttempts(key)) return NextResponse.json({ status: "error", reason: "Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin." }, { status: 429 });
  if (!checkAdminSecret(body?.adminSecret)) {
    recordFailure(key);
    return NextResponse.json({ status: "error", reason: "Yönetici şifresi hatalı." }, { status: 401 });
  }
  clearFailures(key);
  try {
    const action = String(body?.action || "list");
    if (action === "list") return NextResponse.json({ status: "success", ...(await adminOverview()) });
    let r: { ok: boolean; reason?: string };
    if (action === "markPaid") r = await adminMarkPaid(String(body?.id), String(body?.reference || ""));
    else if (action === "reject") r = await adminReject(String(body?.id), String(body?.note || ""));
    else if (action === "cancelCommission") r = await adminCancelCommission(String(body?.id), String(body?.reason || ""));
    else return NextResponse.json({ status: "error", reason: "Geçersiz işlem." }, { status: 400 });
    if (!r.ok) return NextResponse.json({ status: "error", reason: r.reason }, { status: 400 });
    return NextResponse.json({ status: "success" });
  } catch (err: any) {
    console.error("[api/admin/ao-partner]", err?.message || err);
    return NextResponse.json({ status: "error", reason: "İşlem yapılamadı." }, { status: 500 });
  }
}
