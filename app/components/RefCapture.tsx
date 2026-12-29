"use client";

import { useEffect } from "react";
import { REFERRAL_OPEN } from "@/lib/site-flags";
import { REF_CODE_RE, REF_COOKIE, REF_COOKIE_DAYS } from "@/lib/ao-partner/config";

// Davet Et, Kazan: ?ref=KOD ile gelen ziyaretçiye 30 günlük çerez bırakır.
// Kişi bu süre içinde kaydolursa (e-posta veya Google) sunucu onu davet edene bağlar.
// Son tıklanan geçerli davet bağlantısı geçerlidir. Kişisel veri içermez.
export default function RefCapture() {
  useEffect(() => {
    if (!REFERRAL_OPEN) return;
    try {
      const code = new URLSearchParams(window.location.search).get("ref")?.trim().toUpperCase();
      if (!code || !REF_CODE_RE.test(code)) return;
      const secure = window.location.protocol === "https:" ? "; secure" : "";
      document.cookie = `${REF_COOKIE}=${code}; path=/; max-age=${REF_COOKIE_DAYS * 86400}; samesite=lax${secure}`;
    } catch {
      /* yok say */
    }
  }, []);
  return null;
}
