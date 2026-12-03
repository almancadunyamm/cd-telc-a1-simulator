import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/documents/server";
import { requireStudent } from "@/lib/certificate/auth";
import { publicCertificate } from "@/lib/certificate/server";

export const runtime = "nodejs";

const clean = (v: unknown, max: number) => String(v || "").replace(/\s+/g, " ").trim().slice(0, max);

// Sınavı geçen öğrenci sertifikada yazacak bilgileri bir kez girer; sertifika "düzenlendi" olur.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const auth = await requireStudent(req, body);
    if (auth instanceof NextResponse) return auth;
    const id = String(body?.id || "");
    if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ status: "error", reason: "Sertifika bulunamadı." }, { status: 400 });

    const firstName = clean(body?.firstName, 40);
    const lastName = clean(body?.lastName, 40);
    const birthPlace = clean(body?.birthPlace, 60);
    const birthDate = String(body?.birthDate || "").trim();
    if (firstName.length < 2 || lastName.length < 2) return NextResponse.json({ status: "error", reason: "Lütfen adını ve soyadını yaz." }, { status: 400 });
    if (birthPlace.length < 2) return NextResponse.json({ status: "error", reason: "Lütfen doğum yerini yaz." }, { status: 400 });
    const year = Number(birthDate.slice(0, 4));
    const now = new Date().getFullYear();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate) || Number.isNaN(Date.parse(birthDate)) || year < now - 100 || year > now - 5)
      return NextResponse.json({ status: "error", reason: "Lütfen geçerli bir doğum tarihi gir." }, { status: 400 });

    const db = getServiceSupabase();
    const { data: row } = await db.from("level_certificates").select("*").eq("id", id).maybeSingle();
    if (!row || row.username !== auth.username || row.status === "revoked")
      return NextResponse.json({ status: "error", reason: "Sertifika bulunamadı." }, { status: 404 });
    if (row.status === "issued") return NextResponse.json({ status: "error", reason: "Sertifika bilgileri zaten girilmiş." }, { status: 400 });

    const { data: updated, error } = await db
      .from("level_certificates")
      .update({ first_name: firstName, last_name: lastName, birth_date: birthDate, birth_place: birthPlace, status: "issued", issued_at: new Date().toISOString() })
      .eq("id", id)
      .eq("status", "awaiting_info")
      .select("*")
      .single();
    if (error) throw error;
    return NextResponse.json({ status: "success", certificate: publicCertificate(updated) });
  } catch (err) {
    console.error("[sertifika/bilgi]", err);
    return NextResponse.json({ status: "error", reason: "Bilgiler kaydedilemedi." }, { status: 500 });
  }
}
