"use client";

import { useEffect, useRef, useState } from "react";
import { kafedeSiparisTask as task } from "@/lib/gorevler/kafede-siparis";

type Phase = "intro" | "question" | "done";

export default function KafedeSiparisPage() {
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<Phase>("intro");
  const [playing, setPlaying] = useState(false);
  const [listenedOnce, setListenedOnce] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [showTranscript, setShowTranscript] = useState(false);
  const [audioError, setAudioError] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const speakRunRef = useRef(0);

  // Panel sayfası: giriş yapmamış kullanıcı girişe yönlendirilir, sonra buraya döner.
  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem("mock_logged_user") || "null");
      if (!user) {
        window.location.replace(`/login?next=${encodeURIComponent(`/dashboard/gorev/${task.slug}`)}`);
        return;
      }
    } catch {
      window.location.replace("/login");
      return;
    }
    setReady(true);
  }, []);

  // Sayfadan çıkarken sesi durdur.
  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  function finishListening() {
    setPlaying(false);
    setListenedOnce(true);
    setPhase((p) => (p === "intro" ? "question" : p));
  }

  function stopAll() {
    speakRunRef.current += 1;
    audioRef.current?.pause();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setPlaying(false);
  }

  function speakDialogue() {
    if (!("speechSynthesis" in window)) {
      setAudioError("Bu tarayıcı sesli okumayı desteklemiyor. Metni göster düğmesiyle diyaloğu okuyabilirsin.");
      setShowTranscript(true);
      finishListening();
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const run = ++speakRunRef.current;
    const voices = synth.getVoices().filter((v) => v.lang?.toLowerCase().startsWith("de"));
    let index = 0;

    const next = () => {
      if (run !== speakRunRef.current) return;
      if (index >= task.dialogue.length) {
        finishListening();
        return;
      }
      const line = task.dialogue[index];
      const u = new SpeechSynthesisUtterance(line.text);
      u.lang = "de-DE";
      u.rate = 0.88;
      // İki konuşmacıyı ayırmak için: varsa iki farklı Almanca ses, yoksa farklı ses tonu.
      if (voices.length > 1) u.voice = voices[index % 2 === 0 ? 0 : 1];
      else if (voices.length === 1) u.voice = voices[0];
      u.pitch = index % 2 === 0 ? 0.9 : 1.15;
      u.onend = () => {
        index += 1;
        window.setTimeout(next, 350);
      };
      u.onerror = (e) => {
        if (run !== speakRunRef.current) return;
        if (e.error === "interrupted" || e.error === "canceled") return;
        // Cihazda Almanca ses yoksa öğrenci takılmasın: metni göster, soruya geç.
        speakRunRef.current += 1;
        setAudioError("Bu cihazda sesli okuma çalışmadı. Diyaloğu aşağıdaki metinden okuyabilirsin.");
        setShowTranscript(true);
        finishListening();
      };
      synth.speak(u);
    };

    setPlaying(true);
    next();
  }

  async function handleListen() {
    setAudioError("");
    if (playing) {
      stopAll();
      return;
    }
    if (task.audioSrc && audioRef.current) {
      try {
        audioRef.current.currentTime = 0;
        await audioRef.current.play();
      } catch {
        setAudioError("Ses çalınamadı. Lütfen tekrar dene.");
        setPlaying(false);
      }
      return;
    }
    speakDialogue();
  }

  function choose(id: string) {
    if (phase === "done") return;
    setSelected(id);
    if (id === task.correctOptionId) {
      setPhase("done");
      try {
        const done = JSON.parse(localStorage.getItem("completed_gorevler") || "{}");
        done[task.slug] = new Date().toISOString();
        localStorage.setItem("completed_gorevler", JSON.stringify(done));
      } catch {}
    } else {
      setWrongIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }
  }

  function restart() {
    stopAll();
    setPhase("intro");
    setSelected(null);
    setWrongIds([]);
    setListenedOnce(false);
    setShowTranscript(false);
  }

  const lastWrong = selected !== null && selected !== task.correctOptionId;
  const bubble =
    phase === "done" ? task.bubbleCorrect : listenedOnce ? task.bubbleAfterListen : task.bubbleIntro;

  if (!ready) {
    return <main className="min-h-screen bg-amber-50" />;
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 px-4 py-5 sm:py-8">
      <style>{`
        @keyframes fox-talk {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-6px) rotate(-3deg); }
          50% { transform: translateY(0) rotate(0deg); }
          75% { transform: translateY(-4px) rotate(3deg); }
        }
        .fox-talking { animation: fox-talk 0.9s ease-in-out infinite; transform-origin: 50% 90%; }
        @media (prefers-reduced-motion: reduce) { .fox-talking { animation: none; } }
      `}</style>

      {task.audioSrc && (
        <audio
          ref={audioRef}
          src={task.audioSrc}
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={finishListening}
          onError={() => {
            setPlaying(false);
            setAudioError("Ses dosyası yüklenemedi.");
          }}
        />
      )}

      <div className="mx-auto max-w-xl">
        <a
          href="/dashboard"
          className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          ← Panele dön
        </a>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-black text-white">{task.level}</span>
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-black text-orange-700">Deneme görevi</span>
        </div>
        <h1 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">☕ {task.title}</h1>

        {/* Tilki + konuşma balonu */}
        <section className="mt-5 flex items-end gap-3 sm:gap-5">
          <img
            src={task.foxImage}
            alt={task.foxAlt}
            className={`h-32 w-auto shrink-0 select-none sm:h-44 ${playing ? "fox-talking" : ""}`}
            draggable={false}
          />
          <div className="relative mb-6 flex-1 rounded-3xl border-2 border-orange-200 bg-white p-4 text-[15px] font-semibold leading-snug text-slate-800 shadow-sm sm:text-base">
            <span
              aria-hidden
              className="absolute -left-2.5 bottom-5 h-5 w-5 rotate-45 border-b-2 border-l-2 border-orange-200 bg-white"
            />
            <p aria-live="polite">{playing ? "🎧 Dikkatle dinle…" : bubble}</p>
          </div>
        </section>

        {/* Dinle */}
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleListen}
            className={`inline-flex min-h-12 items-center gap-2 rounded-2xl px-6 py-3 text-base font-black text-white shadow-sm transition active:scale-95 ${
              playing ? "bg-slate-700 hover:bg-slate-800" : "bg-orange-500 hover:bg-orange-600"
            }`}
          >
            {playing ? "⏹ Durdur" : listenedOnce ? "🔁 Tekrar dinle" : "🔊 Dinle"}
          </button>
          {listenedOnce && (
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="min-h-12 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
            >
              {showTranscript ? "Metni gizle" : "Metni göster"}
            </button>
          )}
        </div>
        {audioError && <p className="mt-2 text-sm font-semibold text-red-600">{audioError}</p>}

        {showTranscript && (
          <div className="mt-4 space-y-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm">
            {task.dialogue.map((line, i) => (
              <p key={i} className="text-slate-700">
                <span className="font-black text-slate-500">{line.speaker}:</span> {line.text}
              </p>
            ))}
          </div>
        )}

        {/* Soru */}
        {phase !== "intro" && (
          <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <p className="text-lg font-black text-slate-900">{task.question}</p>
            <p className="text-sm text-slate-500">{task.questionTr}</p>

            <div className="mt-4 grid gap-2.5">
              {task.options.map((opt) => {
                const isCorrect = phase === "done" && opt.id === task.correctOptionId;
                const isWrong = wrongIds.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={phase === "done" || isWrong}
                    onClick={() => choose(opt.id)}
                    className={`min-h-12 w-full rounded-2xl border-2 px-4 py-3 text-left text-base font-bold transition active:scale-[0.99] ${
                      isCorrect
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                        : isWrong
                        ? "border-red-200 bg-red-50 text-red-400 line-through"
                        : "border-slate-200 bg-white text-slate-800 hover:border-orange-300 hover:bg-orange-50"
                    }`}
                  >
                    <span className="mr-2 font-black uppercase text-slate-400">{opt.id})</span>
                    {opt.text}
                    {isCorrect && " ✓"}
                  </button>
                );
              })}
            </div>

            {lastWrong && phase !== "done" && (
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-900">
                💡 {task.hint}
              </div>
            )}

            {phase === "done" && (
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="/dashboard"
                  className="inline-flex min-h-12 items-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white hover:bg-blue-700"
                >
                  Panele dön
                </a>
                <button
                  type="button"
                  onClick={restart}
                  className="min-h-12 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                >
                  Baştan çöz
                </button>
              </div>
            )}
          </section>
        )}

        {phase === "intro" && !playing && (
          <p className="mt-4 text-sm text-slate-500">Soru, dinlemeyi bitirince görünecek.</p>
        )}
      </div>
    </main>
  );
}
