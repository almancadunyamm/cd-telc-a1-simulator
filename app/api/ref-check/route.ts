import { NextRequest, NextResponse } from "next/server";
import { REF_CODE_RE } from "@/lib/ao-partner/config";
import { getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Davet kodu gerçekten var mı? (A1 kurs sayfasındaki "Arkadaşın seni davet etti" notu için.)
// Yalnızca evet/hayır döner; kodun sahibine dair bilgi vermez.
export async function GET(req: NextRequest) {
  const code = String(req.nextUrl.searchParams.get("code") || "").trim().toUpperCase();
  if (!REF_CODE_RE.test(code) || !isDocumentSystemConfigured()) return NextResponse.json({ valid: false });
  try {
    const { data } = await getServiceSupabase().from("partner_codes").select("code").eq("code", code).maybeSingle();
    return NextResponse.json({ valid: !!data?.code }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ valid: false });
  }
}
