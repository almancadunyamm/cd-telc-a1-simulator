"use client";

import { useEffect, useState } from "react";

const LABELS = ["", "Kötü", "İdare eder", "İyi", "Çok iyi", "Harika"];
const field = "w-full rounded-2xl border border-[#DCE4F5] bg-white px-4 py-3 text-base outline-none focus:border-[#224DE2] focus:ring-4 focus:ring-[#224DE2]/10";

export default function ReviewForm() {
  const [name, setName] = useState("");
  const [level, setLevel] = useState("");
  const [rating, setRating] = useState(0);
  const [body, setBody] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // gizli alan: yalnızca botlar doldurur
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("mock_logged_user") || "null");
      if (u?.role === "student" && u?.name) setName(String(u.name));
    } catch {
      /* yok say */
    }
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!rating) return setError("Lütfen yıldız seç.");
    setSaving(true);
    try {
      const res = await fetch("/api/yorumlar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, level, rating, body, consent, website }),
      });
      const d = await res.json();
      if (d?.status === "success") setDone(true);
      else setError(d?.reason || "Yorum gönderilemedi.");
    } catch {
      setError("Bağlantı hatası. Tekrar dene.");
    }
    setSaving(false);
  }

  if (done)
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900" role="status" data-role="review-done">
        <p className="text-xl font-black">Teşekkürler, yorumun bize ulaştı</p>
        <p className="mt-1 text-[15px] leading-6">Kontrol ettikten sonra bu sayfada yayınlayacağız.</p>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="relative space-y-4 rounded-3xl border border-[#DCE4F5] bg-white p-5 sm:p-6" data-role="review-form">
      <h2 className="text-xl font-black">Yorum yaz</h2>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input tabIndex={-1} autoComplete="off" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <fieldset>
        <legend className="text-sm font-bold text-slate-700">Puanın</legend>
        <div className="mt-1 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer rounded-lg focus-within:ring-2 focus-within:ring-[#224DE2]">
              <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="sr-only" />
              <span className="sr-only">{n} yıldız</span>
              <span aria-hidden="true" className={`block px-1 text-4xl leading-none ${n <= rating ? "text-amber-400" : "text-slate-300"}`}>
                ★
              </span>
            </label>
          ))}
          <span className="ml-2 text-sm font-bold text-slate-600">{LABELS[rating]}</span>
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-[1fr_9rem]">
        <label className="block text-sm font-bold text-slate-700">
          Adın soyadın
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="name" className={`mt-1 font-normal ${field}`} />
          <span className="mt-1 block text-xs font-normal text-slate-500">Soyadının yalnızca baş harfi görünür.</span>
        </label>
        <label className="block text-sm font-bold text-slate-700">
          Seviyen
          <select value={level} onChange={(e) => setLevel(e.target.value)} className={`mt-1 font-normal ${field}`}>
            <option value="">Seçme</option>
            <option>A1</option>
            <option>A2</option>
            <option>B1</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-bold text-slate-700">
        Yorumun
        <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={4} maxLength={800} className={`mt-1 font-normal ${field}`} placeholder="Neyi beğendin, ne işine yaradı, neyi geliştirelim?" />
      </label>
      <label className="flex items-start gap-3 text-sm leading-5 text-slate-600">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#224DE2]" />
        <span>
          Adımın ve yorumumun Almanca Okulum sitesinde yayınlanmasını kabul ediyorum.{" "}
          <a href="/kvkk" target="_blank" className="font-bold text-[#224DE2] underline">
            KVKK metni
          </a>
        </span>
      </label>
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
          {error}
        </p>
      )}
      <button type="submit" disabled={saving} className="min-h-12 w-full rounded-2xl bg-[#224DE2] px-5 text-base font-black text-white hover:bg-[#1a3fc0] disabled:opacity-60">
        {saving ? "Gönderiliyor…" : "Yorumu gönder"}
      </button>
    </form>
  );
}
