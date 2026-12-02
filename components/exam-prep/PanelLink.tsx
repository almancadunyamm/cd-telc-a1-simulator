"use client";

// Herkese açık sayfalardan dijital içeriğe geçiş: misafiri ücretsiz kayda,
// giriş yapmış öğrenciyi panele götürür.
import type { ReactNode } from "react";

export default function PanelLink({
  level,
  next,
  className,
  children,
}: {
  level: string;
  /** kayıt / giriş sonrası açılacak panel adresi (ör. aynı alıştırma) */
  next?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={`/register?level=${level}&package=starter&free=true${next ? `&next=${encodeURIComponent(next)}` : ""}`}
      rel="nofollow"
      className={className}
      onClick={(e) => {
        try {
          if (window.localStorage.getItem("mock_logged_user")) {
            e.preventDefault();
            window.location.href = next || "/dashboard";
          }
        } catch {
          /* misafir */
        }
      }}
    >
      {children}
    </a>
  );
}
