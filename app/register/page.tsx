"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { DIGITAL_SIMULATOR_VISIBLE, LIVE_ACADEMY_VISIBLE } from "@/lib/site-flags";
import { NAME_REJECT_MESSAGE, looksLikeBotName } from "@/lib/auth/signup-text";
import GoogleContinue from "../components/GoogleContinue";

type UserItem = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "student";
  isActive: boolean;
  createdAt: string;
};

const USERS_KEY = "users";

function getProductLabel(slug: string) {
  switch (slug) {
    case "live-a1":
      return "Canlı Akademi · A1";
    case "live-a2":
      return "Canlı Akademi · A2";
    case "live-b1":
      return "Canlı Akademi · B1";
    case "live-a1-a2":
      return "Canlı Akademi · A1 + A2";
    case "live-a2-b1":
      return "Canlı Akademi · A2 + B1";
    case "live-a1-a2-b1":
      return "Canlı Akademi · Tam Hazırlık";
    case "live-a1-aylik":
    case "live-a1-pesin":
    case "live-a1-kampanya":
    case "live-a1-kampanya-kart":
      return "A1 Canlı Online Kurs (2 ay · 56 ders)";
    case "a1-starter":
      return "Dijital Simülasyon · A1 Başlangıç";
    case "a2-starter":
      return "Dijital Simülasyon · A2 Başlangıç";
    case "b1-starter":
      return "Dijital Simülasyon · B1 Başlangıç";
    case "a1-practice":
      return "Dijital Simülasyon · A1 Gelişim";
    case "a2-practice":
      return "Dijital Simülasyon · A2 Gelişim";
    case "b1-practice":
      return "Dijital Simülasyon · B1 Gelişim";
    case "a1-master":
      return "Dijital Simülasyon · A1 Zirve";
    case "a2-master":
      return "Dijital Simülasyon · A2 Zirve";
    case "b1-master":
      return "Dijital Simülasyon · B1 Zirve";
    default:
      return slug;
  }
}

function getLevelFromSlug(slug: string) {
  if (slug.includes("a2")) return "A2";
  if (slug.includes("b1")) return "B1";
  return "A1";
}

// Bir paket seçimi sadece kısa süre önce (paket/fiyat sayfasından az önce
// gelindiyse) "taze" sayılır. Aksi halde localStorage'da günlerce/haftalarca
// kalabilen eski bir seçim, kullanıcı "Kayıt Ol"a tekrar bastığında paket
// ekranını atlayıp direkt forma düşürüyordu — bu da paketleri/fiyatları
// tekrar görmesini engelliyordu. Bu yüzden eski seçimleri artık yok sayıyoruz.
const PRODUCT_SELECTION_FRESHNESS_MS = 30 * 60 * 1000; // 30 dakika

function getFreshSelectedSlug(): string {
  if (typeof window === "undefined") return "";

  const selectedAt = Number(localStorage.getItem("product_selected_at") || 0);
  const isFresh =
    selectedAt > 0 && Date.now() - selectedAt < PRODUCT_SELECTION_FRESHNESS_MS;

  if (!isFresh) return "";

  return (
    localStorage.getItem("selected_product_slug") ||
    localStorage.getItem("selectedProductSlug") ||
    localStorage.getItem("pending_payment_slug") ||
    ""
  );
}

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

const freeStarterLevel = (searchParams.get("level") || "").toUpperCase();
// Kayıttan sonra dönülecek panel adresi (ör. aynı alıştırma). Yalnızca panel içi adresler kabul edilir.
const rawNext = searchParams.get("next") || "";
const safeNext = rawNext.startsWith("/dashboard") && !rawNext.startsWith("//") ? rawNext : "";

const isFreeStarter =
  searchParams.get("free") === "true" &&
  searchParams.get("package") === "starter" &&
  ["A1", "A2", "B1"].includes(freeStarterLevel);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Giriş sayfasındaki "Paketleri İncele" butonu ?adim=secim ile gelir;
  // bu durumda önceden seçilmiş bir paket olsa bile seçim ekranı gösterilir.
  const forceSelect = searchParams.get("adim") === "secim";
  const [step, setStep] = useState<"select" | "form">(
    forceSelect
      ? "select"
      : searchParams.get("free") === "true"
      ? "form"
      : "select"
  );
  const [selectedType, setSelectedType] = useState<"live" | "digital" | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<"A1" | "A2" | "B1" | null>(null);

  const [storedProduct, setStoredProduct] = useState("");
  useEffect(() => {
    const fresh = getFreshSelectedSlug();
    setStoredProduct(fresh);
    // Taze bir paket seçimi varsa doğrudan forma geç (localStorage sunucuda okunamadığı için burada).
    if (fresh && !forceSelect) setStep("form");
  }, [forceSelect]);
  // Ücretsiz başlangıç linkiyle gelindiyse paket URL'den, aksi halde son seçimden gelir.
  const selectedProduct = isFreeStarter ? `${freeStarterLevel.toLowerCase()}-starter` : storedProduct;
  const selectedIsFree = selectedProduct.endsWith("-starter");

  // Bot koruması: form açılınca sunucudan imzalı anahtar alınır. Sunucu 3 saniyeden genç anahtarı
  // kabul etmediği için hızlı dolduran (otomatik doldurma) öğrencide kalan süre burada beklenir.
  const [website, setWebsite] = useState(""); // gizli alan: yalnızca botlar doldurur
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const formToken = useRef<{ token: string; at: number } | null>(null);
  async function loadFormToken() {
    try {
      const res = await fetch("/api/auth/register", { cache: "no-store" });
      const data = await res.json();
      formToken.current = data?.token ? { token: data.token, at: Date.now() } : null;
    } catch {
      formToken.current = null;
    }
  }
  useEffect(() => {
    if (step === "form") loadFormToken();
  }, [step]);

  async function sendRegistration(payload: Record<string, unknown>) {
    if (!formToken.current) await loadFormToken();
    const wait = 3200 - (Date.now() - (formToken.current?.at || 0));
    if (wait > 0) await new Promise((done) => setTimeout(done, wait));
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, website, formToken: formToken.current?.token }),
    });
    return res.json().catch(() => null);
  }

  async function submitRegister() {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    try {
      await handleRegister();
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  async function handleRegister() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("Lütfen tüm alanları doldurun.");
      return;
    }

    if (looksLikeBotName(name)) {
      alert(NAME_REJECT_MESSAGE);
      return;
    }

    if (password.trim().length < 6) {
      alert("Şifre en az 6 karakter olmalı.");
      return;
    }

    if (!selectedProduct) {
      alert("Lütfen önce bir paket ve seviye seçin.");
      window.location.href = "/register?adim=secim";
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Kayıt sunucuda yapılır; şifre scrypt özetiyle saklanır.
    let registerResult: any = null;
    try {
      const payload = { name: name.trim(), email: normalizedEmail, password: password.trim(), isActive: isFreeStarter };
      registerResult = await sendRegistration(payload);
      // Sayfa uzun süre açık kaldıysa anahtar yenilenip bir kez daha denenir.
      if (registerResult?.code === "form_token") {
        formToken.current = null;
        registerResult = await sendRegistration(payload);
      }
    } catch {
      registerResult = null;
    }

    if (registerResult?.status !== "success") {
      alert(registerResult?.reason || "Kayıt oluşturulamadı. Lütfen biraz sonra tekrar deneyin ya da Google ile devam edin.");
      return;
    }

    await finishRegistration(normalizedEmail, name.trim());
  }

  // Kayıt sonrası ortak adımlar (e-posta veya Google ile kayıt): oturum, paket siparişi, yönlendirme.
  async function finishRegistration(normalizedEmail: string, displayName: string) {
    const selectedSlug = isFreeStarter
  ? `${freeStarterLevel.toLowerCase()}-starter`
  : getFreshSelectedSlug();

    localStorage.setItem(
      "mock_logged_user",
      JSON.stringify({
        username: normalizedEmail,
        role: "student",
        label: displayName,
        name: displayName,
      })
    );
if (selectedSlug) {
  localStorage.setItem("pending_payment_slug", selectedSlug);

  localStorage.setItem(
    "last_payment_attempt",
    JSON.stringify({
      username: normalizedEmail,
      slug: selectedSlug,
      time: Date.now(),
    })
  );

  const level =
    selectedSlug.toLowerCase().includes("b1")
      ? "B1"
      : selectedSlug.toLowerCase().includes("a2")
      ? "A2"
      : "A1";
await supabase.from("orders").insert({
  username: normalizedEmail,
  product_slug: selectedSlug,
  level,
  status: isFreeStarter ? "completed" : "pending_payment",
  is_activated: isFreeStarter ? true : false,
});
}

    if (isFreeStarter) {
  router.push(safeNext || "/dashboard");
  return;
}

router.push("/payment/pending");
  }

  // "Google ile devam et": hesap yoksa oluşturulur, varsa giriş yapılır.
  async function handleGoogle(credential: string) {
    if (!selectedProduct) {
      alert("Lütfen önce bir paket ve seviye seçin.");
      window.location.href = "/register?adim=secim";
      return;
    }
    let result: any = null;
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential, activate: isFreeStarter }),
      });
      result = await res.json().catch(() => null);
    } catch {
      result = null;
    }
    if (result?.status !== "success" || !result.user) {
      alert(result?.reason || "Google ile kayıt yapılamadı. Lütfen e-postayla kayıt olun.");
      return;
    }
    if (result.created) {
      await finishRegistration(result.user.email, result.user.name || result.user.email);
      return;
    }
    // Zaten kayıtlı: giriş yap
    localStorage.setItem(
      "mock_logged_user",
      JSON.stringify({ username: result.user.email, role: "student", label: result.user.name || result.user.email, name: result.user.name })
    );
    router.push(safeNext || "/dashboard");
  }

  if (step === "select") {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-amber-50 px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <img src="/images/logo.png" alt="Almanca Okulum" className="mx-auto h-12 w-auto" />
            <h1 className="mt-6 text-3xl font-black text-slate-900">Nasıl devam etmek istersiniz?</h1>
            <p className="mt-2 text-sm text-slate-500">{LIVE_ACADEMY_VISIBLE ? "Önce bir yol seçin, sonra seviyenizi belirleyin." : "Seviyenizi seçin, ücretsiz hesabınız hemen açılsın."}</p>
          </div>

          {!LIVE_ACADEMY_VISIBLE && DIGITAL_SIMULATOR_VISIBLE ? (
          <div className="rounded-3xl border-2 border-blue-200 bg-white p-6 shadow-sm">
            <div className="text-3xl mb-3">🎁</div>
            <h2 className="text-xl font-black text-slate-900">Ücretsiz başla</h2>
            <p className="mt-2 text-sm text-slate-500">
              Seviyeni seç, ücretsiz Başlangıç paketiyle hemen öğrenci paneline gir: video dersler, çalışma sayfaları,
              sınav hazırlık alıştırmaları ve Kelime Arenası.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {(["A1", "A2", "B1"] as const).map((lvl) => (
                <a
                  key={lvl}
                  href={`/register?level=${lvl}&package=starter&free=true`}
                  className="rounded-2xl bg-blue-600 py-4 text-center text-lg font-black text-white shadow transition hover:bg-blue-700"
                >
                  {lvl}
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400">Seviyeni bilmiyor musun? <a href="/almanca-seviye-tespit-sinavi" className="font-bold text-blue-600">Ücretsiz seviye tespit sınavı</a></p>
          </div>
          ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <button type="button" onClick={() => window.location.href = "/academy-live"}
              className="rounded-3xl border-2 border-orange-200 bg-white p-6 text-left shadow-sm hover:border-orange-400 hover:shadow-md transition">
              <div className="text-3xl mb-3">🎓</div>
              <h2 className="text-xl font-black text-slate-900">Canlı Akademi</h2>
              <p className="mt-2 text-sm text-slate-500">Öğretmenle canlı Zoom dersleri, konuşma kulübü ve mentor takip sistemi.</p>
            </button>
            {DIGITAL_SIMULATOR_VISIBLE ? (
            <button type="button" onClick={() => window.location.href = "/digital-simulation#paketler"}
              className="rounded-3xl border-2 border-blue-200 bg-white p-6 text-left shadow-sm hover:border-blue-400 hover:shadow-md transition">
              <div className="text-3xl mb-3">💻</div>
              <h2 className="text-xl font-black text-slate-900">Dijital Kurs</h2>
              <p className="mt-2 text-sm text-slate-500">Kendi hızında video dersler, TELC denemeleri ve dijital hazırlık sistemi. Başlangıç ücretsiz!</p>
            </button>
            ) : (
            <button type="button" onClick={() => window.location.href = "/deneme-dersi"}
              className="rounded-3xl border-2 border-emerald-200 bg-white p-6 text-left shadow-sm hover:border-emerald-400 hover:shadow-md transition">
              <div className="text-3xl mb-3">🎓</div>
              <h2 className="text-xl font-black text-slate-900">Ücretsiz Deneme Dersi</h2>
              <p className="mt-2 text-sm text-slate-500">Kayıt olmadan örnek canlı dersi izle, öğrenci panelini keşfet.</p>
            </button>
            )}
          </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
            <a href="/login" className="rounded-full border border-slate-200 bg-white px-5 py-2.5 font-bold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50">
              ← Giriş Sayfasına Dön
            </a>
            <a href="/" className="rounded-full border border-slate-200 bg-white px-5 py-2.5 font-bold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50">
              Ana Sayfa
            </a>
          </div>
        </div>
      </main>
    );
  }
return (
  <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-amber-50 px-4 py-8">
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center">
      <div className="grid w-full overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl lg:grid-cols-[1fr_0.95fr]">
        {/* SOL GÖRSEL ALAN */}
        <section className="hidden bg-slate-50 lg:block">
          <div className="flex h-full flex-col">
            <div className="relative h-[45%] overflow-hidden">
              <img
                src="/images/login-students.png"
                alt="TELC öğrencileri"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            <div className="flex flex-1 flex-col justify-center p-10">
              <p className="inline-flex w-fit rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
                Yeni öğrenci hesabı
              </p>

              <h1 className="mt-6 text-4xl font-black leading-tight text-slate-950">
                Almanca hazırlık sürecini bugün başlat.
              </h1>

              <p className="mt-5 text-base leading-8 text-slate-600">
                Hesabını oluştur, seçtiğin pakete eriş ve TELC hazırlık sistemine
                düzenli bir başlangıç yap.
              </p>

              <div className="mt-8 flex items-center gap-2">
                {[
                  {
                    title: "%100 TELC Uyumlu",
                    icon: (
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                        <path d="m9 12 2 2 4-5" />
                      </svg>
                    ),
                  },
                  {
                    title: "Akıllı Takip",
                    icon: (
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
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
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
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
                    <div className="text-blue-600">{item.icon}</div>
                    <span>{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SAĞ KAYIT FORMU */}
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
                Öğrenci Kaydı
              </p>

              <div className="mt-2 flex items-center justify-center gap-3 lg:justify-start">
                <h1 className="text-4xl font-black tracking-tight text-slate-950">
                  Kayıt Ol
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

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Hesabını oluştur; derslerine, TELC denemelerine ve öğrenci
                paneline erişmeye başla.
              </p>
            </div>

            {selectedProduct ? (
              <div className="mt-6 rounded-2xl border-2 border-blue-200 bg-blue-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Seçilen paket</p>
                    <p className="mt-1 text-lg font-black text-slate-900">{getProductLabel(selectedProduct)}</p>
                  </div>
                  {selectedIsFree && (
                    <span className="shrink-0 rounded-full bg-emerald-500 px-3 py-1 text-xs font-black text-white">Ücretsiz</span>
                  )}
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-600">
                  {selectedIsFree
                    ? "Kayıt olduğunda hesabın hemen açılır; kredi kartı gerekmez. Seviye: " + getLevelFromSlug(selectedProduct)
                    : "Kayıttan sonra ödeme adımına yönlendirileceksin. Seviye: " + getLevelFromSlug(selectedProduct)}
                </p>
                <a href="/register?adim=secim" className="mt-2 inline-block text-xs font-bold text-blue-700 underline">
                  Paketi / seviyeyi değiştir
                </a>
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border-2 border-amber-200 bg-amber-50 p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Paket seçilmedi</p>
                <p className="mt-1 text-sm text-slate-700">Kayıt olmadan önce seviyeni ve paketini seç.</p>
                <a href="/register?adim=secim" className="mt-2 inline-block rounded-xl bg-amber-500 px-4 py-2 text-xs font-black text-white hover:bg-amber-600">
                  Paket seç
                </a>
              </div>
            )}

            <div className="mt-7">
              <GoogleContinue onCredential={handleGoogle} text="signup_with" />
            </div>

            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                submitRegister();
              }}
            >
              {/* Ekranda görünmeyen tuzak alan; ekran okuyucu ve klavye de atlar */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <input tabIndex={-1} autoComplete="off" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Ad Soyad
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Adınız ve soyadınız"
                  name="name"
                  autoComplete="name"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Email
                </label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@mail.com"
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Şifre
                </label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="En az 6 karakter"
                  type="password"
                  name="new-password"
                  autoComplete="new-password"
                  minLength={6}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="disabled:opacity-60 w-full rounded-2xl bg-blue-600 px-5 py-4 text-sm font-black text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                {submitting ? "Kaydediliyor…" : "Kayıt Ol"}
              </button>

              <button
                type="button"
                onClick={() => router.push(safeNext ? `/login?next=${encodeURIComponent(safeNext)}` : "/login")}
                className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-black text-slate-700 transition hover:bg-slate-50"
              >
                Zaten hesabım var
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  </main>
);
}