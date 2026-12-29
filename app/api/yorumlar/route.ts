import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";
import { recordSignup, tooManySignups } from "@/lib/auth/signup-guard";
import { NAME_REJECT_MESSAGE, looksLikeBotName } from "@/lib/auth/signup-text";
import { getClientIp, getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bad = (reason: string, status = 400) => NextResponse.json({ status: "error", reason }, { status });
const LEVELS = ["A1", "A2", "B1"];

// Sitede soyadın yalnızca baş harfi görünür: "Ayşe Yılmaz" → "Ayşe Y."
function publicName(name: string) {
  const parts = name.trim().split(/\s+/);
  return parts.length > 1 ? `${parts.slice(0, -1).join(" ")} ${parts[parts.length - 1][0].toLocaleUpperCase("tr")}.` : parts[0];
}

/** Yayındaki (yönetici onaylı) yorumlar ve bunların gerçek ortalaması. */
export async function GET() {
  const empty = { status: "success", reviews: [], count: 0, average: null };
  if (!isDocumentSystemConfigured()) return NextResponse.json(empty);
  try {
    const { data, error } = await getServiceSupabase()
      .from("reviews")
      .select("id, created_at, name, level, rating, body, is_student")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) throw error;
    const rows = data || [];
    return NextResponse.json({
      status: "success",
      reviews: rows.map((r: any) => ({
        id: r.id,
        date: String(r.created_at).slice(0, 10),
        name: publicName(r.name),
        level: r.level,
        rating: r.rating,
        body: r.body,
        isStudent: r.is_student,
      })),
      count: rows.length,
      average: rows.length ? Math.round((rows.reduce((s: number, r: any) => s + r.rating, 0) / rows.length) * 10) / 10 : null,
    });
  } catch (err: any) {
    console.error("[yorumlar GET]", err?.message || err);
    return NextResponse.json(empty);
  }
}

/** Yeni yorum: herkes yazabilir, onaylanana kadar yayınlanmaz. */
export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return bad("Sistem şu an kullanılamıyor.", 503);
  try {
    const b = await req.json().catch(() => ({}));
    if (String(b?.website || "").trim()) return bad("Yorum gönderilemedi.");
    const name = String(b?.name || "").trim().replace(/\s+/g, " ").slice(0, 60);
    const body = String(b?.body || "").trim().slice(0, 800);
    const rating = Number(b?.rating);
    const level = LEVELS.includes(String(b?.level)) ? String(b.level) : null;
    if (looksLikeBotName(name)) return bad(NAME_REJECT_MESSAGE);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return bad("Lütfen yıldız seç.");
    if (body.length < 10) return bad("Yorumun çok kısa, birkaç kelime daha yaz.");
    if (/https?:|www\.|<[a-z]/i.test(body)) return bad("Yorumda bağlantı paylaşılamaz.");
    if (b?.consent !== true) return bad("Yorumun yayınlanması için onay kutusunu işaretle.");
    const key = `yorum|${getClientIp(req.headers)}`;
    if (tooManySignups(key, 5)) return bad("Çok fazla yorum gönderildi. Lütfen daha sonra tekrar dene.", 429);

    const db = getServiceSupabase();
    // "Kayıtlı öğrenci" işareti kişinin beyanından değil, imzalı oturum çerezinden gelir.
    const email = verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
    const { data: user } = email ? await db.from("users").select("email").eq("email", email).eq("role", "student").maybeSingle() : { data: null };
    const { error } = await db.from("reviews").insert({ name, body, rating, level, user_email: user?.email ?? null, is_student: !!user });
    if (error) throw error;
    recordSignup(key);
    return NextResponse.json({ status: "success" });
  } catch (err: any) {
    console.error("[yorumlar POST]", err?.message || err);
    return bad("Yorum gönderilemedi. Lütfen daha sonra tekrar dene.", 500);
  }
}
