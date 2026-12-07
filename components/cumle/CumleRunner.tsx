"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MASKOT } from "@/lib/maskot";
import { CUMLE_PASS_RATIO, type CumleStation, type CumleVariant } from "@/lib/cumle";
import { speakGerman, stopSpeaking } from "@/lib/fino/speak";
import { checkSpeech, listenGerman, speechPassed, speechRecognitionSupported, stopListening, type SpeechCheck } from "@/lib/fino/speech";

// Cümle Çalışması — durak oynatıcı
// Ön yüz: Türkçe cümle, Fino "Bunu Almanca söyle!" der. Öğrenci önce sesli söyler (🎤) ya da
// içinden söyleyip kartı çevirir. Arka yüz: Almancası (+ Fino sesli okur).
// Sesli kontrolden geçen kart "bildi" sayılır; geçemezse ya da mikrofon yoksa öğrenci
// "Bildim / Bilemedim" der. Bilinemeyen kartlar durağın sonunda bir kez daha gelir.
// Puan ilk denemelere göre: %80 ve üstü durağı geçirir. Yanarsa durak farklı cümlelerle yeniden başlar.

type Item = { key: number; v: CumleVariant; repeat?: boolean };

const PROMPTS = ["Bunu Almanca söyle!", "Almancası ne?", "Hadi, sesli söyle!", "Bunu Almanca nasıl dersin?"];
const lastKey = (id: string) => `cumle_last_${id}`;

function shuffle<T>(a: T[]): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
}

/** Her karttan bir versiyon: mümkünse bir önceki turdakinden farklı */
function pickRound(station: CumleStation): Item[] {
  let last: number[] = [];
  try {
    last = JSON.parse(localStorage.getItem(lastKey(station.id)) || "[]");
  } catch {}
  const picks = station.cards.map((c, i) => {
    const n = c.variants.length;
    if (n === 1) return 0;
    let k = Math.floor(Math.random() * n);
    if (k === last[i]) k = (k + 1 + Math.floor(Math.random() * (n - 1))) % n;
    return k;
  });
  try {
    localStorage.setItem(lastKey(station.id), JSON.stringify(picks));
  } catch {}
  return shuffle(station.cards.map((c, i) => ({ key: i, v: c.variants[picks[i]] })));
}

export default function CumleRunner({
  station,
  themeTitle,
  onClose,
  onFinish,
}: {
  station: CumleStation;
  themeTitle: string;
  onClose: () => void;
  onFinish: (stars: number, score: number) => void;
}) {
  const micOk = useMemo(() => speechRecognitionSupported(), []);
  const [phase, setPhase] = useState<"intro" | "cards" | "result">("intro");
  const [round, setRound] = useState(1);
  const [queue, setQueue] = useState<Item[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Record<number, boolean>>({}); // ilk denemeler
  const [missed, setMissed] = useState<CumleVariant[]>([]);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [check, setCheck] = useState<SpeechCheck | null>(null);
  const [spokenOk, setSpokenOk] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [micError, setMicError] = useState("");
  const topRef = useRef<HTMLDivElement>(null);

  const total = station.cards.length;
  const item = queue[idx];
  const firstPassDone = Object.keys(known).length;
  const progressPct = phase === "result" ? 100 : (Math.min(idx, queue.length) / Math.max(queue.length, 1)) * 100;

  useEffect(() => () => {
    stopListening();
    stopSpeaking();
  }, []);

  const start = () => {
    setQueue(pickRound(station));
    setIdx(0);
    setKnown({});
    setMissed([]);
    resetCard();
    setPhase("cards");
  };

  function resetCard() {
    setFlipped(false);
    setCheck(null);
    setSpokenOk(false);
    setAttempts(0);
    setInterim("");
    setMicError("");
    stopListening();
    stopSpeaking();
    setListening(false);
  }

  const flip = () => {
    if (flipped || !item) return;
    stopListening();
    setListening(false);
    setFlipped(true);
    speakGerman(item.v.de).catch(() => {});
  };

  const listen = async () => {
    if (!item || listening) return;
    stopSpeaking();
    setMicError("");
    setCheck(null);
    setInterim("");
    setListening(true);
    const r = await listenGerman((t) => setInterim(t));
    setListening(false);
    if (!r.ok) {
      setMicError(
        r.error === "denied"
          ? "Mikrofon izni verilmedi. İçinden söyleyip kartı çevirebilirsin."
          : r.error === "no-speech"
          ? "Seni duyamadım. Biraz daha yüksek sesle tekrar dene."
          : "Şu an dinleyemiyorum. İçinden söyleyip kartı çevirebilirsin."
      );
      return;
    }
    const targets = [item.v.de, ...item.v.alt];
    let best: SpeechCheck | null = null;
    for (const t of targets) {
      const c = checkSpeech(t, r.alternatives);
      if (!best || c.score > best.score) best = c;
    }
    const n = attempts + 1;
    setAttempts(n);
    setCheck(best);
    if (best && speechPassed(best, n)) {
      setSpokenOk(true);
      setFlipped(true);
      speakGerman(item.v.de).catch(() => {});
    }
  };

  const answer = (ok: boolean) => {
    if (!item) return;
    const next = [...queue];
    if (!item.repeat) {
      setKnown((k) => ({ ...k, [item.key]: ok }));
      if (!ok) {
        setMissed((m) => [...m, item.v]);
        next.push({ ...item, repeat: true }); // sonunda bir kez daha
      }
    }
    setQueue(next);
    resetCard();
    if (idx + 1 >= next.length) {
      setPhase("result");
      topRef.current?.scrollIntoView({ block: "start" });
    } else setIdx(idx + 1);
  };

  const knownCount = Object.values(known).filter(Boolean).length;
  const ratio = total ? knownCount / total : 0;
  const passed = ratio >= CUMLE_PASS_RATIO - 1e-9;
  const stars = ratio >= 1 ? 3 : ratio >= 0.9 ? 2 : 1;
  const reportedRef = useRef(false);
  useEffect(() => {
    if (phase === "result" && passed && !reportedRef.current) {
      reportedRef.current = true;
      onFinish(stars, Math.round(ratio * 100));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const retry = () => {
    reportedRef.current = false;
    setRound((r) => r + 1);
    start();
  };

  const prompt = item ? PROMPTS[item.key % PROMPTS.length] : "";
  let bubble: React.ReactNode;
  if (phase === "intro")
    bubble = (
      <>
        <b className="text-orange-600">İpucu:</b> {station.tip}
      </>
    );
  else if (phase === "result")
    bubble = passed ? (
      ratio >= 1 ? (
        <>
          <b className="text-emerald-600">Ausgezeichnet!</b> Bütün cümleleri bildin! 🏆
        </>
      ) : (
        <>
          <b className="text-emerald-600">Super!</b> Durağı geçtin. Bilemediklerini aşağıda bir kez daha oku.
        </>
      )
    ) : (
      <>
        <b className="text-orange-600">Bu sefer olmadı.</b> %{Math.round(ratio * 100)} bildin, geçmek için %{Math.round(CUMLE_PASS_RATIO * 100)} gerekiyor.
        Tekrar deneyelim; bu sefer farklı cümleler soracağım! 💪
      </>
    );
  else if (spokenOk) bubble = <b className="text-emerald-600">Harika, doğru söyledin! 🎉</b>;
  else if (flipped) bubble = <>Almancası bu. Sen de böyle mi söyledin?</>;
  else if (item?.repeat) bubble = <>Bunu az önce bilemedin. Bir kez daha dene!</>;
  else bubble = <>{prompt}</>;

  return (
    <div className="fixed inset-0 z-[120] overflow-y-auto bg-gradient-to-b from-sky-50 to-indigo-50" data-role="cumle-runner">
      <style>{`
        .cumle-card { perspective: 1200px; }
        .cumle-inner { display: grid; transition: transform .55s cubic-bezier(.3,.7,.3,1); transform-style: preserve-3d; }
        .cumle-inner.is-flipped { transform: rotateY(180deg); }
        .cumle-face { grid-area: 1 / 1; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .cumle-back { transform: rotateY(180deg); }
        @keyframes cumle-pulse { 0%,100%{ box-shadow:0 0 0 0 rgba(239,68,68,.45)} 50%{ box-shadow:0 0 0 14px rgba(239,68,68,0)} }
        .cumle-listening { animation: cumle-pulse 1.2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { .cumle-inner { transition: none; } .cumle-listening { animation: none; } }
      `}</style>
      <div ref={topRef} className="mx-auto flex min-h-full max-w-xl flex-col px-4 pb-6 pt-4">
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
            <div className="h-full rounded-full bg-indigo-500 transition-all duration-500" style={{ width: `${progressPct}%` }} />
          </div>
          <span className="shrink-0 text-xs font-black text-slate-500">
            {phase === "cards" ? `${Math.min(firstPassDone + (item && !item.repeat ? 1 : 0), total)}/${total}` : station.emoji}
          </span>
        </div>

        {/* Fino */}
        <div className="mt-5 flex items-end gap-3">
          <img src={MASKOT.foxImage} alt={MASKOT.name} draggable={false} className="h-16 w-auto shrink-0 select-none sm:h-20" />
          <div className="relative mb-1.5 min-w-0 flex-1 rounded-2xl border border-indigo-100 bg-white px-4 py-3 shadow-sm">
            <span aria-hidden className="absolute -left-1.5 bottom-4 h-3 w-3 rotate-45 border-b border-l border-indigo-100 bg-white" />
            <p className="text-[15px] font-semibold leading-snug text-slate-700" aria-live="polite" data-role="cumle-fino">
              {bubble}
            </p>
          </div>
        </div>

        {phase === "intro" && (
          <div className="mt-6 rounded-3xl bg-white p-6 text-center shadow-sm">
            <p className="text-xs font-black uppercase tracking-widest text-indigo-500">{themeTitle}</p>
            <p className="mt-1 text-4xl" aria-hidden>
              {station.emoji}
            </p>
            <h2 className="mt-1 text-xl font-black text-slate-900">{station.title}</h2>
            <p lang="de" className="mt-1 text-sm text-slate-500">
              {station.subtitle}
            </p>
            <ul className="mx-auto mt-5 max-w-sm space-y-2 text-left text-sm text-slate-600">
              <li>🇹🇷 Kartın ön yüzünde Türkçe bir cümle var.</li>
              <li>{micOk ? "🎤 Almancasını mikrofona söyle; doğruysa kart kendiliğinden döner." : "🗣️ Almancasını sesli söyle, sonra kartı çevir."}</li>
              <li>🔄 Kartı çevirince doğru cevabı görür ve dinlersin.</li>
              <li>🎯 {total} cümlenin en az %{Math.round(CUMLE_PASS_RATIO * 100)}'ini bilirsen durak geçilir.</li>
            </ul>
            <button
              type="button"
              onClick={start}
              data-role="cumle-start"
              className="mt-6 w-full rounded-2xl bg-indigo-600 px-6 py-4 text-base font-black text-white shadow hover:bg-indigo-700 active:scale-[.98]"
            >
              ▶ Başla
            </button>
          </div>
        )}

        {phase === "cards" && item && (
          <>
            <div className="cumle-card mt-6" key={`${round}-${idx}`}>
              <div className={`cumle-inner ${flipped ? "is-flipped" : ""}`}>
                {/* Ön yüz */}
                <button
                  type="button"
                  onClick={flip}
                  data-role="cumle-front"
                  aria-label="Kartı çevir"
                  className="cumle-face flex min-h-[13rem] w-full flex-col items-center justify-center rounded-3xl border-2 border-indigo-100 bg-white p-6 text-center shadow-md"
                >
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">🇹🇷 Türkçe</span>
                  <span className="mt-3 text-2xl font-black leading-snug text-slate-900">{item.v.tr}</span>
                  <span className="mt-5 text-xs font-bold text-indigo-500">Kartı çevirmek için dokun</span>
                </button>
                {/* Arka yüz */}
                <div
                  data-role="cumle-back"
                  className={`cumle-face cumle-back flex flex-col items-center justify-center rounded-3xl border-2 p-6 text-center shadow-md ${
                    spokenOk ? "border-emerald-300 bg-emerald-50" : "border-indigo-200 bg-indigo-50"
                  }`}
                >
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">🇩🇪 Deutsch</span>
                  <span lang="de" className="mt-3 text-2xl font-black leading-snug text-slate-900">
                    {item.v.de}
                  </span>
                  {item.v.alt.length > 0 && (
                    <span lang="de" className="mt-2 text-sm text-slate-500">
                      ya da: {item.v.alt.join(" · ")}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => speakGerman(item.v.de).catch(() => {})}
                    className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-black text-indigo-600 shadow-sm hover:bg-indigo-100"
                  >
                    🔊 Dinle
                  </button>
                </div>
              </div>
            </div>

            {/* Sesli deneme sonucu */}
            {(listening || interim || check || micError) && !spokenOk && (
              <div className="mt-4 rounded-2xl bg-white p-4 text-sm shadow-sm" aria-live="polite">
                {listening && <p className="font-bold text-red-600">🎙️ Dinliyorum… {interim && <span lang="de" className="font-normal text-slate-600">„{interim}“</span>}</p>}
                {!listening && check && (
                  <>
                    <p className="text-slate-500">
                      Duyduğum: <span lang="de" className="font-bold text-slate-800">„{check.heard || "…"}“</span>
                    </p>
                    {!flipped && (
                      <p className="mt-1 font-bold text-orange-600">
                        Tam olmadı{attempts < 3 ? ", bir daha dene" : ""}. İstersen kartı çevirip doğrusuna bak.
                      </p>
                    )}
                  </>
                )}
                {!listening && micError && <p className="font-bold text-orange-600">{micError}</p>}
              </div>
            )}

            {/* Düğmeler */}
            <div className="mt-5">
              {!flipped ? (
                <div className="flex flex-col gap-2.5">
                  {micOk && (
                    <button
                      type="button"
                      onClick={listen}
                      disabled={listening}
                      data-role="cumle-mic"
                      className={`flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-black text-white shadow ${
                        listening ? "cumle-listening bg-red-500" : "bg-indigo-600 hover:bg-indigo-700"
                      }`}
                    >
                      🎤 {listening ? "Dinliyorum…" : check ? "Tekrar söyle" : "Almanca söyle"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={flip}
                    data-role="cumle-flip"
                    className={`w-full rounded-2xl px-6 py-4 text-base font-black shadow-sm ${
                      micOk ? "border-2 border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50" : "bg-indigo-600 text-white hover:bg-indigo-700"
                    }`}
                  >
                    🔄 Kartı çevir
                  </button>
                </div>
              ) : spokenOk ? (
                <button
                  type="button"
                  onClick={() => answer(true)}
                  data-role="cumle-next"
                  className="w-full rounded-2xl bg-emerald-500 px-6 py-4 text-base font-black text-white shadow hover:bg-emerald-600"
                >
                  Devam →
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => answer(false)}
                    data-role="cumle-no"
                    className="rounded-2xl border-2 border-rose-200 bg-white px-4 py-4 text-base font-black text-rose-600 shadow-sm hover:bg-rose-50"
                  >
                    ✗ Bilemedim
                  </button>
                  <button
                    type="button"
                    onClick={() => answer(true)}
                    data-role="cumle-yes"
                    className="rounded-2xl bg-emerald-500 px-4 py-4 text-base font-black text-white shadow hover:bg-emerald-600"
                  >
                    ✓ Bildim
                  </button>
                </div>
              )}
            </div>
            {item.repeat && <p className="mt-3 text-center text-xs font-bold text-slate-400">Tekrar kartı · puana sayılmaz</p>}
          </>
        )}

        {phase === "result" && (
          <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm" data-role="cumle-result">
            <div className="text-center">
              <p className="text-5xl font-black text-indigo-600">%{Math.round(ratio * 100)}</p>
              <p className="mt-1 text-sm font-bold text-slate-500">
                {knownCount} / {total} cümleyi ilk seferde bildin
              </p>
              {passed && (
                <p className="mt-2 text-2xl text-amber-400" aria-label={`${stars} yıldız`}>
                  {"★".repeat(stars)}
                  <span className="text-slate-200">{"★".repeat(3 - stars)}</span>
                </p>
              )}
            </div>
            {missed.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-black text-slate-700">Tekrar et:</p>
                <ul className="mt-2 space-y-2">
                  {missed.map((v, i) => (
                    <li key={i} className="rounded-2xl bg-slate-50 px-4 py-2.5 text-sm">
                      <span className="text-slate-500">{v.tr}</span>
                      <br />
                      <span lang="de" className="font-bold text-slate-900">
                        {v.de}
                      </span>
                      <button type="button" onClick={() => speakGerman(v.de).catch(() => {})} className="ml-2 text-indigo-600" aria-label="Dinle">
                        🔊
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mt-6 flex flex-col gap-2.5">
              {passed ? (
                <>
                  <button
                    type="button"
                    onClick={onClose}
                    data-role="cumle-done"
                    className="w-full rounded-2xl bg-indigo-600 px-6 py-4 text-base font-black text-white shadow hover:bg-indigo-700"
                  >
                    Yola dön →
                  </button>
                  <button type="button" onClick={retry} className="w-full rounded-2xl border-2 border-indigo-100 px-6 py-3 text-sm font-black text-indigo-600 hover:bg-indigo-50">
                    🔁 Farklı cümlelerle tekrar çalış
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={retry}
                    data-role="cumle-retry"
                    className="w-full rounded-2xl bg-indigo-600 px-6 py-4 text-base font-black text-white shadow hover:bg-indigo-700"
                  >
                    🔁 Yeniden dene
                  </button>
                  <button type="button" onClick={onClose} className="w-full rounded-2xl border-2 border-slate-200 px-6 py-3 text-sm font-black text-slate-600 hover:bg-slate-50">
                    Sonra
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
