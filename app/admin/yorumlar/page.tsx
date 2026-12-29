"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminPost } from "@/lib/admin/api";
import { Stars } from "@/components/reviews/ReviewList";

type Row = { id: string; created_at: string; name: string; level: string | null; rating: number; body: string; user_email: string | null; is_student: boolean; status: "pending" | "approved" | "rejected" };
const TABS = [
  ["pending", "Onay bekleyen"],
  ["approved", "Yayında"],
  ["rejected", "Reddedilen"],
] as const;

export default function AdminYorumlarPage() {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);
  const [rows, setRows] = useState<Row[]>([]);
  const [tab, setTab] = useState<Row["status"]>("pending");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");

  useEffect(() => {
    try {
      if (JSON.parse(localStorage.getItem("mock_logged_user") || "null")?.role === "admin") return setAllowed(true);
    } catch {
      /* yok say */
    }
    router.replace("/login");
  }, [router]);

  const load = useCallback(async () => {
    const r = await adminPost("/api/admin/yorumlar", { action: "list" });
    if (r.status === "success") setRows(r.reviews || []);
    setError(r.status === "success" ? "" : r.reason || "Yorumlar okunamadı.");
    setLoading(false);
  }, []);
  useEffect(() => {
    if (allowed) load();
  }, [allowed, load]);

  async function run(id: string, payload: Record<string, unknown>) {
    setBusy(id);
    const r = await adminPost("/api/admin/yorumlar", { id, ...payload });
    if (r.status !== "success") alert(r.reason || "İşlem yapılamadı.");
    await load();
    setBusy("");
  }

  if (!allowed) return <main className="min-h-screen bg-slate-100 p-6">Yetki kontrol ediliyor...</main>;
  const list = rows.filter((r) => r.status === tab);
  const btn = "rounded-xl px-4 py-2 text-sm font-black disabled:opacity-50";

  return (
    <main className="min-h-screen bg-slate-100 p-4 text-slate-900 sm:p-6">
      <div className="mx-auto max-w-4xl">
        <a href="/admin" className="text-sm font-bold text-blue-700 hover:underline">
          ← Admin Paneli
        </a>
        <h1 className="mt-3 text-3xl font-black">Öğrenci Yorumları</h1>
        <p className="mt-1 text-sm text-slate-600">Onayladığın yorum /yorumlar sayfasında, ana sayfada ve kurs sayfasında görünür.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {TABS.map(([k, label]) => (
            <button key={k} type="button" onClick={() => setTab(k)} className={`rounded-full px-4 py-2 text-sm font-black ${tab === k ? "bg-slate-900 text-white" : "bg-white text-slate-600"}`}>
              {label} ({rows.filter((r) => r.status === k).length})
            </button>
          ))}
        </div>
        {error && <p className="mt-4 rounded-2xl bg-amber-100 p-4 text-sm font-bold text-amber-900">{error}</p>}
        {!error && !loading && list.length === 0 && <p className="mt-4 rounded-2xl bg-white p-6 text-slate-600">Bu listede yorum yok.</p>}
        <ul className="mt-4 space-y-3">
          {list.map((r) => (
            <li key={r.id} className="rounded-2xl bg-white p-5 shadow-sm" data-role="admin-review">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Stars value={r.rating} />
                <b>{r.name}</b>
                {r.level && <span className="text-sm text-slate-500">{r.level}</span>}
                <span className="text-sm text-slate-500">{new Date(r.created_at).toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" })}</span>
              </div>
              <p className="mt-2 whitespace-pre-line break-words leading-6">{r.body}</p>
              <p className="mt-2 text-sm text-slate-500">{r.is_student ? `Kayıtlı öğrenci: ${r.user_email}` : "Giriş yapmadan yazıldı"}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {r.status !== "approved" && (
                  <button type="button" disabled={busy === r.id} onClick={() => run(r.id, { action: "decide", decision: "approved" })} className={`${btn} bg-emerald-600 text-white`}>
                    Onayla ve yayınla
                  </button>
                )}
                {r.status !== "rejected" && (
                  <button type="button" disabled={busy === r.id} onClick={() => run(r.id, { action: "decide", decision: "rejected" })} className={`${btn} border border-slate-300`}>
                    {r.status === "approved" ? "Yayından kaldır" : "Reddet"}
                  </button>
                )}
                <button
                  type="button"
                  disabled={busy === r.id}
                  onClick={() => window.confirm("Yorum kalıcı olarak silinsin mi?") && run(r.id, { action: "delete" })}
                  className={`${btn} text-red-600`}
                >
                  Sil
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
