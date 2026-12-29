import { NextRequest, NextResponse } from "next/server";
import { getClientIp, getServiceSupabase, isDocumentSystemConfigured, normalizeUsername } from "@/lib/documents/server";
import { isAdminEmail } from "@/lib/auth/admin";
import { hashPassword } from "@/lib/auth/password";
import { SESSION_COOKIE, createSessionToken, sessionCookieOptions } from "@/lib/auth/session";
import { attachReferral } from "@/lib/ao-partner/server";
import { REF_COOKIE } from "@/lib/ao-partner/config";
import { NAME_REJECT_MESSAGE, looksLikeBotEmail, looksLikeBotName } from "@/lib/auth/signup-text";
import { checkSignupToken, createSignupToken, emailDomainExists, recordSignup, tooManySignups } from "@/lib/auth/signup-guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Kayıt formu açılınca imzalı form anahtarı verir (bot koruması).
export async function GET() {
  return NextResponse.json({ token: createSignupToken() }, { headers: { "Cache-Control": "no-store" } });
}

function reject(rule: string, reason: string, status = 400, code?: string) {
  // Kişisel veri yazılmaz; yalnızca hangi kuralın çalıştığı loglanır.
  console.warn(`[auth/register] engellendi: ${rule}`);
  return NextResponse.json({ status: "error", reason, ...(code ? { code } : {}) }, { status });
}

// Yeni öğrenci kaydı: şifre sunucuda scrypt ile özetlenip saklanır.
export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) {
    return NextResponse.json({ status: "fallback" }, { status: 503 });
  }
  try {
    const body = await req.json().catch(() => ({}));
    const name = String(body?.name || "").trim();
    const email = normalizeUsername(body?.email);
    const password = String(body?.password || "").trim();
    const isActive = body?.isActive === true;

    if (!name || !email || !password) {
      return NextResponse.json({ status: "error", reason: "Lütfen tüm alanları doldurun." }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ status: "error", reason: "Şifre en az 6 karakter olmalı." }, { status: 400 });
    }
    if (name.length > 120 || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ status: "error", reason: "Lütfen geçerli bir ad ve email girin." }, { status: 400 });
    }

    // ── Bot koruması ──
    if (String(body?.website || "").trim()) return reject("gizli-alan", "Kayıt oluşturulamadı.");
    const tokenState = checkSignupToken(body?.formToken);
    if (tokenState !== "ok") {
      return reject(`form-anahtari-${tokenState}`, "Formun süresi doldu. Lütfen tekrar deneyin.", 400, "form_token");
    }
    if (looksLikeBotName(name)) return reject("ad", NAME_REJECT_MESSAGE);
    if (looksLikeBotEmail(email)) {
      return reject("eposta", "Bu e-posta adresi kabul edilmedi. Başka bir adres yaz ya da Google ile devam et.");
    }
    const ip = getClientIp(req.headers);
    if (tooManySignups(ip)) {
      return reject("cok-kayit", "Bu bağlantıdan çok fazla kayıt yapıldı. Bir saat sonra tekrar dene ya da Google ile devam et.", 429);
    }
    if (!(await emailDomainExists(email))) {
      return reject("alan-adi", "Bu e-posta adresi geçerli görünmüyor. @ işaretinden sonrasını kontrol eder misin?");
    }

    const db = getServiceSupabase();
    const { data: existing, error: exErr } = await db.from("users").select("id").eq("email", email).limit(1);
    if (exErr) throw exErr;
    if ((existing && existing.length > 0) || (await isAdminEmail(email))) {
      return NextResponse.json({ status: "error", reason: "Bu email ile daha önce kayıt yapılmış." }, { status: 409 });
    }

    const { error: insErr } = await db.from("users").insert({
      name,
      email,
      password: hashPassword(password),
      role: "student",
      is_active: isActive,
    });
    if (insErr) throw insErr;
    recordSignup(ip);

    // Davet Et, Kazan: davet bağlantısıyla geldiyse yeni hesabı davet edene bağla (hata kaydı bozmaz)
    await attachReferral(email, req.cookies.get(REF_COOKIE)?.value, "register");

    const res = NextResponse.json({ status: "success" });
    const token = createSessionToken(email);
    if (token) res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
    return res;
  } catch (err: any) {
    console.error("[auth/register]", err?.message || err);
    return NextResponse.json({ status: "error", reason: "Kayıt oluşturulamadı." }, { status: 500 });
  }
}
