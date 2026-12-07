import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";
import { hashPassword } from "@/lib/auth/password";
import { GOOGLE_CLIENT_ID } from "@/lib/auth/google-config";
import { SESSION_COOKIE, createSessionToken, sessionCookieOptions } from "@/lib/auth/session";
import { attachReferral } from "@/lib/ao-partner/server";
import { REF_COOKIE } from "@/lib/ao-partner/config";

function withSession(res: NextResponse, email: string) {
  const token = createSessionToken(email);
  if (token) res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return res;
}

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// "Google ile devam et": tarayıcıdan gelen Google kimlik belgesi (ID token) Google'a doğrulatılır.
// E-posta kayıtlıysa giriş yapılır, değilse öğrenci hesabı oluşturulur.
// Yalnızca öğrenci hesapları içindir; öğretmen / yönetici e-postaları şifreyle giriş yapar.
const STAFF_EMAILS = new Set(["admin@test.com", "almancadunyamm@gmail.com"]);

export async function POST(req: NextRequest) {
  const clientId = GOOGLE_CLIENT_ID;
  if (!clientId || !isDocumentSystemConfigured()) {
    return NextResponse.json({ status: "error", reason: "Google ile giriş şu an kullanılamıyor." }, { status: 503 });
  }
  try {
    const body = await req.json().catch(() => ({}));
    const credential = String(body?.credential || "");
    const activate = body?.activate === true; // ücretsiz başlangıç kaydı: hesap hemen aktif
    const loginOnly = body?.loginOnly === true; // giriş sayfası: hesap yoksa oluşturma
    if (!credential || credential.length > 4096) {
      return NextResponse.json({ status: "error", reason: "Google bilgisi alınamadı." }, { status: 400 });
    }

    // Google'ın resmî doğrulama uç noktası imzayı ve süreyi kontrol eder.
    const res = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`, { cache: "no-store" });
    if (!res.ok) {
      return NextResponse.json({ status: "error", reason: "Google doğrulaması başarısız." }, { status: 401 });
    }
    const info = await res.json();
    const issOk = info.iss === "accounts.google.com" || info.iss === "https://accounts.google.com";
    const notExpired = Number(info.exp) * 1000 > Date.now();
    if (info.aud !== clientId || !issOk || !notExpired || String(info.email_verified) !== "true" || !info.email) {
      return NextResponse.json({ status: "error", reason: "Google doğrulaması başarısız." }, { status: 401 });
    }

    const email = String(info.email).trim().toLowerCase();
    const name = String(info.name || info.given_name || email.split("@")[0]).trim().slice(0, 120);
    if (STAFF_EMAILS.has(email)) {
      return NextResponse.json({ status: "error", reason: "Bu hesap için e-posta ve şifreyle giriş yapın." }, { status: 403 });
    }

    const db = getServiceSupabase();
    const { data: user, error } = await db.from("users").select("id, email, name, role").eq("email", email).limit(1).maybeSingle();
    if (error) throw error;

    if (user) {
      if (user.role && user.role !== "student") {
        return NextResponse.json({ status: "error", reason: "Bu hesap için e-posta ve şifreyle giriş yapın." }, { status: 403 });
      }
      return withSession(NextResponse.json({ status: "success", created: false, user: { email: user.email, name: user.name || name, role: "student" } }), user.email);
    }

    if (loginOnly) {
      return NextResponse.json({ status: "notfound", email }, { status: 404 });
    }

    // Yeni hesap: rastgele şifre (özetli) atanır; öğrenci isterse daha sonra şifre belirleyebilir.
    const { error: insErr } = await db.from("users").insert({
      name,
      email,
      password: hashPassword(crypto.randomBytes(24).toString("base64")),
      role: "student",
      is_active: activate,
    });
    if (insErr) throw insErr;
    await attachReferral(email, req.cookies.get(REF_COOKIE)?.value, "google");
    return withSession(NextResponse.json({ status: "success", created: true, user: { email, name, role: "student" } }), email);
  } catch (err: any) {
    console.error("[auth/google]", err?.message || err);
    return NextResponse.json({ status: "error", reason: "Google ile giriş yapılamadı." }, { status: 500 });
  }
}
