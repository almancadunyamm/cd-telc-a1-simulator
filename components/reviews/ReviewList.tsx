"use client";

import { useEffect, useState } from "react";

type Review = { id: string; date: string; name: string; level: string | null; rating: number; body: string; isStudent: boolean };
type Data = { reviews: Review[]; count: number; average: number | null };

export function Stars({ value }: { value: number }) {
  return (
    <span role="img" aria-label={`5 üzerinden ${value} yıldız`} className="text-lg leading-none">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} aria-hidden="true" className={n <= Math.round(value) ? "text-amber-400" : "text-slate-300"}>
          ★
        </span>
      ))}
    </span>
  );
}

function useReviews() {
  const [data, setData] = useState<Data | null>(null);
  useEffect(() => {
    fetch("/api/yorumlar", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setData({ reviews: d?.reviews || [], count: d?.count || 0, average: d?.average ?? null }))
      .catch(() => setData({ reviews: [], count: 0, average: null }));
  }, []);
  return data;
}

function Card({ r }: { r: Review }) {
  return (
    <li className="rounded-2xl border border-[#DCE4F5] bg-white p-5" data-role="review">
      <Stars value={r.rating} />
      <p className="mt-2 whitespace-pre-line break-words text-[15px] leading-6 text-slate-700">{r.body}</p>
      <p className="mt-3 text-sm">
        <b>{r.name}</b>
        <span className="text-slate-500">
          {r.level ? ` · ${r.level}` : ""}
          {r.isStudent ? " · Kayıtlı öğrenci" : ""} ·{" "}
          {new Date(`${r.date}T12:00:00`).toLocaleDateString("tr-TR", { month: "long", year: "numeric" })}
        </span>
      </p>
    </li>
  );
}

/** Yorumlar sayfasındaki tam liste */
export default function ReviewList() {
  const data = useReviews();
  if (!data) return <div className="h-40 animate-pulse rounded-3xl bg-slate-200/60" aria-label="Yükleniyor" />;
  if (!data.count)
    return (
      <div className="rounded-3xl border-2 border-dashed border-[#C9D6F3] bg-white p-6">
        <p className="text-xl font-black">İlk yorumu sen yaz</p>
        <p className="mt-1 text-[15px] leading-6 text-slate-600">Kursa katıldıysan veya sistemi denediysen deneyimini paylaş; yeni başlayacaklara yol göster.</p>
      </div>
    );
  return (
    <>
      <p className="flex flex-wrap items-center gap-2 text-base font-bold">
        <Stars value={data.average || 0} /> {data.average?.toLocaleString("tr-TR")} <span className="font-normal text-slate-600">· {data.count} yorum</span>
      </p>
      <ul className="mt-4 space-y-3">
        {data.reviews.map((r) => (
          <Card key={r.id} r={r} />
        ))}
      </ul>
    </>
  );
}

/** Ana sayfa ve kurs sayfası: son üç yorum. Yayında yorum yoksa yalnızca kısa bir davet görünür. */
export function ReviewTeaser({ className = "" }: { className?: string }) {
  const data = useReviews();
  if (!data) return null;
  if (!data.count)
    return (
      <section className={`mx-auto max-w-6xl px-4 pb-12 ${className}`}>
        <div className="flex flex-col gap-3 rounded-2xl border border-[#DCE4F5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-black">Almanca Okulum&apos;u kullandın mı?</h2>
            <p className="mt-0.5 text-sm text-slate-600">Deneyimini yıldızla ve yorumla paylaş.</p>
          </div>
          <a href="/yorumlar" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#C9D6F3] px-5 text-sm font-black text-[#224DE2] hover:border-[#224DE2]">
            Yorum yaz
          </a>
        </div>
      </section>
    );
  return (
    <section aria-labelledby="yorum-baslik" className={`mx-auto max-w-6xl px-4 pb-12 ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="yorum-baslik" className="text-2xl font-black sm:text-3xl">
            Öğrenci yorumları
          </h2>
          <p className="mt-1 flex items-center gap-2 text-slate-600">
            <Stars value={data.average || 0} /> {data.average?.toLocaleString("tr-TR")} · {data.count} yorum
          </p>
        </div>
        <a href="/yorumlar" className="font-black text-[#224DE2] underline">
          Tümünü gör, yorum yaz
        </a>
      </div>
      <ul className="mt-4 grid gap-3 md:grid-cols-3">
        {data.reviews.slice(0, 3).map((r) => (
          <Card key={r.id} r={r} />
        ))}
      </ul>
    </section>
  );
}
