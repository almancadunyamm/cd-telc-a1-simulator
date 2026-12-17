"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PaytrCheckoutModal from "@/components/PaytrCheckoutModal";
import CampaignPaymentChoice from "@/components/a1-campaign/CampaignPaymentChoice";
import { A1_CAMPAIGN_SLUG, isA1CampaignSlug } from "@/lib/billing/a1-live-campaign";
import { supabase } from "@/lib/supabase";

function readPendingSlug(): string {
  return (
    localStorage.getItem("pending_payment_slug") ||
    localStorage.getItem("selected_product_slug") ||
    localStorage.getItem("selectedProductSlug") ||
    ""
  );
}

export default function PaymentPendingPage() {
  const router = useRouter();
  const [checkoutSlug, setCheckoutSlug] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  // A1 canlı kurs kampanyası: ödeme yöntemi seçimi (havale / kredi kartı)
  const [campaign, setCampaign] = useState<{ username: string; name: string } | null>(null);

  useEffect(() => {
    if (!isA1CampaignSlug(readPendingSlug())) return;
    try {
      const user = JSON.parse(localStorage.getItem("mock_logged_user") || "null");
      if (!user?.username) return;
      setCampaign({
        username: String(user.username).trim().toLowerCase(),
        name: String(user.name || user.label || "").trim(),
      });
    } catch {
      /* oturum okunamadı: klasik ekran gösterilir */
    }
  }, []);

  // Zaten hesabı olan öğrenci kampanya sayfasından geldiyse kayıt adımında sipariş açılmadı;
  // havale seçince yöneticinin görebilmesi için "ödeme bekliyor" siparişi burada açılır.
  function handleHavaleSelected() {
    if (!campaign) return;
    const flagKey = "a1_campaign_order_needed";
    if (localStorage.getItem(flagKey) !== campaign.username) return;
    localStorage.removeItem(flagKey);
    supabase
      .from("orders")
      .insert({
        username: campaign.username,
        product_slug: A1_CAMPAIGN_SLUG,
        level: "A1",
        status: "pending_payment",
        is_activated: false,
      })
      .then(({ error }) => {
        if (error) console.error("Kampanya siparişi kaydedilemedi:", error.message);
      });
  }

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
      <p className="mt-1 text-sm text-slate-500">TELC Hazırlık Paneli</p>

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
        <h1 className="text-4xl font-black">TELC hazırlık panelin hazır 👋</h1>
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
            <p className="text-sm">TELC Denemeleri</p>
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
        {campaign ? (
          <div className="my-8 w-full max-w-lg rounded-3xl bg-white p-5 shadow-2xl sm:p-8">
            <CampaignPaymentChoice
              username={campaign.username}
              displayName={campaign.name}
              onHavaleSelected={handleHavaleSelected}
              onCardPayment={(slug) => {
                setUsername(campaign.username);
                setCheckoutSlug(slug);
              }}
            />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-bold">
              <a href="/a1-canli-kurs" className="text-slate-500 hover:text-slate-800">← Kurs bilgileri</a>
              <button type="button" onClick={handleLogout} className="text-slate-500 hover:text-slate-800">
                Çıkış yap
              </button>
            </div>
          </div>
        ) : (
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
        )}
      </div>

      <PaytrCheckoutModal
        open={!!checkoutSlug}
        slug={checkoutSlug}
        username={username}
        onClose={() => setCheckoutSlug(null)}
        onSuccess={() => {
          setCheckoutSlug(null);
          localStorage.removeItem("pending_payment_slug");
          localStorage.removeItem("a1_campaign_order_needed");
          router.push("/dashboard");
        }}
      />
    </main>
  );
}