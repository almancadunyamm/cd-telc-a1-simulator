"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { A1_CAMPAIGN_SLUG } from "@/lib/billing/a1-live-campaign";

// "Kayıt ol" butonu: paketi seçili hale getirir ve kayıt formuna götürür.
// Zaten giriş yapmış öğrenci doğrudan ödeme yöntemi seçimine gider.
export default function CampaignCta() {
  const router = useRouter();
  const [loggedUser, setLoggedUser] = useState<string | null>(null);

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("mock_logged_user") || "null");
      if (u?.username && (u.role || "student") === "student") setLoggedUser(String(u.username).trim().toLowerCase());
    } catch {
      /* yok say */
    }
  }, []);

  function start() {
    localStorage.setItem("selected_product_slug", A1_CAMPAIGN_SLUG);
    localStorage.setItem("selectedProductSlug", A1_CAMPAIGN_SLUG);
    localStorage.setItem("pending_payment_slug", A1_CAMPAIGN_SLUG);
    localStorage.setItem("product_selected_at", String(Date.now()));
    if (loggedUser) {
      // Kayıt adımı olmadığı için sipariş, havale seçilince ödeme ekranında açılır.
      localStorage.setItem("a1_campaign_order_needed", loggedUser);
      router.push("/payment/pending");
      return;
    }
    router.push("/register");
  }

  return (
    <button
      type="button"
      onClick={start}
      data-role="a1-campaign-register"
      className="mt-5 w-full rounded-2xl bg-[#224DE2] px-5 py-4 text-base font-black text-white shadow-md hover:bg-[#1a3fc0]"
    >
      {loggedUser ? "Ödeme yöntemini seç →" : "Hemen kayıt ol →"}
    </button>
  );
}
