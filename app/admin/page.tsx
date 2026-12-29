"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { SPEAKING_CLUB_VISIBLE } from "@/lib/site-flags";
import { adminPost } from "@/lib/admin/api";
import { supabase } from "@/lib/supabase";

type Overview = {
  students: number | null;
  newStudents7d: number | null;
  paidWaiting: number | null;
  pendingPayment: number | null;
  salesToday: number | null;
  sales7d: number | null;
  trialNew: number | null;
  examRequests: number | null;
  reviews: number | null;
};

type OnlinePerson = { username: string; name: string | null; lastSeen: string; className: string | null; live: boolean };
type OnlineStats = {
  digital: number;
  live: number;
  todayTotal: number;
  digitalList: OnlinePerson[];
  liveList: OnlinePerson[];
  todayList: OnlinePerson[];
};
type ListKind = "digital" | "live" | "today";

// Bir öğrenci "online" sayılır, eğer son 3 dakika içinde panelden ping
// göndermişse (bkz. dashboard/page.tsx içindeki heartbeat). Bu eşik,
// sekmesini kapatan bir öğrencinin çok uzun süre "online" görünmesini
// engelliyor ama gereksiz sık sorgu da yaratmıyor.
const ONLINE_THRESHOLD_MS = 3 * 60 * 1000;

// Türkiye (UTC+3, DST uygulanmıyor) takvim gününün başlangıcını UTC ISO
// olarak döner — "bugün toplam kaç kişi" sorgusu buna göre filtrelenir.
function getTodayStartIsoForTurkey(): string {
  const TR_OFFSET_MS = 3 * 60 * 60 * 1000;
  const now = new Date();
  const trNow = new Date(now.getTime() + TR_OFFSET_MS);
  const trMidnightUtc = Date.UTC(trNow.getUTCFullYear(), trNow.getUTCMonth(), trNow.getUTCDate());
  return new Date(trMidnightUtc - TR_OFFSET_MS).toISOString();
}

export default function AdminHomePage() {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);
  const [time, setTime] = useState("");
  const [onlineStats, setOnlineStats] = useState<OnlineStats | null>(null);
  const [statsError, setStatsError] = useState(false);
  const [statsErrorDetail, setStatsErrorDetail] = useState("");
  // Bugün hiç aktivite kaydı yoksa: öğrenci panelinden kayıt yazılamıyor olabilir
  const [noActivityToday, setNoActivityToday] = useState(false);
  const [overview, setOverview] = useState<Overview | null>(null);
  const [openList, setOpenList] = useState<ListKind | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("mock_logged_user");
    const user = raw ? JSON.parse(raw) : null;
    if (!user || user.role !== "admin") {
      router.replace("/login");
      return;
    }
    setAllowed(true);

    const tick = () => setTime(new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }));
    tick();
    const interval = setInterval(tick, 10000);
    return () => clearInterval(interval);
  }, [router]);

  useEffect(() => {
    if (!allowed) return;

    let cancelled = false;

    async function loadOnlineStats() {
      const onlineThresholdMs = Date.now() - ONLINE_THRESHOLD_MS;
      const todayStartIso = getTodayStartIsoForTurkey();

      // Bugünün bütün ping'leri: hem "şu an online" hem "bugün kullanan" buradan çıkar
      // Panel ~90 sn'de bir kayıt yazdığı için gün içinde binlerce satır olabilir:
      // Supabase tek sorguda en fazla 1000 satır verir, bu yüzden sayfa sayfa okunur.
      const todayPings: { username: string; seen_at: string }[] = [];
      let todayError: { message?: string } | null = null;
      for (let page = 0; page < 30; page++) {
        const { data, error } = await supabase
          .from("user_activity_ping")
          .select("username, seen_at")
          .gte("seen_at", todayStartIso)
          .order("seen_at", { ascending: false })
          .range(page * 1000, page * 1000 + 999);
        if (error) {
          todayError = error;
          break;
        }
        todayPings.push(...((data || []) as any[]));
        if (!data || data.length < 1000) break;
      }

      if (cancelled) return;

      if (todayError) {
        // Tablo yok ya da okuma izni yok
        setStatsError(true);
        setStatsErrorDetail(String(todayError.message || ""));
        return;
      }

      setStatsErrorDetail("");
      setNoActivityToday(todayPings.length === 0);

      // Kişi başına en son görülme
      const lastSeen = new Map<string, string>();
      for (const p of todayPings) {
        const prev = lastSeen.get(p.username);
        if (!prev || String(p.seen_at) > prev) lastSeen.set(p.username, String(p.seen_at));
      }
      const todayUsernames = Array.from(lastSeen.keys());

      if (todayUsernames.length === 0) {
        setOnlineStats({ digital: 0, live: 0, todayTotal: 0, digitalList: [], liveList: [], todayList: [] });
        setStatsError(false);
        return;
      }

      const [{ data: accessRows }, { data: classRows }, { data: userRows }] = await Promise.all([
        supabase
          .from("student_class_access")
          .select("username, main_class_id, extra_class_access")
          .in("username", todayUsernames),
        supabase.from("classes").select("id, class_type, name"),
        supabase.from("users").select("email, name").in("email", todayUsernames),
      ]);

      if (cancelled) return;

      const classById = new Map<string, any>((classRows || []).map((c: any) => [c.id, c]));
      const nameByEmail = new Map<string, string>((userRows || []).map((u: any) => [u.email, u.name]));

      const people: OnlinePerson[] = todayUsernames.map((username) => {
        const access = (accessRows || []).find((a: any) => a.username === username);
        const classIds: string[] = access ? [access.main_class_id, ...(access.extra_class_access || [])].filter(Boolean) : [];
        const liveClass = classIds.map((id) => classById.get(id)).find((c) => c?.class_type === "live");
        return {
          username,
          name: nameByEmail.get(username) || null,
          lastSeen: lastSeen.get(username)!,
          className: liveClass?.name || null,
          live: !!liveClass,
        };
      });
      people.sort((x, y) => (x.lastSeen < y.lastSeen ? 1 : -1));

      const online = people.filter((p) => new Date(p.lastSeen).getTime() >= onlineThresholdMs);
      const liveList = online.filter((p) => p.live);
      const digitalList = online.filter((p) => !p.live);

      setOnlineStats({
        digital: digitalList.length,
        live: liveList.length,
        todayTotal: people.length,
        digitalList,
        liveList,
        todayList: people,
      });
      setStatsError(false);
    }

    loadOnlineStats();
    const statsInterval = setInterval(loadOnlineStats, 20000);
    return () => {
      cancelled = true;
      clearInterval(statsInterval);
    };
  }, [allowed]);

  // Genel Bakış sayıları (her biri ayrı; biri okunamazsa "—" görünür)
  useEffect(() => {
    if (!allowed) return;
    let cancelled = false;
    async function loadOverview() {
      const todayIso = getTodayStartIsoForTurkey();
      const weekIso = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
      const count = async (q: any): Promise<number | null> => {
        try {
          const { count: c, error } = await q;
          return error || (c !== null && c !== undefined && !Number.isFinite(c)) ? null : c ?? 0;
        } catch {
          return null;
        }
      };
      const head = { count: "exact" as const, head: true };
      const [students, newStudents7d, paidWaiting, pendingPayment, salesToday, sales7d, trialNew, examRequests, reviews] = await Promise.all([
        count(supabase.from("users").select("id", head).eq("role", "student")),
        count(supabase.from("users").select("id", head).eq("role", "student").gte("created_at", weekIso)),
        count(supabase.from("orders").select("id", head).eq("status", "paid_waiting_activation")),
        count(supabase.from("orders").select("id", head).eq("status", "pending_payment").is("trash_at", null).gte("created_at", weekIso)),
        count(supabase.from("orders").select("id", head).eq("status", "completed").gt("amount", 0).gte("created_at", todayIso)),
        count(supabase.from("orders").select("id", head).eq("status", "completed").gt("amount", 0).gte("created_at", weekIso)),
        adminPost("/api/admin/content", { action: "leads-new-count" }).then((r) => (r.status === "success" ? Number(r.count) : null)),
        SPEAKING_CLUB_VISIBLE ? count(supabase.from("speaking_sinav_talepleri").select("id", head).eq("durum", "bekliyor")) : 0,
        adminPost("/api/admin/yorumlar", { action: "pending-count" }).then((r) => (r.status === "success" ? Number(r.count) : null)),
      ]);
      if (!cancelled) setOverview({ students, newStudents7d, paidWaiting, pendingPayment, salesToday, sales7d, trialNew, examRequests, reviews });
    }
    loadOverview();
    const t = setInterval(loadOverview, 60000);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
  }, [allowed]);

  if (!allowed) return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
    </main>
  );

  const n = (v: number | null | undefined) => (overview === null ? "…" : v === null || v === undefined ? "—" : String(v));
  const todos = overview
    ? [
        { count: overview.paidWaiting, label: "ödemesi alınmış, aktivasyon bekleyen sipariş", href: "/admin/activate-orders", tone: "emerald" },
        { count: overview.trialNew, label: "yeni deneme dersi başvurusu", href: "/admin/deneme-basvurulari", tone: "orange" },
        { count: overview.reviews, label: "onay bekleyen öğrenci yorumu", href: "/admin/yorumlar", tone: "blue" },
        { count: overview.examRequests, label: "bekleyen konuşma sınavı talebi", href: "/admin/sinav-talepleri", tone: "blue" },
      ].filter((t) => (t.count || 0) > 0)
    : [];

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 sm:py-8">
      <div className="mx-auto max-w-7xl">

        {/* BAŞLIK */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-black uppercase tracking-[0.2em] text-blue-700">Almanca Okulum — Admin</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Genel Bakış</h1>
            <p className="mt-1 text-sm text-slate-600">Bütün yönetim sayfalarına sol üstteki ☰ menüden ulaşabilirsin.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-right">
            <p className="text-xs text-slate-500">Şu an</p>
            <p className="text-2xl font-black tabular-nums text-slate-900">{time}</p>
          </div>
        </div>

        {/* BEKLEYEN İŞLER */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" data-role="admin-todos">
          <p className="text-xs font-black uppercase tracking-wider text-slate-500">Bekleyen işler</p>
          {overview === null ? (
            <p className="mt-2 text-sm text-slate-400">Yükleniyor…</p>
          ) : todos.length === 0 ? (
            <p className="mt-2 text-sm font-semibold text-emerald-700">✓ Şu anda bekleyen iş yok.</p>
          ) : (
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {todos.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                    t.tone === "emerald" ? "bg-emerald-50 text-emerald-800 hover:bg-emerald-100" : t.tone === "orange" ? "bg-orange-50 text-orange-800 hover:bg-orange-100" : "bg-blue-50 text-blue-800 hover:bg-blue-100"
                  }`}
                >
                  <span className="text-2xl font-black tabular-nums">{t.count}</span>
                  <span className="leading-snug">{t.label}</span>
                  <span className="ml-auto">→</span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* ÖĞRENCİ VE SATIŞ */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" data-role="admin-overview">
          <OverviewCard label="Toplam öğrenci" value={n(overview?.students)} href="/admin/student-management" />
          <OverviewCard label="Son 7 günde yeni kayıt" value={n(overview?.newStudents7d)} href="/admin/student-management" />
          <OverviewCard label="Bugünkü ücretli satış" value={n(overview?.salesToday)} href="/admin/activate-orders" />
          <OverviewCard label="Son 7 günde ücretli satış" value={n(overview?.sales7d)} href="/admin/activate-orders" />
        </div>

        {/* CANLI SAYAÇ (sayıya tıklayınca kişiler) */}
        <div className="mb-6 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {([
            { kind: "digital" as const, label: "Şu An Online · Dijital", value: onlineStats?.digital, live: true },
            { kind: "live" as const, label: "Şu An Online · Canlı Kurs", value: onlineStats?.live, live: true },
            { kind: "today" as const, label: "Bugün Toplam Kullanan", value: onlineStats?.todayTotal, live: false },
          ]).map((c) => (
            <button
              key={c.kind}
              type="button"
              data-role={`online-${c.kind}`}
              disabled={statsError || onlineStats === null}
              onClick={() => setOpenList(c.kind)}
              className={`rounded-2xl border p-5 text-left shadow-sm transition-colors disabled:cursor-default ${
                c.live ? "border-slate-200 bg-white hover:border-emerald-300" : "border-blue-200 bg-blue-50 hover:border-blue-400"
              }`}
            >
              <div className="flex items-center gap-2">
                {c.live && <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />}
                <p className={`text-xs font-black uppercase tracking-wider ${c.live ? "text-slate-500" : "text-blue-700"}`}>{c.label}</p>
              </div>
              <p className="mt-2 text-3xl font-black text-slate-900">
                {statsError ? "—" : onlineStats === null ? "…" : c.value}
              </p>
              {!statsError && onlineStats !== null && (
                <p className="mt-1 text-xs font-semibold text-slate-500">Kişileri görmek için tıkla →</p>
              )}
            </button>
          ))}
        </div>
        {statsError && (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <p className="font-black">⚠️ Aktivite takibi okunamıyor</p>
            <p className="mt-1">
              Online sayacı ve öğrencilerin İlerleme sekmesindeki aktif süre/seri çalışmıyor.
              Supabase&apos;de <code className="rounded bg-amber-100 px-1">user_activity_ping</code> tablosunu
              ve okuma iznini (select policy) kontrol et.
            </p>
            {statsErrorDetail && <p className="mt-1 text-xs text-amber-700">Hata: {statsErrorDetail}</p>}
          </div>
        )}
        {!statsError && noActivityToday && (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <p className="font-black">⚠️ Bugün hiç aktivite kaydı gelmedi</p>
            <p className="mt-1">
              Bugün öğrenci paneline giren olduysa, panel aktivite kaydı yazamıyor olabilir.
              Supabase&apos;de <code className="rounded bg-amber-100 px-1">user_activity_ping</code> tablosunun
              ekleme iznini (insert policy) kontrol et. Öğrencilere bu uyarı gösterilmez.
            </p>
          </div>
        )}

        {/* ALT BİLGİ */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-500">Hızlı Erişim</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                { label: "✅ Sipariş aktivasyonu", href: "/admin/activate-orders" },
                { label: "🎓 Öğrenci yönetimi", href: "/admin/student-management" },
                { label: "👤 Öğrenci sınıf ata", href: "/admin/students" },
                { label: "📢 Duyurular", href: "/admin/announcements" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-700 transition-all hover:bg-slate-100 hover:text-slate-900"
                >
                  {item.label}
                  <span className="text-slate-400">→</span>
                </Link>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Son 7 günde ödeme ekranında bekleyen (tamamlanmamış) sipariş: <strong>{n(overview?.pendingPayment)}</strong>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-500">Sistem Durumu</p>
            {[
              { label: "Supabase DB", status: "Aktif" },
              { label: "Vercel Deploy", status: "Canlı" },
              { label: "PayTR (Kredi Kartı)", status: "Canlı" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between border-b border-slate-100 py-2 last:border-0">
                <span className="text-sm text-slate-500">{item.label}</span>
                <div className="flex items-center gap-1.5">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="text-sm font-bold text-emerald-600">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {openList && onlineStats && (
        <OnlineListModal
          kind={openList}
          people={openList === "digital" ? onlineStats.digitalList : openList === "live" ? onlineStats.liveList : onlineStats.todayList}
          onClose={() => setOpenList(null)}
        />
      )}
    </main>
  );
}

function agoText(iso: string): string {
  const sec = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (sec < 60) return "şimdi";
  const min = Math.round(sec / 60);
  if (min < 60) return `${min} dk önce`;
  return new Date(iso).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
}

function OnlineListModal({ kind, people, onClose }: { kind: ListKind; people: OnlinePerson[]; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const title = kind === "digital" ? "Şu an online · Dijital" : kind === "live" ? "Şu an online · Canlı Kurs" : "Bugün paneli kullananlar";
  return (
    <div className="fixed inset-0 z-[10002] flex items-end justify-center bg-slate-900/40 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-role="online-list"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[85vh] w-full flex-col rounded-t-2xl bg-white shadow-xl sm:max-w-lg sm:rounded-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <p className="text-lg font-black text-slate-900">{title}</p>
            <p className="text-xs text-slate-500">
              {`${people.length} kişi · ${kind === "today" ? "Türkiye saatiyle bugün" : "son 3 dakikada panelde"} · liste 20 sn'de bir yenilenir`}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Kapat" className="rounded-lg px-2 py-1 text-lg text-slate-500 hover:bg-slate-100">✕</button>
        </div>
        <div className="overflow-y-auto px-2 py-2">
          {people.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-slate-500">Şu anda kimse yok.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {people.map((p) => (
                <li key={p.username} className="flex items-center justify-between gap-3 px-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">{p.name || p.username}</p>
                    <p className="truncate text-xs text-slate-500">
                      {p.name ? p.username : ""}
                      {kind === "today" && (
                        <span className={`${p.name ? "ml-1.5" : ""} rounded-full px-1.5 py-0.5 text-[10px] font-bold ${p.live ? "bg-violet-100 text-violet-700" : "bg-slate-100 text-slate-600"}`}>
                          {p.live ? "Canlı kurs" : "Dijital"}
                        </span>
                      )}
                      {p.className && <span className="ml-1.5">· {p.className}</span>}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-slate-500">{agoText(p.lastSeen)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function OverviewCard({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <Link href={href} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-blue-300 sm:p-5">
      <p className="text-xs font-black uppercase leading-snug tracking-wider text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-black tabular-nums text-slate-900">{value}</p>
    </Link>
  );
}
