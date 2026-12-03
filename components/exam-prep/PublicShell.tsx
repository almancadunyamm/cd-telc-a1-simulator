import type { ReactNode } from "react";
import Footer from "@/app/components/Footer";

export const SITE_URL = "https://almancaokulum.com";

export type Crumb = { label: string; href?: string };

// Herkese açık Sınav Hazırlık sayfalarının ortak çerçevesi (başlık, menü, breadcrumb, footer).
export default function PublicShell({ crumbs, children }: { crumbs: Crumb[]; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 text-slate-950">
      <header className="mb-6 border-b border-[#E3E9F5] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:py-4">
          <a href="/" className="shrink-0" aria-label="Almanca Okulum ana sayfa">
            <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-9 w-auto object-contain max-[380px]:h-8 sm:h-11" />
          </a>
          <nav aria-label="Ana menü" className="flex items-center gap-1 sm:gap-3">
            <a href="/register" className="whitespace-nowrap rounded-xl px-3 py-2 text-[15px] font-bold text-[#121D34] hover:bg-[#F5F8FD] max-[380px]:px-2 max-[380px]:text-sm sm:px-4">
              Kayıt ol
            </a>
            <a
              href="/login"
              className="whitespace-nowrap rounded-xl border border-[#DCE4F5] px-3.5 py-2 text-[15px] font-bold text-[#224DE2] hover:border-[#224DE2] max-[380px]:px-2.5 max-[380px]:text-sm sm:px-5"
            >
              Giriş yap
            </a>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 pb-10">
        <nav aria-label="breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-xs font-bold text-slate-500">
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1">
              {i > 0 && <span className="px-1 text-slate-300">›</span>}
              {c.href ? (
                <a href={c.href} className="hover:text-blue-600">{c.label}</a>
              ) : (
                <span className="text-slate-800">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        {children}
      </div>
      <Footer />
    </main>
  );
}
