// Bot kayıtlarını ayıklayan metin kuralları (tarayıcı ve sunucu ortak kullanır).
// Gerçek öğrencileri engellememek için bilinçli olarak gevşek: "Ozlem2", "Mustafasefacayli",
// "mhmtclk61@…" geçer; "KqRzWvLpTn", "xkqzjvbn", "a.b.c.d.e@gmail.com" geçmez.

export const NAME_REJECT_MESSAGE =
  "Lütfen gerçek adını ve soyadını yaz (rakam ya da rastgele harf olmadan).";

const LATIN = /^[a-zçğıöşüßæøœ]+$/i;

export function looksLikeBotName(raw: string): boolean {
  const name = String(raw || "").normalize("NFC").trim();
  if (name.replace(/[^\p{L}]/gu, "").length < 2) return true;
  if ((name.match(/\d/g) || []).length >= 3) return true;
  if (/https?:|www\.|[<>{}@\\/]|\.(com|net|ru|xyz|top)\b/i.test(name)) return true;

  return name.split(/[\s.'’\-]+/).some((token) => {
    if (token.length > 25) return true;
    // Kelime içinde küçükten büyüğe tekrar tekrar geçiş: "qXwRtZ"
    if ((token.match(/\p{Ll}(?=\p{Lu})/gu) || []).length >= 2) return true;
    // Ünlü/ünsüz kuralı yalnızca Latin harfli adlara uygulanır (Arapça, Kiril vb. etkilenmez).
    // Aksanlar (â, é, İ) önce sadeleştirilir.
    const plain = token.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
    if (!LATIN.test(plain)) return false;
    if (/[^aeıiouyæøœ]{7,}/.test(plain)) return true;
    const vowels = (plain.match(/[aeıiouyæøœ]/g) || []).length;
    return plain.length >= 8 && vowels / plain.length < 0.2;
  });
}

export function looksLikeBotEmail(raw: string): boolean {
  const [local = "", domain = ""] = String(raw || "").toLowerCase().split("@");
  if (domain === "privaterelay.appleid.com") return false; // Apple "E-postamı Gizle"
  if (local.length > 40) return true;
  // Gmail noktaları yok sayar; botlar aynı adresi "a.b.c.d.e" diye çoğaltır.
  if ((domain === "gmail.com" || domain === "googlemail.com") && (local.match(/\./g) || []).length >= 4) return true;
  if (/[bcdfghjklmnpqrstvwxz]{10,}/.test(local)) return true;
  return (local.match(/[a-z](?=\d)|\d(?=[a-z])/g) || []).length >= 6;
}
