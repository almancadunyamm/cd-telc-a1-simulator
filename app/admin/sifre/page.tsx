"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Yönetici şifresini değiştirme. İlk girişte (?ilk=1) zorunlu olarak buraya yönlendirilir.
export default function AdminPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [first, setFirst] = useState(false);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [again, setAgain] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem("mock_logged_user") || "null");
      if (!user || user.role !== "admin") {
        router.replace("/login");
        return;
      }
      setEmail(String(user.username || "").toLowerCase());
    } catch {
      router.replace("/login");
      return;
    }
    setFirst(new URLSearchParams(window.location.search).get("ilk") === "1");
  }, [router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (next !== again) {
      setError("Yeni şifreler birbiriyle aynı değil.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/auth/admin-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, currentPassword: current, newPassword: next }),
      });
      const j = await res.json().catch(() => ({}));
      if (j.status !== "success") {
        setError(j.reason || "Şifre değiştirilemedi.");
        return;
      }
      setDone(true);
      setCurrent("");
      setNext("");
      setAgain("");
    } finally {
      setBusy(false);
    }
  }

  const input = "mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-base outline-none focus:border-blue-600";

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 text-slate-900">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <a href="/admin" className="text-sm font-semibold text-blue-700 hover:underline">← Admin paneli</a>
        <h1 className="mt-2 text-xl font-black">Şifremi değiştir</h1>
        <p className="mt-1 text-sm text-slate-500">{email}</p>

        {first && !done && (
          <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm font-semibold text-amber-800" data-role="first-login">
            Güvenliğiniz için yönetici şifrenizi şimdi değiştirin. Eski geçici şifre, değiştirene kadar kullanılabilir durumda kalır.
          </p>
        )}

        {done ? (
          <div className="mt-5" data-role="pw-done">
            <p className="rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">✓ Şifreniz değiştirildi. Bundan sonra yeni şifrenizle giriş yapın.</p>
            <button onClick={() => router.push("/admin")} className="mt-4 w-full rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white">Admin paneline dön</button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-5 grid gap-4">
            <div>
              <label className="text-sm font-bold" htmlFor="cur">Mevcut şifre</label>
              <input id="cur" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} className={input} required />
            </div>
            <div>
              <label className="text-sm font-bold" htmlFor="new">Yeni şifre</label>
              <input id="new" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} className={input} required />
              <p className="mt-1 text-xs text-slate-500">En az 10 karakter; en az bir harf ve bir rakam.</p>
            </div>
            <div>
              <label className="text-sm font-bold" htmlFor="again">Yeni şifre (tekrar)</label>
              <input id="again" type="password" autoComplete="new-password" value={again} onChange={(e) => setAgain(e.target.value)} className={input} required />
            </div>
            {error && <p className="text-sm font-semibold text-red-600" data-role="pw-error">{error}</p>}
            <button type="submit" disabled={busy} className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60">
              {busy ? "Kaydediliyor…" : "Şifreyi değiştir"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
