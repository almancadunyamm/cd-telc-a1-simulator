import crypto from "crypto";
import { resolve4, resolveMx } from "dns/promises";

// Kayıt formunun sunucu tarafı bot koruması. Yalnızca sunucuda kullanılır.

// ── İmzalı form anahtarı: formu açmadan doğrudan API'ye istek atan botları durdurur ──
export const SIGNUP_MIN_MS = 3_000;
const SIGNUP_MAX_MS = 2 * 60 * 60 * 1000;

function sign(value: string): string | null {
  const base = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (base.length < 20) return null;
  return crypto.createHmac("sha256", base).update(`ao-signup:v1:${value}`).digest("base64url");
}

export function createSignupToken(now = Date.now()): string | null {
  const value = `${now}.${crypto.randomBytes(9).toString("base64url")}`;
  const sig = sign(value);
  return sig ? `${value}.${sig}` : null;
}

export function checkSignupToken(token: unknown, now = Date.now()): "ok" | "invalid" | "early" | "expired" {
  const parts = String(token || "").split(".");
  if (parts.length !== 3) return "invalid";
  const expected = sign(`${parts[0]}.${parts[1]}`);
  if (!expected) return "invalid";
  const a = Buffer.from(parts[2]);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return "invalid";
  const age = now - Number(parts[0]);
  if (age < SIGNUP_MIN_MS) return "early";
  return age > SIGNUP_MAX_MS ? "expired" : "ok";
}

// ── Aynı bağlantıdan açılan hesap sayısı (sunucu örneği başına, en iyi çaba) ──
// Mobil operatörlerde ve sınıflarda birçok kişi aynı IP'yi paylaşır; sınır bu yüzden geniş.
const MAX_PER_HOUR = 10;
const signups = new Map<string, number[]>();

export function tooManySignups(ip: string, max = MAX_PER_HOUR, now = Date.now()): boolean {
  const recent = (signups.get(ip) || []).filter((t) => now - t < 3_600_000);
  if (recent.length) signups.set(ip, recent);
  else signups.delete(ip);
  return recent.length >= max;
}

export function recordSignup(ip: string, now = Date.now()) {
  if (signups.size > 5_000) signups.clear();
  signups.set(ip, [...(signups.get(ip) || []), now]);
}

// ── E-posta alan adı gerçekten var mı? ("gmaik.con" gibi yazım hatalarını da yakalar) ──
// Yalnızca DNS "böyle bir kayıt yok" derse reddedilir; zaman aşımı ve ağ hatasında kayıt engellenmez.
// "Yok" yanıtına ancak DNS'in çalıştığı bilinen bir alan adıyla doğrulanırsa güvenilir; DNS arızası kaydı kilitlemez.
const KNOWN_DOMAINS = new Set([
  "gmail.com", "googlemail.com", "hotmail.com", "hotmail.de", "outlook.com", "outlook.de", "live.com", "live.de",
  "windowslive.com", "icloud.com", "me.com", "yahoo.com", "yahoo.de", "gmx.de", "gmx.net", "web.de", "t-online.de",
  "yandex.com", "mynet.com", "almancaokulum.com", "privaterelay.appleid.com",
]);

export async function emailDomainExists(email: string): Promise<boolean> {
  const domain = email.split("@")[1] || "";
  if (KNOWN_DOMAINS.has(domain)) return true;
  const missing = (e: any) => e?.code === "ENOTFOUND" || e?.code === "ENODATA";
  const lookup = async () => {
    try {
      const mx = await resolveMx(domain);
      return mx.some((r) => r.exchange && r.exchange !== ".");
    } catch (e) {
      if (!missing(e)) return true;
    }
    try {
      return (await resolve4(domain)).length > 0;
    } catch (e) {
      if (!missing(e)) return true;
    }
    try {
      return (await resolveMx("gmail.com")).length === 0; // DNS çalışıyor → alan adı gerçekten yok
    } catch {
      return true;
    }
  };
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<boolean>((done) => {
    timer = setTimeout(() => done(true), 2_500);
  });
  try {
    return await Promise.race([lookup(), timeout]);
  } finally {
    clearTimeout(timer);
  }
}
