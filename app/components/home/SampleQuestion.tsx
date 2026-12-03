"use client";

// Ana sayfadaki etkileşimli örnek soru: ziyaretçi cevabı kendisi seçer,
// "Cevabı kontrol et" ile kısa Türkçe açıklamayı görür.

import { useEffect, useId, useState } from "react";
import type { ExamChoice, Lvl } from "./samples";
import { MASKOT } from "@/lib/maskot";

type Props = { level: Lvl; choice: ExamChoice; label?: string; /** Cevap kontrol edilince Fino tepki verir */ withFino?: boolean };

export default function SampleQuestion({ level, choice, label = "Örnek soru", withFino = false }: Props) {
  const s = choice.sample!;
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const groupId = useId();

  // Sınav değişince örnek sıfırlanır (ilk açılışta cevap seçili değil).
  useEffect(() => {
    setPicked(null);
    setChecked(false);
  }, [level, choice.key]);

  const ok = picked === s.answer;
  const correctText = s.options.find((o) => o.key === s.answer)?.text;
  const [before, after] = (s.text || "").split("___");

  return (
    <div className="rounded-3xl border border-[#DCE4F5] bg-white p-4 text-[#121D34] sm:p-6">
      <div className="flex items-center justify-between gap-3 text-sm font-bold text-[#224DE2]">
        <span>
          {level} / {choice.name}
        </span>
        <span>{label}</span>
      </div>
      <h3 lang="de" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
        {choice.part}
      </h3>
      <p lang="de" id={`${groupId}-q`} className="mt-3 font-bold leading-snug">
        {s.prompt}
      </p>

      {s.kind === "board" && s.board && (
        <div lang="de" className="mt-3 rounded-2xl border border-[#DCE4F5] bg-[#F5F8FD] p-3 sm:p-4">
          <p className="font-black">{s.board.title}</p>
          <dl className="mt-2 divide-y divide-[#DCE4F5] text-sm">
            {s.board.rows.map((r) => (
              <div key={r.label} className="grid grid-cols-[6.5rem_1fr] gap-2 py-1.5">
                <dt className="font-bold text-[#224DE2]">{r.label}</dt>
                <dd>{r.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {(s.kind === "headline" || s.kind === "yesno") && s.text && (
        <blockquote lang="de" className="mt-3 rounded-2xl border border-[#DCE4F5] bg-[#F5F8FD] p-3 text-sm leading-6 sm:p-4">
          {s.text}
          {s.textMeta && <footer className="mt-1 text-xs italic text-slate-500">{s.textMeta}</footer>}
        </blockquote>
      )}

      {s.kind === "cloze" && s.text && (
        <p lang="de" className="mt-3 rounded-2xl border border-[#DCE4F5] bg-[#F5F8FD] p-3 leading-7 sm:p-4">
          {before}
          <span className="mx-1 inline-block min-w-[4.5rem] border-b-2 border-[#224DE2] text-center font-black text-[#224DE2]">
            {checked ? correctText : picked ? s.options.find((o) => o.key === picked)?.text : " "}
          </span>
          {after}
        </p>
      )}

      <div
        role="group"
        aria-labelledby={`${groupId}-q`}
        className={`mt-4 grid gap-2 ${s.options.length === 2 ? "grid-cols-2" : s.kind === "cloze" ? "grid-cols-3" : "grid-cols-1"}`}
      >
        {s.options.map((o) => {
          const sel = picked === o.key;
          const showRight = checked && o.key === s.answer;
          const showWrong = checked && sel && !ok;
          return (
            <button
              key={o.key}
              type="button"
              aria-pressed={sel}
              disabled={checked}
              onClick={() => setPicked(o.key)}
              className={`min-h-11 rounded-xl border px-3 py-2 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224DE2] ${s.kind === "cloze" || s.kind === "yesno" ? "text-center" : "text-left"} ${
                showRight
                  ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                  : showWrong
                  ? "border-rose-400 bg-rose-50 text-rose-700"
                  : sel
                  ? "border-[#224DE2] bg-[#EAF0FE] text-[#224DE2]"
                  : "border-[#DCE4F5] bg-white text-[#121D34] hover:border-[#224DE2]"
              }`}
            >
              {s.kind !== "yesno" && <span className="mr-1.5 opacity-60">{o.key}</span>}
              <span lang="de">{o.text}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {checked && withFino && (
          <div className="sample-fino mt-4 flex items-end gap-2">
            <style>{`
              @keyframes sample-fino-pop { 0%{transform:translateY(10px) scale(.7);opacity:0} 60%{transform:translateY(-4px) scale(1.05);opacity:1} 100%{transform:none} }
              @keyframes sample-fino-shake { 0%,100%{transform:rotate(0)} 25%{transform:rotate(-8deg)} 75%{transform:rotate(8deg)} }
              .sample-fino img { animation: sample-fino-pop .55s ease-out both; transform-origin: 50% 90%; }
              .sample-fino img.miss { animation: sample-fino-pop .55s ease-out both, sample-fino-shake .5s ease-in-out .55s 1; }
              @media (prefers-reduced-motion: reduce) { .sample-fino img, .sample-fino img.miss { animation: none; } }
            `}</style>
            <img src={MASKOT.foxImage} alt={MASKOT.name} draggable={false} className={`h-14 w-auto shrink-0 select-none ${ok ? "" : "miss"}`} />
            <p className="relative mb-1 rounded-2xl border border-orange-200 bg-orange-50 px-3 py-2 text-sm font-black text-orange-800">
              {ok ? "Doğru! 🎉 Panelde bunun gibi yüzlerce soru seni bekliyor." : "Bir daha bak! 😉 Doğrusu yeşil olan; panelde benimle tekrar ederiz."}
            </p>
          </div>
        )}
        {checked ? (
          <p className={`mt-4 rounded-2xl px-4 py-3 text-sm font-bold leading-6 ${ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
            {ok ? "Doğru." : `Doğru cevap: ${correctText}.`} <span className="font-semibold">{s.explanation}</span>
          </p>
        ) : (
          <button
            type="button"
            onClick={() => setChecked(true)}
            disabled={!picked}
            className="mt-4 min-h-12 w-full rounded-2xl bg-[#224DE2] px-5 py-3 text-base font-black text-white transition hover:bg-[#1B3FBD] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Cevabı kontrol et
          </button>
        )}
      </div>
    </div>
  );
}
