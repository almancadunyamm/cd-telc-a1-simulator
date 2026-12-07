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

export function createSessionToken(email: string): string | null {
  const k = key();
  if (!k) return null;
  const payload = b64(JSON.stringify({ e: email.trim().toLowerCase(), exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE }));
  const sig = crypto.createHmac("sha256", k).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): string | null {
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
    return String(data.e);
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
