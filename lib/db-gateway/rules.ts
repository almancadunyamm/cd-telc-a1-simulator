import type { SupabaseClient } from "@supabase/supabase-js";
import { SPEAKING_CLUB_VISIBLE } from "@/lib/site-flags";

// Tarayıcıdan gelen veritabanı isteklerinde kim neyi görebilir / değiştirebilir?
// Buradaki filtreler istemcinin kendi filtrelerine VE ile eklenir; istemci onları kaldıramaz.

export type Caller = { role: "visitor" | "member" | "admin"; email: string };
export type Row = Record<string, unknown>;
type Filter = [column: string, value: string];
type Ctx = { me: string; db: SupabaseClient };

type Write = {
  columns: string[];
  /** Her satır için ek denetim (hangi kaydın kime ait olduğu) */
  check?: (row: Row, ctx: Ctx) => boolean | Promise<boolean>;
};
type TableRule = {
  read?: (ctx: Ctx) => Filter[] | Promise<Filter[]>;
  insert?: Write & { conflict?: string };
  update?: Write & { filter: (ctx: Ctx) => Filter[] | Promise<Filter[]> };
  remove?: (ctx: Ctx) => Filter[];
};

const quote = (v: string) => `"${v.replace(/["\\]/g, "\\$&")}"`;
const inList = (values: string[]) => `in.(${values.map(quote).join(",")})`;
const anyOf = (columns: string[], me: string): Filter => ["or", `(${columns.map((c) => `${c}.eq.${quote(me)}`).join(",")})`];
const own = (column: string) => ({ me }: Ctx): Filter[] => [[column, `eq.${me}`]];
const isMe = (column: string) => (row: Row, { me }: Ctx) => row[column] === me;

/** Konuşma Kulübü partnerlerim. partner_email'i yalnızca sunucu ve yönetici yazabildiği için güvenilirdir. */
async function partners({ me, db }: Ctx): Promise<string[]> {
  const [mine, theirs] = await Promise.all([
    db.from("speaking_progress").select("partner_email").eq("username", me).not("partner_email", "is", null),
    db.from("speaking_progress").select("username").eq("partner_email", me),
  ]);
  if (mine.error || theirs.error) throw mine.error || theirs.error;
  return [
    ...(mine.data || []).map((r: any) => String(r.partner_email)),
    ...(theirs.data || []).map((r: any) => String(r.username)),
  ].filter(Boolean);
}
/** Sınav hocası olarak bana atanan öğrenciler. */
async function examStudents({ me, db }: Ctx, waitingOnly: boolean): Promise<string[]> {
  let q = db.from("speaking_sinav_talepleri").select("username").eq("atanan_hoca", me);
  if (waitingOnly) q = q.eq("durum", "bekliyor");
  const { data, error } = await q;
  if (error) throw error;
  return (data || []).map((r: any) => String(r.username));
}
const speakingCircle = async (ctx: Ctx): Promise<Filter[]> => [
  ["username", inList(Array.from(new Set([ctx.me, ...(await partners(ctx)), ...(await examStudents(ctx, true))])))],
];
const SESSION_PEOPLE = ["kullanici1_email", "kullanici2_email", "konusan_email", "dinleyen_email"];
const mySessions = ({ me }: Ctx): Filter[] => [anyOf(SESSION_PEOPLE, me)];

/** Yöneticinin tarayıcıdan okuyabildiği tablolar */
export const ADMIN_READ = new Set([
  "users", "orders", "student_class_access", "classes", "teacher_lessons", "user_activity_ping",
  "speaking_requests", "speaking_progress", "speaking_matches", "speaking_partner_requests",
  "speaking_sinav_talepleri", "v_partner_degisiklik_talepleri",
]);
/** Yöneticinin tarayıcıdan yazabildiği tablolar (Konuşma Kulübü ekranları); diğerleri /api/admin/* üzerinden. */
export const ADMIN_WRITE = new Set([
  "speaking_requests", "speaking_progress", "speaking_matches", "speaking_partner_requests", "speaking_sinav_talepleri",
]);
/** users tablosunda istenebilecek sütunlar; şifre hiçbir rolde okunamaz. */
export const USER_COLUMNS = new Set(["id", "name", "email", "role", "is_active", "created_at", "teacher_type", "whatsapp"]);

export const MEMBER_RULES: Record<string, TableRule> = {
  // Kendi hesabım ve öğretmenlerin iletişim bilgisi
  users: { read: ({ me }) => [["or", `(email.eq.${quote(me)},role.eq.teacher)`]] },
  orders: { read: own("username") },
  student_class_access: { read: own("username") },
  classes: { read: () => [] },

  user_activity_ping: { read: own("username"), insert: { columns: ["username"], check: isMe("username") } },
  announcement_views: {
    read: own("user_email"),
    insert: { columns: ["announcement_id", "user_email"], check: isMe("user_email"), conflict: "announcement_id,user_email" },
  },
  mastery_progress: {
    read: own("student_key"),
    insert: { columns: ["student_key", "username", "level", "theme_id", "status"], check: isMe("student_key") },
  },
  word_progress: {
    read: own("user_email"),
    insert: {
      columns: ["user_email", "level", "tema_key", "dogru_sayisi", "toplam_soru", "tamamlandi", "learned_words", "last_played_date", "updated_at"],
      check: isMe("user_email"),
      conflict: "user_email,level,tema_key",
    },
    remove: own("user_email"),
  },
  word_leaderboard: {
    read: own("user_email"),
    insert: {
      columns: ["user_email", "level", "display_name", "toplam_dogru", "rozet_adi", "rozet_icon", "ogrenci_turu", "updated_at"],
      check: isMe("user_email"),
      conflict: "user_email,level",
    },
  },
  fino_progress: {
    read: own("username"),
    insert: {
      columns: ["username", "level", "station_id", "stars", "score", "completed_at"],
      check: isMe("username"),
      conflict: "username,level,station_id",
    },
  },

  // ── Konuşma Kulübü ── eşleştirmenin kendisi /api/speaking/match içinde yapılır.
  speaking_progress: {
    read: speakingCircle,
    insert: {
      columns: ["username", "level", "current_tema", "current_gorev", "gorev_tarihleri"],
      check: (row, ctx) => row.username === ctx.me && row.current_tema === 1 && row.current_gorev === 1,
    },
    // Görev onayı ve geri düşme iki partneri birlikte günceller; sınav hocası öğrencisini ilerletir.
    update: {
      columns: ["current_tema", "current_gorev", "sinav_bekleniyor", "son_bildirim_tarihi", "gorev_tarihleri", "son_sinav_tema", "rozet"],
      filter: speakingCircle,
    },
  },
  speaking_requests: {
    read: async (ctx) => [["user_email", inList([ctx.me, ...(await partners(ctx))])]],
    insert: {
      columns: ["user_email", "user_name", "tema_id", "level", "rol", "cinsiyet", "cinsiyet_tercihi", "musait_saat", "telefon", "durum"],
      check: (row, ctx) => row.user_email === ctx.me && row.durum === "bekliyor",
    },
    update: {
      columns: ["user_email", "user_name", "tema_id", "level", "rol", "cinsiyet", "cinsiyet_tercihi", "musait_saat", "telefon", "durum"],
      check: (row, ctx) =>
        (row.user_email === undefined || row.user_email === ctx.me) && (row.durum === undefined || row.durum === "bekliyor"),
      filter: ({ me }) => [["user_email", `eq.${me}`], ["durum", "eq.bekliyor"]],
    },
  },
  speaking_matches: { read: ({ me }) => [anyOf(["konusan_email", "dinleyen_email"], me)] },
  speaking_sessions: {
    read: mySessions,
    insert: {
      columns: [...SESSION_PEOPLE, "level", "tema_no", "gorev_no", "kullanici1_bildirdi", "kullanici2_bildirdi", "konusan_bildirdi", "dinleyen_bildirdi", "onaylandi"],
      check: async (row, ctx) => {
        if (row.kullanici1_email !== ctx.me || row.konusan_email !== ctx.me) return false;
        if (row.kullanici2_email !== row.dinleyen_email) return false;
        // Partnerin yerine bildirim yapılamaz
        if (row.kullanici2_bildirdi || row.dinleyen_bildirdi || row.onaylandi) return false;
        return row.dinleyen_email === "" || (await partners(ctx)).includes(String(row.dinleyen_email));
      },
    },
    update: {
      columns: ["kullanici1_bildirdi", "kullanici2_bildirdi", "konusan_bildirdi", "dinleyen_bildirdi", "onaylandi", "onay_tarihi"],
      filter: mySessions,
    },
  },
  speaking_partner_requests: {
    insert: {
      columns: ["username", "level", "mevcut_partner", "sebep", "durum"],
      check: (row, ctx) => row.username === ctx.me && row.durum === "bekliyor",
    },
  },
  speaking_sinav_talepleri: {
    read: ({ me }) => [anyOf(["username", "atanan_hoca"], me)],
    insert: {
      columns: ["username", "level", "sinav_tema_no", "durum", "ogrenci_telefon"],
      check: (row, ctx) => row.username === ctx.me && row.durum === "bekliyor",
    },
    update: { columns: ["durum", "sonuc"], filter: ({ me }) => [["atanan_hoca", `eq.${me}`], ["durum", "eq.bekliyor"]] },
  },
  speaking_exams: {
    insert: {
      columns: ["username", "level", "sinav_tema_no", "gecti"],
      check: async (row, ctx) => (await examStudents(ctx, false)).includes(String(row.username)),
    },
  },
};

// Konuşma Kulübü kapalıyken tablolarına tarayıcıdan hiç erişilmez (kayıtlar durur).
if (!SPEAKING_CLUB_VISIBLE) {
  for (const table of Object.keys(MEMBER_RULES)) if (table.startsWith("speaking_")) delete MEMBER_RULES[table];
  for (const set of [ADMIN_READ, ADMIN_WRITE]) {
    for (const table of [...set]) if (table.startsWith("speaking_") || table.startsWith("v_partner_")) set.delete(table);
  }
}

// Üye olmayan ziyaretçi: deneme sınıfı ve seviye tespit sınavı kaydı
export const VISITOR_RULES: Record<string, TableRule> = {
  classes: { read: () => [["class_type", "eq.trial"]] },
  level_test_attempts: {
    insert: { columns: ["status", "question_ids"] },
    // Kayıt yalnızca tahmin edilemeyen kimliğiyle güncellenir (bkz. route.ts: id filtresi zorunlu)
    update: {
      columns: [
        "status", "result_level", "result_sublevel", "a1_percent", "a2_percent", "b1_percent", "b2_percent",
        "total_weighted_score", "duration_seconds", "completed_at", "name", "phone", "email", "wants_contact",
        "clicked_course_button", "clicked_whatsapp_button",
      ],
      filter: () => [],
    },
  },
  level_test_answers: { insert: { columns: ["attempt_id", "question_id", "selected_answer", "is_correct"] } },
};
