import { NextRequest, NextResponse } from "next/server";
import { ADMIN_LOGIN_REQUIRED, isAdminEmail, requireAdmin } from "@/lib/auth/admin";
import { hashPassword, isHashed, verifyPassword } from "@/lib/auth/password";
import { getServiceSupabase, isDocumentSystemConfigured, normalizeUsername } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PUBLIC_COLUMNS = "id, name, email, role, is_active, created_at, teacher_type, whatsapp";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const bad = (reason: string, status = 400) => NextResponse.json({ status: "error", reason }, { status });

// Yönetici panelinin users tablosuna yazdığı tek yer. Tarayıcı anahtarı bu tabloya yazamaz.
export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return bad("Sistem şu an kullanılamıyor.", 503);
  try {
    if (!(await requireAdmin(req))) return bad(ADMIN_LOGIN_REQUIRED, 401);
    const body = await req.json().catch(() => ({}));
    const db = getServiceSupabase();
    const email = normalizeUsername(body?.email);
    const name = String(body?.name || "").trim().slice(0, 120);

    if (body?.action === "activate") {
      if (!email) return bad("E-posta eksik.");
      const { error } = await db.from("users").update({ is_active: true }).eq("email", email);
      if (error) throw error;
      return NextResponse.json({ status: "success" });
    }

    // Düz yazı şifreleri özete çevirir (küçük gruplar hâlinde). Kimsenin şifresi değişmez;
    // özet kaydedilmeden önce eski şifreyle doğrulanır. Yanıtta yalnızca sayı döner.
    if (body?.action === "hash-passwords") {
      const { data: rows, error } = await db.from("users").select("id, password").not("password", "like", "scrypt$%").limit(40);
      if (error) throw error;
      let converted = 0;
      for (const row of rows || []) {
        const plain = String(row.password || "").trim();
        if (!plain || isHashed(row.password)) continue;
        const hash = hashPassword(plain);
        if (!verifyPassword(plain, hash)) continue;
        const { data: done, error: upErr } = await db
          .from("users")
          .update({ password: hash })
          .eq("id", row.id)
          .not("password", "like", "scrypt$%")
          .select("id");
        if (upErr) throw upErr;
        converted += done?.length || 0;
      }
      const { count, error: countError } = await db
        .from("users")
        .select("id", { count: "exact", head: true })
        .not("password", "like", "scrypt$%");
      if (countError) throw countError;
      return NextResponse.json({ status: "success", converted, remaining: count });
    }

    if (!name || !EMAIL.test(email) || email.length > 200) return bad("Ad soyad ve geçerli bir e-posta zorunlu.");
    if (await isAdminEmail(email)) return bad("Bu e-posta yönetici hesabına ait.", 409);
    const { data: existing, error: findError } = await db.from("users").select("id, role").eq("email", email).limit(1).maybeSingle();
    if (findError) throw findError;

    if (body?.action === "save-teacher") {
      const id = String(body?.id || "");
      const password = String(body?.password || "").trim();
      if ((!id || password) && password.length < 6) return bad("Şifre en az 6 karakter olmalı.");
      if (existing && String(existing.id) !== id) return bad("Bu e-posta zaten kayıtlı.", 409);
      const fields = {
        name,
        email,
        teacher_type: body?.teacherType === "expertTeacher" ? "expertTeacher" : "teacher",
        whatsapp: String(body?.whatsapp || "").trim().slice(0, 40),
        ...(password ? { password: hashPassword(password) } : {}),
      };
      const query = id
        ? db.from("users").update(fields).eq("id", id).eq("role", "teacher")
        : db.from("users").insert({ ...fields, role: "teacher", is_active: true });
      const { data, error } = await query.select(PUBLIC_COLUMNS).maybeSingle();
      if (error) throw error;
      if (!data) return bad("Öğretmen bulunamadı.", 404);
      return NextResponse.json({ status: "success", user: data });
    }

    return bad("Geçersiz işlem.");
  } catch (err: any) {
    console.error("[admin/users]", err?.message || err);
    return bad("İşlem yapılamadı.", 500);
  }
}
