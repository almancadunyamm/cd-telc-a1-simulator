import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";
import { getLevelsFromProductSlug } from "@/lib/billing/levels";
import { getPricedProduct } from "@/lib/billing/pricing";
import { getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FREE_SLUGS = ["a1-starter", "a2-starter", "b1-starter"];
const LEGACY_SLUGS = ["live-full"]; // eski ödeme sayfaları
const bad = (reason: string, status = 400) => NextResponse.json({ status: "error", reason }, { status });

// Öğrencinin kendi adına sipariş açması. Kimin adına açılacağını oturum çerezi, durumu ürün belirler:
// yalnızca ücretsiz Başlangıç "tamamlandı" olur; ücretli her şey ödeme/onay bekler.
export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return bad("Sistem şu an kullanılamıyor.", 503);
  try {
    const username = verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
    if (!username) return bad("Oturumun doğrulanamadı. Çıkış yapıp yeniden giriş yap.", 401);
    const body = await req.json().catch(() => ({}));
    const slug = String(body?.slug || "").trim().toLowerCase();
    const free = FREE_SLUGS.includes(slug);
    if (!free && !getPricedProduct(slug) && !LEGACY_SLUGS.includes(slug)) return bad("Tanımsız ürün.");

    const db = getServiceSupabase();
    const { data: user, error: userError } = await db.from("users").select("id").eq("email", username).maybeSingle();
    if (userError) throw userError;
    if (!user) return bad("Hesap bulunamadı.", 404);

    // Süren Başlangıç (3 ay) ya da aynı bekleyen sipariş varsa yenisi açılmaz.
    let query = db.from("orders").select("id").eq("username", username).eq("product_slug", slug);
    if (free) {
      const since = new Date();
      since.setMonth(since.getMonth() - 3);
      query = query.in("status", ["completed", "active"]).gt("created_at", since.toISOString());
    } else {
      query = query.eq("status", "pending_payment").is("merchant_oid", null).is("cancelled_at", null).is("trash_at", null);
    }
    const { data: existing, error: findError } = await query.limit(1);
    if (findError) throw findError;
    if (existing && existing.length > 0) return NextResponse.json({ status: "success", created: false });

    const { error } = await db.from("orders").insert({
      username,
      product_slug: slug,
      level: getLevelsFromProductSlug(slug)[0] || "A1",
      status: free ? "completed" : "pending_payment",
      is_activated: free,
    });
    if (error) throw error;
    return NextResponse.json({ status: "success", created: true });
  } catch (err: any) {
    console.error("[api/orders]", err?.message || err);
    return bad("Sipariş oluşturulamadı.", 500);
  }
}
