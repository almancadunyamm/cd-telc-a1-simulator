import type { NextRequest } from "next/server";
import { SESSION_COOKIE, verifyAdminSessionToken } from "@/lib/auth/session";
import { getServiceSupabase } from "@/lib/documents/server";

export const ADMIN_LOGIN_REQUIRED = "Yönetici oturumu doğrulanamadı. Çıkış yapıp yeniden giriş yap.";

// Yönetici isteği mi? Yalnızca yönetici girişinde verilen imzalı çerez kabul edilir ve hesap
// hâlâ admin_accounts tablosunda olmalıdır (tarayıcıdaki "role: admin" bilgisine güvenilmez).
export async function requireAdmin(req: NextRequest): Promise<string | null> {
  const email = verifyAdminSessionToken(req.cookies.get(SESSION_COOKIE)?.value);
  if (!email) return null;
  const { data, error } = await getServiceSupabase().from("admin_accounts").select("email").eq("email", email).maybeSingle();
  if (error) throw error;
  return data ? email : null;
}

export async function isAdminEmail(email: string): Promise<boolean> {
  const { data, error } = await getServiceSupabase().from("admin_accounts").select("email").eq("email", email).maybeSingle();
  if (error) throw error;
  return !!data;
}
