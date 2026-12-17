"use client";

import { useEffect, useState } from "react";
import { REF_CODE_RE, REF_COOKIE } from "@/lib/ao-partner/config";

// "Arkadaşın seni davet etti" notu yalnızca indirim gerçekten uygulanacaksa görünür:
//   • Giriş yapmış kişi: sunucu, bu hesabın davetle açıldığını ve henüz kurs ödemesi olmadığını doğrular
//     (/api/a1-kurs → friendDiscount). Davet linkine tıklayan eski hesaplar ve kendi linkini açan kişi görmez.
//   • Giriş yapmamış ziyaretçi: linkteki ya da çerezdeki davet kodunun gerçekten var olduğu doğrulanır
//     (/api/ref-check). Kayıttan sonra indirim ödeme ekranında yine sunucuda kontrol edilir.
export default function FriendInviteNotice({ discount }: { discount: number }) {
  const [invited, setInvited] = useState(false);
  useEffect(() => {
    let alive = true;
    const show = (v: boolean) => alive && setInvited(v);
    try {
      const user = JSON.parse(localStorage.getItem("mock_logged_user") || "null");
      const username = String(user?.username || "").trim().toLowerCase();
      if (username) {
        fetch(`/api/a1-kurs?u=${encodeURIComponent(username)}`, { cache: "no-store" })
          .then((r) => r.json())
          .then((d) => show(d?.status === "success" && !!d.friendDiscount))
          .catch(() => {});
      } else {
        const fromUrl = new URLSearchParams(window.location.search).get("ref")?.trim().toUpperCase() || "";
        const m = document.cookie.match(new RegExp(`(?:^|; )${REF_COOKIE}=([^;]+)`));
        const code = fromUrl || (m ? decodeURIComponent(m[1]).toUpperCase() : "");
        if (REF_CODE_RE.test(code)) {
          fetch(`/api/ref-check?code=${encodeURIComponent(code)}`, { cache: "no-store" })
            .then((r) => r.json())
            .then((d) => show(!!d?.valid))
            .catch(() => {});
        }
      }
    } catch {
      /* yok say */
    }
    return () => {
      alive = false;
    };
  }, []);
  if (!invited) return null;
  return (
    <p data-role="friend-invite-notice" className="mt-2 rounded-2xl bg-emerald-600 p-3 text-center text-sm font-black text-white">
      🎁 Arkadaşın seni davet etti: ilk ödemende {discount.toLocaleString("tr-TR")} TL indirim!
    </p>
  );
}
