import type { SupabaseClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { ADMIN_LOGIN_REQUIRED, isAdminEmail, requireAdmin } from "@/lib/auth/admin";
import { hashPassword } from "@/lib/auth/password";
import { getLevelsFromProductSlug } from "@/lib/billing/levels";
import { getServiceSupabase, isDocumentSystemConfigured, normalizeUsername } from "@/lib/documents/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Yönetici panelinin orders ve student_class_access tablolarına yazdığı tek yer.
// Tarayıcı anahtarı bu tablolara yazamaz (docs/sql/2026-12-29-siparis-kilidi.sql).

type Level = "A1" | "A2" | "B1";
const LEVELS: Level[] = ["A1", "A2", "B1"];
const PENDING = ["pending_payment", "paid_waiting_activation"];

class UserError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}
const ok = (extra: Record<string, unknown> = {}) => NextResponse.json({ status: "success", ...extra });
const pickLevels = (value: unknown): Level[] => LEVELS.filter((l) => Array.isArray(value) && value.includes(l));

async function run<T>(query: PromiseLike<{ data: T; error: any }>): Promise<T> {
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

async function findStudent(db: SupabaseClient, email: string) {
  const user = await run(db.from("users").select("id, role").eq("email", email).maybeSingle());
  if (!user) throw new UserError(`${email} adresiyle kayıtlı öğrenci yok.`, 404);
  if (user.role && user.role !== "student") throw new UserError("Bu e-posta öğrenci hesabı değil.", 409);
  return user;
}

async function findClass(db: SupabaseClient, id: string) {
  const cls = id ? await run(db.from("classes").select("id, level, class_type").eq("id", id).maybeSingle()) : null;
  if (!cls || cls.class_type === "trial") throw new UserError("Seçilen sınıf bulunamadı.", 404);
  return cls as { id: string; level: Level; class_type: string | null };
}

// Aynı seviyedeki eski sınıf ataması yenisiyle değiştirilir; diğer seviyeler korunur.
// Önce yeni kayıt eklenir ki hata olursa öğrenci sınıfsız kalmasın.
async function replaceClass(db: SupabaseClient, username: string, cls: { id: string; level: Level }) {
  const [rows, classes] = await Promise.all([
    run(db.from("student_class_access").select("id, main_class_id").eq("username", username)),
    run(db.from("classes").select("id").eq("level", cls.level)),
  ]);
  const sameLevel = new Set((classes || []).map((c: any) => c.id));
  const old = (rows || []).filter((r: any) => sameLevel.has(r.main_class_id)).map((r: any) => r.id);
  await run(db.from("student_class_access").insert({ username, main_class_id: cls.id, extra_class_access: [] }));
  if (old.length > 0) await run(db.from("student_class_access").delete().in("id", old));
}

export async function POST(req: NextRequest) {
  if (!isDocumentSystemConfigured()) {
    return NextResponse.json({ status: "error", reason: "Sistem şu an kullanılamıyor." }, { status: 503 });
  }
  try {
    if (!(await requireAdmin(req))) throw new UserError(ADMIN_LOGIN_REQUIRED, 401);
    const body = await req.json().catch(() => ({}));
    const db = getServiceSupabase();
    const id = String(body?.id || "");

    switch (body?.action) {
      // 7 günden eski bekleyenler çöpe, 60 gündür çöpte olanlar silinir (veritabanı fonksiyonları).
      case "cleanup": {
        await run(db.rpc("auto_trash_old_orders"));
        await run(db.rpc("auto_delete_trashed_orders"));
        return ok();
      }

      // İptal / geri al / kalıcı sil yalnızca henüz tamamlanmamış siparişlerde çalışır.
      case "cancel":
      case "restore":
      case "delete": {
        const table = db.from("orders");
        const query =
          body.action === "delete"
            ? table.delete()
            : table.update(body.action === "cancel" ? { cancelled_at: new Date().toISOString() } : { trash_at: null, cancelled_at: null });
        const rows = await run(query.eq("id", id).in("status", PENDING).select("id"));
        if (!rows || rows.length === 0) throw new UserError("Bekleyen sipariş bulunamadı. Sayfayı yenile.", 404);
        return ok();
      }

      case "activate":
        return await activateOrder(db, id);

      // Elden ödeme: seviye başına tamamlanmış dijital paket siparişi
      case "cash-package": {
        const email = normalizeUsername(body?.email);
        const levels = pickLevels(body?.levels);
        const pkg = body?.pkg === "master" || body?.pkg === "practice" ? body.pkg : null;
        const total = body?.amountKurus ?? null;
        if (!email || !pkg || levels.length === 0) throw new UserError("E-posta, paket ve seviye zorunlu.");
        if (total !== null && (!Number.isInteger(total) || total < 0 || total > 100_000_000)) throw new UserError("Tutar geçersiz.");
        const user = await findStudent(db, email);
        const stamp = Date.now();
        const share = total === null ? 0 : Math.floor(total / levels.length);
        const orders = await run(
          db
            .from("orders")
            .insert(
              levels.map((level, i) => ({
                username: email,
                product_slug: `${level.toLowerCase()}-${pkg}`,
                level,
                status: "completed",
                is_activated: true,
                merchant_oid: `ELDEN-${stamp}-${level}`,
                amount: total === null ? null : i === 0 ? total - share * (levels.length - 1) : share,
                currency: "TL",
              }))
            )
            .select("*")
        );
        await run(db.from("users").update({ is_active: true }).eq("id", user.id));
        return ok({ orders });
      }

      // Canlı öğrenci ekle: hesap (yoksa) + canlı siparişler + sınıf
      case "enroll-live": {
        const email = normalizeUsername(body?.email);
        const name = String(body?.name || "").trim().slice(0, 120);
        const levels = pickLevels(body?.levels);
        if (!name || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          throw new UserError("Ad soyad ve geçerli bir e-posta zorunlu.");
        }
        const cls = await findClass(db, String(body?.classId || ""));
        if (!levels.includes(cls.level)) throw new UserError(`Seviye olarak ${cls.level} de işaretli olmalı.`);
        if (await isAdminEmail(email)) throw new UserError("Bu e-posta yönetici hesabına ait.", 409);

        const existing = await run(db.from("users").select("id, role").eq("email", email).maybeSingle());
        if (existing?.role && existing.role !== "student") throw new UserError("Bu e-posta bir öğretmen hesabına ait.", 409);
        const fields = { name, role: "student", is_active: true };
        await run(
          existing
            ? db.from("users").update(fields).eq("id", existing.id)
            : db.from("users").insert({ ...fields, email, password: hashPassword("123456") })
        );

        const slugs = levels.map((l) => `live-${l.toLowerCase()}`);
        const have = await run(db.from("orders").select("product_slug").eq("username", email).in("product_slug", slugs));
        const missing = levels.filter((l) => !(have || []).some((o: any) => o.product_slug === `live-${l.toLowerCase()}`));
        if (missing.length > 0) {
          await run(
            db.from("orders").insert(
              missing.map((level) => ({ username: email, product_slug: `live-${level.toLowerCase()}`, level, status: "completed", is_activated: true }))
            )
          );
        }
        // Siparişten sonra: veritabanı tetikleyicisi varsayılan sınıfı ekler, seçilen sınıf onun yerine geçer.
        await replaceClass(db, email, cls);
        return ok();
      }

      // Sınıfa ata; startPeriod ise seviyenin 6 aylık süresi bugünden başlar (0 TL'lik tamamlanmış sipariş)
      case "assign-class": {
        const username = normalizeUsername(body?.email);
        if (!username) throw new UserError("Öğrenci kullanıcı adı zorunlu.");
        const cls = await findClass(db, String(body?.classId || ""));
        await findStudent(db, username);
        if (body?.startPeriod === true) {
          if ((cls.class_type || "live") !== "live") throw new UserError("Seviye süresi yalnızca canlı sınıf atamasında başlatılabilir.");
          await run(
            db.from("orders").insert({
              username,
              product_slug: `live-${cls.level.toLowerCase()}`,
              level: cls.level,
              status: "completed",
              is_activated: true,
              amount: 0,
              currency: "TL",
            })
          );
        }
        await replaceClass(db, username, cls);
        return ok();
      }

      default:
        throw new UserError("Geçersiz işlem.");
    }
  } catch (err: any) {
    if (err instanceof UserError) return NextResponse.json({ status: "error", reason: err.message }, { status: err.status });
    console.error("[admin/orders]", err?.message || err);
    return NextResponse.json({ status: "error", reason: "İşlem yapılamadı." }, { status: 500 });
  }
}

// Bekleyen siparişi onaylar: hesap aktif olur, sipariş tamamlanır; canlı kurs ve Başlangıç'ta varsayılan sınıf atanır.
async function activateOrder(db: SupabaseClient, id: string) {
  const order = await run(db.from("orders").select("id, username, product_slug, status").eq("id", id).maybeSingle());
  if (!order || !PENDING.includes(order.status)) throw new UserError("Bekleyen sipariş bulunamadı. Sayfayı yenile.", 404);
  const username = normalizeUsername(order.username);
  if (!username) throw new UserError("Bu siparişte kullanıcı e-postası yok.");

  const slug = String(order.product_slug || "").toLowerCase();
  const isLive = slug.includes("live");
  const isSpeaking = slug.startsWith("konusma-");
  const isPremium = /practice|master|gelisim|zirve/.test(slug);
  const needsClass = isLive || (!isPremium && !isSpeaking);

  const wanted: { id: string; level: string }[] = [];
  if (needsClass) {
    const found = slug === "live-full" ? LEVELS : getLevelsFromProductSlug(slug);
    const levels = found.length > 0 ? found : (["A1"] as Level[]);
    const classes = await run(db.from("classes").select("id, level, class_type").eq("is_default_sales_class", true));
    for (const level of isLive ? levels : levels.slice(0, 1)) {
      const cls = (classes || []).find((c: any) => c.level === level && (c.class_type || "live") === (isLive ? "live" : "digital"));
      if (!cls) {
        throw new UserError(`${level} seviyesi için varsayılan satış sınıfı yok. Önce Sınıflar sayfasından ${level} sınıfını varsayılan yap.`, 409);
      }
      wanted.push(cls as any);
    }
  }

  await run(db.from("users").update({ is_active: true }).eq("email", username));
  const done = await run(
    db.from("orders").update({ status: "completed", is_activated: true }).eq("id", order.id).in("status", PENDING).select("id")
  );
  if (!done || done.length === 0) throw new UserError("Sipariş bu sırada değişmiş. Sayfayı yenile.", 409);

  if (wanted.length > 0) {
    const have = await run(db.from("student_class_access").select("main_class_id").eq("username", username));
    const missing = wanted.filter((c) => !(have || []).some((a: any) => a.main_class_id === c.id));
    if (missing.length > 0) {
      await run(db.from("student_class_access").insert(missing.map((c) => ({ username, main_class_id: c.id, extra_class_access: [] }))));
    }
  }
  return ok({ kind: isLive ? "live" : isSpeaking ? "speaking" : isPremium ? "premium" : "starter" });
}
