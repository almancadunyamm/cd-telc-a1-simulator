import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";
import { getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Sınav Kampı ilerlemesi (telefon + bilgisayar ortak). Kimlik yalnızca imzalı oturum çerezinden alınır.
// Tablo: exam_camps (email, level) tekil; RLS açık, politika yok → yalnızca sunucu (service role) erişir.

const LEVELS = new Set(["A1", "A2", "B1"]);
const EXAMS = new Set(["telc", "goethe", "osd"]);
const DAYS = new Set([20, 30, 40, 50]);

function sessionEmail(req: NextRequest): string | null {
  return verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
}

const intList = (v: unknown, max = 60) =>
  Array.isArray(v) ? Array.from(new Set(v.map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= max))).slice(0, max) : [];

function cleanState(body: any) {
  const s = body?.state;
  if (!s || typeof s !== "object") return null;
  if (!EXAMS.has(s.exam) || !DAYS.has(Number(s.days))) return null;
  const done: Record<string, string[]> = {};
  if (s.done && typeof s.done === "object")
    for (const [k, v] of Object.entries(s.done).slice(0, 60))
      if (Number(k) >= 1 && Number(k) <= 60 && Array.isArray(v)) done[String(Number(k))] = v.map(String).slice(0, 40).map((x) => x.slice(0, 60));
  const opened: Record<string, number[]> = {};
  if (s.opened && typeof s.opened === "object")
    for (const [k, v] of Object.entries(s.opened).slice(-120)) if (/^\d{4}-\d{2}-\d{2}$/.test(k)) opened[k] = intList(v).slice(0, 10);
  const scores: Record<string, number> = {};
  if (s.scores && typeof s.scores === "object")
    for (const [k, v] of Object.entries(s.scores).slice(0, 60)) {
      const n = Number(v);
      if (Number(k) >= 1 && Number(k) <= 60 && Number.isFinite(n)) scores[String(Number(k))] = Math.max(0, Math.min(10, Math.round(n)));
    }
  const startedAt = typeof s.startedAt === "string" && !Number.isNaN(Date.parse(s.startedAt)) ? s.startedAt : new Date().toISOString();
  return { exam: s.exam as string, days: Number(s.days), started_at: startedAt, passed: intList(s.passed), done, opened, scores };
}

export async function GET(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return NextResponse.json({ status: "offline" });
  const email = sessionEmail(req);
  if (!email) return NextResponse.json({ status: "unauth" });
  const level = String(req.nextUrl.searchParams.get("level") || "").toUpperCase();
  if (!LEVELS.has(level)) return NextResponse.json({ status: "error", reason: "Geçersiz seviye." }, { status: 400 });
  try {
    const { data, error } = await getServiceSupabase()
      .from("exam_camps")
      .select("exam, days, started_at, passed, done, opened, scores, updated_at")
      .eq("email", email)
      .eq("level", level)
      .maybeSingle();
    if (error) throw error;
    return NextResponse.json({ status: "success", camp: data ?? null }, { headers: { "Cache-Control": "no-store" } });
  } catch (err: any) {
    console.error("[api/exam-camp GET]", err?.message || err);
    return NextResponse.json({ status: "error", reason: "Kamp bilgisi alınamadı." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return NextResponse.json({ status: "offline" });
  const email = sessionEmail(req);
  if (!email) return NextResponse.json({ status: "unauth" }, { status: 401 });
  try {
    const body = await req.json().catch(() => ({}));
    const level = String(body?.level || "").toUpperCase();
    if (!LEVELS.has(level)) return NextResponse.json({ status: "error", reason: "Geçersiz seviye." }, { status: 400 });
    const sb = getServiceSupabase();
    if (body?.reset === true) {
      const { error } = await sb.from("exam_camps").delete().eq("email", email).eq("level", level);
      if (error) throw error;
      return NextResponse.json({ status: "success", camp: null });
    }
    const st = cleanState(body);
    if (!st) return NextResponse.json({ status: "error", reason: "Geçersiz kamp bilgisi." }, { status: 400 });
    const updated_at = new Date().toISOString();
    const { error } = await sb.from("exam_camps").upsert({ email, level, ...st, updated_at }, { onConflict: "email,level" });
    if (error) throw error;
    return NextResponse.json({ status: "success", updated_at });
  } catch (err: any) {
    console.error("[api/exam-camp POST]", err?.message || err);
    return NextResponse.json({ status: "error", reason: "Kamp kaydedilemedi." }, { status: 500 });
  }
}
