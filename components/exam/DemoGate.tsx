"use client";

// A1 dijital simülatör ücretsiz denemesi: Hören Teil 1 bitince gösterilen sonuç + ücretsiz kayıt daveti.

type Row = { no: number; question: string; given?: string; correct: string };

export default function DemoGate({ examName, rows }: { examName: string; rows: Row[] }) {
  const score = rows.filter((r) => r.given === r.correct).length;
  return (
    <div className="flex min-h-screen items-start justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-yellow-50 p-4 pt-10">
      <div className="w-full max-w-xl rounded-[2rem] bg-white p-6 shadow-2xl sm:p-8">
        <p className="text-xs font-black uppercase tracking-widest text-emerald-600">✓ Hören Teil 1 tamamlandı</p>
        <h1 className="mt-1 text-3xl font-black text-slate-900">
          {score}/{rows.length} doğru {score === rows.length ? "🎉" : score >= rows.length / 2 ? "👍" : "💪"}
        </h1>
        <p className="mt-1 text-sm text-slate-500">{examName} · ücretsiz deneme</p>

        <ul className="mt-5 space-y-2">
          {rows.map((r) => {
            const ok = r.given === r.correct;
            return (
              <li key={r.no} className={`flex items-start gap-3 rounded-2xl border px-3 py-2 text-sm ${ok ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50"}`}>
                <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black text-white ${ok ? "bg-emerald-500" : "bg-rose-500"}`}>
                  {r.no}
                </span>
                <span lang="de" className="flex-1 font-semibold text-slate-800">{r.question}</span>
                <span className="shrink-0 text-xs font-black text-slate-600">
                  {r.given ? r.given : "–"}
                  {!ok && <span className="text-emerald-700"> → {r.correct}</span>}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 rounded-3xl border-2 border-blue-300 bg-gradient-to-br from-blue-50 to-indigo-50 p-5">
          <p className="text-xs font-black uppercase tracking-widest text-blue-700">🎁 Devamı için ücretsiz kayıt ol</p>
          <h2 className="mt-1 text-lg font-black text-slate-900">A1 hazırlığına ücretsiz üyelikle devam et</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Ücretsiz A1 Başlangıç üyeliğiyle video dersler, çalışma sayfaları ve Kelime Arenası hemen açılır. Kredi kartı gerekmez.
            Tam deneme sınavlarının tamamı (Hören, Lesen, Schreiben) panelde Gelişim paketinde.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="/register?level=A1&package=starter&free=true" className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow hover:bg-blue-700">
              Ücretsiz Kayıt Ol (A1)
            </a>
            <a href="/login" className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-black text-slate-700 hover:bg-slate-50">
              Giriş Yap
            </a>
          </div>
        </div>

        <a href="/" className="mt-4 inline-block text-sm font-bold text-slate-500 hover:text-slate-800">
          ← Başka bir seviye veya sınav dene
        </a>
      </div>
    </div>
  );
}
