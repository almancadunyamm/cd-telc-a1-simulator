import crypto from "crypto";

// AO Partner demo sayfasının sunucu tarafı erişim koruması.
// Sitedeki admin girişi yalnızca tarayıcıda tutulduğu için sunucuda doğrulanamaz.
// Bu yüzden sunucunun zaten kullandığı yönetici şifresi (ADMIN_DOCUMENT_SECRET) istenir.
// Doğru girilince httpOnly bir çerez (şifreden türetilmiş HMAC) verilir; şifrenin kendisi saklanmaz.
// Şifre değiştirilirse eski çerezler kendiliğinden geçersiz olur.

export const PREVIEW_COOKIE = "ao_partner_preview";
export const PREVIEW_COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 gün

function secret(): string {
  return process.env.ADMIN_DOCUMENT_SECRET || "";
}

export function isPreviewConfigured(): boolean {
  return secret().length >= 8;
}

function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function checkPreviewPassword(input: unknown): boolean {
  if (!isPreviewConfigured()) return false;
  return safeEqual(String(input ?? ""), secret());
}

export function previewToken(): string {
  return crypto.createHmac("sha256", secret()).update("ao-partner-preview:v1").digest("hex");
}

export function isValidPreviewToken(token: string | undefined): boolean {
  if (!token || !isPreviewConfigured()) return false;
  return safeEqual(token, previewToken());
}

// Basit deneme sınırı (sunucu örneği başına): 15 dakikada en fazla 8 hatalı deneme.
const attempts = new Map<string, { count: number; until: number }>();
export function tooManyAttempts(key: string): boolean {
  const a = attempts.get(key);
  return Boolean(a && a.count >= 8 && a.until > Date.now());
}
export function recordFailure(key: string) {
  const now = Date.now();
  const a = attempts.get(key);
  if (!a || a.until < now) attempts.set(key, { count: 1, until: now + 15 * 60 * 1000 });
  else a.count += 1;
}
export function clearFailures(key: string) {
  attempts.delete(key);
}
