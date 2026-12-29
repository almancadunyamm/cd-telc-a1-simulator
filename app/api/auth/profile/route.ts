import { NextRequest, NextResponse } from "next/server";
import { isAdminEmail } from "@/lib/auth/admin";
import { hashPassword } from "@/lib/auth/password";
import { SESSION_COOKIE, createSessionToken, sessionCookieOptions, verifySessionToken } from "@/lib/auth/session";
import { getServiceSupabase, isDocumentSystemConfigured, normalizeUsername } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bad = (reason: string, status = 400) => NextResponse.json({ status: "error", reason }, { status });

// Öğrencinin kendi profilini güncellemesi. Hangi hesabın değişeceğini imzalı oturum çerezi belirler.
export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return bad("Sistem şu an kullanılamıyor.", 503);
  try {
    const sessionEmail = verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
    const body = await req.json().catch(() => ({}));
    if (!sessionEmail || sessionEmail !== normalizeUsername(body?.currentEmail)) {
      return bad("Oturumun doğrulanamadı. Çıkış yapıp yeniden giriş yap.", 401);
    }
    const email = normalizeUsername(body?.email);
    const name = String(body?.name || "").trim();
    const password = String(body?.password || "").trim();
    if (!name || name.length > 120 || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return bad("Lütfen geçerli bir ad ve e-posta gir.");
    }
    if (password && password.length < 6) return bad("Şifre en az 6 karakter olmalı.");

    const db = getServiceSupabase();
    if (email !== sessionEmail) {
      const { data: taken, error } = await db.from("users").select("id").eq("email", email).limit(1);
      if (error) throw error;
      if ((taken && taken.length > 0) || (await isAdminEmail(email))) return bad("Bu e-posta başka bir hesapta kullanılıyor.", 409);
    }

    const { data: updated, error: upErr } = await db
      .from("users")
      .update({ name, email, ...(password ? { password: hashPassword(password) } : {}) })
      .eq("email", sessionEmail)
      .eq("role", "student") // öğretmen hesapları yönetici panelinden düzenlenir
      .select("id");
    if (upErr) throw upErr;
    if (!updated || updated.length === 0) return bad("Hesap bulunamadı.", 404);

    if (email !== sessionEmail) {
      const moves: [table: string, column: string][] = [
        ["orders", "username"],
        ["student_class_access", "username"],
        ["mastery_progress", "student_key"],
        ["word_progress", "user_email"],
        ["word_leaderboard", "user_email"],
        ["fino_progress", "username"],
        ["speaking_progress", "username"],
        ["speaking_progress", "partner_email"],
        ["speaking_requests", "user_email"],
      ];
      for (const [table, column] of moves) {
        const { error } = await db.from(table).update({ [column]: email }).eq(column, sessionEmail);
        if (error) console.error(`[auth/profile] ${table}.${column}`, error.message);
      }
    }

    // Ustalık tablosundaki görünen ad
    const { error: nameError } = await db.from("mastery_progress").update({ username: name }).eq("student_key", email);
    if (nameError) console.error("[auth/profile] mastery_progress.username", nameError.message);

    const res = NextResponse.json({ status: "success" });
    const token = createSessionToken(email);
    if (token) res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
    return res;
  } catch (err: any) {
    console.error("[auth/profile]", err?.message || err);
    return bad("Profil güncellenemedi.", 500);
  }
}
