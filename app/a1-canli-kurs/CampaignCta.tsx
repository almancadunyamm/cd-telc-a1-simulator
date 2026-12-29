"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { selectA1Course } from "@/lib/billing/a1-sale";

// "Kayıt ol" butonu: A1 canlı kursu seçili hale getirir ve kayıt formuna götürür.
// Zaten giriş yapmış öğrenci doğrudan ödeme adımına gider.
export default function CampaignCta() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("mock_logged_user") || "null");
      setLoggedIn(!!u?.username && (u.role || "student") === "student");
    } catch {
      /* yok say */
    }
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        selectA1Course();
        router.push(loggedIn ? "/payment/pending" : "/register");
      }}
      data-role="a1-campaign-register"
      className="mt-4 w-full rounded-2xl bg-[#224DE2] px-5 py-4 text-base font-black text-white shadow-md hover:bg-[#1a3fc0]"
    >
      Kursa kayıt ol
    </button>
  );
}
