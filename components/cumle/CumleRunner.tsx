"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MASKOT } from "@/lib/maskot";
import { altLabel, CUMLE_PASS_RATIO, CUMLE_WRITING, type CumleStation, type CumleVariant } from "@/lib/cumle";
import { checkWriting, WRITE_PASS_RATIO, type WriteResult } from "@/lib/cumle/write-check";
import { speakGerman, stopSpeaking } from "@/lib/fino/speak";
import { cumleWorksheetUrl } from "@/lib/cumle/lessons";
import { checkSpeech, listenGerman, speechPassed, speechRecognitionSupported, stopListening, type SpeechCheck } from "@/lib/fino/speech";

// Cümle Çalışması — durak oynatıcı
// Ön yüz: Türkçe cümle, Fino "Bunu Almanca söyle!" der. Öğrenci önce sesli söyler (🎤) ya da
// içinden söyleyip kartı çevirir. Arka yüz: Almancası (+ Fino sesli okur).
// Kural (kullanıcı kararı): mikrofona doğru söylenen kart "bildi" sayılır; "Kartı çevir"e basılırsa
// "bilemedi" sayılır. Mikrofonu olmayan / izin vermeyen öğrenci için "Bildim / Bilemedim" seçeneği kalır.
// Bilinemeyen kartlar durağın sonunda bir kez daha gelir (puana sayılmaz).
// Kartların %80'i bilinirse durak sonu yazma görevi gelir: Türkçe kısa metin Almanca yazılır, kelime
// kelime kontrol edilir (%85). İkisi de geçilince durak tamamlanır.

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
function pickRound(station: CumleStation): { items: Item[]; picks: number[] } {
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
  return { items: shuffle(station.cards.map((c, i) => ({ key: i, v: c.variants[picks[i]] }))), picks };
}

export default function CumleRunner({
  station,
  themeTitle,
  onClose,
  onFinish,
  worksheetOpen = true,
  worksheetTierLabel,
  onWorksheetLocked,
}: {
  station: CumleStation;
  themeTitle: string;
  onClose: () => void;
  onFinish: (stars: number, score: number) => void;
  /** Paket bu durağın çalışma sayfasını açıyor mu (Başlangıç: T1–6, Gelişim: T7–9, Zirve: T10–12) */
  worksheetOpen?: boolean;
  worksheetTierLabel?: string;
  onWorksheetLocked?: () => void;
}) {
  const micOk = useMemo(() => speechRecognitionSupported(), []);
  const [phase, setPhase] = useState<"intro" | "cards" | "write" | "result">("intro");
  const [picks, setPicks] = useState<number[]>([]);
  const [micDenied, setMicDenied] = useState(false);
  const writeTask = CUMLE_WRITING[station.id];
  const [writeTry, setWriteTry] = useState(0);
  const [typed, setTyped] = useState("");
  const [writeRes, setWriteRes] = useState<WriteResult | null>(null);
  const [writePassed, setWritePassed] = useState(false);
  const [round, setRound] = useState(1);
  const [queue, setQueue] = useState<Item[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  // Kart döndükten sonra öğrenci soruyu tekrar görmek için geri çevirebilir (puanı etkilemez)
  const [peekFront, setPeekFront] = useState(false);
  const [showList, setShowList] = useState(false);
  const worksheet = cumleWorksheetUrl(station.id);
  const [known, setKnown] = useState<Record<number, boolean>>({}); // ilk denemeler
  const [missed, setMissed] = useState<CumleVariant[]>([]);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [check, setCheck] = useState<SpeechCheck | null>(null);
  const [spokenOk, setSpokenOk] = useState(false);
  // Mikrofonla kabul edilen cevap: hangi söyleyişe uydu, ne kadar tam
  const [accepted, setAccepted] = useState<{ heard: string; target: string; score: number; missing: string[] } | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [micError, setMicError] = useState("");
  // Kart çevrildikten sonra sesli deneme: yalnızca alıştırma, puana sayılmaz
  const [practice, setPractice] = useState<{ heard: string; ok: boolean; missing: string[] } | null>(null);
  const [practiceTries, setPracticeTries] = useState(0);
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
    const r = pickRound(station);
    setPicks(r.picks);
    setQueue(r.items);
    setWriteTry(0);
    setTyped("");
    setWriteRes(null);
    setWritePassed(false);
    setIdx(0);
    setKnown({});
    setMissed([]);
    resetCard();
    setPhase("cards");
  };

  function resetCard() {
    setFlipped(false);
    setPeekFront(false);
    setCheck(null);
    setSpokenOk(false);
    setAccepted(null);
    setAttempts(0);
    setInterim("");
    setMicError("");
    setPractice(null);
    setPracticeTries(0);
    stopListening();
    stopSpeaking();
    setListening(false);
  }

  // Mikrofonla kontrol yapılamıyorsa öğrenci kendisi işaretler
  const selfAssess = !micOk || micDenied;
  const flip = () => {
    if (!item) return;
    if (flipped) {
      // Zaten döndü: sadece görünümü değiştir (soru ↔ cevap)
      setPeekFront((p) => !p);
      return;
    }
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
      if (r.error === "denied" || r.error === "unsupported") setMicDenied(true);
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
    let bestTarget = item.v.de;
    for (const t of targets) {
      const c = checkSpeech(t, r.alternatives);
      if (!best || c.score > best.score) {
        best = c;
        bestTarget = t;
      }
    }
    const n = attempts + 1;
    setAttempts(n);
    setCheck(best);
    if (best && speechPassed(best, n)) {
      setAccepted({ heard: best.heard, target: bestTarget, score: best.score, missing: best.words.filter((w) => !w.ok).map((w) => w.word) });
      setSpokenOk(true);
      setFlipped(true);
      speakGerman(item.v.de).catch(() => {});
    }
  };

  // Cevabı gördükten sonra söyleme denemesi (sonuç kartın puanını değiştirmez)
  const practiceListen = async () => {
    if (!item || listening) return;
    stopSpeaking();
    setMicError("");
    setPractice(null);
    setInterim("");
    setListening(true);
    const r = await listenGerman((t) => setInterim(t));
    setListening(false);
    setInterim("");
    if (!r.ok) {
      if (r.error === "denied" || r.error === "unsupported") setMicDenied(true);
      setMicError(r.error === "no-speech" ? "Seni duyamadım. Biraz daha yüksek sesle tekrar dene." : "Şu an dinleyemiyorum.");
      return;
    }
    let best: SpeechCheck | null = null;
    for (const t of [item.v.de, ...item.v.alt]) {
      const c = checkSpeech(t, r.alternatives);
      if (!best || c.score > best.score) best = c;
    }
    const n = practiceTries + 1;
    setPracticeTries(n);
    if (best) setPractice({ heard: best.heard, ok: speechPassed(best, n), missing: best.words.filter((w) => !w.ok).map((w) => w.word) });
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
      // Kart puanı (bu kartın sonucu henüz state'e yazılmadı, burada hesapla)
      const k = { ...known, ...(item.repeat ? {} : { [item.key]: ok }) };
      const r = total ? Object.values(k).filter(Boolean).length / total : 0;
      setPhase(r >= CUMLE_PASS_RATIO - 1e-9 && writeTask ? "write" : "result");
      topRef.current?.scrollIntoView({ block: "start" });
    } else setIdx(idx + 1);
  };

  // Yazma görevi: seçilen kartların bu turda gösterilmeyen versiyonları
  const writeItems = useMemo(() => {
    if (!writeTask) return [];
    return writeTask.cards
      .map((ci) => {
        const c = station.cards[ci];
        if (!c) return null;
        const n = c.variants.length;
        const base = picks[ci] ?? 0;
        const vi = n > 1 ? (base + 1 + (writeTry % (n - 1))) % n : 0;
        return c.variants[vi];
      })
      .filter(Boolean) as CumleVariant[];
  }, [writeTask, station, picks, writeTry]);
  const checkWrite = () => {
    if (!typed.trim()) return;
    const r = checkWriting(writeItems.map((v) => [v.de, ...v.alt]), typed);
    setWriteRes(r);
    if (r.score >= WRITE_PASS_RATIO - 1e-9) setWritePassed(true);
  };
  const retryWrite = () => {
    setWriteTry((t) => t + 1);
    setTyped("");
    setWriteRes(null);
  };

  const knownCount = Object.values(known).filter(Boolean).length;
  const ratio = total ? knownCount / total : 0;
  const cardsPassed = ratio >= CUMLE_PASS_RATIO - 1e-9;
  const passed = cardsPassed && (!writeTask || writePassed);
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
  else if (phase === "write")
    bubble = !writeRes ? (
      <>
        <b className="text-indigo-600">Şimdi yazma zamanı! ✍️</b> {writeTask?.prompt} Aşağıdaki metni Almanca yaz.
      </>
    ) : writePassed ? (
      <>
        <b className="text-emerald-600">Sehr gut!</b> Yazın %{Math.round(writeRes.score * 100)} doğru. Durağı geçtin!
      </>
    ) : (
      <>
        <b className="text-orange-600">Biraz daha!</b> Yazın %{Math.round(writeRes.score * 100)} doğru, %{Math.round(WRITE_PASS_RATIO * 100)} gerekiyor. Doğrusuna bak, sonra yeni cümlelerle tekrar dene.
      </>
    );
  else if (practice?.ok && !spokenOk) bubble = <><b className="text-emerald-600">Güzel, doğru söyledin! 👍</b> Bu deneme puana sayılmıyor; kartı sonunda bir kez daha soracağım.</>;
  else if (practice && !spokenOk) bubble = <>Tam olmadı. Cevaba bakıp bir daha söylemeyi dene.</>;
  else if (flipped && peekFront) bubble = <>Soru bu. Almancasını söylemeyi deneyebilirsin; cevaba dönmek için karta dokun. 🔄</>;
  else if (spokenOk && accepted && (accepted.target !== item?.v.de || accepted.score < 1))
    bubble = (
      <>
        <b className="text-emerald-600">Doğru kabul ettim! 👍</b> Kartın altındaki açıklamaya bir bak.
      </>
    );
  else if (spokenOk) bubble = <b className="text-emerald-600">Harika, doğru söyledin! 🎉</b>;
  else if (flipped && selfAssess) bubble = <>Almancası bu. Sen de böyle mi söyledin?</>;
  else if (flipped) bubble = <>Almancası bu. Bu kartı bilemedin sayıyorum; sonunda bir kez daha soracağım.</>;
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
              {micOk ? (
                <>
                  <li>🎤 Almancasını mikrofona söyle; doğruysa kart kendiliğinden döner ve <b>bildin</b> sayılır.</li>
                  <li>🔄 Söyleyemezsen kartı çevirip doğrusuna bakabilirsin, ama o kart <b>bilemedin</b> sayılır.</li>
                </>
              ) : (
                <>
                  <li>🗣️ Almancasını sesli söyle, sonra kartı çevir.</li>
                  <li>✓ Doğru söylediysen „Bildim“, söyleyemediysen „Bilemedim“ de.</li>
                </>
              )}
              <li>🎯 {total} cümlenin en az %{Math.round(CUMLE_PASS_RATIO * 100)}'ini bilmen gerekiyor.</li>
              {writeTask && <li>✍️ Sonunda kısa bir yazma görevi var: Türkçe metni Almanca yazacaksın.</li>}
            </ul>
            {worksheet && !worksheetOpen && (
              <button
                type="button"
                onClick={onWorksheetLocked}
                data-role="cumle-worksheet-locked"
                className="mx-auto mt-5 flex w-full max-w-sm items-center gap-3 rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-3 text-left hover:bg-yellow-50"
              >
                <span className="text-2xl" aria-hidden>🔒</span>
                <span className="min-w-0">
                  <span className="block text-sm font-black text-slate-700">Çalışma sayfası (PDF)</span>
                  <span className="block text-xs text-slate-500">Bu temanın çalışma sayfası {worksheetTierLabel} paketinde.</span>
                </span>
              </button>
            )}
            {worksheet && worksheetOpen && (
              <a
                href={worksheet}
                download
                target="_blank"
                rel="noopener"
                data-role="cumle-worksheet"
                className="mx-auto mt-5 flex w-full max-w-sm items-center gap-3 rounded-2xl border-2 border-amber-200 bg-amber-50 px-4 py-3 text-left hover:bg-amber-100"
              >
                <span className="text-2xl" aria-hidden>📄</span>
                <span className="min-w-0">
                  <span className="block text-sm font-black text-amber-900">Çalışma sayfasını indir (PDF)</span>
                  <span className="block text-xs text-amber-800">Konu anlatımı, alıştırmalar ve cevap anahtarı. İstersen önce çalış, istersen direkt başla.</span>
                </span>
              </a>
            )}
            <button
              type="button"
              onClick={start}
              data-role="cumle-start"
              className="mt-6 w-full rounded-2xl bg-indigo-600 px-6 py-4 text-base font-black text-white shadow hover:bg-indigo-700 active:scale-[.98]"
            >
              ▶ Başla
            </button>
            <button
              type="button"
              onClick={() => setShowList(true)}
              data-role="cumle-list-open"
              className="mt-2.5 w-full rounded-2xl border-2 border-indigo-100 px-6 py-3 text-sm font-black text-indigo-700 hover:bg-indigo-50"
            >
              📋 Önce cümleleri incele
            </button>
          </div>
        )}

        {phase === "cards" && item && (
          <>
            <div className="cumle-card mt-6" key={`${round}-${idx}`}>
              <div className={`cumle-inner ${flipped && !peekFront ? "is-flipped" : ""}`}>
                {/* Ön yüz */}
                <button
                  type="button"
                  onClick={flip}
                  data-role="cumle-front"
                  aria-label={flipped ? "Cevabı göster" : "Kartı çevir"}
                  className="cumle-face flex min-h-[13rem] w-full flex-col items-center justify-center rounded-3xl border-2 border-indigo-100 bg-white p-6 text-center shadow-md"
                >
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">🇹🇷 Türkçe</span>
                  <span className="mt-3 text-2xl font-black leading-snug text-slate-900">{item.v.tr}</span>
                  <span className="mt-5 text-xs font-bold text-indigo-500">{flipped ? "Cevabı görmek için dokun" : "Kartı çevirmek için dokun"}</span>
                </button>
                {/* Arka yüz */}
                <div
                  data-role="cumle-back"
                  onClick={() => flipped && setPeekFront(true)}
                  className={`cumle-face cumle-back cursor-pointer flex flex-col items-center justify-center rounded-3xl border-2 p-6 text-center shadow-md ${
                    spokenOk ? "border-emerald-300 bg-emerald-50" : "border-indigo-200 bg-indigo-50"
                  }`}
                >
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">🇩🇪 Deutsch</span>
                  <span lang="de" className="mt-3 text-2xl font-black leading-snug text-slate-900">
                    {item.v.de}
                  </span>
                  {item.v.alt.length > 0 && (
                    <span className="mt-3 w-full space-y-1 text-left text-sm" data-role="cumle-alts">
                      <span className="block text-[11px] font-black uppercase tracking-widest text-slate-400">Bu da doğru kabul edilir</span>
                      {item.v.alt.map((a) => (
                        <span key={a} className="flex flex-wrap items-baseline gap-1.5">
                          <span lang="de" className="font-bold text-slate-700">
                            {a}
                          </span>
                          {altLabel(item.v.de, a) !== "bu da doğru" && (
                            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-indigo-600">{altLabel(item.v.de, a)}</span>
                          )}
                        </span>
                      ))}
                    </span>
                  )}
                  {item.v.note && (
                    <span className="mt-2 block w-full rounded-xl bg-white/80 px-3 py-2 text-left text-xs font-semibold leading-snug text-slate-600" data-role="cumle-note">
                      💡 {item.v.note}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakGerman(item.v.de).catch(() => {});
                    }}
                    className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-black text-indigo-600 shadow-sm hover:bg-indigo-100"
                  >
                    🔊 Dinle
                  </button>
                </div>
              </div>
            </div>

            {flipped && (
              <div className="mt-3 flex justify-center">
                <button
                  type="button"
                  onClick={() => setPeekFront((p) => !p)}
                  data-role="cumle-peek"
                  className="rounded-full bg-white px-4 py-2 text-sm font-black text-indigo-600 shadow-sm ring-1 ring-indigo-100 hover:bg-indigo-50"
                >
                  {peekFront ? "🔄 Cevabı gör" : "↩ Soruyu tekrar gör"}
                </button>
              </div>
            )}

            {/* Mikrofonla kabul edildi ama kartla birebir aynı değil: açıklama */}
            {spokenOk && accepted && (accepted.target !== item.v.de || accepted.score < 1) && (
              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm" data-role="cumle-accept-note">
                <p className="text-slate-600">
                  🎤 Sen şöyle dedin: <span lang="de" className="font-bold text-slate-900">„{accepted.heard}“</span>
                </p>
                {accepted.target !== item.v.de && (
                  <p className="mt-1.5 text-emerald-800">
                    <b>Bu da doğru bir söyleyiş</b>
                    {altLabel(item.v.de, accepted.target) !== "bu da doğru" ? ` (${altLabel(item.v.de, accepted.target)})` : ""}. Kartın ana cevabı: <span lang="de" className="font-bold">{item.v.de}</span>
                  </p>
                )}
                {accepted.score < 1 && (
                  <p className="mt-1.5 text-amber-800">
                    <b>Küçük farklar olduğu için doğru kabul edildi.</b> Eksik ya da farklı duyduğum:{" "}
                    <span lang="de" className="font-bold">{accepted.missing.join(", ")}</span>
                  </p>
                )}
              </div>
            )}

            {/* Sesli deneme sonucu */}
            {((!flipped && (listening || interim || check)) || micError) && !spokenOk && (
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

            {/* Cevabı gördükten sonra sesli deneme (puana sayılmaz) */}
            {flipped && !spokenOk && (listening || practice) && (
              <div
                className={`mt-4 rounded-2xl p-4 text-sm shadow-sm ${practice?.ok ? "border border-emerald-200 bg-emerald-50" : "bg-white"}`}
                aria-live="polite"
                data-role="cumle-practice-result"
              >
                {listening && <p className="font-bold text-red-600">🎙️ Dinliyorum… {interim && <span lang="de" className="font-normal text-slate-600">„{interim}“</span>}</p>}
                {!listening && practice && (
                  <>
                    <p className="text-slate-500">
                      Duyduğum: <span lang="de" className="font-bold text-slate-800">„{practice.heard || "…"}“</span>
                    </p>
                    {practice.ok ? (
                      <p className="mt-1 font-bold text-emerald-700">✓ Doğru söyledin. (Alıştırma: puana sayılmaz.)</p>
                    ) : (
                      <p className="mt-1 font-bold text-orange-600">
                        Tam olmadı{practice.missing.length ? <> · eksik ya da farklı: <span lang="de">{practice.missing.join(", ")}</span></> : null}. Bir daha dene.
                      </p>
                    )}
                  </>
                )}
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
                    🔄 {selfAssess ? "Kartı çevir" : "Bilmiyorum, kartı çevir"}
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
              ) : !selfAssess ? (
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={practiceListen}
                    disabled={listening}
                    data-role="cumle-practice-mic"
                    className={`flex w-full items-center justify-center gap-2 rounded-2xl border-2 px-6 py-3.5 text-base font-black shadow-sm ${
                      listening ? "cumle-listening border-red-500 bg-red-500 text-white" : "border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50"
                    }`}
                  >
                    🎤 {listening ? "Dinliyorum…" : practice ? "Tekrar söyle (sayılmaz)" : "Şimdi söylemeyi dene (sayılmaz)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => answer(false)}
                    data-role="cumle-next"
                    className="w-full rounded-2xl bg-indigo-600 px-6 py-4 text-base font-black text-white shadow hover:bg-indigo-700"
                  >
                    Devam →
                  </button>
                </div>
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

        {phase === "write" && writeTask && (
          <div className="mt-6 rounded-3xl bg-white p-5 shadow-sm sm:p-6" data-role="cumle-write">
            <p className="text-xs font-black uppercase tracking-widest text-indigo-500">✍️ Yazma görevi</p>
            <p className="mt-1 font-black text-slate-900">{writeTask.prompt}</p>
            <div className="mt-3 rounded-2xl bg-slate-50 px-4 py-3 text-[15px] leading-relaxed text-slate-800" data-role="cumle-write-tr">
              {writeItems.map((v) => v.tr.replace(/\s*\((erkek|kadın|resmî|erkeğin|kadının)\)/g, "")).join(" ")}
            </div>
            <textarea
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              disabled={!!writeRes}
              rows={4}
              lang="de"
              autoCapitalize="sentences"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Almancasını buraya yaz…"
              data-role="cumle-write-input"
              className="mt-3 w-full rounded-2xl border-2 border-indigo-100 px-4 py-3 text-[16px] outline-none focus:border-indigo-400 disabled:bg-slate-50"
            />
            <p className="mt-1 text-xs text-slate-400">İpucu: Almancada isimler büyük harfle yazılır. ä, ö, ü, ß yoksa ae, oe, ue, ss yazabilirsin.</p>
            {writeRes && (
              <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4" data-role="cumle-write-result">
                <p className="text-sm font-black text-slate-700">Doğrusu:</p>
                <p lang="de" className="mt-1 text-[15px] leading-relaxed">
                  {writeRes.words.map((w, i) => (
                    <span
                      key={i}
                      title={w.state === "near" ? `Sen: ${w.got}` : undefined}
                      className={`mr-1 inline-block rounded px-0.5 font-bold ${
                        w.state === "ok" ? "text-emerald-700" : w.state === "near" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {w.word}
                    </span>
                  ))}
                </p>
                <p lang="de" className="mt-2 text-sm text-slate-600">{writeRes.target}</p>
                {writeRes.target !== writeItems.map((v) => v.de).join(" ") && (
                  <p className="mt-2 rounded-xl bg-indigo-50 px-3 py-2 text-xs text-indigo-800">
                    💡 Sen kabul edilen başka bir söyleyiş kullandın. Ana cevap:{" "}
                    <span lang="de" className="font-bold">{writeItems.map((v) => v.de).join(" ")}</span>
                  </p>
                )}
                <p className="mt-2 text-xs text-slate-500">
                  <span className="font-bold text-emerald-700">Yeşil</span> doğru · <span className="rounded bg-amber-100 px-1 font-bold text-amber-800">sarı</span> küçük hata
                  (büyük harf / bir harf) · <span className="rounded bg-rose-100 px-1 font-bold text-rose-700">kırmızı</span> eksik ya da yanlış
                </p>
                {writeRes.words.some((w) => w.state === "near") && (
                  <ul className="mt-2 space-y-0.5 text-xs text-amber-800">
                    {writeRes.words
                      .filter((w) => w.state === "near")
                      .map((w, i) => (
                        <li key={i}>
                          „{w.got}“ → <b lang="de">{w.word}</b>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            )}
            <div className="mt-4 flex flex-col gap-2.5">
              {!writeRes ? (
                <button
                  type="button"
                  onClick={checkWrite}
                  disabled={!typed.trim()}
                  data-role="cumle-write-check"
                  className="w-full rounded-2xl bg-indigo-600 px-6 py-4 text-base font-black text-white shadow hover:bg-indigo-700 disabled:opacity-40"
                >
                  Kontrol et
                </button>
              ) : writePassed ? (
                <button
                  type="button"
                  onClick={() => {
                    setPhase("result");
                    topRef.current?.scrollIntoView({ block: "start" });
                  }}
                  data-role="cumle-write-next"
                  className="w-full rounded-2xl bg-emerald-500 px-6 py-4 text-base font-black text-white shadow hover:bg-emerald-600"
                >
                  Devam →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={retryWrite}
                  data-role="cumle-write-retry"
                  className="w-full rounded-2xl bg-indigo-600 px-6 py-4 text-base font-black text-white shadow hover:bg-indigo-700"
                >
                  🔁 Yeni cümlelerle tekrar yaz
                </button>
              )}
            </div>
          </div>
        )}

        {phase === "result" && (
          <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm" data-role="cumle-result">
            <div className="text-center">
              <p className="text-5xl font-black text-indigo-600">%{Math.round(ratio * 100)}</p>
              <p className="mt-1 text-sm font-bold text-slate-500">
                {knownCount} / {total} cümleyi ilk seferde bildin
              </p>
              {writeRes && writePassed && (
                <p className="mt-1 text-sm font-bold text-emerald-600">✍️ Yazma görevi: %{Math.round(writeRes.score * 100)}</p>
              )}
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
              <button
                type="button"
                onClick={() => setShowList(true)}
                className="w-full rounded-2xl border-2 border-indigo-100 px-6 py-3 text-sm font-black text-indigo-700 hover:bg-indigo-50"
              >
                📋 Bu duraktaki bütün cümleler
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Cümle listesi: durağın bütün kartları, bütün versiyonlarıyla (çalışma sayfası gibi) */}
      {showList && (
        <div className="fixed inset-0 z-[130] flex items-end justify-center bg-slate-900/40 sm:items-center" onClick={() => setShowList(false)}>
          <div
            role="dialog"
            aria-label="Cümle listesi"
            data-role="cumle-list"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-xl flex-col rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            <div className="flex items-start gap-3 border-b border-slate-100 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-black uppercase tracking-widest text-indigo-500">📋 Cümle listesi</p>
                <p className="font-black text-slate-900">
                  {station.emoji} {station.title}
                </p>
                <p className="text-xs text-slate-500">
                  {station.cards.length} kalıp · her birinin {station.cards[0]?.variants.length || 3} versiyonu
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowList(false)}
                aria-label="Kapat"
                data-role="cumle-list-close"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 font-black text-slate-500 hover:text-slate-900"
              >
                ✕
              </button>
            </div>
            <div className="overflow-y-auto px-5 py-4">
              <p className="mb-3 rounded-2xl bg-amber-50 px-3 py-2 text-xs font-semibold leading-snug text-amber-900">💡 {station.tip}</p>
              <ol className="space-y-3">
                {station.cards.map((c, ci) => (
                  <li key={ci} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
                    <p className="mb-1.5 text-[11px] font-black uppercase tracking-widest text-slate-400">Kalıp {ci + 1}</p>
                    <ul className="space-y-2">
                      {c.variants.map((v, vi) => (
                        <li key={vi} className="text-sm leading-snug">
                          <span className="text-slate-500">{v.tr}</span>
                          <br />
                          <span lang="de" className="font-bold text-slate-900">
                            {v.de}
                          </span>
                          <button type="button" onClick={() => speakGerman(v.de).catch(() => {})} className="ml-1.5 align-middle text-indigo-600" aria-label="Dinle">
                            🔊
                          </button>
                          {v.alt.length > 0 && (
                            <span lang="de" className="block text-xs text-slate-500">
                              ya da: {v.alt.join(" · ")}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
