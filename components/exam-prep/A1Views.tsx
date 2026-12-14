"use client";

// A1 Sınav Hazırlık görünümü: kısa metin / tabela / web sitesi / ilan / resim görevleri (A1ItemsView).

import React from "react";
import type { A1Card, A1ItemsSet, A1Task } from "@/app/data/exam-prep/a1_types";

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
