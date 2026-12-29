import crypto from "crypto";

// Sunucunun doğrulayabildiği oturum çerezi. Sitedeki giriş bilgisi tarayıcıda (localStorage)
// tutulduğundan sunucu kimliği bilemiyordu; kazanç paneli gibi kişisel veri gösteren yerler bu çereze bakar.
// Mevcut giriş akışı değişmedi: giriş/kayıt başarılı olunca ek olarak bu çerez de verilir.
// İmza anahtarı, Vercel'de zaten tanımlı olan SUPABASE_SERVICE_ROLE_KEY'den türetilir (yeni ortam değişkeni gerekmez).

export const SESSION_COOKIE = "ao_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 gün

function key(): Buffer | null {
  const base = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (base.length < 20) return null;
  return crypto.createHmac("sha256", base).update("ao-session:v1").digest();
}

const b64 = (s: string) => Buffer.from(s).toString("base64url");

export function createSessionToken(email: string, admin = false): string | null {
  const k = key();
  if (!k) return null;
  const payload = b64(JSON.stringify({ e: email.trim().toLowerCase(), exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE, ...(admin ? { a: 1 } : {}) }));
  const sig = crypto.createHmac("sha256", k).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): string | null {
  return readSessionToken(token)?.email ?? null;
}

/** Yalnızca yönetici girişinde verilen oturumlar için e-posta döner. */
export function verifyAdminSessionToken(token: string | undefined | null): string | null {
  const session = readSessionToken(token);
  return session?.admin ? session.email : null;
}

/** Bir günden eski geçerli oturum için aynı kişiye yeni çerez değeri; yenileme gerekmiyorsa null. */
export function renewSessionToken(token: string | undefined | null): string | null {
  const session = readSessionToken(token);
  if (!session || session.exp - Date.now() / 1000 > SESSION_MAX_AGE - 86_400) return null;
  return createSessionToken(session.email, session.admin);
}

export function readSessionToken(token: string | undefined | null): { email: string; admin: boolean; exp: number } | null {
  const k = key();
  if (!k || !token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = crypto.createHmac("sha256", k).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (!data?.e || typeof data.exp !== "number" || data.exp * 1000 < Date.now()) return null;
    return { email: String(data.e), admin: data.a === 1, exp: data.exp };
  } catch {
    return null;
  }
}

export const sessionCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSION_MAX_AGE,
});
