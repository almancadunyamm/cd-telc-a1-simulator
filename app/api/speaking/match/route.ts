import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";
import { getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";
import { SPEAKING_CLUB_VISIBLE } from "@/lib/site-flags";
import { lookupSpeakingFriend, matchSpeakingFriend, tryAutoMatchSpeakingPartner } from "@/lib/speaking/auto-match";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Konuşma Kulübü eşleştirmesi. Eskiden öğrencinin tarayıcısında çalışıyordu ve bütün öğrencilerin
// adını / telefonunu okuması gerekiyordu; artık sunucuda, oturumdaki öğrenci adına yapılır.
export async function POST(req: NextRequest) {
  if (!SPEAKING_CLUB_VISIBLE) return NextResponse.json({ status: "error", reason: "Konuşma Kulübü kapatıldı." }, { status: 410 });
  if (!isDocumentSystemConfigured()) return NextResponse.json({ status: "error" }, { status: 503 });
  const me = verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
  if (!me) return NextResponse.json({ status: "error" }, { status: 401 });
  try {
    const body = await req.json().catch(() => ({}));
    const level = String(body?.level || "");
    if (!["A1", "A2", "B1"].includes(level)) return NextResponse.json({ status: "error" }, { status: 400 });
    const db = getServiceSupabase();
    if (body?.action === "auto") {
      return NextResponse.json({ status: "success", result: await tryAutoMatchSpeakingPartner(db, me, level) });
    }
    const text = (v: unknown) => String(v ?? "").slice(0, 200);
    const friend = { phone: text(body?.friend?.phone), email: text(body?.friend?.email), name: text(body?.friend?.name) };
    if (body?.action === "lookup") {
      return NextResponse.json({ status: "success", result: await lookupSpeakingFriend(db, me, level, friend, text(body?.myPhone)) });
    }
    if (body?.action === "friend") {
      return NextResponse.json({ status: "success", result: await matchSpeakingFriend(db, me, level, friend, text(body?.myPhone)) });
    }
    return NextResponse.json({ status: "error" }, { status: 400 });
  } catch (err: any) {
    console.error("[speaking/match]", err?.message || err);
    return NextResponse.json({ status: "error" }, { status: 500 });
  }
}
