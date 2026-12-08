"use client";

import { useCallback, useEffect, useState } from "react";
import PartnerView, { type MemberData } from "@/components/ao-partner/PartnerView";

type State =
  | { kind: "loading" }
  | { kind: "guest"; localEmail: string | null }
  | { kind: "member"; data: MemberData }
  | { kind: "error"; reason: string };

function readLocalUser(): string | null {
  try {
    const raw = localStorage.getItem("mock_logged_user");
    const u = raw ? JSON.parse(raw) : null;
    const email = String(u?.username || "").trim().toLowerCase();
    return email && email.includes("@") ? email : null;
  } catch {
    return null;
  }
}

export default function PartnerClient({ showGateLogout = false, embedded = false }: { showGateLogout?: boolean; embedded?: boolean }) {
  const [state, setState] = useState<State>({ kind: "loading" });

  const load = useCallback(async () => {
    const local = readLocalUser();
    try {
      const res = await fetch(`/api/partner${local ? `?u=${encodeURIComponent(local)}` : ""}`, { cache: "no-store" });
      const j = await res.json();
      if (j.status === "success") {
        setState({ kind: "member", data: { email: j.email, code: j.code, link: j.link, referrals: j.referrals, payouts: j.payouts } });
      } else if (j.status === "mismatch") {
        // Sunucu oturumu başka bir hesaba ait: güvenlik için kapat, yeniden doğrulat
        await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
        setState({ kind: "guest", localEmail: local });
      } else if (j.status === "unauth") {
        setState({ kind: "guest", localEmail: local });
      } else {
        setState({ kind: "error", reason: j.reason || "Bilgiler alınamadı." });
      }
    } catch {
      setState({ kind: "error", reason: "Bağlantı hatası. Lütfen sayfayı yenileyin." });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onPayout = useCallback(
    async (fullName: string, iban: string) => {
      try {
        const res = await fetch("/api/partner", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "payout", fullName, iban }),
        });
        const j = await res.json();
        if (j.status !== "success") return { ok: false, reason: j.reason || "Ödeme talebi oluşturulamadı." };
        await load();
        return { ok: true };
      } catch {
        return { ok: false, reason: "Bağlantı hatası." };
      }
    },
    [load]
  );

  if (state.kind === "member") {
    return <PartnerView member={state.data} showGateLogout={showGateLogout} onPayout={onPayout} embedded={embedded} />;
  }

  const authSlot =
    state.kind === "loading" ? (
      <div className="h-24 animate-pulse rounded-xl bg-[#F5F8FD] dark:bg-slate-800/60" aria-label="Yükleniyor" />
    ) : state.kind === "error" ? (
      <p className="text-sm font-semibold text-red-600 dark:text-red-400">{state.reason}</p>
    ) : (
      <AuthBox localEmail={state.localEmail} onDone={load} />
    );

  return <PartnerView member={null} authSlot={authSlot} showGateLogout={showGateLogout} panelLink={!embedded && state.kind === "guest" && !!state.localEmail} embedded={embedded} />;
}

function AuthBox({ localEmail, onDone }: { localEmail: string | null; onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!localEmail) {
    return (
      <div data-role="auth-guest">
        <h2 className="text-lg font-black">Davet bağlantınızı alın</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Size özel davet bağlantınızı, kazandırdığınız öğrencileri ve kazançlarınızı görmek için giriş yapın. Hesabınız yoksa
          ücretsiz Başlangıç paketiyle hemen kaydolabilirsiniz.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href="/login?next=/ao-partner" className="rounded-xl bg-[#224DE2] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1b3fc0]">Giriş yap</a>
          <a href="/register" className="rounded-xl border border-[#DCE4F5] bg-white px-4 py-2.5 text-sm font-bold hover:border-[#224DE2] dark:border-slate-700 dark:bg-slate-900">Ücretsiz kayıt ol</a>
        </div>
      </div>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!password || busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: localEmail, password }),
      });
      const j = await res.json().catch(() => null);
      if (j?.status !== "success") {
        setError(j?.reason || "Şifre doğrulanamadı.");
        return;
      }
      setPassword("");
      onDone();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div data-role="auth-reverify">
      <h2 className="text-lg font-black">Panelinizi açın</h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
        Kazançlarınız ve ödeme bilgileriniz kişisel olduğu için, <strong>{localEmail}</strong> hesabının şifresini bir kez daha
        girmenizi istiyoruz. Bu işlem bu cihazda 30 gün geçerli olur.
      </p>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Hesap şifreniz"
          autoComplete="current-password"
          data-role="reverify-password"
          className="w-full min-w-0 rounded-xl border border-[#DCE4F5] bg-white px-3 py-2.5 text-base outline-none focus:border-[#224DE2] sm:max-w-xs dark:border-slate-700 dark:bg-slate-950"
        />
        <button type="submit" disabled={busy} className="rounded-xl bg-[#224DE2] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1b3fc0] disabled:opacity-60" data-role="reverify-submit">
          {busy ? "Kontrol ediliyor…" : "Devam et"}
        </button>
      </form>
      {error && <p className="mt-2 text-sm font-semibold text-red-600 dark:text-red-400">{error}</p>}
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        Google ile giriş yaptıysanız şifreniz olmayabilir: çıkış yapıp <a href="/login" className="font-semibold text-[#224DE2] hover:underline dark:text-blue-400">Google ile tekrar giriş yapın</a>, panel kendiliğinden açılır.
      </p>
    </div>
  );
}
