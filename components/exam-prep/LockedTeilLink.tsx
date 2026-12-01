"use client";

// Herkese açık sayfalarda kilitli bölüm (Teil 2+) bağlantısı: misafiri ücretsiz kayda,
// giriş yapmış öğrenciyi panele götürür (bütün alıştırmalar panelde).
import type { ReactNode } from "react";

export default function LockedTeilLink({ level, className, children }: { level: string; className?: string; children: ReactNode }) {
  const registerHref = `/register?level=${level}&package=starter&free=true`;
  return (
    <a
      href={registerHref}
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
