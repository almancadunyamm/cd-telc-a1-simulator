"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ADMIN_HOME, ADMIN_MENU, activeAdminItem } from "@/lib/admin/menu";

// Admin paneli kabuğu: öğrenci panelindeki gibi üst çubukta ☰, soldan açılan yarı saydam menü.
// Bütün /admin sayfalarını sarar. Yönetici değilse yalnızca sayfanın kendisi gösterilir (sayfa kendi yönlendirmesini yapar).
export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/admin";
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [open, setOpen] = useState(false);
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setPortalReady(true);
    try {
      const u = JSON.parse(localStorage.getItem("mock_logged_user") || "null");
      setIsAdmin(u?.role === "admin");
    } catch {
      setIsAdmin(false);
    }
  }, [pathname]);

  // Sayfa değişince menüyü kapat
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Esc ile kapat, açıkken arka plan kaymasın
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!isAdmin) return <>{children}</>;

  const active = activeAdminItem(pathname);

  function logout() {
    localStorage.removeItem("mock_logged_user");
    fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    router.push("/login");
  }

  const itemClass = (href: string) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors ${
      active.href === href ? "bg-blue-600 text-white shadow-sm" : "text-slate-700 hover:bg-white/80"
    }`;

  return (
    <>
      <header className="sticky top-0 z-[9000] border-b border-slate-200 bg-white/90 backdrop-blur" data-role="admin-topbar">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2.5 sm:px-4">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            data-role="admin-menu-toggle"
            className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-blue-500"
          >
            <span className={`block h-0.5 w-5 rounded bg-slate-800 transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 rounded bg-slate-800 transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 rounded bg-slate-800 transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
          <p className="min-w-0 flex-1 truncate text-[15px] font-black text-slate-900" data-role="admin-section">
            <span className="mr-1.5 max-[379px]:hidden" aria-hidden="true">{active.icon}</span>
            {active.title}
          </p>
          <Link href="/admin" className="shrink-0" aria-label="Genel Bakış">
            <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-6 w-auto sm:h-8" />
          </Link>
        </div>
      </header>

      {children}

      {portalReady &&
        createPortal(
          <>
            <div
              onClick={() => setOpen(false)}
              aria-hidden="true"
              className={`fixed inset-0 z-[10000] bg-slate-900/30 transition-opacity duration-200 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
            />
            <nav
              aria-label="Admin menüsü"
              data-role="admin-drawer"
              aria-hidden={!open}
              className={`fixed inset-y-0 left-0 z-[10001] flex w-[80vw] max-w-[310px] flex-col border-r border-white/60 bg-white/75 shadow-2xl backdrop-blur-xl transition-transform duration-200 ${open ? "translate-x-0" : "-translate-x-full"}`}
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 px-3 py-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Menüyü kapat"
                  data-role="admin-menu-close"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-lg text-slate-600 hover:bg-white/80"
                >
                  ✕
                </button>
                <span className="text-sm font-black uppercase tracking-wider text-slate-500">Admin</span>
                <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-6 w-auto" />
              </div>

              <div className="flex-1 overflow-y-auto px-3 py-3">
                <Link href={ADMIN_HOME.href} className={itemClass(ADMIN_HOME.href)} data-role="admin-menu-home">
                  <span className="w-6 text-center" aria-hidden="true">{ADMIN_HOME.icon}</span>
                  {ADMIN_HOME.title}
                </Link>
                {ADMIN_MENU.map((g) => (
                  <div key={g.label} className="mt-4">
                    <p className="px-3 pb-1 text-[11px] font-black uppercase tracking-wider text-slate-400">{g.label}</p>
                    <div className="grid gap-0.5">
                      {g.items.map((it) => (
                        <Link key={it.href} href={it.href} className={itemClass(it.href)}>
                          <span className="w-6 text-center" aria-hidden="true">{it.icon}</span>
                          <span className="min-w-0 flex-1 truncate">{it.title}</span>
                          {it.tag && active.href !== it.href && (
                            <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-black text-emerald-700">{it.tag}</span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-200/70 p-3">
                <button
                  type="button"
                  onClick={logout}
                  data-role="admin-menu-logout"
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50/80"
                >
                  <span className="w-6 text-center" aria-hidden="true">⎋</span>
                  Çıkış Yap
                </button>
              </div>
            </nav>
          </>,
          document.body
        )}
    </>
  );
}
