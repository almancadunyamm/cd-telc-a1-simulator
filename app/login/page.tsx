"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DIGITAL_SIMULATOR_VISIBLE } from "@/lib/site-flags";
import GoogleContinue from "../components/GoogleContinue";

// Girişten sonra dönülecek panel adresi (?next=/dashboard?...). Yalnızca panel içi adresler kabul edilir.
function nextTarget(): string {
  if (typeof window === "undefined") return "/dashboard";
  const n = new URLSearchParams(window.location.search).get("next") || "";
  return (n.startsWith("/dashboard") || n === "/ao-partner") && !n.startsWith("//") ? n : "/dashboard";
}

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Oturumu dolan öğrenci panelden buraya yönlendirilir (lib/supabase.ts)
  const [sessionEnded, setSessionEnded] = useState(false);
  useEffect(() => {
    setSessionEnded(new URLSearchParams(window.location.search).get("oturum") === "doldu");
  }, []);

  async function handleLogin() {
    if (!email || !password) {
      alert("Email ve şifre zorunlu.");
      return;
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Sunucu tarafı giriş (şifreler özetli saklanır). Sunucu anahtarı yoksa eski yönteme düşülür.
    let serverResult: any = null;
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizedEmail, password }),
      });
      serverResult = await res.json().catch(() => null);
    } catch {
      serverResult = null;
    }

    // ADMIN
    if (serverResult?.status === "success" && serverResult.admin) {
      localStorage.setItem(
        "mock_logged_user",
        JSON.stringify({
          username: serverResult.admin.username,
          role: "admin",
          label: serverResult.admin.label,
          ...(serverResult.admin.name ? { name: serverResult.admin.name } : {}),
        })
      );

      // İlk girişte (veya şifre sıfırlandıysa) önce şifre değiştirme ekranı
      router.push(serverResult.mustChangePassword ? "/admin/sifre?ilk=1" : "/admin");
      return;
    }

    // TEACHER
    const rawTeachers = localStorage.getItem("admin_teachers");
    const teachers = rawTeachers ? JSON.parse(rawTeachers) : [];

    const teacher = teachers.find((t: any) => {
  const teacherEmail = String(t.email || "")
    .trim()
    .toLowerCase();

  const teacherPassword = String(t.password || "").trim();

  return teacherEmail === normalizedEmail && teacherPassword === password.trim();
});

    if (teacher) {
      localStorage.setItem(
        "mock_logged_user",
        JSON.stringify({
          username: teacher.email,
          role: "teacher",
          label: teacher.name,
          name: teacher.name,
          teacherId: String(teacher.teacherId || teacher.email || "")
  .trim()
  .toLowerCase(),
        })
      );

      router.push("/teacher");
      return;
    }

    // STUDENT - sadece kayıtlı öğrenci girebilir

let foundStudent: any = null;

if (serverResult?.status === "success" && serverResult.user) {
  foundStudent = serverResult.user;
} else {
  alert(serverResult?.reason || "Giriş kontrolü yapılamadı. Lütfen biraz sonra tekrar deneyin.");
  return;
}



    if (!foundStudent) {
      alert("Kayıt bulunamadı. Lütfen önce kayıt olun veya bilgilerinizi kontrol edin.");
      return;
    }

    const isAdminEmail = normalizedEmail === "almancadunyamm@gmail.com";

localStorage.setItem(
  "mock_logged_user",
  JSON.stringify({
    username: foundStudent.email || foundStudent.username || normalizedEmail,
    role: isAdminEmail ? "admin" : foundStudent.role || "student",
    label: foundStudent.name || foundStudent.email || normalizedEmail,
    name: foundStudent.name,
    teacherId:
      foundStudent.role === "teacher"
        ? String(foundStudent.email || normalizedEmail).trim().toLowerCase()
        : undefined,
  })
);

    const pendingSlug =
      localStorage.getItem("pending_payment_slug") ||
      localStorage.getItem("selected_product_slug") ||
      localStorage.getItem("selectedProductSlug");

    if (pendingSlug) {
  localStorage.setItem("pending_payment_slug", pendingSlug);
}

if (foundStudent.role === "teacher") {
  router.push("/teacher");
  return;
}

document.cookie = `mock_logged_user_email=${encodeURIComponent(foundStudent.email || normalizedEmail)}; path=/; max-age=86400`;
router.push(nextTarget());
  }
  // "Google ile giriş": yalnızca kayıtlı öğrenci hesapları; hesap yoksa kayıt sayfasına yönlendirilir.
  async function handleGoogle(credential: string) {
    let result: any = null;
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential, loginOnly: true }),
      });
      result = await res.json().catch(() => null);
    } catch {
      result = null;
    }
    if (result?.status === "notfound") {
      alert("Bu Google hesabıyla kayıt bulunamadı. Ücretsiz kayıt sayfasına yönlendiriliyorsunuz.");
      window.location.href = "/register?adim=secim";
      return;
    }
    if (result?.status !== "success" || !result.user) {
      alert(result?.reason || "Google ile giriş yapılamadı. Lütfen e-posta ve şifreyle deneyin.");
      return;
    }
    localStorage.setItem(
      "mock_logged_user",
      JSON.stringify({ username: result.user.email, role: "student", label: result.user.name || result.user.email, name: result.user.name })
    );
    document.cookie = `mock_logged_user_email=${encodeURIComponent(result.user.email)}; path=/; max-age=86400`;
    router.push(nextTarget());
  }

return (
  <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-amber-50 px-4 py-8">
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center">
      <div className="grid w-full overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl lg:grid-cols-[1fr_0.95fr]">
        {/* SOL SOFT MARKA ALANI */}
        <section className="hidden bg-slate-50 lg:block">
  <div className="flex h-full flex-col">
    
    {/* ÜST GÖRSEL */}
    <div className="relative h-[45%] overflow-hidden">
      <img
        src="/images/login-students.png"
        alt="TELC öğrencileri"
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
    </div>

    {/* ALT İÇERİK */}
    <div className="flex flex-1 flex-col justify-between p-10">
      <div>
        <p className="inline-flex rounded-full bg-blue-100 px-3 py-2 text-sm font-bold text-blue-700">
          Premium TELC Hazırlık Platformu
        </p>

        <h1 className="mt-6 text-4xl font-black leading-tight text-slate-950">
          TELC sınavına profesyonel şekilde hazırlan.
        </h1>

        <p className="mt-5 text-base leading-8 text-slate-600">
          Dijital denemeler, canlı dersler, performans analizi ve modern
          çalışma sistemiyle Almanca öğrenme sürecini daha düzenli ve verimli hale getir.
        </p>

      </div>

      {/* ALT İSTATİSTİK */}
      <div className="mt-8 flex items-center gap-2">
  {[
    {
      title: "%100 TELC Uyumlu",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-5" />
        </svg>
      ),
    },

    {
      title: "Akıllı Takip",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 19V5" />
          <path d="M9 19V9" />
          <path d="M14 19V3" />
          <path d="M19 19v-7" />
        </svg>
      ),
    },

    {
      title: "Uzman Eğitmen",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M16 21v-2a4 4 0 0 0-8 0v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
  ].map((item) => (
    <div
      key={item.title}
      className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-[13px] font-semibold text-slate-700 shadow-sm"
    >
      <div className="text-blue-600">
        {item.icon}
      </div>

      <span>{item.title}</span>
    </div>
  ))}
</div>
    </div>
  </div>
</section>

        {/* SAĞ GİRİŞ FORMU */}
        <section className="p-6 sm:p-10">
          <div className="mb-8 flex justify-center lg:hidden">
            <a href="/">
              <img
                src="/images/logo.png"
                alt="Almanca Okulum"
                className="h-16 w-auto object-contain"
              />
            </a>
          </div>

          <div className="mx-auto max-w-md">
            <div className="text-center lg:text-left">
              <p className="text-sm font-bold text-blue-600">
                Öğrenci Paneli
              </p>

              <h2 className="mt-2 text-3xl font-black text-slate-950">
                <div className="flex items-center gap-3">
  <h1 className="text-4xl font-black tracking-tight text-slate-950">
    Tekrar hoş geldin
  </h1>

  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-blue-500 shadow-lg shadow-blue-500/30">
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
    </svg>
  </div>
</div>
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Hesabına giriş yaparak derslerine, sınavlarına ve çalışma
                planına ulaşabilirsin.
              </p>
{sessionEnded && (
  <p role="status" className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800">
    Güvenlik için yeniden giriş yapman gerekiyor. İlerlemen ve paketin olduğu gibi duruyor.
  </p>
)}
            </div>

            <div className="mt-8">
              <GoogleContinue onCredential={handleGoogle} text="signin_with" />
            </div>

            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin();
              }}
            >
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-600">
                  Email
                </label>

                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@mail.com"
                  type="email"
                  name="email"
                  autoComplete="username"
                  inputMode="email"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-600">
                  Şifre
                </label>

                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Şifrenizi girin"
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-blue-600 px-5 py-4 text-sm font-black text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Giriş Yap
              </button>
            </form>

            {!DIGITAL_SIMULATOR_VISIBLE && (
            <a
              href="/deneme-dersi"
              className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm transition hover:bg-emerald-100"
            >
              <span>
                <span className="block font-black text-emerald-900">🎓 Ücretsiz Deneme Dersi</span>
                <span className="mt-1 block text-emerald-800">
                  Kayıt olmadan örnek dersi izle ve öğrenci panelini keşfet.
                </span>
              </span>
              <span className="shrink-0 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-black text-white">
                Başla →
              </span>
            </a>
            )}

            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm">
  <p className="font-bold text-slate-900">
    Henüz öğrenci hesabın yok mu?
  </p>

  <p className="mt-1 text-slate-600">
    Sana uygun paketi seçerek hemen kayıt oluşturabilirsin.
  </p>

  <a
    href="/register?adim=secim"
    className="mt-3 inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800"
  >
    Paketleri İncele
  </a>
</div>
            <div className="mt-6 rounded-2xl bg-blue-50 p-4 text-sm text-blue-900">
              <p className="font-black">Bugün ne yapabilirsin?</p>
              <p className="mt-1 leading-6">
                Yeni bir konu öğren, bir deneme çöz veya konuşma ödevini öğretmenine gönder.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs font-semibold text-slate-500 lg:justify-start">
              <span>Güvenli giriş</span>
              <span>•</span>
              <span>Canlı ders</span>
              <span>•</span>
              <span>Dijital TELC hazırlık</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  </main>
);
}