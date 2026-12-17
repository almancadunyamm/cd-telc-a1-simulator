"use client";

import { useEffect, useState } from "react";
import { REF_CODE_RE, REF_COOKIE } from "@/lib/ao-partner/config";

// Davet linkiyle gelen ziyaretçiye indirimini hatırlatır (çerez RefCapture tarafından bırakılır).
export default function FriendInviteNotice({ discount }: { discount: number }) {
  const [invited, setInvited] = useState(false);
  useEffect(() => {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("ref")?.trim().toUpperCase() || "";
      const m = document.cookie.match(new RegExp(`(?:^|; )${REF_COOKIE}=([^;]+)`));
      const code = fromUrl || (m ? decodeURIComponent(m[1]) : "");
      setInvited(REF_CODE_RE.test(code));
    } catch {
      /* yok say */
    }
  }, []);
  if (!invited) return null;
  return (
    <p data-role="friend-invite-notice" className="mt-2 rounded-2xl bg-emerald-600 p-3 text-center text-sm font-black text-white">
      🎁 Arkadaşın seni davet etti: ilk ödemende {discount.toLocaleString("tr-TR")} TL indirim!
    </p>
  );
}
