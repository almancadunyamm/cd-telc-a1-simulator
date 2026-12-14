"use client";

import { useEffect, useMemo, useState } from "react";
import {
  buildDoors,
  CAMP_DAY_OPTIONS,
  CAMP_DOORS_PER_DAY,
  CAMP_EXAMS,
  CAMP_PASS,
  PHASE_INFO,
  targetLabel,
  type CampDays,
  type CampDoor,
  type CampExam,
  type CampLevel,
  type CampTask,
} from "@/lib/exam-camp/plan";
import { MASKOT } from "@/lib/maskot";

// Sınav Kampı ekranı. Örnek sürüm: ilerleme tarayıcıda (localStorage).
// Tablo onaylanınca aynı durum veritabanına taşınacak (telefon + bilgisayar ortak).

type CampState = {
  exam: CampExam;
  days: CampDays;
  startedAt: string;
  passed: number[]; // geçilen kapılar
  done: Record<number, string[]>; // kapı → işaretlenen görevler
  opened: Record<string, number[]>; // tarih (yyyy-mm-dd) → o gün ilk kez açılan kapılar
  scores: Record<number, number>; // kapı → en iyi kapı sınavı skoru
};

const today = () => new Date().toLocaleDateString("sv-SE");
const PHASE_STYLE: Record<number, { chip: string; ring: string }> = {
  1: { chip: "bg-sky-100 text-sky-800", ring: "border-sky-300" },
  2: { chip: "bg-violet-100 text-violet-800", ring: "border-violet-300" },
  3: { chip: "bg-amber-100 text-amber-800", ring: "border-amber-300" },
};

export default function ExamCamp({
  level,
  storageKey,
  onOpenTarget,
  preview = false,
}: {
  level: CampLevel;
  storageKey: string;
  onOpenTarget?: (task: CampTask) => void;
  preview?: boolean;
}) {
  const [state, setState] = useState<CampState | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [doorNo, setDoorNo] = useState<number | null>(null);
  const [quiz, setQuiz] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setState(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, [storageKey]);

  const save = (s: CampState | null) => {
    setState(s);
    try {
      if (s) localStorage.setItem(storageKey, JSON.stringify(s));
      else localStorage.removeItem(storageKey);
    } catch {}
  };

  const doors = useMemo(() => (state ? buildDoors(level, state.days) : []), [state, level]);

  if (!loaded) return null;
  if (!state) return <Setup level={level} onStart={(exam, days) => save({ exam, days, startedAt: new Date().toISOString(), passed: [], done: {}, opened: {}, scores: {} })} />;

  const openedToday = state.opened[today()] ?? [];
  const isUnlocked = (n: number) => n === 1 || state.passed.includes(n - 1);
  const canEnter = (n: number) => isUnlocked(n) && (openedToday.includes(n) || state.passed.includes(n) || openedToday.length < CAMP_DOORS_PER_DAY);

  const enterDoor = (n: number) => {
    if (!isUnlocked(n)) return setNote(`Önce ${n - 1}. kapının sınavını geç.`);
    if (!canEnter(n)) return setNote(`Bugün ${CAMP_DOORS_PER_DAY} kapı açtın. Yeni kapı yarın açılır; bugün açtığın kapılara dönebilirsin.`);
    setNote("");
    if (!openedToday.includes(n) && !state.passed.includes(n)) save({ ...state, opened: { ...state.opened, [today()]: [...openedToday, n] } });
    setDoorNo(n);
    setQuiz(false);
  };

  const door = doorNo ? doors[doorNo - 1] : null;

  if (door && quiz && door.quiz) {
    return (
      <DoorQuiz
        door={door}
        onClose={() => setQuiz(false)}
        onFinish={(score) => {
          const best = Math.max(score, state.scores[door.day] ?? 0);
          const passed = score >= CAMP_PASS && !state.passed.includes(door.day) ? [...state.passed, door.day] : state.passed;
          save({ ...state, passed, scores: { ...state.scores, [door.day]: best } });
        }}
        onNext={() => {
          setQuiz(false);
          setDoorNo(null);
        }}
      />
    );
  }

  if (door) {
    return (
      <DoorView
        door={door}
        done={state.done[door.day] ?? []}
        passed={state.passed.includes(door.day)}
        best={state.scores[door.day]}
        onToggle={(id) => {
          const cur = state.done[door.day] ?? [];
          const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
          save({ ...state, done: { ...state.done, [door.day]: next } });
        }}
        onOpen={(t) => (onOpenTarget ? onOpenTarget(t) : setNote(`Panelde açılır: ${targetLabel(t.target)}`))}
        onQuiz={() => setQuiz(true)}
        onBack={() => setDoorNo(null)}
        note={note}
        preview={preview}
      />
    );
  }

  const examLabel = CAMP_EXAMS.find((e) => e.key === state.exam)?.label ?? state.exam;
  const progress = Math.round((state.passed.length / doors.length) * 100);

  return (
    <div data-role="camp-doors">
      <div className="rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 p-5 text-white shadow-lg">
        <div className="flex items-start gap-3">
          <img src={MASKOT.foxImage} alt="" className="h-16 w-auto shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-widest text-emerald-100">🏕️ Sınav Kampı</p>
            <h2 className="mt-1 text-xl font-black leading-tight">
              {level} · {examLabel} · {state.days} gün
            </h2>
            <p className="mt-1 text-sm text-emerald-50">
              {state.passed.length}/{doors.length} kapı geçildi
            </p>
          </div>
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/25">
          <div className="h-full rounded-full bg-yellow-300 transition-all" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-xs text-emerald-50">Hazırsan devam et: bir kapının sınavını geçince sıradaki açılır. Aynı gün en fazla {CAMP_DOORS_PER_DAY} kapı açabilirsin.</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
        {([1, 2, 3] as const).map((p) => (
          <span key={p} className={`rounded-full px-3 py-1 ${PHASE_STYLE[p].chip}`}>
            {PHASE_INFO[p].name}
          </span>
        ))}
      </div>

      {note && (
        <p className="mt-3 rounded-2xl bg-orange-50 px-4 py-3 text-sm font-bold text-orange-800" aria-live="polite">
          {note}
        </p>
      )}

      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-5" data-role="camp-door-grid">
        {doors.map((d) => {
          const passed = state.passed.includes(d.day);
          const unlocked = isUnlocked(d.day);
          const st = PHASE_STYLE[d.phase];
          return (
            <button
              key={d.day}
              type="button"
              onClick={() => enterDoor(d.day)}
              data-role={`camp-door-${d.day}`}
              aria-label={`${d.day}. kapı: ${d.title}${passed ? " (geçildi)" : unlocked ? "" : " (kilitli)"}`}
              className={`relative flex aspect-[3/4] flex-col items-center justify-center rounded-2xl border-2 p-2 text-center transition ${
                passed ? "border-emerald-400 bg-emerald-50" : unlocked ? `${st.ring} bg-white shadow-md hover:-translate-y-0.5` : "border-slate-200 bg-slate-100 opacity-70"
              }`}
            >
              <span className="text-2xl" aria-hidden>
                {passed ? "✅" : unlocked ? "🚪" : "🔒"}
              </span>
              <span className="mt-1 text-lg font-black text-slate-900">{d.day}</span>
              <span className="line-clamp-2 text-[10px] font-bold leading-tight text-slate-500">{d.title}</span>
            </button>
          );
        })}
      </div>

      <button type="button" onClick={() => confirm("Kampı sıfırlayıp yeniden başlamak istiyor musun?") && save(null)} className="mt-6 text-xs font-bold text-slate-400 underline">
        Kampı sıfırla
      </button>
    </div>
  );
}

function Setup({ level, onStart }: { level: CampLevel; onStart: (exam: CampExam, days: CampDays) => void }) {
  const [exam, setExam] = useState<CampExam>("telc");
  const [days, setDays] = useState<CampDays>(30);
  const perDay: Record<CampDays, string> = { 20: "~90 dk", 30: "~60 dk", 40: "~50 dk", 50: "~40 dk" };
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm" data-role="camp-setup">
      <div className="flex items-center gap-3">
        <img src={MASKOT.foxImage} alt="" className="h-16 w-auto" />
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-emerald-600">🏕️ Sınav Kampı · {level}</p>
          <h2 className="text-xl font-black text-slate-900">Sınava birlikte hazırlanalım!</h2>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        Bütün konuları tekrar edip sınava hazır olup olmadığını göreceğiz. Her gün bir kapı açılır; kapının içinde o günün görevleri ve sonunda 10 soruluk kısa bir sınav var.
      </p>

      <h3 className="mt-5 text-sm font-black text-slate-800">Hangi sınava gireceksin?</h3>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {CAMP_EXAMS.map((e) => (
          <button key={e.key} type="button" onClick={() => setExam(e.key)} className={`rounded-2xl border-2 px-3 py-3 text-sm font-black ${exam === e.key ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "border-slate-200 text-slate-600"}`}>
            {e.label}
          </button>
        ))}
      </div>

      <h3 className="mt-5 text-sm font-black text-slate-800">Sınava hazırlanmak için kaç gün istiyorsun?</h3>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {CAMP_DAY_OPTIONS.map((d) => (
          <button key={d} type="button" onClick={() => setDays(d)} data-role={`camp-days-${d}`} className={`rounded-2xl border-2 px-3 py-3 text-left ${days === d ? "border-emerald-500 bg-emerald-50" : "border-slate-200"}`}>
            <span className="block text-lg font-black text-slate-900">{d} gün</span>
            <span className="block text-xs font-bold text-slate-500">günde {perDay[d]}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">Gün sayısı arttıkça çalışmalar daha geniş bir zamana yayılır, her gün daha az yük düşer.</p>

      <button type="button" onClick={() => onStart(exam, days)} data-role="camp-start" className="mt-5 w-full rounded-2xl bg-emerald-600 px-5 py-4 text-base font-black text-white shadow hover:bg-emerald-700">
        🏕️ Kampı başlat
      </button>
    </div>
  );
}

function DoorView({
  door,
  done,
  passed,
  best,
  onToggle,
  onOpen,
  onQuiz,
  onBack,
  note,
  preview,
}: {
  door: CampDoor;
  done: string[];
  passed: boolean;
  best?: number;
  onToggle: (id: string) => void;
  onOpen: (t: CampTask) => void;
  onQuiz: () => void;
  onBack: () => void;
  note: string;
  preview: boolean;
}) {
  const st = PHASE_STYLE[door.phase];
  if (!door.tasks) {
    return (
      <div className="rounded-3xl bg-white p-5 shadow-sm" data-role="camp-door-view">
        <button type="button" onClick={onBack} className="text-sm font-black text-emerald-700">
          ← Kapılara dön
        </button>
        <p className="mt-4 text-4xl" aria-hidden>
          🛠️
        </p>
        <h2 className="mt-2 text-xl font-black text-slate-900">
          {door.day}. kapı: {door.title}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{preview ? "Örnek sürümde yalnızca 1. kapının içeriği hazır. Onaylarsan diğer kapılar da aynı yapıda doldurulacak." : "Bu kapının içeriği hazırlanıyor."}</p>
      </div>
    );
  }
  const total = door.tasks.reduce((s, t) => s + t.minutes, 0);
  const allDone = door.tasks.every((t) => done.includes(t.id));
  return (
    <div data-role="camp-door-view">
      <button type="button" onClick={onBack} className="text-sm font-black text-emerald-700">
        ← Kapılara dön
      </button>
      <div className={`mt-3 rounded-3xl border-2 ${st.ring} bg-white p-5 shadow-sm`}>
        <span className={`rounded-full px-3 py-1 text-xs font-black ${st.chip}`}>{PHASE_INFO[door.phase].name}</span>
        <h2 className="mt-3 text-2xl font-black text-slate-900">
          🚪 {door.day}. kapı
        </h2>
        <p className="text-base font-bold text-slate-600">{door.title}</p>
        <p className="mt-2 text-sm text-slate-500">
          Bugünün görevleri · toplam ~{total} dk {passed && <b className="text-emerald-700">· ✅ Geçildi ({best}/10)</b>}
        </p>
      </div>

      <ol className="mt-4 grid gap-3">
        {door.tasks.map((t, i) => {
          const checked = done.includes(t.id);
          return (
            <li key={t.id} className={`rounded-3xl border-2 bg-white p-4 shadow-sm ${checked ? "border-emerald-300" : "border-slate-100"}`} data-role="camp-task">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-2xl" aria-hidden>
                  {t.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-black text-slate-400">
                    Görev {i + 1} · ~{t.minutes} dk
                  </p>
                  <p className="font-black text-slate-900">{t.title}</p>
                  <p className="mt-0.5 text-sm leading-5 text-slate-600">{t.detail}</p>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => onOpen(t)} className="flex-1 rounded-2xl bg-slate-900 px-3 py-2.5 text-sm font-black text-white hover:bg-slate-800">
                  Aç ▶
                </button>
                <button
                  type="button"
                  onClick={() => onToggle(t.id)}
                  aria-pressed={checked}
                  data-role="camp-task-check"
                  className={`flex-1 rounded-2xl border-2 px-3 py-2.5 text-sm font-black ${checked ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-slate-200 text-slate-600"}`}
                >
                  {checked ? "✓ Yaptım" : "Yaptım"}
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      {note && (
        <p className="mt-3 rounded-2xl bg-sky-50 px-4 py-3 text-sm font-bold text-sky-800" aria-live="polite">
          {note}
        </p>
      )}

      <div className="mt-5 rounded-3xl bg-gradient-to-br from-yellow-300 to-orange-400 p-5 text-center shadow-lg">
        <p className="text-sm font-black text-slate-900">🏁 Kapı sınavı</p>
        <p className="mt-1 text-sm text-slate-800">
          10 soru · en az {CAMP_PASS} doğru yaparsan bu adımı geçmişsin demektir ve sıradaki kapı açılır.
        </p>
        <button
          type="button"
          onClick={onQuiz}
          disabled={!allDone}
          data-role="camp-quiz-start"
          className="mt-3 w-full rounded-2xl bg-slate-900 px-5 py-3.5 text-base font-black text-white disabled:opacity-40"
        >
          {passed ? "Sınavı tekrar çöz" : "Kapı sınavını başlat"}
        </button>
        {!allDone && <p className="mt-2 text-xs font-bold text-slate-800">Önce bugünün görevlerini bitirip „Yaptım“ olarak işaretle.</p>}
      </div>
    </div>
  );
}

function DoorQuiz({ door, onClose, onFinish, onNext }: { door: CampDoor; onClose: () => void; onFinish: (score: number) => void; onNext: () => void }) {
  const qs = door.quiz!;
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const finished = answers.length === qs.length;
  const score = answers.filter(Boolean).length;

  useEffect(() => {
    if (finished) onFinish(score);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  if (finished) {
    const ok = score >= CAMP_PASS;
    const wrongTopics = Array.from(new Set(qs.filter((_, k) => !answers[k]).map((q) => q.topic)));
    return (
      <div className="rounded-3xl bg-white p-6 text-center shadow-sm" data-role="camp-quiz-result">
        <p className="text-5xl" aria-hidden>
          {ok ? "🎉" : "💪"}
        </p>
        <h2 className="mt-2 text-2xl font-black text-slate-900">{ok ? "Bu adımı geçtin!" : "Az kaldı!"}</h2>
        <p className="mt-1 text-lg font-black text-slate-700">
          {score} / {qs.length} doğru
        </p>
        <p className="mt-2 text-sm text-slate-600">{ok ? `${door.day + 1}. kapı açıldı. Hazırsan devam edebilirsin.` : `Geçmek için en az ${CAMP_PASS} doğru gerekiyor. Aşağıdaki konuları tekrar edip yeniden dene.`}</p>
        {wrongTopics.length > 0 && (
          <div className="mt-4 rounded-2xl bg-orange-50 p-3 text-left text-sm text-orange-900">
            <p className="font-black">Tekrar etmen gereken konular:</p>
            <p className="mt-1">{wrongTopics.join(" · ")}</p>
          </div>
        )}
        <button type="button" onClick={onNext} data-role="camp-quiz-done" className="mt-5 w-full rounded-2xl bg-emerald-600 px-5 py-3.5 text-base font-black text-white">
          {ok ? "Kapılara dön" : "Görevlere dön"}
        </button>
      </div>
    );
  }

  const q = qs[i];
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm" data-role="camp-quiz">
      <div className="flex items-center justify-between">
        <button type="button" onClick={onClose} className="text-sm font-black text-slate-500">
          ✕ Çık
        </button>
        <span className="text-sm font-black text-slate-500">
          {i + 1} / {qs.length}
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full bg-emerald-500" style={{ width: `${(i / qs.length) * 100}%` }} />
      </div>
      <p className="mt-5 text-lg font-black text-slate-900">{q.q}</p>
      <div className="mt-4 grid gap-2">
        {q.options.map((o, k) => {
          const show = picked !== null;
          const cls = show ? (k === q.answer ? "border-emerald-500 bg-emerald-50" : k === picked ? "border-red-400 bg-red-50" : "border-slate-200 opacity-60") : "border-slate-200 hover:border-emerald-300";
          return (
            <button key={k} type="button" lang="de" disabled={show} onClick={() => setPicked(k)} data-role="camp-quiz-option" className={`rounded-2xl border-2 px-4 py-3 text-left text-[15px] font-bold text-slate-800 ${cls}`}>
              {o}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={`mt-4 rounded-2xl p-3 text-sm ${picked === q.answer ? "bg-emerald-50 text-emerald-900" : "bg-red-50 text-red-900"}`} aria-live="polite">
          <p className="font-black">{picked === q.answer ? "✓ Doğru!" : "✗ Yanlış"}</p>
          <p className="mt-0.5">{q.explain}</p>
        </div>
      )}
      {picked !== null && (
        <button
          type="button"
          onClick={() => {
            setAnswers([...answers, picked === q.answer]);
            setPicked(null);
            setI(Math.min(i + 1, qs.length - 1));
          }}
          data-role="camp-quiz-next"
          className="mt-4 w-full rounded-2xl bg-slate-900 px-5 py-3.5 text-base font-black text-white"
        >
          {i + 1 === qs.length ? "Sonucu gör" : "Sonraki soru →"}
        </button>
      )}
    </div>
  );
}
