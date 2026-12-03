"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MASKOT } from "@/lib/maskot";
import { speakGerman, stopSpeaking } from "@/lib/fino/speak";
import type { FinoExam, FinoExercise, FinoStation } from "@/lib/fino/types";
import {
  checkSpeech,
  listenGerman,
  speakExerciseFor,
  speechPassed,
  speechRecognitionSupported,
  stopListening,
  type SpeechCheck,
} from "@/lib/fino/speech";

type Step =
  | { kind: "intro" }
  | { kind: "rule" }
  | { kind: "ex"; ex: FinoExercise }
  | { kind: "outro" }
  | { kind: "examIntro" }
  | { kind: "examResult" };

const PRAISE = ["Doğru! 🎉", "Süper!", "Harika gidiyorsun!", "Aynen öyle! 👏", "Çok iyi!"];

function shuffle<T>(arr: T[], seed: number): T[] {
  // Basit, tekrarlanabilir karıştırma (aynı adımda yeniden çizimde sıra değişmesin)
  const a = [...arr];
  let s = seed + 7;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const tokens = (s: string) => s.split(" ").filter(Boolean);

export default function FinoRunner({
  station,
  exam,
  onClose,
  onFinish,
  onOpenLesson,
  finishCta,
}: {
  station?: FinoStation;
  exam?: FinoExam;
  onClose: () => void;
  onFinish: (stars: number, score?: number) => void;
  onOpenLesson?: (lessonNo: number) => void;
  /** Bitişte "Devam et" yerine gösterilecek bağlantı (ana sayfadaki deneme durağı) */
  finishCta?: { label: string; href: string };
}) {
  const isExam = !!exam;
  const speakEx = useMemo(() => (station && !exam ? speakExerciseFor(station) : null), [station, exam]);
  const steps: Step[] = useMemo(() => {
    if (exam) return [{ kind: "examIntro" }, ...exam.questions.map((ex) => ({ kind: "ex" as const, ex })), { kind: "examResult" }];
    if (!station) return [];
    return [
      { kind: "intro" },
      ...(station.rule ? [{ kind: "rule" as const }] : []),
      ...station.exercises.map((ex) => ({ kind: "ex" as const, ex })),
      // Konuşma: her durağın sonunda bir sesli görev; geçmeden durak bitmez
      ...(speakEx ? [{ kind: "ex" as const, ex: speakEx }] : []),
      { kind: "outro" },
    ];
  }, [station, exam, speakEx]);

  const [idx, setIdx] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [finished, setFinished] = useState(false);

  // adım içi durum
  const [answered, setAnswered] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [wrongs, setWrongs] = useState<string[]>([]);
  const [lastWrong, setLastWrong] = useState(false);
  const [praise, setPraise] = useState("");
  const [matchLeft, setMatchLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [matchFlash, setMatchFlash] = useState<string | null>(null);
  const [placed, setPlaced] = useState<number[]>([]);
  // Doğru çözülmüş adımlar: geri dönülünce çözülmüş hâliyle gösterilir, puan tekrar sayılmaz
  const [doneSteps, setDoneSteps] = useState<Record<number, boolean>>({});
  const [showNotes, setShowNotes] = useState(false);
  // sesli görev
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [speechCheck, setSpeechCheck] = useState<SpeechCheck | null>(null);
  const [speechAttempts, setSpeechAttempts] = useState(0);
  const recognitionOK = useMemo(() => speechRecognitionSupported(), []);
  const [speechError, setSpeechError] = useState<"" | "unsupported" | "denied" | "no-speech" | "network" | "other">("");

  const step = steps[idx];
  const ex = step?.kind === "ex" ? step.ex : null;
  const topRef = useRef<HTMLDivElement>(null);

  const say = async (text: string, audio?: string) => {
    setSpeaking(true);
    await speakGerman(text, audio);
    setSpeaking(false);
  };

  useEffect(
    () => () => {
      stopSpeaking();
      stopListening();
    },
    []
  );

  // Adım değişince durumu sıfırla, gerekiyorsa sesi otomatik çal
  useEffect(() => {
    setAnswered(false);
    setPicked(null);
    setWrongs([]);
    setLastWrong(false);
    setPraise("");
    setMatchLeft(null);
    setMatched([]);
    setMatchFlash(null);
    setPlaced([]);
    setShowNotes(false);
    stopListening();
    setListening(false);
    setHeard("");
    setSpeechCheck(null);
    setSpeechAttempts(0);
    setSpeechError("");
    topRef.current?.scrollIntoView({ block: "start" });
    if (step?.kind === "ex" && doneSteps[idx]) {
      // Daha önce çözülmüş soru: çözülmüş hâlini göster
      const e = step.ex;
      setAnswered(true);
      if (e.type === "match") setMatched(e.pairs.map((p) => p[0]));
      else if (e.type === "speak") setHeard(e.de);
      else if (e.type === "build") {
        const used: number[] = [];
        tokens(e.answer).forEach((tok) => {
          const k = buildTiles.findIndex((t, j) => t === tok && !used.includes(j));
          if (k >= 0) used.push(k);
        });
        setPlaced(used);
      } else setPicked(e.answer);
      stopSpeaking();
      setSpeaking(false);
    } else if (step?.kind === "ex") {
      if (step.ex.type === "listen") say(step.ex.de);
      if (step.ex.type === "dialog") say(step.ex.line);
      if (step.ex.type === "speak") say(step.ex.de);
    } else {
      stopSpeaking();
      setSpeaking(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  const options = useMemo(() => {
    if (!ex || ex.type === "match" || ex.type === "build" || ex.type === "speak") return [];
    return shuffle(ex.options, idx);
  }, [ex, idx]);
  const matchLeftList = useMemo(() => (ex?.type === "match" ? shuffle(ex.pairs.map((p) => p[0]), idx) : []), [ex, idx]);
  const matchRightList = useMemo(() => (ex?.type === "match" ? shuffle(ex.pairs.map((p) => p[1]), idx + 3) : []), [ex, idx]);
  const buildTiles = useMemo(() => (ex?.type === "build" ? shuffle([...tokens(ex.answer), ...ex.extra], idx) : []), [ex, idx]);

  const fullGerman = (e: FinoExercise): string | null => {
    if (e.type === "gap") return e.sentence.replace("___", e.answer);
    if (e.type === "translate" || e.type === "dialog" || e.type === "build") return e.answer;
    return null;
  };

  function markCorrect(e: FinoExercise) {
    setAnswered(true);
    setLastWrong(false);
    setPraise(PRAISE[(idx + mistakes) % PRAISE.length]);
    setDoneSteps((d) => ({ ...d, [idx]: true }));
    if (isExam) setCorrect((c) => c + 1);
    const g = fullGerman(e);
    if (g) say(g);
  }
  function markWrong() {
    setLastWrong(true);
    setMistakes((m) => m + 1);
    if (isExam) setAnswered(true);
  }

  function choose(opt: string) {
    if (!ex || answered || ex.type === "match" || ex.type === "build" || ex.type === "speak") return;
    setPicked(opt);
    if (opt === ex.answer) markCorrect(ex);
    else {
      setWrongs((w) => [...w, opt]);
      markWrong();
    }
  }

  function tapLeft(de: string) {
    if (matched.includes(de)) return;
    setMatchLeft(de);
    say(de);
  }
  function tapRight(tr: string) {
    if (!ex || ex.type !== "match" || !matchLeft) return;
    const pair = ex.pairs.find((p) => p[0] === matchLeft);
    if (pair && pair[1] === tr) {
      const next = [...matched, matchLeft];
      setMatched(next);
      setMatchLeft(null);
      if (next.length === ex.pairs.length) {
        setAnswered(true);
        setPraise(PRAISE[idx % PRAISE.length]);
        setDoneSteps((d) => ({ ...d, [idx]: true }));
        if (isExam) setCorrect((c) => c + 1);
      }
    } else {
      setMatchFlash(tr);
      setMistakes((m) => m + 1);
      window.setTimeout(() => setMatchFlash(null), 600);
    }
  }

  function checkBuild() {
    if (!ex || ex.type !== "build") return;
    const sentence = placed.map((i) => buildTiles[i]).join(" ");
    if (sentence === ex.answer) markCorrect(ex);
    else markWrong();
  }

  async function recordSpeech() {
    if (!ex || ex.type !== "speak" || listening || answered) return;
    stopSpeaking();
    setSpeaking(false);
    setSpeechError("");
    setSpeechCheck(null);
    setHeard("");
    setLastWrong(false);
    setListening(true);
    const r = await listenGerman((t) => setHeard(t));
    setListening(false);
    if (!r.ok) {
      if (r.error !== "aborted") setSpeechError(r.error);
      return;
    }
    const attempts = speechAttempts + 1;
    setSpeechAttempts(attempts);
    const c = checkSpeech(ex.de, r.alternatives);
    setSpeechCheck(c);
    setHeard(c.heard);
    if (speechPassed(c, attempts)) {
      setAnswered(true);
      setLastWrong(false);
      setPraise(c.score === 1 ? "Telaffuzun çok iyi! 🎉" : "Güzel söyledin! 👏");
      setDoneSteps((d) => ({ ...d, [idx]: true }));
    } else {
      // Konuşma denemeleri yıldızı düşürmez; sadece tekrar denenir
      setLastWrong(true);
    }
  }

  function prev() {
    if (idx > 0) setIdx(idx - 1);
  }
  const canGoBack = !isExam && idx > 0 && step?.kind !== "outro";

  function next() {
    if (idx < steps.length - 1) {
      setIdx(idx + 1);
      return;
    }
  }

  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
  const passed = isExam && exam ? correct >= exam.passScore : true;

  // Son adıma gelince sonucu kaydet
  useEffect(() => {
    if (finished) return;
    if (step?.kind === "outro") {
      setFinished(true);
      onFinish(stars);
    }
    if (step?.kind === "examResult" && exam) {
      setFinished(true);
      if (correct >= exam.passScore) onFinish(correct === exam.questions.length ? 3 : correct >= exam.passScore + 1 ? 2 : 1, correct);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step?.kind]);

  // ── Fino'nun balonu ────────────────────────────────────────────────
  let bubble = "";
  if (step?.kind === "intro" && station) bubble = station.intro;
  else if (step?.kind === "rule" && station?.rule) bubble = station.rule.intro;
  else if (step?.kind === "outro" && station) bubble = station.outro;
  else if (step?.kind === "examIntro" && exam) bubble = exam.intro;
  else if (step?.kind === "examResult" && exam)
    bubble = passed
      ? exam.passText || `Tebrikler! ${exam.questions.length} sorudan ${correct} doğru. Bu üniteyi bitirdin! 🏆`
      : exam.failText || `${exam.questions.length} sorudan ${correct} doğru. Geçmek için ${exam.passScore} doğru lazım. Durakları tekrar edip yeniden dene, yapabilirsin! 💪`;
  else if (ex) {
    if (answered && !lastWrong) bubble = praise || "Bu soruyu çözmüştün. Devam edebilirsin.";
    else if (lastWrong) {
      if (isExam) {
        const ans = ex.type === "match" ? "" : ex.type === "speak" ? ex.de : ex.answer;
        bubble = `Olmadı. Doğrusu: ${ans}`;
      } else if (ex.type === "speak")
        bubble =
          speechCheck && speechCheck.score > 0
            ? "Az kaldı! Kırmızı kelimeleri biraz daha net söyleyerek tekrar dene. 💪"
            : "Seni tam anlayamadım. 🔊 ile bir daha dinle, sonra yavaş ve net söyle.";
      else bubble = `💡 ${ex.type === "match" ? "" : ex.hint}`;
    } else {
      bubble =
        ex.type === "listen"
          ? "Dinle ve anlamını seç."
          : ex.type === "translate"
          ? "Almancası hangisi?"
          : ex.type === "dialog"
          ? ex.context
            ? `${ex.context}. Ne cevap verirsin?`
            : "Ne cevap verirsin?"
          : ex.type === "gap"
          ? "Boşluğa hangisi gelir?"
          : ex.type === "build"
          ? "Kelimelere sırayla dokunarak cümleyi kur."
          : ex.type === "speak"
          ? "Şimdi sıra sende! 🎤 Mikrofona dokun ve bu cümleyi Almanca söyle."
          : "Almanca ve Türkçe eşlerini bul. Önce soldan birine dokun.";
    }
  }

  const progressPct = Math.round((idx / Math.max(1, steps.length - 1)) * 100);
  const canContinue =
    step?.kind === "intro" || step?.kind === "rule" || step?.kind === "examIntro" || (step?.kind === "ex" && answered);

  const optionBtn = (opt: string, isGerman: boolean) => {
    const isRight = answered && ex && "answer" in ex && opt === (ex as { answer: string }).answer;
    const isWrong = wrongs.includes(opt) || (isExam && answered && picked === opt && !isRight);
    return (
      <button
        key={opt}
        type="button"
        lang={isGerman ? "de" : undefined}
        data-role="option"
        disabled={answered || wrongs.includes(opt)}
        onClick={() => choose(opt)}
        className={`min-h-14 w-full rounded-2xl border-2 px-4 py-3 text-left text-base font-bold transition active:scale-[0.99] ${
          isRight
            ? "border-emerald-500 bg-emerald-50 text-emerald-800"
            : isWrong
            ? "border-red-200 bg-red-50 text-red-400 line-through"
            : "border-slate-200 bg-white text-slate-800 hover:border-orange-300 hover:bg-orange-50"
        }`}
      >
        {opt}
      </button>
    );
  };

  return (
    <div className="fixed inset-0 z-[120] overflow-y-auto bg-gradient-to-b from-amber-50 to-orange-50">
      <style>{`
        @keyframes fino-talk { 0%,100%{transform:translateY(0) rotate(0)} 25%{transform:translateY(-5px) rotate(-3deg)} 75%{transform:translateY(-3px) rotate(3deg)} }
        .fino-talking { animation: fino-talk .8s ease-in-out infinite; transform-origin: 50% 90%; }
        @media (prefers-reduced-motion: reduce) { .fino-talking { animation: none; } }
      `}</style>
      <div ref={topRef} className="mx-auto flex min-h-full max-w-xl flex-col px-4 pb-4 pt-4">
        {/* Üst çubuk */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-lg font-black text-slate-500 shadow-sm hover:text-slate-900"
          >
            ✕
          </button>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-white shadow-inner">
            <div className="h-full rounded-full bg-orange-500 transition-all duration-500" style={{ width: `${progressPct}%` }} />
          </div>
          {!isExam && station && step?.kind === "ex" ? (
            <button
              type="button"
              onClick={() => setShowNotes(true)}
              className="shrink-0 rounded-full bg-white px-3 py-2 text-xs font-black text-blue-700 shadow-sm hover:bg-blue-50"
            >
              📖 Notlar
            </button>
          ) : (
            <span className="shrink-0 text-xs font-black text-slate-500">{isExam ? "Sınav" : station?.emoji}</span>
          )}
        </div>

        {/* Fino */}
        <div className="mt-5 flex items-end gap-3">
          <img
            src={MASKOT.foxImage}
            alt={MASKOT.name}
            draggable={false}
            className={`h-20 w-auto shrink-0 select-none sm:h-24 ${speaking ? "fino-talking" : ""}`}
          />
          <div
            className={`relative mb-3 min-w-0 flex-1 rounded-3xl border-2 bg-white px-4 py-3 text-[15px] font-bold leading-snug shadow-sm ${
              lastWrong ? "border-amber-300 text-amber-900" : answered ? "border-emerald-300 text-emerald-800" : "border-orange-200 text-slate-800"
            }`}
            aria-live="polite"
          >
            <span aria-hidden className="absolute -left-2 bottom-4 h-4 w-4 rotate-45 border-b-2 border-l-2 border-orange-200 bg-white" />
            <span className="block text-[11px] font-black uppercase tracking-widest text-orange-500">{MASKOT.name}</span>
            {bubble}
          </div>
        </div>

        {/* İçerik */}
        <div className="mt-4 flex-1">
          {step?.kind === "intro" && station && (
            <div className="space-y-2.5">
              {station.words.map((w) => (
                <button
                  key={w.de}
                  type="button"
                  onClick={() => say(w.de, w.audio)}
                  className="flex w-full items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-left transition hover:border-orange-300 active:scale-[0.99]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-lg">🔊</span>
                  <span className="min-w-0">
                    <span lang="de" className="block text-lg font-black text-slate-900">{w.de}</span>
                    <span className="block text-sm text-slate-500">{w.tr}</span>
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={async () => {
                  for (const w of station.words) {
                    await say(w.de, w.audio);
                    await new Promise((r) => setTimeout(r, 350));
                  }
                }}
                className="text-sm font-black text-orange-600 hover:underline"
              >
                ▶ Hepsini sırayla dinle
              </button>
            </div>
          )}

          {step?.kind === "rule" && station?.rule && (
            <div className="rounded-3xl border-2 border-blue-200 bg-white p-4">
              <p className="text-xs font-black uppercase tracking-widest text-blue-600">📘 Kural</p>
              <p className="mt-1 text-lg font-black text-slate-900">{station.rule.title}</p>
              <div className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100">
                {station.rule.rows.map(([de, tr]) => (
                  <button
                    key={de}
                    type="button"
                    onClick={() => say(de)}
                    className="flex w-full items-center justify-between gap-3 bg-slate-50 px-4 py-2.5 text-left hover:bg-blue-50"
                  >
                    <span lang="de" className="font-black text-blue-800">{de}</span>
                    <span className="text-right text-sm text-slate-600">{tr}</span>
                  </button>
                ))}
              </div>
              {station.rule.note && <p className="mt-3 text-sm font-semibold text-slate-600">💡 {station.rule.note}</p>}
            </div>
          )}

          {ex && (ex.type === "listen" || ex.type === "dialog") && (
            <div className="mb-4 flex items-center gap-3 rounded-3xl bg-white p-4 shadow-sm">
              <button
                type="button"
                onClick={() => say(ex.type === "listen" ? ex.de : ex.line)}
                aria-label="Tekrar dinle"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-2xl text-white shadow-sm active:scale-95"
              >
                🔊
              </button>
              {ex.type === "dialog" ? (
                <div className="min-w-0">
                  <p lang="de" className="text-lg font-black text-slate-900">„{ex.line}“</p>
                  {ex.lineTr && <p className="text-sm text-slate-500">{ex.lineTr}</p>}
                </div>
              ) : (
                <p className="text-sm font-bold text-slate-500">
                  {answered ? <span lang="de" className="text-lg font-black text-slate-900">{ex.de}</span> : "Duymadıysan tekrar dinle."}
                </p>
              )}
            </div>
          )}

          {ex && ex.type === "translate" && (
            <div className="mb-4 rounded-3xl bg-white p-4 shadow-sm">
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Türkçesi</p>
              <p className="text-xl font-black text-slate-900">{ex.tr}</p>
            </div>
          )}

          {ex && ex.type === "gap" && (
            <div className="mb-4 rounded-3xl bg-white p-4 shadow-sm">
              <p lang="de" className="text-xl font-black text-slate-900">
                {ex.sentence.split("___")[0]}
                <span className={`mx-1 inline-block min-w-16 border-b-4 px-1 text-center ${answered ? "border-emerald-400 text-emerald-700" : "border-orange-300 text-orange-300"}`}>
                  {answered ? ex.answer : "?"}
                </span>
                {ex.sentence.split("___")[1]}
              </p>
              <p className="mt-1 text-sm text-slate-500">{ex.tr}</p>
            </div>
          )}

          {ex && (ex.type === "listen" || ex.type === "translate" || ex.type === "dialog" || ex.type === "gap") && (
            <div className="grid gap-2.5">{options.map((o) => optionBtn(o, ex.type !== "listen"))}</div>
          )}

          {ex && ex.type === "match" && (
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-2.5">
                {matchLeftList.map((de) => (
                  <button
                    key={de}
                    type="button"
                    lang="de"
                    data-role="match-left"
                    disabled={matched.includes(de)}
                    onClick={() => tapLeft(de)}
                    className={`min-h-14 w-full rounded-2xl border-2 px-3 py-2 text-left text-sm font-black transition ${
                      matched.includes(de)
                        ? "border-emerald-200 bg-emerald-50 text-emerald-400"
                        : matchLeft === de
                        ? "border-orange-500 bg-orange-50 text-orange-800"
                        : "border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    {de}
                  </button>
                ))}
              </div>
              <div className="space-y-2.5">
                {matchRightList.map((tr) => {
                  const done = ex.pairs.some((p) => p[1] === tr && matched.includes(p[0]));
                  return (
                    <button
                      key={tr}
                      type="button"
                      data-role="match-right"
                      disabled={done}
                      onClick={() => tapRight(tr)}
                      className={`min-h-14 w-full rounded-2xl border-2 px-3 py-2 text-left text-sm font-bold transition ${
                        done
                          ? "border-emerald-200 bg-emerald-50 text-emerald-400"
                          : matchFlash === tr
                          ? "border-red-300 bg-red-50 text-red-600"
                          : "border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      {tr}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {ex && ex.type === "speak" && (
            <div>
              <div className="mb-3 flex items-center gap-3 rounded-3xl bg-white p-4 shadow-sm">
                <button
                  type="button"
                  onClick={() => say(ex.de)}
                  aria-label="Örnek söylenişi dinle"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-xl text-white shadow-sm active:scale-95"
                >
                  🔊
                </button>
                <div className="min-w-0">
                  <p lang="de" data-role="speak-target" className="text-xl font-black leading-snug text-slate-900">
                    {speechCheck && !answered
                      ? speechCheck.words.map((w, k) => (
                          <span key={k} className={w.ok ? "text-emerald-600" : "text-red-500 underline decoration-wavy"}>
                            {w.word}{" "}
                          </span>
                        ))
                      : ex.de}
                  </p>
                  {ex.tr && <p className="text-sm text-slate-500">{ex.tr}</p>}
                </div>
              </div>

              {!recognitionOK || speechError === "unsupported" ? (
                <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-4 text-sm font-bold text-amber-900">
                  Bu tarayıcı sesini yazıya çeviremiyor. Sesli kontrol için siteyi <b>Chrome</b> (bilgisayar / Android) ya da <b>Safari</b> (iPhone)
                  ile aç.
                  {/* Konuşma tanıma olmayan tarayıcıda öğrenci takılmasın: dinleyip yüksek sesle tekrar ettiğini onaylar */}
                  {!answered && (
                    <button
                      type="button"
                      onClick={() => {
                        setAnswered(true);
                        setPraise("Tamam! Bir dahaki sefere Chrome ya da Safari'de sesini birlikte kontrol edelim. 🎤");
                        setDoneSteps((d) => ({ ...d, [idx]: true }));
                      }}
                      className="mt-3 block w-full rounded-xl bg-white px-4 py-2.5 text-sm font-black text-amber-800 ring-1 ring-amber-200 hover:bg-amber-100"
                    >
                      Dinledim ve yüksek sesle söyledim
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <button
                    type="button"
                    data-role="mic"
                    onClick={listening ? stopListening : recordSpeech}
                    disabled={answered}
                    aria-label={listening ? "Dinlemeyi bitir" : "Mikrofona dokun ve söyle"}
                    className={`relative flex h-24 w-24 items-center justify-center rounded-full text-4xl text-white shadow-lg transition active:scale-95 disabled:opacity-60 ${
                      answered ? "bg-emerald-500" : listening ? "bg-red-500" : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    {listening && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-red-400 opacity-60" />}
                    <span className="relative">{answered ? "✓" : listening ? "■" : "🎤"}</span>
                  </button>
                  <p className="mt-2 text-sm font-black text-slate-600">
                    {answered ? "Başardın!" : listening ? "Dinliyorum… söyle, bitince sus." : speechAttempts ? "Tekrar dene" : "Dokun ve söyle"}
                  </p>
                  {heard && (
                    <p className="mt-3 w-full rounded-2xl bg-white px-4 py-3 text-center text-sm text-slate-600 shadow-sm">
                      <span className="block text-[11px] font-black uppercase tracking-widest text-slate-400">Duyduğum</span>
                      <span lang="de" className="text-base font-black text-slate-900">„{heard}“</span>
                    </p>
                  )}
                  {speechError === "denied" && (
                    <p className="mt-3 rounded-2xl bg-amber-50 px-4 py-3 text-center text-sm font-bold text-amber-900">
                      Mikrofon izni kapalı. Adres çubuğundaki kilit / mikrofon simgesine dokunup mikrofona izin ver, sonra tekrar dene.
                    </p>
                  )}
                  {speechError === "no-speech" && (
                    <p className="mt-3 text-center text-sm font-bold text-amber-800">Ses duyamadım. Mikrofona biraz daha yakın, yüksek sesle söyle.</p>
                  )}
                  {(speechError === "network" || speechError === "other") && (
                    <p className="mt-3 text-center text-sm font-bold text-amber-800">Ses tanıma şu an çalışmadı. İnternet bağlantını kontrol edip tekrar dene.</p>
                  )}
                </div>
              )}
            </div>
          )}

          {ex && ex.type === "build" && (
            <div>
              <div className="mb-3 rounded-3xl bg-white p-4 shadow-sm">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400">Türkçesi</p>
                <p className="text-xl font-black text-slate-900">{ex.tr}</p>
              </div>
              <div
                className={`flex min-h-16 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-3 ${
                  answered && !lastWrong ? "border-emerald-400 bg-emerald-50" : lastWrong ? "border-amber-300 bg-amber-50" : "border-slate-300 bg-white/70"
                }`}
              >
                {placed.length === 0 && <span className="text-sm text-slate-400">Kelimelere dokun…</span>}
                {placed.map((ti, k) => (
                  <button
                    key={`${ti}-${k}`}
                    type="button"
                    lang="de"
                    disabled={answered && !lastWrong}
                    onClick={() => {
                      setPlaced((p) => p.filter((_, j) => j !== k));
                      setLastWrong(false);
                    }}
                    className="rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-base font-black text-slate-800 shadow-sm"
                  >
                    {buildTiles[ti]}
                  </button>
                ))}
              </div>
              {isExam && answered && lastWrong && (
                <p lang="de" className="mt-2 text-sm font-black text-emerald-700">✓ {ex.answer}</p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {buildTiles.map((t, ti) => (
                  <button
                    key={`${t}-${ti}`}
                    type="button"
                    lang="de"
                    data-role="pool-tile"
                    disabled={placed.includes(ti) || answered}
                    onClick={() => {
                      setPlaced((p) => [...p, ti]);
                      setLastWrong(false);
                    }}
                    className={`rounded-xl border-2 px-3 py-2 text-base font-black shadow-sm transition active:scale-95 ${
                      placed.includes(ti) ? "border-slate-100 bg-slate-100 text-transparent" : "border-slate-200 bg-white text-slate-800 hover:border-orange-300"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step?.kind === "outro" && station && (
            <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
              <p className="text-4xl">{"⭐".repeat(stars)}{"☆".repeat(3 - stars)}</p>
              <p className="mt-2 text-lg font-black text-slate-900">{station.title} tamamlandı!</p>
              <p className="mt-1 text-sm text-slate-500">
                {station.words.length} yeni ifade · {mistakes === 0 ? "hiç hata yapmadın" : `${mistakes} hata`}
              </p>
              {station.lessonNo && onOpenLesson && (
                <button
                  type="button"
                  onClick={() => onOpenLesson(station.lessonNo!)}
                  className="mt-4 text-sm font-black text-blue-700 hover:underline"
                >
                  🎬 Bu konuyu {station.lessonNo}. video derste de anlatıyorum
                </button>
              )}
            </div>
          )}

          {step?.kind === "examIntro" && exam && (
            <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
              <p className="text-5xl">📝</p>
              <p className="mt-2 text-lg font-black text-slate-900">{exam.title}</p>
              <p className="mt-1 text-sm text-slate-500">
                {exam.questions.length} soru · en az {exam.passScore} doğru
              </p>
            </div>
          )}

          {step?.kind === "examResult" && exam && (
            <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
              <p className="text-5xl">{passed ? "🏆" : "💪"}</p>
              <p className="mt-2 text-2xl font-black text-slate-900">
                {correct}/{exam.questions.length}
              </p>
              <p className="mt-1 text-sm font-bold text-slate-500">{passed ? "Sınavı geçtin!" : "Bu sefer olmadı"}</p>
            </div>
          )}
        </div>

        {/* Alt düğme */}
        <div className="sticky bottom-0 -mx-4 mt-6 flex gap-2 border-t border-orange-100 bg-orange-50/95 px-4 py-3 backdrop-blur">
          {canGoBack && (
            <button
              type="button"
              onClick={prev}
              aria-label="Bir önceki adıma dön"
              className="min-h-14 shrink-0 rounded-2xl border-2 border-orange-200 bg-white px-4 text-base font-black text-orange-600 hover:bg-orange-50"
            >
              ← Geri
            </button>
          )}
          {ex && ex.type === "build" && !answered ? (
            <button
              type="button"
              disabled={placed.length === 0}
              onClick={checkBuild}
              className="min-h-14 flex-1 rounded-2xl bg-orange-500 px-5 py-3 text-base font-black text-white shadow-sm transition hover:bg-orange-600 disabled:opacity-40"
            >
              Kontrol et
            </button>
          ) : step?.kind === "outro" && finishCta ? (
            <>
              <button
                type="button"
                onClick={onClose}
                className="min-h-14 shrink-0 rounded-2xl border-2 border-orange-200 bg-white px-4 text-base font-black text-orange-600 hover:bg-orange-50"
              >
                Kapat
              </button>
              <a
                href={finishCta.href}
                className="flex min-h-14 flex-1 items-center justify-center rounded-2xl bg-emerald-600 px-5 py-3 text-center text-base font-black text-white shadow-sm hover:bg-emerald-700"
              >
                {finishCta.label}
              </a>
            </>
          ) : step?.kind === "outro" || step?.kind === "examResult" ? (
            <button
              type="button"
              onClick={onClose}
              className="min-h-14 flex-1 rounded-2xl bg-emerald-600 px-5 py-3 text-base font-black text-white shadow-sm hover:bg-emerald-700"
            >
              {step.kind === "examResult" && !passed ? "Yola dön" : "Devam et"}
            </button>
          ) : (
            <button
              type="button"
              disabled={!canContinue}
              onClick={next}
              className="min-h-14 flex-1 rounded-2xl bg-orange-500 px-5 py-3 text-base font-black text-white shadow-sm transition hover:bg-orange-600 disabled:opacity-40"
            >
              {step?.kind === "examIntro" ? "Sınava başla" : step?.kind === "intro" || step?.kind === "rule" ? "Anladım, devam" : "Devam"}
            </button>
          )}
        </div>
      </div>
      {showNotes && station && (
        <div className="fixed inset-0 z-[130] flex items-end justify-center bg-slate-900/40" onClick={() => setShowNotes(false)}>
          <div
            className="max-h-[80vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Durak notları"
          >
            <div className="flex items-center justify-between">
              <p className="text-lg font-black text-slate-900">📖 {station.title}: notlar</p>
              <button type="button" onClick={() => setShowNotes(false)} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-black text-slate-600">
                Kapat
              </button>
            </div>
            <div className="mt-3 space-y-2">
              {station.words.map((w) => (
                <button
                  key={w.de}
                  type="button"
                  onClick={() => say(w.de, w.audio)}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-2.5 text-left hover:bg-orange-50"
                >
                  <span lang="de" className="font-black text-slate-900">🔊 {w.de}</span>
                  <span className="text-right text-sm text-slate-500">{w.tr}</span>
                </button>
              ))}
            </div>
            {station.rule && (
              <div className="mt-4 rounded-2xl border border-blue-100 p-3">
                <p className="text-sm font-black text-blue-700">📘 {station.rule.title}</p>
                <div className="mt-2 divide-y divide-slate-100">
                  {station.rule.rows.map(([de, trx]) => (
                    <p key={de} className="flex justify-between gap-3 py-1.5 text-sm">
                      <span lang="de" className="font-black text-blue-800">{de}</span>
                      <span className="text-right text-slate-600">{trx}</span>
                    </p>
                  ))}
                </div>
                {station.rule.note && <p className="mt-2 text-xs font-semibold text-slate-500">💡 {station.rule.note}</p>}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
