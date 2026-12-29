import { NextResponse } from "next/server";
import { getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";
import { A1_COURSE, A1_COURSE_SLUGS } from "@/lib/billing/a1-live-campaign";
import { A1_SALE_SLUGS } from "@/lib/billing/a1-sale";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// A1 canlı kurs kayıt sayacı (herkese açık, yalnızca sayı döner).
// Dönem için ödeme yapmış (tamamlanmış, iptal/çöp değil) farklı öğrenci sayısı.
export async function GET() {
  // Hedef sayı dışarı verilmez; yalnızca kalan yer, o da A1_COURSE.seatShowLeft'e inince.
  if (!isDocumentSystemConfigured()) return NextResponse.json({ left: null });
  try {
    const { data, error } = await getServiceSupabase()
      .from("orders")
      .select("username, status, cancelled_at, trash_at, created_at")
      .in("product_slug", [...A1_COURSE_SLUGS, ...A1_SALE_SLUGS])
      .eq("status", "completed")
      .gte("created_at", new Date(A1_COURSE.enrollFrom).toISOString());
    if (error) throw error;
    const users = new Set(
      (data || []).filter((o: any) => !o.cancelled_at && !o.trash_at).map((o: any) => String(o.username || "").trim().toLowerCase())
    );
    const left = Math.max(0, A1_COURSE.seatGoal - users.size);
    return NextResponse.json(
      { left: left <= A1_COURSE.seatShowLeft ? left : null },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" } }
    );
  } catch (err: any) {
    console.error("[api/a1-kurs/sayac]", err?.message || err);
    return NextResponse.json({ left: null });
  }
}
