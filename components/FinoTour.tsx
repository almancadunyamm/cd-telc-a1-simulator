"use client";

// Fino'nun panel tanıtımı: öğrenci panele ilk girdiğinde açılır (kullanıcı başına bir kez),
// karşılama balonundaki "Paneli tanı" düğmesiyle tekrar açılabilir.
// Balonlar kendi başına okunur; 🔊 düğmesiyle Fino Türkçe sesli anlatır (tarayıcı sesi).
// Metinleri değiştirmek için aşağıdaki buildSteps yeterli.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MASKOT } from "@/lib/maskot";

export type FinoTourVariant = "starter" | "paid" | "live";

type Step = {
  icon: string;
  title: string;
  text: string;
  /** Bu bölümü açan panel sekmesi */
  tab?: string;
  tabLabel?: string;
};

function buildSteps(name: string, variant: FinoTourVariant): Step[] {
  const hi = name ? `Merhaba ${name}!` : "Merhaba!";
  return [
    {
      icon: "👋",
      title: `${hi} Ben Fino.`,
      text: "Sana paneli bir dakikada tanıtayım. İleri'ye basarak devam et; istersen hoparlöre dokun, sesli anlatayım.",
    },
    {
      icon: "🏠",
      title: "Ana Sayfa: günlük görevler",
      text: "Her gün seni üç küçük görev bekliyor: Ustalık, Kelime Arenası ve Konuşma. Görevleri bitirdikçe günlük serin büyür.",
      tab: "home",
      tabLabel: "Ana Sayfa",
    },
    {
      icon: "🎬",
      title: "Dersler ve Çalışma Sayfaları",
      text: "Konuyu önce video dersten öğren. Her dersin çalışma sayfaları Çalışma Sayfaları bölümünde seni bekliyor.",
      tab: "lessons",
      tabLabel: "Dersler",
    },
    {
      icon: "🗺️",
      title: "Fino ile Öğren",
      text: "Benimle adım adım ilerle! Her durakta yeni kelimeler, kısa kurallar ve sesli alıştırmalar var. Ünite sınavını geçince sıradaki ünite açılır.",
      tab: "fino",
      tabLabel: "Fino ile Öğren",
    },
    {
      icon: "🏆",
      title: "Ustalık ve Kelime Arenası",
      text: "Ustalık testleriyle konuları pekiştir, Kelime Arenası'nda kelimeleri oyun oynayarak ezberle.",
      tab: "vocabulary",
      tabLabel: "Ustalık",
    },
    {
      icon: "🎙️",
      title: "Konuşma Kulübü",
      text:
        variant === "live"
          ? "Öğrendiğin kalıplarla bir partnerle konuşma pratiği yap. Canlı kurs öğrencisi olarak kulübe otomatik üyesin."
          : "Öğrendiğin kalıplarla bir partnerle konuşma pratiği yapabilirsin. Kulübe katılınca temalar sırayla açılır.",
      tab: "speaking",
      tabLabel: "Konuşma Kulübü",
    },
    {
      icon: "🎯",
      title: "Sınav Hazırlık ve Deneme Sınavları",
      text: "Orijinal sınavla birebir aynı dijital simülatörde telc, Goethe ve ÖSD bölümlerini çöz. Hazır hissedince tam deneme sınavına gir.",
      tab: "examprep",
      tabLabel: "Sınav Hazırlık",
    },
    {
      icon: "📊",
      title: "İlerleme",
      text: "Ne kadar yol aldığını, serini ve tamamladığın temaları buradan takip et.",
      tab: "progress",
      tabLabel: "İlerleme",
    },
    {
      icon: "⭐",
      title: "En iyi sonuç için her gün",
      text:
        "Bir video ders izle, benimle bir durak tamamla ve üç günlük görevi bitir. Haftada bir de Sınav Hazırlık'ta bir bölüm çöz." +
        (variant === "starter"
          ? " Başlangıç paketinde ilk temalar açık; hepsini açmak istersen Gelişim paketine geçebilirsin."
          : " Hadi başlayalım!"),
    },
  ];
}

// ── Türkçe seslendirme (tarayıcı sesi) ─────────────────────────────────
// Neşeli, çizgi film tilkisi gibi bir ses için: Türkçe sesler arasından daha doğal ve ince
// olanlar önce seçilir (Google / kadın sesleri), sonra perde yükseltilip biraz hızlandırılır.
const VOICE_PITCH = 1.7;
const VOICE_RATE = 1.08;
const PREFERRED_VOICE = /google|yelda|filiz|seda|emel|female|kad[ıi]n|natural|neural|online/i;

function pickTurkishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const tr = window.speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith("tr"));
  return tr.find((v) => PREFERRED_VOICE.test(v.name)) || tr[0] || null;
}

// Kayıtlı ses dosyaları (isteğe bağlı): adım sırasına göre MP3 yolu, örn. "/fino/tanitim/01.mp3".
// Bir adımın dosyası varsa tarayıcı sesi yerine o çalar. Boş bırakılan adımlar tarayıcı sesiyle okunur.
// Not: kayıtlı seste öğrencinin adı geçmez (1. adım "Merhaba! Ben Fino." diye kaydedilmeli).
const TOUR_AUDIO: string[] = [];

// Ekranda yazıldığı gibi değil, doğru okunsun diye seslendirmede değiştirilenler
const PRONUNCIATION: [RegExp, string][] = [
  [/(^|[^\p{L}])ÖSD(?!\p{L})/gu, "$1Ö Se De"], // harf harf ama duraklamadan (virgül bekletir): "öst" değil
];
function sayable(text: string) {
  return PRONUNCIATION.reduce((t, [re, to]) => t.replace(re, to), text);
}

let speakRun = 0;
/** Parçaları sırayla, aralarında kısa bir duraklamayla okur */
function speakTurkish(parts: string[], onEnd: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return onEnd();
  const synth = window.speechSynthesis;
  synth.cancel();
  const run = ++speakRun;
  const voice = pickTurkishVoice();
  const clean = parts
    .map((t) => sayable(t))
    .map((t) => t.replace(/[^\p{L}\p{N}\s.,!?'’:;-]/gu, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const next = (k: number) => {
    if (run !== speakRun) return;
    if (k >= clean.length) return onEnd();
    const u = new SpeechSynthesisUtterance(clean[k]);
    u.lang = "tr-TR";
    if (voice) u.voice = voice;
    u.rate = VOICE_RATE;
    u.pitch = VOICE_PITCH;
    u.onend = () => window.setTimeout(() => next(k + 1), 450);
    u.onerror = () => run === speakRun && onEnd();
    synth.speak(u);
  };
  next(0);
}

export default function FinoTour({
  open,
  name,
  variant,
  onClose,
  onGoTab,
}: {
  open: boolean;
  name: string;
  variant: FinoTourVariant;
  onClose: () => void;
  onGoTab: (tab: string) => void;
}) {
  const steps = useMemo(() => buildSteps(name, variant), [name, variant]);
  const [i, setI] = useState(0);
  const [voiceOn, setVoiceOn] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;
  const nextRef = useRef<HTMLButtonElement>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stop = useCallback(() => {
    speakRun++;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (canSpeak) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [canSpeak]);

  const say = useCallback(
    (idx: number) => {
      const s = steps[idx];
      if (!s) return;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      setSpeaking(true);
      const file = TOUR_AUDIO[idx];
      if (file) {
        const a = new Audio(file);
        audioRef.current = a;
        a.onended = () => setSpeaking(false);
        a.onerror = () => speakTurkish(idx === 0 ? [s.title, s.text] : [s.text], () => setSpeaking(false));
        a.play().catch(() => setSpeaking(false));
        return;
      }
      // Başlıklar okunmaz, yalnızca açıklama. İlk adımda selam ("Merhaba …! Ben Fino.")
      // ayrı söylenir; ardından kısa bir duraklamayla açıklamaya geçilir.
      if (idx === 0) speakTurkish([s.title, s.text], () => setSpeaking(false));
      else speakTurkish([s.text], () => setSpeaking(false));
    },
    [steps]
  );

  useEffect(() => {
    if (open) {
      setI(0);
      setTimeout(() => nextRef.current?.focus(), 50);
    } else stop();
  }, [open, stop]);

  // Sesli anlatım açıksa her adımda Fino konuşur
  useEffect(() => {
    if (open && voiceOn) say(i);
  }, [i, open, voiceOn, say]);

  useEffect(() => () => stop(), [stop]);

  // Ses listesi bazı tarayıcılarda geç yüklenir
  useEffect(() => {
    if (!canSpeak) return;
    window.speechSynthesis.getVoices();
  }, [canSpeak]);

  if (!open) return null;
  const step = steps[i];
  const last = i === steps.length - 1;

  const close = () => {
    stop();
    onClose();
  };
  const go = (tab: string) => {
    stop();
    onClose();
    onGoTab(tab);
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center bg-slate-950/45 p-3 backdrop-blur-[2px] sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Fino ile panel tanıtımı"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
        if (e.key === "ArrowRight" && !last) setI(i + 1);
        if (e.key === "ArrowLeft" && i > 0) setI(i - 1);
      }}
    >
      <style>{`
        @keyframes fino-tour-in { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:none} }
        @keyframes fino-tour-talk { 0%,100%{transform:translateY(0) rotate(0)} 25%{transform:translateY(-4px) rotate(-3deg)} 75%{transform:translateY(-2px) rotate(3deg)} }
        @keyframes fino-tour-bubble { from{opacity:0;transform:translateX(-6px)} to{opacity:1;transform:none} }
        .fino-tour-card { animation: fino-tour-in .35s ease-out both; }
        .fino-tour-fox.talking { animation: fino-tour-talk .6s ease-in-out infinite; transform-origin: 50% 90%; }
        .fino-tour-bubble { animation: fino-tour-bubble .3s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .fino-tour-card, .fino-tour-fox.talking, .fino-tour-bubble { animation: none; } }
      `}</style>

      <div className="fino-tour-card w-full max-w-lg rounded-[28px] bg-gradient-to-br from-orange-50 via-white to-blue-50 p-4 shadow-2xl sm:p-5">
        <div className="flex items-center justify-between">
          <div className="flex gap-1" aria-label={`Adım ${i + 1} / ${steps.length}`}>
            {steps.map((_, k) => (
              <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-orange-500" : k < i ? "w-3 bg-orange-300" : "w-3 bg-slate-200"}`} />
            ))}
          </div>
          <button type="button" onClick={close} className="rounded-full px-3 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-100">
            {last ? "Kapat" : "Atla"}
          </button>
        </div>

        <div className="mt-3 flex items-end gap-2">
          <img
            src={MASKOT.foxImage}
            alt={MASKOT.name}
            draggable={false}
            className={`fino-tour-fox h-24 w-auto shrink-0 select-none drop-shadow sm:h-28 ${speaking ? "talking" : ""}`}
          />
          <div key={i} className="fino-tour-bubble relative mb-2 min-w-0 flex-1 rounded-3xl border border-orange-200 bg-white p-4 shadow-sm">
            <span aria-hidden className="absolute -left-2 bottom-5 h-4 w-4 rotate-45 border-b border-l border-orange-200 bg-white" />
            <div className="flex items-start gap-2">
              <p className="flex-1 text-base font-black leading-snug text-slate-900">
                <span className="mr-1" aria-hidden>
                  {step.icon}
                </span>
                {step.title}
              </p>
              {canSpeak && (
                <button
                  type="button"
                  onClick={() => {
                    if (speaking) {
                      stop();
                      setVoiceOn(false);
                    } else if (voiceOn) {
                      say(i);
                    } else {
                      setVoiceOn(true); // açılınca efekt bu adımı okur
                    }
                  }}
                  aria-label={speaking ? "Sesi durdur" : "Fino sesli anlatsın"}
                  aria-pressed={voiceOn}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg transition ${
                    speaking ? "bg-orange-500 text-white" : voiceOn ? "bg-orange-100 text-orange-700" : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                  }`}
                >
                  {speaking ? "⏸" : "🔊"}
                </button>
              )}
            </div>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-slate-700" aria-live="polite">
              {step.text}
            </p>
            {step.tab && step.tab !== "home" && (
              <button type="button" onClick={() => go(step.tab!)} className="mt-2 text-sm font-black text-blue-600 hover:underline">
                {step.tabLabel} bölümünü aç →
              </button>
            )}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2">
          {i > 0 && (
            <button
              type="button"
              onClick={() => setI(i - 1)}
              className="min-h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-black text-slate-600 hover:bg-slate-50"
            >
              ← Geri
            </button>
          )}
          {!last ? (
            <button
              ref={nextRef}
              type="button"
              onClick={() => setI(i + 1)}
              className="min-h-11 flex-1 rounded-2xl bg-orange-500 px-4 text-sm font-black text-white shadow hover:bg-orange-600 active:scale-[.98]"
            >
              İleri →
            </button>
          ) : (
            <>
              <button
                ref={nextRef}
                type="button"
                onClick={() => go("fino")}
                className="min-h-11 flex-1 rounded-2xl bg-orange-500 px-4 text-sm font-black text-white shadow hover:bg-orange-600"
              >
                Benimle başla →
              </button>
              <button
                type="button"
                onClick={close}
                className="min-h-11 rounded-2xl bg-blue-600 px-4 text-sm font-black text-white hover:bg-blue-700"
              >
                Paneli keşfet
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
