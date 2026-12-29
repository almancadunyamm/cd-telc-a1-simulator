import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Herkese açık, kişisel bilgi içermeyen tablolar doğrudan Supabase'den okunur. Geri kalan her şey
// sitenin kendi sunucusundan (/api/db/<tablo>) geçer; orada oturum çerezi doğrulanır ve kişi yalnızca
// kendi kayıtlarını görür / değiştirir (kurallar: lib/db-gateway/rules.ts).
const PUBLIC_TABLES = new Set(["announcements", "shopier_links", "level_test_questions", "level_test_passages"]);
// Bu sayfalar üyelik gerektirmez; istekler ziyaretçi olarak yapılır.
const VISITOR_PATHS = ["/deneme-dersi", "/almanca-seviye-tespit-sinavi"];

/** Sunucuya "tarayıcıda kim giriş yapmış görünüyor" bilgisi gider; çerezle uyuşmazsa istek reddedilir. */
function claimedUser(): string {
  if (VISITOR_PATHS.some((p) => window.location.pathname.startsWith(p))) return "";
  try {
    const user = JSON.parse(localStorage.getItem("mock_logged_user") || "null");
    if (!user) return "";
    return user.role === "admin" ? "admin" : String(user.username || "").trim().toLowerCase();
  } catch {
    return "";
  }
}

async function gatewayFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  const match = url.startsWith(`${supabaseUrl}/rest/v1/`)
    ? url.slice(`${supabaseUrl}/rest/v1/`.length).match(/^([a-z0-9_]+)(\?.*)?$/)
    : null;
  if (!match || PUBLIC_TABLES.has(match[1])) return fetch(input, init);

  const headers = new Headers(init?.headers);
  headers.delete("apikey");
  headers.delete("authorization");
  const user = claimedUser();
  if (user) headers.set("x-ao-user", encodeURIComponent(user));
  const res = await fetch(`/api/db/${match[1]}${match[2] || ""}`, { ...init, headers, credentials: "same-origin" });

  // Oturum süresi dolmuş ya da başka bir hesaba ait: boş panel göstermek yerine yeniden giriş istenir.
  if (res.status === 401 && user) {
    try {
      localStorage.removeItem("mock_logged_user");
    } catch {}
    if (!window.location.pathname.startsWith("/login")) window.location.replace("/login?oturum=doldu");
  }
  return res;
}

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey,
  typeof window === "undefined" ? undefined : { global: { fetch: gatewayFetch } }
);
