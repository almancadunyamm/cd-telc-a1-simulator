"use client";

import { useEffect, useMemo, useState } from "react";
import type { CumleLesson, LessonBlock, LessonExercise } from "@/lib/cumle/lessons/types";
import { checkWriting, WRITE_PASS_RATIO } from "@/lib/cumle/write-check";
import { speakGerman, stopSpeaking } from "@/lib/fino/speak";
import { MASKOT } from "@/lib/maskot";

// Durak başı konu anlatımı (çalışma sayfası): anlatım + Türkçe karşılaştırma + alıştırmalar.

/** **kalın** işaretlerini <b> yapar. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <b key={i} className="font-black text-slate-900">
            {p.slice(2, -2)}
          </b>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

function Paras({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split("\n").map((t, i) => (
        <p key={i} className={`${i ? "mt-2" : ""} ${className}`}>
          <Rich text={t} />
        </p>
      ))}
    </>
  );
}

function Speak({ de }: { de: string }) {
  return (
    <button
      type="button"
      onClick={() => speakGerman(de.replace(/\*\*/g, ""))}
      aria-label="Dinle"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-base hover:bg-indigo-100"
    >
      🔊
    </button>
  );
}

function Block({ b }: { b: LessonBlock }) {
  switch (b.kind) {
    case "text":
      return <Paras text={b.body} className="text-[15px] leading-relaxed text-slate-700" />;
    case "tip":
      return (
        <div className="flex gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-sm leading-relaxed text-amber-900">
          <span aria-hidden>💡</span>
          <div className="min-w-0">
            <Paras text={b.body} />
          </div>
        </div>
      );
    case "warn":
      return (
        <div className="flex gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-sm leading-relaxed text-rose-900">
          <span aria-hidden>⚠️</span>
          <div className="min-w-0">
            <p className="mb-0.5 text-xs font-black uppercase tracking-wider text-rose-700">Sık yapılan hata</p>
            <Paras text={b.body} />
          </div>
        </div>
      );
    case "table":
      return (
        <figure className="min-w-0">
          {b.caption && <figcaption className="mb-1.5 text-xs font-black uppercase tracking-wider text-slate-500">{b.caption}</figcaption>}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-[13px] sm:text-sm">
              <thead className="bg-indigo-50 text-xs text-indigo-800">
                <tr>
                  {b.head.map((h, i) => (
                    <th key={i} className="whitespace-nowrap px-3 py-2 font-black">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i} className="border-t border-slate-100">
                    {r.map((c, j) => (
                      <td key={j} lang={j === 0 && b.head[0] === "Durum" ? "tr" : "de"} className={`px-3 py-2 align-top ${j === 0 ? "font-semibold text-slate-800" : "text-slate-700"}`}>
                        <Rich text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      );
    case "compare":
      return (
        <figure className="min-w-0">
          {b.caption && <figcaption className="mb-1.5 text-xs font-black uppercase tracking-wider text-slate-500">{b.caption}</figcaption>}
          <div className="grid gap-2">
            {b.rows.map((r, i) => (
              <div key={i} className="grid gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 sm:grid-cols-2 sm:gap-3">
                <p className="text-sm text-slate-700">
                  <span className="mr-1.5 text-[11px] font-black text-slate-400">TR</span>
                  <Rich text={r.tr} />
                </p>
                <p lang="de" className="text-sm text-slate-800">
                  <span className="mr-1.5 text-[11px] font-black text-indigo-400">DE</span>
                  <Rich text={r.de} />
                  {r.note && <span className="mt-1 block w-fit rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700">{r.note}</span>}
                </p>
              </div>
            ))}
          </div>
        </figure>
      );
    case "examples":
      return (
        <figure className="min-w-0">
          {b.caption && <figcaption className="mb-1.5 text-xs font-black uppercase tracking-wider text-slate-500">{b.caption}</figcaption>}
          <ul className="grid gap-2">
            {b.items.map((e, i) => (
              <li key={i} className="flex items-start gap-3 rounded-2xl bg-white p-3 shadow-sm">
                <Speak de={e.de} />
                <div className="min-w-0">
                  <p lang="de" className="text-[15px] font-bold text-slate-900">
                    <Rich text={e.de} />
                  </p>
                  <p className="text-sm text-slate-500">{e.tr}</p>
                  {e.note && <p className="mt-0.5 text-xs font-semibold text-indigo-600">{e.note}</p>}
                </div>
              </li>
            ))}
          </ul>
        </figure>
      );
  }
}

// ── Alıştırmalar ──────────────────────────────────────────────────────
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[.,!?;:„“"']/g, "")
    .replace(/\s+/g, " ")
    .trim();

type Result = { ok: boolean; detail?: string };

function Feedback({ res, explain, answer }: { res: Result; explain: string; answer?: string }) {
  return (
    <div className={`mt-2 rounded-xl p-3 text-sm ${res.ok ? "bg-emerald-50 text-emerald-900" : "bg-orange-50 text-orange-900"}`} aria-live="polite">
      <p className="font-black">{res.ok ? "✓ Doğru!" : "✗ Tam olmadı."}{res.detail ? ` ${res.detail}` : ""}</p>
      {!res.ok && answer && (
        <p lang="de" className="mt-0.5">
          Doğrusu: <b>{answer}</b>
        </p>
      )}
      <p className="mt-0.5">{explain}</p>
    </div>
  );
}

function Exercise({ ex, onResult }: { ex: LessonExercise; onResult: (ok: boolean) => void }) {
  const [res, setRes] = useState<Result | null>(null);
  const [text, setText] = useState("");
  const [picked, setPicked] = useState<number | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  // Kelime sırası alıştırmasında kelimeler karışık gösterilir (sabit karışım)
  const shuffled = useMemo(() => {
    if (ex.kind !== "order") return [];
    const idx = ex.words.map((_, i) => i);
    let seed = ex.tr.length * 7 + ex.words.length;
    for (let i = idx.length - 1; i > 0; i--) {
      seed = (seed * 9301 + 49297) % 233280;
      const j = Math.floor((seed / 233280) * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    if (idx.every((v, i) => v === i) && idx.length > 1) idx.reverse();
    return idx;
  }, [ex]);

  const finish = (r: Result) => {
    if (!res) onResult(r.ok);
    setRes(r);
  };

  if (ex.kind === "choice") {
    return (
      <div>
        <p lang="de" className="text-[15px] font-bold text-slate-900">{ex.q}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {ex.options.map((o, i) => {
            const state = picked === null ? "" : i === ex.answer ? "border-emerald-400 bg-emerald-50 text-emerald-800" : i === picked ? "border-orange-300 bg-orange-50 text-orange-800" : "opacity-60";
            return (
              <button
                key={i}
                type="button"
                lang="de"
                disabled={picked !== null}
                onClick={() => {
                  setPicked(i);
                  finish({ ok: i === ex.answer });
                }}
                className={`rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2 text-left text-sm font-bold text-slate-800 hover:border-indigo-300 ${state}`}
              >
                {o}
              </button>
            );
          })}
        </div>
        {res && <Feedback res={res} explain={ex.explain} />}
      </div>
    );
  }

  if (ex.kind === "fill") {
    const [before, after = ""] = ex.q.split("___");
    return (
      <div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim() || res?.ok) return;
            finish({ ok: ex.answers.some((a) => norm(a) === norm(text)) });
          }}
          className="flex flex-wrap items-center gap-x-1.5 gap-y-2 text-[15px] font-bold text-slate-900"
          lang="de"
        >
          <span>{before}</span>
          <input
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (res && !res.ok) setRes(null);
            }}
            disabled={!!res?.ok}
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label="Boşluğu doldur"
            className="w-32 rounded-lg border-2 border-indigo-200 bg-white px-2 py-1 text-[15px] outline-none focus:border-indigo-500"
          />
          <span>{after}</span>
          {!res?.ok && (
            <button type="submit" className="ml-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-black text-white hover:bg-indigo-700">
              Kontrol et
            </button>
          )}
        </form>
        {res && <Feedback res={res} explain={ex.explain} answer={ex.answers[0]} />}
      </div>
    );
  }

  if (ex.kind === "order") {
    const used = new Set(order);
    const done = order.length === ex.words.length;
    return (
      <div>
        <p className="text-sm font-bold text-slate-600">{ex.tr}</p>
        <div lang="de" className="mt-2 flex min-h-[48px] flex-wrap gap-1.5 rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 p-2">
          {order.length === 0 && <span className="self-center px-1 text-sm text-slate-400">Kelimelere sırayla dokun…</span>}
          {order.map((wi, k) => (
            <button
              key={k}
              type="button"
              disabled={!!res}
              onClick={() => setOrder(order.filter((_, x) => x !== k))}
              className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-sm font-bold text-white"
            >
              {ex.words[wi]}
            </button>
          ))}
        </div>
        <div lang="de" className={`mt-2 flex-wrap gap-1.5 ${done ? "hidden" : "flex"}`}>
          {shuffled.map((wi) => (
            <button
              key={wi}
              type="button"
              disabled={used.has(wi) || !!res}
              onClick={() => setOrder([...order, wi])}
              className={`rounded-lg border-2 border-slate-200 bg-white px-2.5 py-1.5 text-sm font-bold text-slate-800 ${used.has(wi) ? "invisible" : "hover:border-indigo-300"}`}
            >
              {ex.words[wi]}
            </button>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          {done && !res && (
            <button
              type="button"
              onClick={() => finish({ ok: order.map((i) => ex.words[i]).join(" ") === ex.words.join(" ") })}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-black text-white hover:bg-indigo-700"
            >
              Kontrol et
            </button>
          )}
          {res && !res.ok && (
            <button
              type="button"
              onClick={() => {
                setOrder([]);
                setRes(null);
              }}
              className="rounded-lg border-2 border-slate-200 px-3 py-1.5 text-xs font-black text-slate-700"
            >
              Tekrar dene
            </button>
          )}
        </div>
        {res && <Feedback res={res} explain={ex.explain} answer={ex.words.join(" ")} />}
      </div>
    );
  }

  // translate
  return (
    <div>
      <p className="text-sm font-bold text-slate-600">{ex.tr}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          const r = checkWriting([ex.answers], text);
          finish({ ok: r.score >= WRITE_PASS_RATIO, detail: `(%${Math.round(r.score * 100)})` });
        }}
        className="mt-2"
      >
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (res && !res.ok) setRes(null);
          }}
          rows={2}
          lang="de"
          autoCapitalize="sentences"
          spellCheck={false}
          aria-label="Almanca çeviri"
          className="w-full rounded-xl border-2 border-indigo-200 bg-white px-3 py-2 text-[15px] outline-none focus:border-indigo-500"
        />
        {!res?.ok && (
          <button type="submit" className="mt-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-black text-white hover:bg-indigo-700">
            Kontrol et
          </button>
        )}
      </form>
      {res && <Feedback res={res} explain={ex.explain} answer={ex.answers[0]} />}
    </div>
  );
}

export default function CumleLessonView({
  lesson,
  onClose,
  onStart,
}: {
  lesson: CumleLesson;
  onClose: () => void;
  onStart: () => void;
}) {
  const total = lesson.exercises.reduce((s, g) => s + g.items.length, 0);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const correct = Object.values(results).filter(Boolean).length;
  const answered = Object.keys(results).length;

  useEffect(() => {
    try {
      localStorage.setItem(`cumle_lesson_seen_${lesson.stationId}`, "1");
    } catch {}
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      stopSpeaking();
    };
  }, [lesson.stationId, onClose]);

  return (
    <div className="fixed inset-0 z-[135] overflow-y-auto bg-gradient-to-b from-sky-50 to-indigo-50" data-role="cumle-lesson" role="dialog" aria-label={`Konu anlatımı: ${lesson.title}`}>
      <div className="sticky top-0 z-10 border-b border-indigo-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          <button type="button" onClick={onClose} aria-label="Durağa dön" data-role="cumle-lesson-close" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-lg text-slate-500 shadow-sm">
            ✕
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-black uppercase tracking-widest text-indigo-500">📘 Konu anlatımı</p>
            <p className="truncate font-black text-slate-900">{lesson.title}</p>
          </div>
          <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-black text-indigo-700" data-role="cumle-lesson-score">
            {answered}/{total}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 pb-16 pt-5">
        <div className="flex items-end gap-3">
          <img src={MASKOT.foxImage} alt="" className="h-20 w-auto shrink-0" />
          <div className="relative min-w-0 flex-1 rounded-3xl bg-white p-4 text-[15px] leading-relaxed text-slate-700 shadow-sm">
            {lesson.intro}
          </div>
        </div>

        <section className="mt-5 rounded-3xl bg-white p-5 shadow-sm">
          <h2 className="text-xs font-black uppercase tracking-widest text-indigo-500">Bu durakta öğreneceklerin</h2>
          <ul className="mt-2 grid gap-1.5 text-[15px] text-slate-700">
            {lesson.goals.map((g, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-indigo-500" aria-hidden>
                  ✓
                </span>
                <span>
                  <Rich text={g} />
                </span>
              </li>
            ))}
          </ul>
        </section>

        {lesson.sections.map((sec, i) => (
          <section key={i} className="mt-5 rounded-3xl bg-white/70 p-4 shadow-sm sm:p-5">
            <h2 className="text-lg font-black text-slate-900">{sec.heading}</h2>
            <div className="mt-3 grid gap-3">
              {sec.blocks.map((b, j) => (
                <Block key={j} b={b} />
              ))}
            </div>
          </section>
        ))}

        <section className="mt-6 rounded-3xl border-2 border-indigo-100 bg-white p-4 sm:p-5" data-role="cumle-lesson-exercises">
          <h2 className="text-lg font-black text-slate-900">✏️ Alıştırmalar</h2>
          <p className="mt-0.5 text-sm text-slate-500">Konuyu pekiştir. Sonuçlar puana sayılmaz, istediğin kadar dene.</p>
          {lesson.exercises.map((g, gi) => (
            <div key={gi} className="mt-5">
              <h3 className="font-black text-indigo-700">{g.heading}</h3>
              {g.hint && <p className="text-xs text-slate-500">{g.hint}</p>}
              <ol className="mt-2 grid gap-3">
                {g.items.map((ex, ei) => (
                  <li key={ei} className="rounded-2xl bg-slate-50 p-3">
                    <Exercise ex={ex} onResult={(ok) => setResults((r) => ({ ...r, [`${gi}-${ei}`]: ok }))} />
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        <div className="mt-6 rounded-3xl bg-white p-5 text-center shadow-sm">
          <p className="text-sm text-slate-600">
            {answered === 0 ? "Alıştırmaları çözdükten sonra kartlara geç." : `${total} alıştırmadan ${answered} tanesini çözdün, ${correct} tanesi doğru.`}
          </p>
          <button
            type="button"
            onClick={onStart}
            data-role="cumle-lesson-start"
            className="mt-3 w-full rounded-2xl bg-indigo-600 px-6 py-4 text-base font-black text-white shadow hover:bg-indigo-700"
          >
            ▶ Kartlara başla
          </button>
          <button type="button" onClick={onClose} className="mt-2 w-full rounded-2xl px-6 py-3 text-sm font-black text-indigo-700 hover:bg-indigo-50">
            Durağa dön
          </button>
        </div>
      </div>
    </div>
  );
}
