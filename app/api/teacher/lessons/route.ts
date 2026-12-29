import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";
import { getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Öğretmenin ders eklemesi / düzenlemesi / silmesi. Öğretmen yalnızca kendi sınıflarının derslerine dokunabilir.
const bad = (reason: string, status = 400) => NextResponse.json({ status: "error", reason }, { status });
const text = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);
const norm = (value: unknown) => String(value ?? "").trim().toLowerCase();
const PACKAGES = ["starter", "practice", "master"];
const badUrl = (url: string) => /^\s*(javascript|data|vbscript):/i.test(url);

export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) return bad("Sistem şu an kullanılamıyor.", 503);
  try {
    const email = verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
    const db = getServiceSupabase();
    const { data: teacher, error: teacherError } = email
      ? await db.from("users").select("email, name, role, teacher_type").eq("email", email).maybeSingle()
      : { data: null, error: null };
    if (teacherError) throw teacherError;
    if (!teacher || teacher.role !== "teacher") {
      return bad("Öğretmen oturumu doğrulanamadı. Başka bir sekmede çıkış yapıp yeniden giriş yap, sonra tekrar dene.", 401);
    }

    const { data: classes, error: classError } = await db.from("classes").select("id, name, level, teacher_id, teacher_name");
    if (classError) throw classError;
    // Bazı sınıflar öğretmene yalnızca adıyla bağlı; öğretmen panelindeki kuralın aynısı.
    const me = [norm(teacher.email), norm(teacher.name)].filter(Boolean);
    const mine = (classes || []).filter((c: any) => me.includes(norm(c.teacher_id)) || me.includes(norm(c.teacher_name)));

    const body = await req.json().catch(() => ({}));
    const id = text(body?.id, 100);
    let existing: any = null;
    if (id) {
      const { data, error } = await db.from("teacher_lessons").select("id, class_id").eq("id", id).maybeSingle();
      if (error) throw error;
      existing = data;
      if (!existing) return bad("Ders bulunamadı. Sayfayı yenile.", 404);
      if (!mine.some((c: any) => c.id === existing.class_id)) return bad("Bu ders senin sınıfına ait değil.", 403);
    }

    if (body?.action === "delete") {
      if (!existing) return bad("Ders bulunamadı.", 404);
      const { error } = await db.from("teacher_lessons").delete().eq("id", id);
      if (error) throw error;
      return NextResponse.json({ status: "success" });
    }
    if (body?.action !== "save") return bad("Geçersiz işlem.");

    const cls: any = mine.find((c: any) => c.id === String(body.classId || ""));
    if (!cls) return bad("Bu sınıf sana atanmış değil.", 403);
    const expert = teacher.teacher_type === "expertTeacher";
    const contentType = body.contentType === "digitalPackage" ? "digitalPackage" : "liveClass";
    const packageType = PACKAGES.includes(body.packageType) ? body.packageType : "starter";
    const worksheets = (Array.isArray(body.worksheets) ? body.worksheets : []).slice(0, 100).map((w: any) => ({
      id: text(w?.id, 100) || crypto.randomUUID(),
      title: text(w?.title, 300),
      url: text(w?.url, 2000),
      packageType: PACKAGES.includes(w?.packageType) ? w.packageType : "practice",
    }));
    const row = {
      level: cls.level,
      class_id: cls.id,
      class_name: cls.name,
      teacher_id: cls.teacher_id || teacher.email,
      teacher_name: cls.teacher_name || teacher.name,
      title: text(body.title, 300),
      video_url: text(body.videoUrl, 2000),
      package_type: contentType === "liveClass" && !expert ? "practice" : packageType,
      content_type: contentType,
      pdf_title: text(body.pdfTitle, 300),
      pdf_url: text(body.pdfUrl, 2000),
      pdf_visibility: expert ? text(body.pdfVisibility, 40) || "classOnly" : "classOnly",
      homework: text(body.homework, 10000),
      worksheets,
    };
    if (!row.title || !row.video_url) return bad("Ders başlığı ve video linki zorunlu.");
    if ([row.video_url, row.pdf_url, ...worksheets.map((w: any) => w.url)].some(badUrl)) return bad("Linklerden biri geçersiz.");

    const { error } = existing
      ? await db.from("teacher_lessons").update(row).eq("id", id)
      : await db.from("teacher_lessons").insert({ ...row, id: crypto.randomUUID() });
    if (error) throw error;
    return NextResponse.json({ status: "success" });
  } catch (err: any) {
    console.error("[teacher/lessons]", err?.message || err);
    return bad("Ders kaydedilemedi.", 500);
  }
}
