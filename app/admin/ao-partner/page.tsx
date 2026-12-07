"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Davet Et, Kazan – yönetici ekranı. Her istekte sunucuda yönetici belge şifresi kontrol edilir
// (Öğrenci Belgeleri ekranıyla aynı şifre; oturum boyunca tarayıcı sekmesinde hatırlanır).
const SECRET_KEY = "admin_document_secret";

type Payout = {
  id: string;
  payout_no: string;
  partner_email: string;
  amount: number;
  full_name: string;
  iban: string;
  status: "requested" | "paid" | "rejected";
  reference: string | null;
  note: string | null;
  requested_at: string;
  processed_at: string | null;
};
type Commission = {
  id: string;
  referrer_email: string;
  referred_email: string;
  product_slug: string;
  sale_amount: number;
  commission: number;
  status: string;
  display: "pending" | "approved" | "requested" | "paid" | "cancelled";
  eligible_at: string;
  cancel_reason: string | null;
  created_at: string;
};
type Partner = { email: string; code: string; referrals: number; paid: number; earned: number; pending: number };

const tl = (n: number) => `${new Intl.NumberFormat("tr-TR").format(n)} TL`;
const dt = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("tr-TR") : "–");
const iban = (s: string) => s.replace(/(.{4})/g, "$1 ").trim();
const LABEL: Record<string, string> = {
  pending: "İade süresi bekleniyor",
  approved: "Onaylandı",
  requested: "Ödeme talep edildi",
  paid: "Ödendi",
  cancelled: "İptal edildi",
  rejected: "Reddedildi",
};

export default function AdminAoPartnerPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [secret, setSecret] = useState("");
  const [secretInput, setSecretInput] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [tab, setTab] = useState<"payouts" | "commissions" | "partners">("payouts");
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [refInput, setRefInput] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem("mock_logged_user") || "null");
      if (!user || user.role !== "admin") {
        router.replace("/login");
        return;
      }
    } catch {
      router.replace("/login");
      return;
    }
    try {
      const saved = sessionStorage.getItem(SECRET_KEY);
      if (saved) setSecret(saved);
    } catch {}
    setReady(true);
  }, [router]);

  async function call(action: string, extra: Record<string, unknown> = {}, useSecret = secret) {
    const res = await fetch("/api/admin/ao-partner", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminSecret: useSecret, action, ...extra }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      setSecret("");
      try {
        sessionStorage.removeItem(SECRET_KEY);
      } catch {}
    }
    return data;
  }

  async function load(useSecret = secret) {
    setError("");
    const d = await call("list", {}, useSecret);
    if (d.status !== "success") {
      setError(d.reason || "Liste alınamadı.");
      return false;
    }
    setPayouts(d.payouts || []);
    setCommissions(d.commissions || []);
    setPartners(d.partners || []);
    return true;
  }

  useEffect(() => {
    if (ready && secret) load(secret);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, secret]);

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    if (await load(secretInput)) {
      setSecret(secretInput);
      try {
        sessionStorage.setItem(SECRET_KEY, secretInput);
      } catch {}
    }
  }

  async function act(action: string, extra: Record<string, unknown>, okMsg: string) {
    if (busy) return;
    setBusy(true);
    setError("");
    setInfo("");
    try {
      const d = await call(action, extra);
      if (d.status !== "success") setError(d.reason || "İşlem yapılamadı.");
      else {
        setInfo(okMsg);
        await load();
      }
    } finally {
      setBusy(false);
    }
  }

  if (!ready) return null;

  const requested = payouts.filter((p) => p.status === "requested");
  const totalRequested = requested.reduce((s, p) => s + p.amount, 0);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <a href="/admin" className="text-sm font-semibold text-blue-700 hover:underline">← Admin paneli</a>
            <h1 className="mt-1 text-2xl font-black">Davet Et, Kazan</h1>
            <p className="text-sm text-slate-500">Ortaklar, komisyonlar ve ödeme talepleri. Ödemeyi bankadan yapıp burada &quot;Ödendi&quot; olarak işaretleyin.</p>
          </div>
          {secret && (
            <button onClick={() => load()} className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold hover:border-blue-600">
              Yenile
            </button>
          )}
        </div>

        {!secret ? (
          <form onSubmit={unlock} className="mt-6 max-w-sm rounded-2xl border border-slate-200 bg-white p-5">
            <label className="text-sm font-bold" htmlFor="sec">Yönetici belge şifresi</label>
            <input id="sec" type="password" value={secretInput} onChange={(e) => setSecretInput(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" />
            <button className="mt-3 w-full rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white">Aç</button>
            {error && <p className="mt-2 text-sm font-semibold text-red-600">{error}</p>}
          </form>
        ) : (
          <>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Box label="Bekleyen ödeme talebi" value={`${requested.length} · ${tl(totalRequested)}`} accent={requested.length > 0} />
              <Box label="Davet eden ortak" value={String(partners.filter((p) => p.referrals > 0).length)} />
              <Box label="Davetle gelen kayıt" value={String(partners.reduce((s, p) => s + p.referrals, 0))} />
              <Box label="Ödenen toplam" value={tl(payouts.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0))} />
            </div>

            <div className="mt-5 flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1">
              {([
                ["payouts", `Ödeme talepleri (${payouts.length})`],
                ["commissions", `Komisyonlar (${commissions.length})`],
                ["partners", `Ortaklar (${partners.length})`],
              ] as const).map(([k, l]) => (
                <button key={k} onClick={() => setTab(k)} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-bold ${tab === k ? "bg-blue-700 text-white" : "text-slate-600"}`}>
                  {l}
                </button>
              ))}
            </div>

            {error && <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
            {info && <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">{info}</p>}

            {tab === "payouts" && (
              <div className="mt-4 grid gap-3">
                {payouts.length === 0 && <p className="text-sm text-slate-500">Henüz ödeme talebi yok.</p>}
                {payouts.map((p) => (
                  <div key={p.id} className={`rounded-2xl border bg-white p-4 ${p.status === "requested" ? "border-amber-300" : "border-slate-200"}`}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-black">{p.payout_no} · {tl(p.amount)}</p>
                        <p className="text-sm text-slate-600">{p.partner_email} · Talep: {dt(p.requested_at)}</p>
                        <p className="mt-2 text-sm"><span className="text-slate-500">Ad soyad:</span> <strong>{p.full_name}</strong></p>
                        <p className="text-sm"><span className="text-slate-500">IBAN:</span> <span className="font-mono font-semibold">{iban(p.iban)}</span>
                          <button onClick={() => navigator.clipboard?.writeText(p.iban)} className="ml-2 text-xs font-bold text-blue-700 hover:underline">Kopyala</button>
                        </p>
                        {p.reference && <p className="text-sm text-slate-600">İşlem no: {p.reference} · {dt(p.processed_at)}</p>}
                        {p.note && <p className="text-sm text-slate-600">Not: {p.note}</p>}
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${p.status === "requested" ? "bg-amber-100 text-amber-800" : p.status === "paid" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                        {p.status === "requested" ? "İnceleniyor" : LABEL[p.status]}
                      </span>
                    </div>
                    {p.status === "requested" && (
                      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                        <input
                          placeholder="Dekont / işlem numarası"
                          value={refInput[p.id] || ""}
                          onChange={(e) => setRefInput({ ...refInput, [p.id]: e.target.value })}
                          className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        />
                        <button disabled={busy} onClick={() => act("markPaid", { id: p.id, reference: refInput[p.id] || "" }, `${p.payout_no} ödendi olarak işaretlendi.`)} className="rounded-xl bg-emerald-600 px-3 py-2 text-sm font-bold text-white disabled:opacity-50">
                          Ödendi
                        </button>
                        <button disabled={busy} onClick={() => act("reject", { id: p.id, note: refInput[p.id] || "" }, `${p.payout_no} reddedildi; komisyonlar ortağın bakiyesine geri döndü.`)} className="rounded-xl border border-red-300 px-3 py-2 text-sm font-bold text-red-700 disabled:opacity-50">
                          Reddet
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {tab === "commissions" && (
              <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs text-slate-500">
                    <tr>
                      <th className="px-3 py-2">Ortak</th>
                      <th className="px-3 py-2">Davet edilen</th>
                      <th className="px-3 py-2">Paket</th>
                      <th className="px-3 py-2 text-right">Satış</th>
                      <th className="px-3 py-2 text-right">Komisyon</th>
                      <th className="px-3 py-2">Onay tarihi</th>
                      <th className="px-3 py-2">Durum</th>
                      <th className="px-3 py-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {commissions.length === 0 && (
                      <tr><td colSpan={8} className="px-3 py-4 text-slate-500">Henüz komisyon yok.</td></tr>
                    )}
                    {commissions.map((c) => (
                      <tr key={c.id} className="border-t border-slate-100">
                        <td className="px-3 py-2">{c.referrer_email}</td>
                        <td className="px-3 py-2">{c.referred_email}</td>
                        <td className="px-3 py-2">{c.product_slug}</td>
                        <td className="px-3 py-2 text-right">{tl(c.sale_amount)}</td>
                        <td className="px-3 py-2 text-right font-bold">{tl(c.commission)}</td>
                        <td className="px-3 py-2">{dt(c.eligible_at)}</td>
                        <td className="px-3 py-2">{LABEL[c.display]}{c.cancel_reason ? ` (${c.cancel_reason})` : ""}</td>
                        <td className="px-3 py-2">
                          {(c.display === "pending" || c.display === "approved") && (
                            <button disabled={busy} onClick={() => act("cancelCommission", { id: c.id, reason: "Yönetici iptali" }, "Komisyon iptal edildi.")} className="text-xs font-bold text-red-700 hover:underline">
                              İptal et
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "partners" && (
              <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs text-slate-500">
                    <tr>
                      <th className="px-3 py-2">Ortak</th>
                      <th className="px-3 py-2">Kod</th>
                      <th className="px-3 py-2 text-right">Davetle kayıt</th>
                      <th className="px-3 py-2 text-right">Ücretli</th>
                      <th className="px-3 py-2 text-right">Hak edilen</th>
                      <th className="px-3 py-2 text-right">Bekleyen</th>
                    </tr>
                  </thead>
                  <tbody>
                    {partners.length === 0 && (
                      <tr><td colSpan={6} className="px-3 py-4 text-slate-500">Henüz davet kodu alan kimse yok.</td></tr>
                    )}
                    {partners.map((p) => (
                      <tr key={p.email} className="border-t border-slate-100">
                        <td className="px-3 py-2">{p.email}</td>
                        <td className="px-3 py-2 font-mono">{p.code}</td>
                        <td className="px-3 py-2 text-right">{p.referrals}</td>
                        <td className="px-3 py-2 text-right">{p.paid}</td>
                        <td className="px-3 py-2 text-right font-bold">{tl(p.earned)}</td>
                        <td className="px-3 py-2 text-right">{tl(p.pending)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

function Box({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border p-4 ${accent ? "border-amber-300 bg-amber-50" : "border-slate-200 bg-white"}`}>
      <p className="text-xs font-semibold text-slate-500">{label}</p>
      <p className="mt-1 text-lg font-black">{value}</p>
    </div>
  );
}
