// Seviye seviye erişim bitiş tarihi — öğrenci paneli ve admin öğrenci yönetimi AYNI hesabı kullanır.
//
// Kurallar (kullanıcı kararları, 3 Aralık 2026):
// - Siparişi olan seviye: sipariş tarihinden; Başlangıç 3, Gelişim / canlı kurs 6, Zirve 12 ay;
//   seviyeyi kapsayan siparişlerin en geç biteni geçerli.
// - Siparişi olmayan seviye: hesabın kayıt tarihinden; canlı sınıftaysa 6, değilse 3 ay. Süresiz yok.
// - "B1 Kursu 2026 (Rifat Hoca)" sınıfındakilerin B1'i 28 Şubat 2027'de biter (siparişe göre daha geç
//   bitiyorsa o geçerli).
// - Konuşma Kulübü (konusma-...) ve ozel-test-... siparişleri süreyi etkilemez.

import { A1_COURSE, A1_MONTHLY_SLUG, computeA1Plan, isA1CourseSlug } from "@/lib/billing/a1-live-campaign";

// - A1 Canlı Online Kurs (live-a1-aylik / live-a1-pesin, 17 Aralık 2026): peşin 4 ay; aylıkta ödenen her ay
//   (+ davetle kazanılan bedava aylar) ilk ödemeden itibaren art arda eklenir, ardından 3 gün ek süre.

export type AccessLevel = "A1" | "A2" | "B1";
export const ACCESS_LEVELS: AccessLevel[] = ["A1", "A2", "B1"];

export const B1_PROTECTED_CLASS_NAME = "B1 Kursu 2026 (Rifat Hoca)";
export const B1_CLASS_ACCESS_END = "2027-02-28T23:59:59+03:00";

export function orderDurationMonths(slug: string): number | null {
  const v = String(slug || "").toLowerCase();
  if (v.startsWith("konusma-") || v.startsWith("ozel-test")) return null;
  if (v === A1_MONTHLY_SLUG) return 1;
  if (isA1CourseSlug(v)) return A1_COURSE.months;
  if (v.includes("master") || v.includes("zirve")) return 12;
  if (v.startsWith("live-")) return 6;
  if (v.includes("practice") || v.includes("gelisim")) return 6;
  if (v.includes("starter")) return 3;
  return null;
}

// Öğrenci panelindeki getLevelsFromSlug ile aynı (seviye yazmıyorsa A1)
export function levelsOfSlug(slug: string): AccessLevel[] {
  const v = String(slug || "").toLowerCase();
  if (v.includes("a1-a2-b1") || v.includes("a1a2b1") || v.includes("triple") || v.includes("uclu")) return ["A1", "A2", "B1"];
  if (v.includes("a1-a2") || v.includes("a1a2") || v.includes("double") || v.includes("ikili")) return ["A1", "A2"];
  if (v.includes("a2-b1") || v.includes("a2b1")) return ["A2", "B1"];
  if (v.includes("a1")) return ["A1"];
  if (v.includes("a2")) return ["A2"];
  if (v.includes("b1")) return ["B1"];
  return ["A1"];
}

function addMonths(iso: string, months: number): string | null {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  d.setMonth(d.getMonth() + months);
  return d.toISOString();
}

export function computeLevelAccessEnds(input: {
  username: string;
  orders: any[];
  registeredAt: string | null | undefined;
  hasLiveClass: boolean;
  inB1Class: boolean;
  /** A1 canlı kursta davetle kazanılan bedava aylar (/api/a1-kurs) */
  a1FreeMonths?: number;
}): Record<AccessLevel, string | null> {
  const out: Record<AccessLevel, string | null> = { A1: null, A2: null, B1: null };
  const username = String(input.username || "").trim().toLowerCase();

  (input.orders || []).forEach((o: any) => {
    if (String(o.username || "").trim().toLowerCase() !== username) return;
    if (!["completed", "active"].includes(o.status)) return;
    const slug = String(o.product_slug || o.productSlug || "");
    if (isA1CourseSlug(slug)) return; // aşağıda plan olarak hesaplanır
    const m = orderDurationMonths(slug);
    const startRaw = o.created_at || o.createdAt;
    if (!m || !startRaw) return;
    const end = addMonths(startRaw, m);
    if (!end) return;
    levelsOfSlug(slug).forEach((lv) => {
      if (!out[lv] || end > (out[lv] as string)) out[lv] = end;
    });
  });

  const a1 = computeA1Plan(input.orders || [], username, input.a1FreeMonths || 0);
  if (a1.accessEnd && (!out.A1 || a1.accessEnd > (out.A1 as string))) out.A1 = a1.accessEnd;

  // B1 sınıfı: B1 Şubat sonunda kapanır; yalnızca daha geç biten bir B1 siparişi bunu uzatır
  // (kayıt tarihi kuralı B1'i uzatmaz).
  if (input.inB1Class) {
    const fixed = new Date(B1_CLASS_ACCESS_END).toISOString();
    if (!out.B1 || (out.B1 as string) < fixed) out.B1 = fixed;
  }

  if (input.registeredAt) {
    const regEnd = addMonths(input.registeredAt, input.hasLiveClass ? 6 : 3);
    ACCESS_LEVELS.forEach((lv) => {
      if (!out[lv]) out[lv] = regEnd;
    });
  }
  return out;
}

export function daysLeft(endIso: string | null | undefined, now = Date.now()): number | null {
  if (!endIso) return null;
  const diff = new Date(endIso).getTime() - now;
  return diff <= 0 ? 0 : Math.ceil(diff / 86_400_000);
}
