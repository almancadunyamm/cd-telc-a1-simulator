import type { SupabaseClient } from "@supabase/supabase-js";
import { B1_PROTECTED_CLASS_NAME, computeLevelAccessEnds, levelsOfSlug, type AccessLevel } from "@/lib/access/level-access";
import { isLiveCourseSlug } from "@/lib/billing/levels";
import { LESSONS_PER_THEME, TRIAL_WORKSHEET_THEME_LIMIT, getTrialClassIds } from "@/lib/trial";

// Ders listesini kişiye göre hazırlar: başlıklar herkese görünür (kilitli dersler panelde "Kilitli" çıkar),
// ama video / PDF / çalışma sayfası linkleri yalnızca açık derslerde gönderilir.
// Kurallar öğrenci panelindekilerle aynıdır (app/dashboard/page.tsx).

/** Kilitli linkin yerine giden değer; panel "bu derste materyal var" bilgisini kaybetmez. */
export const LOCKED_LINK = "#kilitli";

const RANK: Record<string, number> = { starter: 1, practice: 2, master: 3 };
const rank = (pkg: unknown) => RANK[String(pkg || "starter")] || 1;
const norm = (v: unknown) => String(v ?? "").trim().toLowerCase();
const LEVELS: AccessLevel[] = ["A1", "A2", "B1"];

function lock(lesson: any, open: { video: boolean; pdf: boolean; worksheet: (ws: any) => boolean }) {
  return {
    ...lesson,
    video_url: !lesson.video_url || open.video ? lesson.video_url : LOCKED_LINK,
    pdf_url: !lesson.pdf_url || open.pdf ? lesson.pdf_url : LOCKED_LINK,
    worksheets: (Array.isArray(lesson.worksheets) ? lesson.worksheets : []).map((ws: any) =>
      !ws?.url || open.worksheet(ws) ? ws : { ...ws, url: LOCKED_LINK }
    ),
  };
}
const OPEN = { video: true, pdf: true, worksheet: () => true };
const CLOSED = { video: false, pdf: false, worksheet: () => false };

async function run<T>(q: PromiseLike<{ data: T; error: any }>): Promise<T> {
  const { data, error } = await q;
  if (error) throw error;
  return data;
}

export async function lessonsFor(db: SupabaseClient, email: string | null): Promise<any[]> {
  const [lessons, classes, user] = await Promise.all([
    run(
      db
        .from("teacher_lessons")
        .select("*")
        .order("lesson_order", { ascending: true, nullsFirst: false })
        .order("created_at", { ascending: true })
    ),
    run(db.from("classes").select("id, name, level, class_type, is_default_sales_class, teacher_id, teacher_name")),
    email ? run(db.from("users").select("email, name, role, is_active, created_at").eq("email", email).maybeSingle()) : null,
  ]);
  const all: any[] = lessons || [];
  const classList: any[] = classes || [];
  const trialIds = getTrialClassIds(classList);

  // Ziyaretçi (/deneme-dersi): deneme sınıfı + ilk 3 temanın A1 çalışma sayfaları
  if (!user) {
    return all
      .filter((l) => trialIds.has(l.class_id) || (l.level === "A1" && l.content_type === "digitalPackage"))
      .map((l) => {
        if (trialIds.has(l.class_id)) return l;
        const no = Number(String(l.title || "").trim().match(/^(\d+)/)?.[1] || 0);
        const free = no > 0 && no <= TRIAL_WORKSHEET_THEME_LIMIT * LESSONS_PER_THEME;
        return lock(l, { video: false, pdf: free, worksheet: () => free });
      });
  }

  // Öğretmen: yalnızca kendi sınıflarının dersleri (app/teacher/page.tsx ile aynı eşleşme)
  if (user.role === "teacher") {
    const me = [norm(user.email), norm(user.name)].filter(Boolean);
    const mine = new Set(classList.filter((c) => me.includes(norm(c.teacher_id)) || me.includes(norm(c.teacher_name))).map((c) => c.id));
    return all.filter((l) => mine.has(l.class_id));
  }

  const [orders, access] = await Promise.all([
    run(db.from("orders").select("*").eq("username", email).in("status", ["completed", "active"])),
    run(db.from("student_class_access").select("main_class_id").eq("username", email)),
  ]);
  const paid: any[] = orders || [];
  const slugOf = (o: any) => String(o.product_slug || "").toLowerCase();
  const myClassIds = new Set((access || []).map((a: any) => a.main_class_id).filter(Boolean));
  const myClasses = classList.filter((c) => myClassIds.has(c.id));
  const isLiveClass = (c: any) => (c.class_type || "live") === "live";

  const endInput = {
    username: String(email),
    registeredAt: user.created_at,
    hasLiveClass: myClasses.some(isLiveClass),
    inB1Class: myClasses.some((c) => c.name === B1_PROTECTED_CLASS_NAME),
  };
  const ended = (list: any[]) => {
    const ends = computeLevelAccessEnds({ ...endInput, orders: list });
    return new Set(LEVELS.filter((l) => !!ends[l] && new Date(ends[l] as string).getTime() <= Date.now()));
  };
  const expired = ended(paid);
  const paidExpired = ended(paid.filter((o) => !slugOf(o).includes("starter")));

  const ownedLevels = new Set<string>([...paid.flatMap((o) => levelsOfSlug(slugOf(o))), ...myClasses.map((c) => c.level)]);
  const liveOrders = paid.filter((o) => isLiveCourseSlug(slugOf(o)));
  const liveStudent = myClasses.some(isLiveClass) || liveOrders.length > 0;
  const liveLevels = new Set<string>([...myClasses.filter(isLiveClass).map((c) => c.level), ...liveOrders.flatMap((o) => levelsOfSlug(slugOf(o)))]);
  const defaultLiveIds = new Set(classList.filter((c) => c.is_default_sales_class && isLiveClass(c) && liveLevels.has(c.level)).map((c) => c.id));

  return all.map((l) => {
    if (trialIds.has(l.class_id)) return l;
    const level = l.level as AccessLevel;
    // Hiç siparişi ve sınıfı olmayan aktif öğrenci panelde her seviyeyi Başlangıç olarak görür
    if (user.is_active !== true || expired.has(level) || (ownedLevels.size > 0 && !ownedLevels.has(level))) return lock(l, CLOSED);

    const live = liveStudent && !paidExpired.has(level);
    const digital = paid
      .filter((o) => !isLiveCourseSlug(slugOf(o)) && levelsOfSlug(slugOf(o)).includes(level))
      .reduce((best, o) => {
        const s = slugOf(o);
        return Math.max(best, /master|zirve/.test(s) ? 3 : /practice|gelisim/.test(s) ? 2 : 1);
      }, 1);
    const mine = Math.max(digital, live ? 2 : 1);

    const isLiveLesson = l.content_type === "liveClass";
    const open = isLiveLesson
      ? live && (myClassIds.has(l.class_id) || (defaultLiveIds.has(l.class_id) && rank(l.package_type) === 1))
      : mine >= rank(l.package_type);
    if (!open) return lock(l, CLOSED);
    return lock(l, { ...OPEN, worksheet: (ws) => mine >= rank(ws.packageType || "practice") });
  });
}
