"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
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
};

type OnlineStats = {
  digital: number;
  live: number;
  todayTotal: number;
};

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
      const onlineThresholdIso = new Date(Date.now() - ONLINE_THRESHOLD_MS).toISOString();
      const todayStartIso = getTodayStartIsoForTurkey();

      const [{ data: onlinePings, error: onlineError }, { data: todayPings, error: todayError }] =
        await Promise.all([
          supabase.from("user_activity_ping").select("username").gte("seen_at", onlineThresholdIso),
          supabase.from("user_activity_ping").select("username").gte("seen_at", todayStartIso),
        ]);

      if (cancelled) return;

      if (onlineError || todayError) {
        // Tablo yok ya da okuma izni yok
        setStatsError(true);
        setStatsErrorDetail(String((onlineError || todayError)?.message || ""));
        return;
      }

      setStatsErrorDetail("");
      setNoActivityToday((todayPings || []).length === 0);

      const onlineUsernames = Array.from(new Set((onlinePings || []).map((p: any) => p.username)));
      const todayUsernames = new Set((todayPings || []).map((p: any) => p.username));

      if (onlineUsernames.length === 0) {
        setOnlineStats({ digital: 0, live: 0, todayTotal: todayUsernames.size });
        setStatsError(false);
        return;
      }

      const [{ data: accessRows }, { data: classRows }] = await Promise.all([
        supabase
          .from("student_class_access")
          .select("username, main_class_id, extra_class_access")
          .in("username", onlineUsernames),
        supabase.from("classes").select("id, class_type"),
      ]);

      if (cancelled) return;

      const liveClassIds = new Set(
        (classRows || []).filter((c: any) => c.class_type === "live").map((c: any) => c.id)
      );

      let live = 0;
      let digital = 0;

      for (const username of onlineUsernames) {
        const access = (accessRows || []).find((a: any) => a.username === username);
        const classIds = access ? [access.main_class_id, ...(access.extra_class_access || [])] : [];
        const isLive = classIds.some((id: string) => liveClassIds.has(id));
        if (isLive) live++;
        else digital++;
      }

      setOnlineStats({ digital, live, todayTotal: todayUsernames.size });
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
      const [students, newStudents7d, paidWaiting, pendingPayment, salesToday, sales7d, trialNew, examRequests] = await Promise.all([
        count(supabase.from("users").select("id", head).eq("role", "student")),
        count(supabase.from("users").select("id", head).eq("role", "student").gte("created_at", weekIso)),
        count(supabase.from("orders").select("id", head).eq("status", "paid_waiting_activation")),
        count(supabase.from("orders").select("id", head).eq("status", "pending_payment").is("trash_at", null).gte("created_at", weekIso)),
        count(supabase.from("orders").select("id", head).eq("status", "completed").gt("amount", 0).gte("created_at", todayIso)),
        count(supabase.from("orders").select("id", head).eq("status", "completed").gt("amount", 0).gte("created_at", weekIso)),
        count(supabase.from("trial_leads").select("id", head).eq("status", "yeni")),
        count(supabase.from("speaking_sinav_talepleri").select("id", head).eq("durum", "bekliyor")),
      ]);
      if (!cancelled) setOverview({ students, newStudents7d, paidWaiting, pendingPayment, salesToday, sales7d, trialNew, examRequests });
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

        {/* CANLI SAYAÇ */}
        <div className="mb-6 grid gap-3 sm:grid-cols-3 sm:gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <p className="text-xs font-black uppercase tracking-wider text-slate-500">Şu An Online · Dijital</p>
            </div>
            <p className="mt-2 text-3xl font-black text-slate-900">
              {statsError ? "—" : onlineStats === null ? "…" : onlineStats.digital}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <p className="text-xs font-black uppercase tracking-wider text-slate-500">Şu An Online · Canlı Kurs</p>
            </div>
            <p className="mt-2 text-3xl font-black text-slate-900">
              {statsError ? "—" : onlineStats === null ? "…" : onlineStats.live}
            </p>
          </div>
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <p className="text-xs font-black uppercase tracking-wider text-blue-700">Bugün Toplam Kullanan</p>
            <p className="mt-2 text-3xl font-black text-slate-900">
              {statsError ? "—" : onlineStats === null ? "…" : onlineStats.todayTotal}
            </p>
          </div>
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
    </main>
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
