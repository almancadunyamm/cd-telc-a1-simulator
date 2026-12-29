import { NextRequest, NextResponse } from "next/server";
import { recordSignup, tooManySignups } from "@/lib/auth/signup-guard";
import { NAME_REJECT_MESSAGE, looksLikeBotName } from "@/lib/auth/signup-text";
import { getClientIp, getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bad = (reason: string, status = 400) => NextResponse.json({ status: "error", reason }, { status });

// Ücretsiz deneme dersi başvurusu (ad + telefon).
export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return bad("Sistem şu an kullanılamıyor.", 503);
  try {
    const body = await req.json().catch(() => ({}));
    const name = String(body?.name || "").trim().replace(/\s+/g, " ").slice(0, 120);
    const phone = String(body?.phone || "").trim();
    if (String(body?.website || "").trim()) return bad("Başvuru kaydedilemedi.");
    if (looksLikeBotName(name)) return bad(NAME_REJECT_MESSAGE);
    if (!/^\+?\d{10,15}$/.test(phone)) return bad("Lütfen geçerli bir telefon numarası yazın.");
    // Mobil operatörlerde birçok kişi aynı IP'yi paylaşır; sınır bu yüzden geniş.
    const key = `deneme|${getClientIp(req.headers)}`;
    if (tooManySignups(key, 40)) return bad("Çok fazla başvuru yapıldı. Lütfen daha sonra tekrar deneyin.", 429);

    const { data, error } = await getServiceSupabase()
      .from("trial_leads")
      .insert({ name, phone, source: String(body?.source || "site").slice(0, 60) })
      .select("id")
      .single();
    if (error) throw error;
    recordSignup(key);
    return NextResponse.json({ status: "success", id: data.id });
  } catch (err: any) {
    console.error("[deneme-basvuru]", err?.message || err);
    return bad("Başvuru kaydedilemedi.", 500);
  }
}
