import { NextRequest, NextResponse } from "next/server";
import { getClientIp, getServiceSupabase, isDocumentSystemConfigured, normalizeUsername } from "@/lib/documents/server";
import { clearLoginAttempts, hashPassword, recordFailedLogin, tooManyLoginAttempts, verifyPassword } from "@/lib/auth/password";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Yönetici şifresi değiştirme. Mevcut şifre sunucuda doğrulanmadan değişiklik yapılmaz.
export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return NextResponse.json({ status: "error", reason: "Sistem şu an kullanılamıyor." }, { status: 503 });
  try {
    const body = await req.json().catch(() => ({}));
    const email = normalizeUsername(body?.email);
    const current = String(body?.currentPassword || "");
    const next = String(body?.newPassword || "");
    if (!email || !current || !next) return NextResponse.json({ status: "error", reason: "Tüm alanları doldurun." }, { status: 400 });

    const key = `${getClientIp(req.headers)}|admin-pw|${email}`;
    if (tooManyLoginAttempts(key)) {
      return NextResponse.json({ status: "error", reason: "Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin." }, { status: 429 });
    }

    if (next.length < 10) return NextResponse.json({ status: "error", reason: "Yeni şifre en az 10 karakter olmalı." }, { status: 400 });
    if (!/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(next) || !/\d/.test(next)) {
      return NextResponse.json({ status: "error", reason: "Yeni şifre en az bir harf ve bir rakam içermeli." }, { status: 400 });
    }
    if (next === current) return NextResponse.json({ status: "error", reason: "Yeni şifre eskisiyle aynı olamaz." }, { status: 400 });
    if (/^(.)\1+$/.test(next) || ["1234567890", "123456789a", "almancadunyam1"].includes(next.toLowerCase())) {
      return NextResponse.json({ status: "error", reason: "Daha güçlü bir şifre seçin." }, { status: 400 });
    }

    const db = getServiceSupabase();
    const { data: admin, error } = await db.from("admin_accounts").select("email, password").eq("email", email).maybeSingle();
    if (error) throw error;
    if (!admin || !verifyPassword(current, admin.password)) {
      recordFailedLogin(key);
      return NextResponse.json({ status: "error", reason: "Mevcut şifre hatalı." }, { status: 401 });
    }
    clearLoginAttempts(key);

    const { error: upErr } = await db
      .from("admin_accounts")
      .update({ password: hashPassword(next), must_change: false, updated_at: new Date().toISOString() })
      .eq("email", email);
    if (upErr) throw upErr;
    return NextResponse.json({ status: "success" });
  } catch (err: any) {
    console.error("[auth/admin-password]", err?.message || err);
    return NextResponse.json({ status: "error", reason: "Şifre değiştirilemedi." }, { status: 500 });
  }
}
