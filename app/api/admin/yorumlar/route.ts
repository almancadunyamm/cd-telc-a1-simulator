import { NextRequest, NextResponse } from "next/server";
import { ADMIN_LOGIN_REQUIRED, requireAdmin } from "@/lib/auth/admin";
import { getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bad = (reason: string, status = 400) => NextResponse.json({ status: "error", reason }, { status });

// Yorum onayı. Yorumun metni ve yıldızı buradan değiştirilemez; yalnızca yayınlanır, reddedilir veya silinir.
export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return bad("Sistem şu an kullanılamıyor.", 503);
  try {
    if (!(await requireAdmin(req))) return bad(ADMIN_LOGIN_REQUIRED, 401);
    const b = await req.json().catch(() => ({}));
    const db = getServiceSupabase();
    if (b?.action === "list") {
      const { data, error } = await db.from("reviews").select("*").order("created_at", { ascending: false }).limit(1000);
      if (error) throw error;
      return NextResponse.json({ status: "success", reviews: data || [] });
    }
    if (b?.action === "pending-count") {
      const { count, error } = await db.from("reviews").select("id", { count: "exact", head: true }).eq("status", "pending");
      if (error) throw error;
      return NextResponse.json({ status: "success", count: count ?? 0 });
    }
    const id = String(b?.id || "");
    if (!/^[0-9a-f-]{36}$/i.test(id)) return bad("Yorum bulunamadı.");
    if (b?.action === "decide" && ["approved", "rejected", "pending"].includes(b?.decision)) {
      const { error } = await db.from("reviews").update({ status: b.decision, decided_at: new Date().toISOString() }).eq("id", id);
      if (error) throw error;
      return NextResponse.json({ status: "success" });
    }
    if (b?.action === "delete") {
      const { error } = await db.from("reviews").delete().eq("id", id);
      if (error) throw error;
      return NextResponse.json({ status: "success" });
    }
    return bad("Bilinmeyen işlem.");
  } catch (err: any) {
    console.error("[admin/yorumlar]", err?.message || err);
    return bad("İşlem yapılamadı.", 500);
  }
}
