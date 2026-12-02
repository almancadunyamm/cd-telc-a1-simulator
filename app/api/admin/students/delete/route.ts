import { NextRequest, NextResponse } from "next/server";
import {
  checkAdminSecret,
  getClientIp,
  getServiceSupabase,
  isDocumentSystemConfigured,
  normalizeUsername,
} from "@/lib/documents/server";
import { recordFailedAttempt, tooManyAttempts, clearAttempts } from "@/lib/documents/render";

export const runtime = "nodejs";

// Admin panelinden öğrenci hesabını kalıcı olarak siler.
// users tablosunda tarayıcı anahtarıyla silme RLS tarafından engellendiği için
// işlem sunucuda service_role anahtarıyla yapılır. Admin girişi tarayıcıda
// tutulduğundan her istekte ADMIN_DOCUMENT_SECRET ayrıca doğrulanır.
export async function POST(req: NextRequest) {
  try {
    if (!isDocumentSystemConfigured()) {
      return NextResponse.json(
        { status: "error", reason: "Sunucuda SUPABASE_SERVICE_ROLE_KEY tanımlı değil." },
        { status: 503 }
      );
    }
    if (!process.env.ADMIN_DOCUMENT_SECRET || process.env.ADMIN_DOCUMENT_SECRET.length < 8) {
      return NextResponse.json(
        { status: "error", reason: "Vercel'de ADMIN_DOCUMENT_SECRET (en az 8 karakter) tanımlı değil." },
        { status: 503 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const key = `${getClientIp(req.headers)}|admin`;
    if (tooManyAttempts(key)) {
      return NextResponse.json(
        { status: "error", reason: "Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin." },
        { status: 429 }
      );
    }
    if (!checkAdminSecret(body?.adminSecret)) {
      recordFailedAttempt(key);
      return NextResponse.json({ status: "error", reason: "Admin şifresi hatalı." }, { status: 401 });
    }
    clearAttempts(key);

    const id = String(body?.id || "").trim();
    if (!id) {
      return NextResponse.json({ status: "error", reason: "Öğrenci ID eksik." }, { status: 400 });
    }

    const db = getServiceSupabase();
    const { data: user, error: findError } = await db
      .from("users")
      .select("id, email, role")
      .eq("id", id)
      .maybeSingle();
    if (findError) throw findError;
    if (!user) {
      return NextResponse.json({ status: "error", reason: "Öğrenci bulunamadı." }, { status: 404 });
    }
    // Yalnızca öğrenci hesapları silinebilir (admin/öğretmen hesapları korunur).
    if (user.role !== "student") {
      return NextResponse.json(
        { status: "error", reason: "Bu hesap öğrenci hesabı değil, silinemez." },
        { status: 403 }
      );
    }

    const email = normalizeUsername(user.email);
    if (email) {
      const { error: orderError } = await db.from("orders").delete().eq("username", email);
      if (orderError) throw orderError;
      const { error: accessError } = await db.from("student_class_access").delete().eq("username", email);
      if (accessError) throw accessError;
    }

    const { error: deleteError } = await db.from("users").delete().eq("id", id);
    if (deleteError) throw deleteError;

    return NextResponse.json({ status: "success" });
  } catch (err: any) {
    console.error("[admin/students/delete]", err);
    return NextResponse.json(
      { status: "error", reason: err?.message || "Silme sırasında hata oluştu." },
      { status: 500 }
    );
  }
}
