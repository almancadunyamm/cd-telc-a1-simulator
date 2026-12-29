"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PaytrCheckoutModal from "@/components/PaytrCheckoutModal";
import { formatTL, isA1CourseSlug } from "@/lib/billing/a1-live-campaign";
import { A1_SALE_SLUG } from "@/lib/billing/a1-sale";
import { getPricedProduct } from "@/lib/billing/pricing";

function readPendingSlug(): string {
  const slug =
    localStorage.getItem("pending_payment_slug") ||
    localStorage.getItem("selected_product_slug") ||
    localStorage.getItem("selectedProductSlug") ||
    "";
  // Eski A1 ürünleri (aylık / peşin) satışta değil: tarayıcıda kalmış seçim güncel kursa çevrilir
  return isA1CourseSlug(slug) ? A1_SALE_SLUG : slug;
}

export default function PaymentPendingPage() {
  const router = useRouter();
  const [checkoutSlug, setCheckoutSlug] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [selected, setSelected] = useState<{ label: string; price: string; isA1: boolean } | null>(null);

  useEffect(() => {
    const slug = readPendingSlug();
    const product = getPricedProduct(slug);
    if (product && product.amountKurus > 0) {
      setSelected({ label: product.label, price: formatTL(product.amountKurus / 100), isA1: slug === A1_SALE_SLUG });
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("mock_logged_user");
    fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    router.push("/");
  }

  function handlePayment() {
    const rawUser = localStorage.getItem("mock_logged_user");

    if (!rawUser) {
      router.push("/login");
      return;
    }

    const user = JSON.parse(rawUser);

    const slug = readPendingSlug();

    if (!slug) {
      alert("Seçilen paket bulunamadı. Lütfen paketi tekrar seçin.");
      return;
    }

    setUsername(String(user.username || "").trim().toLowerCase());
    setCheckoutSlug(slug);
  }

  return (
    <main className="relative min-h-screen bg-slate-100">
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-slate-100 blur-sm opacity-70">
  <div className="mx-auto flex min-h-screen max-w-7xl gap-6 px-6 py-8">
    <aside className="w-64 rounded-3xl bg-white p-6 shadow-xl">
      <h2 className="text-2xl font-black text-blue-700">Almanca Okulum</h2>
      <p className="mt-1 text-sm text-slate-500">Öğrenci Paneli</p>

      <div className="mt-10 space-y-4 text-sm font-bold text-slate-600">
        <div className="rounded-2xl bg-blue-600 px-4 py-3 text-white">🏠 Ana Sayfa</div>
        <div>🎬 Dersler</div>
        <div>📚 PDF Merkezi</div>
        <div>📝 Deneme Sınavları</div>
        <div>🎤 Pratik</div>
        <div>📊 İlerleme</div>
      </div>
    </aside>

    <section className="flex-1">
      <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white shadow-xl">
        <h1 className="text-4xl font-black">Almanca panelin hazır 👋</h1>
        <p className="mt-3 text-white/90">
          Dersler, PDF materyalleri, konuşma görevleri ve kelime takibi burada.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-white/20 p-5">
            <p className="text-sm">Video Dersler</p>
            <p className="mt-3 text-3xl font-black">🔒</p>
          </div>

          <div className="rounded-2xl bg-white/20 p-5">
            <p className="text-sm">PDF Materyalleri</p>
            <p className="mt-3 text-3xl font-black">🔒</p>
          </div>

          <div className="rounded-2xl bg-white/20 p-5">
            <p className="text-sm">Sınav Denemeleri</p>
            <p className="mt-3 text-3xl font-black">🔒</p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-6 shadow-xl">
          <h3 className="text-xl font-black">Bugünkü Önerilen Ders</h3>
          <p className="mt-4 text-slate-500">İlk dersine ödeme sonrası başla.</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-xl">
          <h3 className="text-xl font-black">Günlük Koçluk Görevleri</h3>
          <p className="mt-4 text-slate-500">Premium görevlerin burada açılır.</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-xl">
          <h3 className="text-xl font-black">Konuşma Pratiği</h3>
          <p className="mt-4 text-slate-500">Öğretmen desteği burada görünür.</p>
        </div>
      </div>
    </section>
  </div>
</div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-2xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 text-3xl">
            🔒
          </div>

          <h1 className="mt-5 text-2xl font-black text-slate-900">
            Devam etmek için ödeme adımını tamamla
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Hesabın oluşturuldu. Ödeme adımını tamamladıktan sonra derslere erişim sağlayabileceksin.
          </p>

          {selected && (
            <div className="mt-5 rounded-2xl bg-slate-50 p-4" data-role="selected-package">
              <p className="font-black text-slate-900">{selected.label}</p>
              <p className="mt-0.5 text-2xl font-black text-blue-600">{selected.price}</p>
              {selected.isA1 && (
                <a href="/a1-canli-kurs" className="mt-1 inline-block text-sm font-bold text-slate-500 underline hover:text-slate-800">
                  Kurs bilgileri
                </a>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={handlePayment}
            className="mt-6 w-full rounded-2xl bg-blue-600 px-5 py-4 text-sm font-black text-white hover:bg-blue-700"
          >
            💳 Kredi Kartı ile Ödeme Yap
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-3 w-full rounded-2xl border border-slate-300 px-5 py-4 text-sm font-black text-slate-700 hover:bg-slate-50"
          >
            Çıkış Yap
          </button>
        </div>
      </div>

      <PaytrCheckoutModal
        open={!!checkoutSlug}
        slug={checkoutSlug}
        username={username}
        onClose={() => setCheckoutSlug(null)}
        onSuccess={() => {
          setCheckoutSlug(null);
          localStorage.removeItem("pending_payment_slug");
          router.push("/dashboard");
        }}
      />
    </main>
  );
}