import { NextRequest, NextResponse } from "next/server";
import { ADMIN_LOGIN_REQUIRED, requireAdmin } from "@/lib/auth/admin";
import { getServiceSupabase, isDocumentSystemConfigured } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Yönetici panelinin sınıf, duyuru, ödeme linki ve deneme başvurusu işlemleri.
// Tarayıcı anahtarı bu tablolara yazamaz; başvuruları (ad + telefon) okuyamaz da.

class UserError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}
const ok = (extra: Record<string, unknown> = {}) => NextResponse.json({ status: "success", ...extra });
const text = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);
const isHttps = (url: string) => {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
};
function isoDate(value: unknown): string | null {
  if (!value) return null;
  const d = new Date(String(value));
  if (Number.isNaN(d.getTime())) throw new UserError("Tarih geçersiz.");
  return d.toISOString();
}

async function run<T>(query: PromiseLike<{ data: T; error: any }>): Promise<T> {
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

const LEVELS = ["A1", "A2", "B1"];
const CLASS_TYPES = ["live", "digital", "trial"];
const LEAD_STATUSES = ["yeni", "arandi", "kayit_oldu", "ilgilenmiyor"];

export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) {
    return NextResponse.json({ status: "error", reason: "Sistem şu an kullanılamıyor." }, { status: 503 });
  }
  try {
    if (!(await requireAdmin(req))) throw new UserError(ADMIN_LOGIN_REQUIRED, 401);
    const body = await req.json().catch(() => ({}));
    const db = getServiceSupabase();
    const id = String(body?.id ?? "");

    // Seviye + tür başına tek varsayılan satış sınıfı olur. Önce yenisi işaretlenir, sonra diğerleri
    // kaldırılır; arada satış gelirse sınıfsız kalmaz.
    const clearOtherDefaults = (keepId: string, level: string, type: string) =>
      run(db.from("classes").update({ is_default_sales_class: false }).eq("level", level).eq("class_type", type).neq("id", keepId));

    switch (body?.action) {
      // ── Sınıflar ──
      case "class-save": {
        const row = {
          name: text(body.name, 120),
          level: String(body.level || ""),
          teacher_id: text(body.teacherId, 200),
          teacher_name: text(body.teacherName, 120),
          class_type: String(body.classType || "live"),
          is_default_sales_class: body.isDefaultSalesClass === true && body.classType !== "trial",
        };
        if (!row.name || !row.teacher_id || !row.teacher_name) throw new UserError("Sınıf adı, öğretmen adı ve öğretmen ID zorunlu.");
        if (!LEVELS.includes(row.level) || !CLASS_TYPES.includes(row.class_type)) throw new UserError("Seviye ya da sınıf türü geçersiz.");
        const saved = await run(
          (id ? db.from("classes").update(row).eq("id", id) : db.from("classes").insert(row)).select("id").maybeSingle()
        );
        if (!saved) throw new UserError("Sınıf bulunamadı.", 404);
        if (row.is_default_sales_class) await clearOtherDefaults(saved.id, row.level, row.class_type);
        return ok();
      }
      case "class-default": {
        const cls = await run(db.from("classes").select("id, level, class_type").eq("id", id).maybeSingle());
        if (!cls) throw new UserError("Sınıf bulunamadı.", 404);
        if (cls.class_type === "trial") throw new UserError("Deneme sınıfı satış sınıfı olamaz.");
        await run(db.from("classes").update({ is_default_sales_class: true }).eq("id", id));
        await clearOtherDefaults(id, cls.level, cls.class_type || "live");
        return ok();
      }
      case "class-delete": {
        const rows = await run(db.from("classes").delete().eq("id", id).select("id"));
        if (!rows || rows.length === 0) throw new UserError("Silinecek sınıf bulunamadı.", 404);
        return ok();
      }

      // ── Duyurular ──
      case "announcement-save": {
        const row = {
          title: text(body.title, 200),
          description: text(body.description, 5000),
          type: text(body.type, 40) || "info",
          show_frequency: text(body.show_frequency, 40) || "once",
          button_text: text(body.button_text, 80),
          button_url: text(body.button_url, 1000),
          show_countdown: body.show_countdown === true,
          is_active: body.is_active === true,
          starts_at: isoDate(body.starts_at) || new Date().toISOString(),
          ends_at: isoDate(body.ends_at),
        };
        if (!row.title) throw new UserError("Başlık zorunludur.");
        if (/^\s*(javascript|data|vbscript):/i.test(row.button_url)) throw new UserError("Buton linki geçersiz.");
        const rows = await run(
          (id ? db.from("announcements").update(row).eq("id", Number(id)) : db.from("announcements").insert(row)).select("id")
        );
        if (!rows || rows.length === 0) throw new UserError("Duyuru bulunamadı.", 404);
        return ok();
      }
      case "announcement-active":
        await run(db.from("announcements").update({ is_active: body.is_active === true }).eq("id", Number(id)));
        return ok();
      case "announcement-delete":
        await run(db.from("announcements").delete().eq("id", Number(id)));
        return ok();

      // ── Shopier linkleri ──
      case "shopier-save": {
        const links = body.links && typeof body.links === "object" ? Object.entries(body.links) : [];
        const rows = links
          .map(([slug, url]) => ({ slug: text(slug, 60), url: text(url, 1000) }))
          .filter((r) => r.slug && r.url);
        if (rows.length === 0 || rows.length > 100) throw new UserError("Kaydedilecek link yok.");
        const wrong = rows.find((r) => !isHttps(r.url));
        if (wrong) throw new UserError(`${wrong.slug} linki https:// ile başlamalı.`);
        await run(db.from("shopier_links").upsert(rows, { onConflict: "slug" }));
        return ok();
      }

      // ── Deneme dersi başvuruları ──
      case "leads-list":
        return ok({ leads: (await run(db.from("trial_leads").select("*").order("created_at", { ascending: false }).limit(1000))) || [] });
      case "leads-new-count": {
        const { count, error } = await db.from("trial_leads").select("id", { count: "exact", head: true }).eq("status", "yeni");
        if (error) throw error;
        return ok({ count: count ?? 0 });
      }
      case "lead-update": {
        const patch: Record<string, string> = {};
        if (body.lead_status !== undefined) {
          if (!LEAD_STATUSES.includes(body.lead_status)) throw new UserError("Durum geçersiz.");
          patch.status = body.lead_status;
        }
        if (body.admin_note !== undefined) patch.admin_note = text(body.admin_note, 2000);
        if (Object.keys(patch).length === 0) throw new UserError("Değişiklik yok.");
        await run(db.from("trial_leads").update(patch).eq("id", id));
        return ok();
      }

      default:
        throw new UserError("Geçersiz işlem.");
    }
  } catch (err: any) {
    if (err instanceof UserError) return NextResponse.json({ status: "error", reason: err.message }, { status: err.status });
    console.error("[admin/content]", err?.message || err);
    return NextResponse.json({ status: "error", reason: "İşlem yapılamadı." }, { status: 500 });
  }
}
