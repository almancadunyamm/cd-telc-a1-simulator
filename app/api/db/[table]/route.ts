import { NextRequest, NextResponse } from "next/server";
import { isAdminEmail } from "@/lib/auth/admin";
import { SESSION_COOKIE, readSessionToken, renewSessionToken, sessionCookieOptions } from "@/lib/auth/session";
import { lessonsFor } from "@/lib/access/lesson-access";
import { ADMIN_READ, ADMIN_WRITE, MEMBER_RULES, USER_COLUMNS, VISITOR_RULES, type Caller, type Row } from "@/lib/db-gateway/rules";
import { getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Tarayıcının veritabanı kapısı. İstek Supabase'e sunucu anahtarıyla iletilir; ondan önce
// oturum doğrulanır ve lib/db-gateway/rules.ts'deki satır / sütun kuralları eklenir.

class Refused extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}
const deny = (message = "Bu işlem için yetkin yok.") => new Refused(message, 403);
const refuse = (message: string, status: number) =>
  NextResponse.json({ message, code: String(status), details: null, hint: null }, { status, headers: { "Cache-Control": "no-store" } });

// Yönetici hesabının hâlâ var olduğu kısa süreli önbellekle kontrol edilir (panel saniyede birçok istek yapar).
const adminSeen = new Map<string, number>();
async function stillAdmin(email: string) {
  if ((adminSeen.get(email) || 0) > Date.now()) return true;
  if (!(await isAdminEmail(email))) return false;
  adminSeen.set(email, Date.now() + 60_000);
  return true;
}

async function identify(req: NextRequest): Promise<Caller> {
  const claimed = decodeURIComponent(req.headers.get("x-ao-user") || "").trim().toLowerCase();
  if (!claimed) return { role: "visitor", email: "" };
  const session = readSessionToken(req.cookies.get(SESSION_COOKIE)?.value);
  const expired = new Refused("Oturumun süresi doldu. Yeniden giriş yap.", 401);
  if (!session) throw expired;
  if (claimed === "admin") {
    if (!session.admin || !(await stillAdmin(session.email))) throw expired;
    return { role: "admin", email: session.email };
  }
  if (session.admin || session.email !== claimed) throw expired;
  return { role: "member", email: session.email };
}

const CONTROL = new Set(["select", "order", "limit", "offset", "on_conflict", "columns", "or"]);

/** İstemcinin sorgusunu denetler: iç içe tablo seçimi, bilinmeyen parametre ve şifre sütunu kabul edilmez. */
function cleanParams(req: NextRequest, table: string): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of req.nextUrl.searchParams) {
    if (/password/i.test(key) || /password/i.test(value)) throw deny();
    if (key === "select") {
      if (!/^[a-z0-9_,*\s]*$/i.test(value)) throw deny("Bu sorgu desteklenmiyor.");
    } else if (key === "columns") {
      if (!/^[a-z0-9_,"]*$/i.test(value)) throw deny("Bu sorgu desteklenmiyor.");
    } else if (!CONTROL.has(key) && !/^[a-z0-9_]+$/i.test(key)) {
      throw deny("Bu sorgu desteklenmiyor.");
    }
    params.append(key, value);
  }
  if (table === "users") {
    const wanted = (params.get("select") || "*").split(",").map((c) => c.trim());
    if (params.has("or") || !wanted.every((c) => USER_COLUMNS.has(c))) throw deny();
  }
  return params;
}

async function readRows(req: NextRequest): Promise<{ rows: Row[]; raw: string }> {
  const raw = await req.text();
  if (raw.length > 500_000) throw new Refused("İstek çok büyük.", 413);
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Refused("Geçersiz istek.", 400);
  }
  const rows = (Array.isArray(parsed) ? parsed : [parsed]) as Row[];
  if (rows.length === 0 || rows.length > 500 || rows.some((r) => !r || typeof r !== "object" || Array.isArray(r))) {
    throw new Refused("Geçersiz istek.", 400);
  }
  return { rows, raw };
}

async function handle(req: NextRequest, { params: route }: { params: Promise<{ table: string }> }) {
  if (!isDocumentSystemConfigured()) return refuse("Sistem şu an kullanılamıyor.", 503);
  try {
    const { table } = await route;
    const caller = await identify(req);
    const db = getServiceSupabase();
    const ctx = { me: caller.email, db };
    const method = req.method;
    const reading = method === "GET" || method === "HEAD";
    let body: string | undefined;
    let upsert = false;

    // Dersler ayrı hazırlanır: linkler yalnızca kişiye açık derslerde gönderilir.
    if (table === "teacher_lessons" && caller.role !== "admin") {
      if (method !== "GET") throw deny();
      return finish(req, caller, NextResponse.json(await lessonsFor(db, caller.email || null)));
    }

    const params = cleanParams(req, table);
    if (caller.role === "admin") {
      if (reading ? !ADMIN_READ.has(table) : !ADMIN_WRITE.has(table) || !["POST", "PATCH"].includes(method)) throw deny();
      if (method === "PATCH" && ![...params.keys()].some((k) => !CONTROL.has(k))) throw deny("Filtresiz güncelleme yapılamaz.");
      if (!reading) body = (await readRows(req)).raw;
    } else {
      const rules = caller.role === "member" ? MEMBER_RULES : VISITOR_RULES;
      const rule = Object.prototype.hasOwnProperty.call(rules, table) ? rules[table] : undefined;
      if (!rule) throw deny();

      if (reading) {
        if (!rule.read) throw deny();
        for (const [k, v] of await rule.read(ctx)) params.append(k, v);
      } else if (method === "DELETE") {
        if (!rule.remove) throw deny();
        for (const [k, v] of rule.remove(ctx)) params.append(k, v);
      } else {
        const write = method === "POST" ? rule.insert : method === "PATCH" ? rule.update : undefined;
        if (!write) throw deny();
        const { rows, raw } = await readRows(req);
        for (const row of rows) {
          if (!Object.keys(row).every((c) => write.columns.includes(c))) throw deny();
          if (write.check && !(await write.check(row, ctx))) throw deny();
        }
        body = raw;
        if (method === "PATCH") {
          for (const [k, v] of await rule.update!.filter(ctx)) params.append(k, v);
          // Ziyaretçi yalnızca kimliğini bildiği tek kaydı güncelleyebilir
          if (caller.role === "visitor" && !/^eq\.[0-9a-f-]{36}$/i.test(params.get("id") || "")) throw deny();
        } else {
          const conflict = params.get("on_conflict");
          if (conflict && conflict.replace(/["\s]/g, "") !== rule.insert!.conflict) throw deny();
          upsert = !!conflict;
        }
        // Yazma sonrası dönen satır: ziyaretçiye yalnızca kimlik
        if (caller.role === "visitor" && params.has("select")) params.set("select", "id");
      }
    }

    const headers = new Headers({
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY!,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
    });
    for (const name of ["accept", "content-type", "range", "range-unit"]) {
      const value = req.headers.get(name);
      if (value) headers.set(name, value);
    }
    const prefer = (req.headers.get("prefer") || "")
      .split(",")
      .map((p) => p.trim())
      .filter((p) => /^(return=(minimal|representation)|count=(exact|planned|estimated)|missing=default)$/.test(p) || (upsert && /^resolution=/.test(p)));
    // "return=representation" ziyaretçide select=id ile sınırlı; select yoksa hiç satır dönmez.
    if (caller.role === "visitor" && !params.has("select") && !reading) prefer.splice(0, prefer.length, "return=minimal");
    if (prefer.length) headers.set("prefer", prefer.join(","));

    const upstream = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${table}?${params}`, {
      method,
      headers,
      body,
      cache: "no-store",
    });
    const empty = method === "HEAD" || upstream.status === 204 || upstream.status === 304;
    const res = new NextResponse(empty ? null : await upstream.arrayBuffer(), { status: upstream.status });
    // Sunucu anahtarıyla ilgili bir sorun öğrenciyi oturumdan atmamalı
    if (upstream.status === 401) return refuse("Veritabanına ulaşılamadı.", 502);
    for (const name of ["content-type", "content-range"]) {
      const value = upstream.headers.get(name);
      if (value) res.headers.set(name, value);
    }
    return finish(req, caller, res);
  } catch (err: any) {
    if (err instanceof Refused) return refuse(err.message, err.status);
    console.error("[api/db]", err?.message || err);
    return refuse("İşlem yapılamadı.", 500);
  }
}

function finish(req: NextRequest, caller: Caller, res: NextResponse) {
  res.headers.set("Cache-Control", "no-store");
  if (caller.role !== "visitor") {
    // Sistemi kullanan kişinin oturumu 30 günde birden kapanmasın
    const renewed = renewSessionToken(req.cookies.get(SESSION_COOKIE)?.value);
    if (renewed) res.cookies.set(SESSION_COOKIE, renewed, sessionCookieOptions());
  }
  return res;
}

export { handle as GET, handle as HEAD, handle as POST, handle as PATCH, handle as DELETE };
