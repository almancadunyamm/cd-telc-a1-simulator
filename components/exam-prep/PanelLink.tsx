"use client";

// Herkese açık sayfalardan dijital içeriğe geçiş: misafiri ücretsiz kayda,
// giriş yapmış öğrenciyi panele götürür.
import type { ReactNode } from "react";

export default function PanelLink({ level, className, children }: { level: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={`/register?level=${level}&package=starter&free=true`}
      rel="nofollow"
      className={className}
      onClick={(e) => {
        try {
          if (window.localStorage.getItem("mock_logged_user")) {
            e.preventDefault();
            window.location.href = "/dashboard";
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
