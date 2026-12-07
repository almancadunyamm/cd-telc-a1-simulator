"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const adminCards = [
  {
    title: "Sipariş Aktivasyonu",
    description: "PayTR ödemesi otomatik tamamlanmayan/askıda kalan siparişleri elle aktif et.",
    href: "/admin/activate-orders",
    icon: "✅",
    accent: "#10b981",
  },
  {
    title: "Öğrenci Belgeleri",
    description: "Ücretli alınan belgeleri gör, istediğin öğrenciye ücretsiz belge oluştur, indir veya iptal et.",
    href: "/admin/belgeler",
    icon: "📄",
    accent: "#0F274E",
    tag: "Yeni",
  },
  {
    title: "Deneme Başvuruları",
    description: "Ücretsiz deneme dersine ad ve telefon bırakanlar; ara, WhatsApp'tan yaz, durumunu işaretle.",
    href: "/admin/deneme-basvurulari",
    icon: "🎓",
    accent: "#f97316",
    tag: "Yeni",
  },
  {
    title: "Şifremi Değiştir",
    description: "Yönetici hesabının giriş şifresini değiştir.",
    href: "/admin/sifre",
    icon: "🔑",
    accent: "#0F274E",
  },
  {
    title: "Davet Et, Kazan",
    description: "AO Partner ortakları, komisyonlar ve ödeme talepleri; ödemeyi yapıp Ödendi olarak işaretle.",
    href: "/admin/ao-partner",
    icon: "🤝",
    accent: "#224DE2",
    tag: "Yeni",
  },
  {
    title: "Sınıf Yönetimi",
    description: "Sınıf oluştur, öğretmen ata, varsayılanı belirle.",
    href: "/admin/classes",
    icon: "🏫",
    accent: "#3b82f6",
  },
  {
    title: "Öğrenci Sınıf Atama",
    description: "Öğrencileri canlı kurs veya dijital sınıflara ata.",
    href: "/admin/students",
    icon: "👤",
    accent: "#8b5cf6",
  },
  {
    title: "Öğrenci Yönetimi",
    description: "Tüm öğrencileri görüntüle, durumları takip et.",
    href: "/admin/student-management",
    icon: "🎓",
    accent: "#a855f7",
  },
  {
    title: "Konuşma Kulübü",
    description: "Partner talep eden öğrencileri eşleştir.",
    href: "/admin/speaking-matches",
    icon: "🎙️",
    accent: "#14b8a6",
  },
  {
    title: "Öğretmen Yönetimi",
    description: "Öğretmen hesapları ve giriş bilgilerini yönet.",
    href: "/admin/teachers",
    icon: "👨‍🏫",
    accent: "#f97316",
  },
  {
    title: "Öğretmen Paneli",
    description: "Ders kayıtları, PDF ve ödev içerikleri ekle.",
    href: "/teacher",
    icon: "🎥",
    accent: "#ef4444",
  },
  {
    title: "SSS Yönetimi",
    description: "Ana sayfadaki sık sorulan soruları düzenle.",
    href: "/admin/faqs",
    icon: "❓",
    accent: "#ec4899",
  },
  {
    title: "Footer SEO",
    description: "Footer başlıkları, açıklamalar ve bağlantılar.",
    href: "/admin/footer",
    icon: "🧠",
    accent: "#6366f1",
  },
  {
    title: "Sınav Talepleri",
    description: "Sınav hocası talep eden öğrencileri gör ve hoca ata.",
    href: "/admin/sinav-talepleri",
    icon: "🎓",
    accent: "#f59e0b",
    tag: "Yeni",
  },
  {
    title: "Duyurular",
    description: "Tüm kullanıcılara gösterilecek duyuruları yönet.",
    href: "/admin/announcements",
    icon: "📢",
    accent: "#8b5cf6",
    tag: "Yeni",
  },
  {
    title: "TELC Simülasyon",
    description: "Deneme sınavı soru setlerini ve içerikleri yönet.",
    href: "/admin/telc",
    icon: "📝",
    accent: "#06b6d4",
    soon: true,
  },
];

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

  if (!allowed) return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
    </main>
  );

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 rounded-3xl bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-black uppercase tracking-[0.2em] text-blue-700">
                  Almanca Okulum — Admin
                </span>
              </div>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl">
                Yönetim Merkezi
              </h1>
              <p className="mt-3 max-w-md text-sm text-slate-600">
                Sipariş, sınıf, öğrenci ve içerik yönetimi tek panelde.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-right">
                <p className="text-xs text-slate-500">Şu an</p>
                <p className="text-2xl font-black tabular-nums text-slate-900">{time}</p>
              </div>
              <Link
                href="/admin/activate-orders"
                className="rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-emerald-600/20 transition-all hover:scale-105 hover:bg-emerald-500"
              >
                ✅ Siparişler
              </Link>
            </div>
          </div>
        </div>

        {/* CANLI SAYAÇ */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs font-black uppercase tracking-wider text-slate-500">
                Şu An Online · Dijital
              </p>
            </div>
            <p className="mt-2 text-3xl font-black text-slate-900">
              {statsError ? "—" : onlineStats === null ? "…" : onlineStats.digital}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs font-black uppercase tracking-wider text-slate-500">
                Şu An Online · Canlı Kurs
              </p>
            </div>
            <p className="mt-2 text-3xl font-black text-slate-900">
              {statsError ? "—" : onlineStats === null ? "…" : onlineStats.live}
            </p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <p className="text-xs font-black uppercase tracking-wider text-blue-700">
              Bugün Toplam Kullanan
            </p>
            <p className="mt-2 text-3xl font-black text-slate-900">
              {statsError ? "—" : onlineStats === null ? "…" : onlineStats.todayTotal}
            </p>
          </div>
        </div>
        {statsError && (
          <div className="-mt-4 mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <p className="font-black">⚠️ Aktivite takibi okunamıyor</p>
            <p className="mt-1">
              Online sayacı ve öğrencilerin İlerleme sekmesindeki aktif süre/seri çalışmıyor.
              Supabase'de <code className="rounded bg-amber-100 px-1">user_activity_ping</code> tablosunu
              ve okuma iznini (select policy) kontrol et.
            </p>
            {statsErrorDetail && (
              <p className="mt-1 text-xs text-amber-700">Hata: {statsErrorDetail}</p>
            )}
          </div>
        )}
        {!statsError && noActivityToday && (
          <div className="-mt-4 mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <p className="font-black">⚠️ Bugün hiç aktivite kaydı gelmedi</p>
            <p className="mt-1">
              Bugün öğrenci paneline giren olduysa, panel aktivite kaydı yazamıyor olabilir.
              Supabase'de <code className="rounded bg-amber-100 px-1">user_activity_ping</code> tablosunun
              ekleme iznini (insert policy) kontrol et. Öğrencilere bu uyarı gösterilmez.
            </p>
          </div>
        )}

        {/* KARTLAR */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {adminCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
              style={{ "--accent": card.accent } as React.CSSProperties}
            >
              {/* Accent glow */}
              <div
                className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-10 blur-2xl transition-opacity group-hover:opacity-20"
                style={{ backgroundColor: card.accent }}
              />

              <div className="relative">
                {/* İkon + rozet */}
                <div className="mb-4 flex items-start justify-between gap-2">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-xl shadow-sm"
                    style={{ backgroundColor: card.accent + "1a", border: `1px solid ${card.accent}44` }}
                  >
                    {card.icon}
                  </div>
                  {card.tag && (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-black text-emerald-700">
                      {card.tag}
                    </span>
                  )}
                  {card.soon && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-black text-amber-700">
                      Yakında
                    </span>
                  )}
                </div>

                <h2 className="text-sm font-black leading-snug text-slate-900">
                  {card.title}
                </h2>
                <p className="mt-1.5 text-xs leading-5 text-slate-500">
                  {card.description}
                </p>

                <div
                  className="mt-4 flex items-center gap-1 text-xs font-black opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ color: card.accent }}
                >
                  Panele Git
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* ALT BİLGİ ÇUBUĞU */}
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-500">
              Hızlı Erişim
            </p>
            <div className="space-y-2">
              {[
                { label: "Bekleyen siparişler", href: "/admin/activate-orders" },
                { label: "Öğrenci sınıf ata", href: "/admin/students" },
                { label: "Yeni sınıf oluştur", href: "/admin/classes" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-600 transition-all hover:bg-slate-100 hover:text-slate-900"
                >
                  {item.label}
                  <span className="text-slate-400">→</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-500">
              Sistem Durumu
            </p>
            {[
              { label: "Supabase DB", status: "Aktif" },
              { label: "Vercel Deploy", status: "Canlı" },
              { label: "PayTR (Kredi Kartı)", status: "Canlı" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between border-b border-slate-100 py-2 last:border-0">
                <span className="text-xs text-slate-500">{item.label}</span>
                <div className="flex items-center gap-1.5">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-emerald-600">{item.status}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-blue-700">
              Öncelikli İşlem
            </p>
            <h3 className="text-base font-black leading-snug text-slate-900">
              Canlı kurs öğrencilerini sisteme bağla
            </h3>
            <p className="mt-2 text-xs leading-5 text-slate-600">
              Ödeme yapan öğrenciler aktivasyon panelinden onaylandıktan sonra ders kayıtlarına erişebilir.
            </p>
            <Link
              href="/admin/activate-orders"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-black text-white transition-all hover:bg-blue-500"
            >
              Aktivasyon Paneline Git →
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}