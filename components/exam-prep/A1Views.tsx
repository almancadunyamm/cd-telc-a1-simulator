"use client";

// A1 Sınav Hazırlık görünümleri: kısa metin / tabela / web sitesi / ilan / resim görevleri (A1ItemsView),
// form doldurma (A1FormView) ve kısa mesaj yazma (WritingPractice).
import React, { useMemo, useState } from "react";
import type { SprechenGuide } from "@/app/data/exam-prep/sd1_a1_sprechen";
import { formAnswerOk, type A1Card, type A1FormSet, type A1ItemsSet, type A1Task, type A1WriteSet } from "@/app/data/exam-prep/a1_types";

type ViewProps<T> = { set: T; answers: Record<number, string>; checked: boolean; onAnswer: (id: number, value: string) => void };

function choiceClass(selected: boolean, checked: boolean, isRight: boolean) {
  if (checked) {
    if (isRight) return "border-emerald-500 bg-emerald-50 text-emerald-800";
    if (selected) return "border-rose-400 bg-rose-50 text-rose-700 line-through";
    return "border-slate-200 bg-white text-slate-400";
  }
  return selected ? "border-blue-600 bg-blue-600 text-white shadow" : "border-slate-300 bg-white text-slate-700 hover:border-blue-400";
}

function Feedback({ correct, explanation, rightLabel }: { correct: boolean; explanation: string; rightLabel: string }) {
  return (
    <p className={`mt-2 rounded-xl px-3 py-2 text-xs leading-5 ${correct ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
      <b>{correct ? "✓ Doğru." : `✗ Doğru cevap: ${rightLabel}.`}</b> {explanation}
    </p>
  );
}

// ───────────────────────── Kartlar ─────────────────────────
export function A1CardView({ card, compact = false }: { card: A1Card; compact?: boolean }) {
  switch (card.type) {
    case "letter":
      return (
        <div lang="de" className="overflow-hidden rounded-2xl border border-slate-300 bg-[#fdfcf8] shadow-sm">
          {card.label && <p className="border-b border-slate-200 bg-slate-100 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-slate-500">{card.label}</p>}
          <div className="p-4 text-[15px] leading-7 text-slate-800">
            {card.greeting && <p className="mb-2">{card.greeting}</p>}
            {card.paragraphs.map((p, i) => (
              <p key={i} className="mb-2">
                {p}
              </p>
            ))}
            {card.closing?.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
        </div>
      );
    case "sign":
      return (
        <div lang="de">
          {card.place && <p className="mb-1 text-xs font-black uppercase tracking-widest text-slate-500">{card.place}</p>}
          <div className="rounded-2xl border-4 border-double border-slate-700 bg-amber-50 px-4 py-3 text-center shadow-sm">
            {card.title && <p className="text-lg font-black text-slate-900">{card.title}</p>}
            {card.lines.map((l, i) => (
              <p key={i} className="text-[15px] font-bold leading-6 text-slate-800">
                {l}
              </p>
            ))}
          </div>
        </div>
      );
    case "web":
      return (
        <div lang="de" className="h-full overflow-hidden rounded-2xl border border-slate-300 bg-white text-left shadow-sm">
          <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="ml-1 truncate rounded bg-white px-2 py-0.5 text-[11px] font-bold text-slate-500">{card.url}</span>
          </div>
          <div className={compact ? "p-3" : "p-4"}>
            <p className="font-black text-slate-900">{card.title}</p>
            {card.lines.map((l, i) => (
              <p key={i} className="text-sm leading-6 text-slate-700">
                {l}
              </p>
            ))}
          </div>
        </div>
      );
    case "ad":
      return (
        <div lang="de" className="h-full rounded-2xl border-2 border-slate-800 bg-white p-4 text-left shadow-sm">
          <p className="font-black text-slate-900">{card.title}</p>
          {card.lines.map((l, i) => (
            <p key={i} className="text-sm leading-6 text-slate-700">
              {l}
            </p>
          ))}
        </div>
      );
    case "picture":
      return (
        <div className="flex h-full min-h-[90px] items-center justify-center rounded-2xl border border-slate-300 bg-sky-50 p-3 text-center text-4xl leading-tight shadow-sm" role="img" aria-label={card.alt}>
          {card.emoji}
        </div>
      );
  }
}

// ───────────────────────── Görevler ─────────────────────────
const RF = [
  { v: "richtig", label: "Richtig" },
  { v: "falsch", label: "Falsch" },
];
const JN = [
  { v: "ja", label: "JA" },
  { v: "nein", label: "NEIN" },
];

function rightLabel(task: A1Task, set: A1ItemsSet) {
  if (task.mode === "rf") return task.answer === "richtig" ? "Richtig" : "Falsch";
  if (task.mode === "jn") return task.answer === "ja" ? "JA" : "NEIN";
  if (task.mode === "pick") return `${set.shared?.title.includes("Bild") ? "Bild" : "Nr."} ${task.answer}`;
  const o = task.options?.find((x) => x.key === task.answer);
  return o?.text ? `${task.answer} (${o.text})` : task.answer;
}

function TaskRow({ task, set, selected, checked, onAnswer, isExample }: { task: A1Task; set: A1ItemsSet; selected?: string; checked: boolean; onAnswer: (id: number, v: string) => void; isExample?: boolean }) {
  const value = isExample ? task.answer : selected;
  const btn = (v: string, label: React.ReactNode, wide = false) => (
    <button
      key={v}
      type="button"
      disabled={isExample || checked}
      onClick={() => onAnswer(task.id, v)}
      aria-pressed={value === v}
      className={`rounded-xl border px-3 py-2 text-sm font-black transition ${wide ? "w-full text-left" : "min-w-[84px]"} ${
        isExample ? (v === task.answer ? "border-slate-500 bg-slate-200 text-slate-800" : "border-slate-200 bg-white text-slate-400") : choiceClass(selected === v, checked, v === task.answer)
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className={`rounded-2xl border p-4 ${isExample ? "border-dashed border-slate-300 bg-slate-50" : "border-slate-200 bg-white"}`} data-role="a1-task">
      {isExample && <p className="mb-1 text-xs font-black uppercase tracking-widest text-slate-500">Beispiel</p>}
      <p lang="de" className="font-semibold text-slate-900">
        <span className="mr-2 font-black text-slate-500">{task.id}</span>
        {task.prompt}
      </p>
      <div className="mt-3">
        {task.mode === "rf" && <div className="flex flex-wrap gap-2">{RF.map((o) => btn(o.v, o.label))}</div>}
        {task.mode === "jn" && <div className="flex flex-wrap gap-2">{JN.map((o) => btn(o.v, o.label))}</div>}
        {task.mode === "pick" && <div className="flex flex-wrap gap-2">{set.shared?.cards.map((c) => btn(c.key, c.key))}</div>}
        {task.mode === "choice" &&
          (task.options?.some((o) => o.card) ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {task.options.map((o) => (
                <div key={o.key} className="flex flex-col gap-2">
                  {o.card && <A1CardView card={o.card} compact />}
                  {btn(o.key, o.card?.type === "web" ? `${o.key}  ${o.card.url}` : o.key, true)}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">{task.options?.map((o) => btn(o.key, `${o.key}  ${o.text ?? ""}`, true))}</div>
          ))}
      </div>
      {!isExample && checked && <Feedback correct={selected === task.answer} explanation={task.explanation} rightLabel={rightLabel(task, set)} />}
    </div>
  );
}

export function A1ItemsView({ set, answers, checked, onAnswer }: ViewProps<A1ItemsSet>) {
  const all = [...(set.example ? [{ t: set.example, ex: true }] : []), ...set.tasks.map((t) => ({ t, ex: false }))];
  const list = (
    <div className="space-y-3">
      {all.map(({ t, ex }) => (
        <React.Fragment key={`${ex ? "ex" : ""}${t.id}`}>
          {t.card && (
            <div className="pt-2">
              <A1CardView card={t.card} />
            </div>
          )}
          <TaskRow task={t} set={set} selected={answers[t.id]} checked={checked} onAnswer={onAnswer} isExample={ex} />
        </React.Fragment>
      ))}
    </div>
  );
  if (!set.shared) return <div className="mx-auto max-w-3xl">{list}</div>;
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="order-2 lg:order-1">{list}</div>
      <div className="order-1 lg:order-2">
        <div className="rounded-3xl border border-slate-300 bg-slate-50 p-4 shadow lg:sticky lg:top-4">
          <p lang="de" className="mb-3 text-center text-sm font-black uppercase tracking-widest text-slate-600">{set.shared.title}</p>
          <div className="grid grid-cols-2 gap-3">
            {set.shared.cards.map((c) => (
              <div key={c.key} className="flex flex-col gap-1">
                <span className="text-xs font-black text-slate-500">{set.shared!.title.includes("Bild") ? "Bild" : "Nr."} {c.key}</span>
                <A1CardView card={c} compact />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Form doldurma ─────────────────────────
export function formFieldRight(set: A1FormSet, id: number, value?: string) {
  const f = set.fields.find((x) => x.kind === "blank" && x.id === id);
  if (!f || f.kind !== "blank") return false;
  if (f.choices) return !!value && value === f.accept[0];
  return formAnswerOk(value, f.accept);
}

export function A1FormView({ set, answers, checked, onAnswer }: ViewProps<A1FormSet>) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-xs font-black uppercase tracking-widest text-slate-500">Situation</p>
        <div lang="de" className="mt-2 space-y-2 text-[15px] leading-7 text-slate-800">
          {set.situation.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-3xl border-2 border-slate-800 bg-white shadow">
        <p lang="de" className="bg-slate-800 px-5 py-3 text-center text-lg font-black text-white">{set.formTitle}</p>
        <div className="divide-y divide-slate-200">
          {set.fields.map((f, i) => {
            if (f.kind === "given")
              return (
                <div key={i} className="grid gap-1 px-4 py-3 sm:grid-cols-[170px_1fr] sm:items-center">
                  <span lang="de" className="text-sm font-bold text-slate-500">{f.label}</span>
                  <span lang="de" className="font-['Comic_Sans_MS',cursive] text-[15px] text-blue-800">{f.value}</span>
                </div>
              );
            const v = answers[f.id] ?? "";
            const ok = checked && formFieldRight(set, f.id, v);
            return (
              <div key={i} className="px-4 py-3" data-role="a1-form-field">
                <div className="grid gap-2 sm:grid-cols-[170px_1fr] sm:items-center">
                  <label htmlFor={`f-${set.id}-${f.id}`} lang="de" className="text-sm font-bold text-slate-800">
                    <span className="mr-1 rounded bg-slate-800 px-1.5 text-xs text-white">{f.id}</span> {f.label}
                  </label>
                  {f.choices ? (
                    <div className="flex flex-wrap gap-2">
                      {f.choices.map((c) => (
                        <button
                          key={c}
                          type="button"
                          disabled={checked}
                          onClick={() => onAnswer(f.id, c)}
                          aria-pressed={v === c}
                          className={`rounded-xl border px-3 py-1.5 text-sm font-bold ${choiceClass(v === c, checked, c === f.accept[0])}`}
                        >
                          {v === c ? "☒" : "☐"} {c}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <input
                      id={`f-${set.id}-${f.id}`}
                      lang="de"
                      value={v}
                      disabled={checked}
                      onChange={(e) => onAnswer(f.id, e.target.value)}
                      autoComplete="off"
                      className={`w-full rounded-xl border px-3 py-2 text-[15px] outline-none focus:ring-2 focus:ring-blue-300 ${
                        checked ? (ok ? "border-emerald-500 bg-emerald-50" : "border-rose-400 bg-rose-50") : "border-slate-300"
                      }`}
                    />
                  )}
                </div>
                {checked && <Feedback correct={ok} explanation={f.explanation} rightLabel={f.accept[0]} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Kısa mesaj yazma ─────────────────────────
const GREET = /\b(liebe|lieber|hallo|hi|sehr geehrte|sehr geehrter|guten tag)\b/i;
const BYE = /\b(grüße|grüßen|gruß|grüsse|gruss|tschüss|tschüs|bis bald|bis später|bis dann|liebe grüße|herzliche)\b/i;

export function WritingPractice({
  set,
  header,
  onBack,
  onNext,
  onScore,
  instructions,
}: {
  set: A1WriteSet;
  header: string;
  onBack: () => void;
  onNext: () => void;
  onScore: (setId: string, score: number) => void;
  instructions: { de: string[]; tr: string };
}) {
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);
  const [ticks, setTicks] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState(false);
  const words = useMemo(() => (text.trim() ? text.trim().split(/\s+/).length : 0), [text]);
  const hasGreet = GREET.test(text);
  const hasBye = BYE.test(text);
  const score = set.tasks.filter((t) => ticks[t.id]).length;
  const points = set.points.length * 3 + 1;
  const pts = set.tasks.reduce((n, t, i) => n + (ticks[t.id] ? (i < set.points.length ? 3 : 1) : 0), 0);

  return (
    <div className="mt-4" data-role="a1-write">
      <div className="overflow-hidden rounded-3xl border border-slate-300 shadow-sm">
        <div className="bg-slate-800 px-5 py-3 text-white">
          <p className="text-sm font-black tracking-wide">{header}</p>
        </div>
        <div className="bg-white px-5 py-4">
          <p lang="de" className="text-lg font-black text-slate-900">{set.title}</p>
          {instructions.de.map((l) => (
            <p key={l} lang="de" className="text-[15px] font-semibold text-slate-800">
              {l}
            </p>
          ))}
          <p className="mt-2 rounded-xl bg-blue-50 px-3 py-2 text-sm text-slate-700">{instructions.tr}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <p lang="de" className="text-[15px] font-semibold leading-7 text-slate-900">{set.situation}</p>
            {set.incoming && (
              <div lang="de" className="mt-3 overflow-hidden rounded-2xl border border-slate-300 bg-white">
                <p className="border-b border-slate-200 bg-slate-100 px-4 py-1.5 text-xs font-bold text-slate-500">
                  Von: {set.incoming.from} · Betreff: {set.incoming.subject}
                </p>
                <div className="p-4 text-sm leading-6 text-slate-800">
                  <p className="mb-2">{set.incoming.greeting}</p>
                  {set.incoming.paragraphs.map((p, i) => (
                    <p key={i} className="mb-2">
                      {p}
                    </p>
                  ))}
                  {set.incoming.closing.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            )}
            <ul lang="de" className="mt-3 space-y-1.5">
              {set.points.map((p, i) => (
                <li key={p} className="flex gap-2 text-[15px] font-bold text-slate-800">
                  <span className="text-blue-600">–</span>
                  <span>
                    {p} <span className="font-normal text-slate-500">({set.pointsTr[i]})</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <label htmlFor={`w-${set.id}`} className="text-sm font-black text-slate-700">
            Metnini buraya yaz (yaklaşık 30 kelime)
          </label>
          <textarea
            id={`w-${set.id}`}
            lang="de"
            spellCheck={false}
            value={text}
            disabled={done}
            onChange={(e) => setText(e.target.value)}
            rows={9}
            className="mt-2 w-full rounded-2xl border border-slate-300 p-4 text-[15px] leading-7 outline-none focus:ring-2 focus:ring-blue-300"
            placeholder={"Liebe … / Lieber … / Sehr geehrte …,\n\n…\n\nViele Grüße\n…"}
          />
          <div className="mt-2 flex flex-wrap gap-2 text-xs font-black">
            <span className={`rounded-full px-3 py-1 ${words >= 25 ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{words} kelime</span>
            <span className={`rounded-full px-3 py-1 ${hasGreet ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{hasGreet ? "✓" : "○"} Hitap</span>
            <span className={`rounded-full px-3 py-1 ${hasBye ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{hasBye ? "✓" : "○"} Kapanış</span>
          </div>
          {!done && (
            <button
              type="button"
              onClick={() => setDone(true)}
              disabled={words < 10}
              data-role="a1-write-done"
              className={`mt-4 rounded-2xl px-6 py-3 text-sm font-black text-white shadow ${words >= 10 ? "bg-blue-600 hover:bg-blue-700" : "cursor-not-allowed bg-slate-300"}`}
            >
              {words >= 10 ? "Bitirdim: örnek cevap ve kontrol listesi" : "En az 10 kelime yaz"}
            </button>
          )}
        </div>
      </div>

      {done && (
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="text-xs font-black uppercase tracking-widest text-emerald-700">Örnek cevap (10 puan)</p>
            <div lang="de" className="mt-2 text-[15px] leading-7 text-slate-800">
              {set.model.map((l, i) => (
                <p key={i}>{l}</p>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm" data-role="a1-write-check">
            <p className="font-black text-slate-900">Kendi metnini kontrol et</p>
            <p className="mt-1 text-xs text-slate-500">
              Metninde olanları işaretle.{" "}
              {set.scoringNote ? "" : "Sınavda her madde 3 puan, hitap + kapanış 1 puan."}
            </p>
            <div className="mt-3 space-y-2">
              {set.tasks.map((t) => (
                <label key={t.id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50">
                  <input type="checkbox" checked={!!ticks[t.id]} disabled={saved} onChange={(e) => setTicks((p) => ({ ...p, [t.id]: e.target.checked }))} className="mt-1 h-4 w-4" />
                  <span>{t.label}</span>
                </label>
              ))}
            </div>
            {set.scoringNote ? (
              <>
                <p className="mt-3 text-lg font-black text-slate-900">
                  {score}/{set.tasks.length} madde tamam · {words} kelime {words >= 30 ? "✓" : "(en az 30 olmalı)"}
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">{set.scoringNote}</p>
              </>
            ) : (
              <p className="mt-3 text-lg font-black text-slate-900">
                Tahmini puan: {pts}/{points}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {!saved ? (
                <button
                  type="button"
                  onClick={() => {
                    setSaved(true);
                    onScore(set.id, score);
                  }}
                  className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow hover:bg-blue-700"
                >
                  Sonucu kaydet
                </button>
              ) : (
                <span className="rounded-2xl bg-emerald-100 px-4 py-3 text-sm font-black text-emerald-700">✓ Kaydedildi</span>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={onBack} className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-700 hover:bg-slate-50">
          ← Alıştırmalar
        </button>
        {done && (
          <>
            <button
              type="button"
              onClick={() => {
                setText("");
                setDone(false);
                setTicks({});
                setSaved(false);
              }}
              className="rounded-2xl border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-black text-blue-700 hover:bg-blue-100"
            >
              ↺ Tekrar yaz
            </button>
            <button type="button" onClick={onNext} className="rounded-2xl bg-blue-600 px-6 py-3 text-sm font-black text-white shadow hover:bg-blue-700">
              Sonraki Alıştırma →
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ───────────────────────── Sprechen rehberi ─────────────────────────

export function SprechenGuideView({ guide }: { guide: SprechenGuide }) {
  return (
    <div className="mt-8" data-role="sprechen-guide">
      <h3 className="text-lg font-black text-slate-900">🗣️ Sprechen – sınavda seni neler bekliyor?</h3>
      <p className="mt-1 text-sm leading-6 text-slate-600">{guide.intro}</p>
      <div className="mt-3 space-y-3">
        {guide.teile.map((t) => (
          <details key={t.title} className="group rounded-2xl border border-violet-200 bg-violet-50/50 p-4 open:bg-white open:shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
              <span>
                <span lang="de" className="block font-black text-slate-900">{t.title}</span>
                <span className="text-xs font-bold text-violet-700">{[t.minutes, t.points].filter(Boolean).join(" · ")}</span>
              </span>
              <span className="shrink-0 rounded-full bg-violet-600 px-3 py-1 text-xs font-black text-white group-open:hidden">Aç</span>
            </summary>
            <p className="mt-3 text-sm leading-6 text-slate-700">{t.how}</p>
            <p className="mt-3 text-xs font-black uppercase tracking-widest text-slate-500">Kalıplar</p>
            <ul className="mt-1 space-y-1">
              {t.phrases.map((p) => (
                <li key={p.de} className="text-sm">
                  <span lang="de" className="font-bold text-slate-900">{p.de}</span> <span className="text-slate-500">· {p.tr}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs font-black uppercase tracking-widest text-slate-500">Örnek</p>
            <div className="mt-1 grid gap-2 sm:grid-cols-2">
              {t.examples.map((e, i) => (
                <div key={i} lang="de" className="rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-800">
                  {e.card && <p className="mb-1 inline-block rounded-lg border border-slate-300 bg-white px-2 py-0.5 text-xs font-black text-slate-600">{e.card}</p>}
                  {e.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              ))}
            </div>
            {t.tip && <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">💡 {t.tip}</p>}
          </details>
        ))}
      </div>
    </div>
  );
}
