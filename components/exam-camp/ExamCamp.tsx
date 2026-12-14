"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  averageMinutes,
  buildDoors,
  CAMP_DAY_OPTIONS,
  CAMP_DOORS_PER_DAY,
  CAMP_EXAMS,
  CAMP_PASS,
  doorQuiz,
  PHASE_INFO,
  reviewTasks,
  targetLabel,
  themeName,
  themeScores,
  weakestThemes,
  type CampDays,
  type CampDoor,
  type CampExam,
  type CampLevel,
  type CampQuestion,
  type CampTask,
} from "@/lib/exam-camp/plan";
import { MASKOT } from "@/lib/maskot";

// Sınav Kampı ekranı. İlerleme veritabanında (telefon + bilgisayar ortak); giriş yoksa / bağlantı
// yoksa tarayıcıda (localStorage) tutulur. İki kopyadan daha yeni olan kazanır.

type CampState = {
  exam: CampExam;
  days: CampDays;
  startedAt: string;
  passed: number[]; // geçilen kapılar
  done: Record<number, string[]>; // kapı → işaretlenen görevler
  opened: Record<string, number[]>; // tarih (yyyy-mm-dd) → o gün ilk kez açılan kapılar
  scores: Record<number, number>; // kapı → en iyi kapı sınavı skoru
  updatedAt?: string;
};

const today = () => new Date().toLocaleDateString("sv-SE");
const PHASE_STYLE: Record<number, { chip: string; ring: string }> = {
  1: { chip: "bg-sky-100 text-sky-800", ring: "border-sky-300" },
  2: { chip: "bg-violet-100 text-violet-800", ring: "border-violet-300" },
  3: { chip: "bg-amber-100 text-amber-800", ring: "border-amber-300" },
};

function fromServer(c: any): CampState | null {
  if (!c) return null;
  return {
    exam: c.exam,
    days: Number(c.days) as CampDays,
    startedAt: c.started_at,
    passed: Array.isArray(c.passed) ? c.passed.map(Number) : [],
    done: c.done ?? {},
    opened: c.opened ?? {},
    scores: c.scores ?? {},
    updatedAt: c.updated_at,
  };
}

export default function ExamCamp({
  level,
  storageKey,
  onOpenTarget,
  preview = false,
  sync = false,
  doorLimit,
  onUpsell,
}: {
  level: CampLevel;
  storageKey: string;
  onOpenTarget?: (task: CampTask, level: CampLevel) => void;
  preview?: boolean;
  /** Veritabanı ile eşitle (giriş yapmış öğrenci) */
  sync?: boolean;
  /** Başlangıç paketi: yalnızca ilk N kapı */
  doorLimit?: number;
  onUpsell?: () => void;
}) {
  const [state, setState] = useState<CampState | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [doorNo, setDoorNo] = useState<number | null>(null);
  const [quiz, setQuiz] = useState<CampQuestion[] | null>(null);
  const [note, setNote] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const pushTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const canSync = useRef(sync);

  const pushServer = (s: CampState | null) => {
    if (!canSync.current) return;
    if (pushTimer.current) clearTimeout(pushTimer.current);
    pushTimer.current = setTimeout(() => {
      fetch("/api/exam-camp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(s ? { level, state: s } : { level, reset: true }),
        keepalive: true,
      })
        .then((r) => r.json())
        .then((j) => {
          if (j?.status === "unauth" || j?.status === "offline") canSync.current = false;
        })
        .catch(() => {});
    }, 400);
  };

  const writeLocal = (s: CampState | null) => {
    try {
      if (s) localStorage.setItem(storageKey, JSON.stringify(s));
      else localStorage.removeItem(storageKey);
    } catch {}
  };

  useEffect(() => {
    let local: CampState | null = null;
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) local = JSON.parse(raw);
    } catch {}
    if (!sync) {
      setState(local);
      setLoaded(true);
      return;
    }
    let alive = true;
    fetch(`/api/exam-camp?level=${level}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => {
        if (!alive) return;
        if (j?.status !== "success") {
          if (j?.status === "unauth" || j?.status === "offline") canSync.current = false;
          setState(local);
          return;
        }
        const server = fromServer(j.camp);
        const localTime = local?.updatedAt ? Date.parse(local.updatedAt) : 0;
        const serverTime = server?.updatedAt ? Date.parse(server.updatedAt) : 0;
        if (server && serverTime >= localTime) {
          setState(server);
          writeLocal(server);
        } else {
          setState(local);
          if (local) pushServer(local); // önce bu cihazda başlanmış kamp → hesaba taşı
        }
      })
      .catch(() => alive && setState(local))
      .finally(() => alive && setLoaded(true));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, level, sync]);

  const save = (s: CampState | null) => {
    const next = s ? { ...s, updatedAt: new Date().toISOString() } : null;
    setState(next);
    writeLocal(next);
    pushServer(next);
  };

  const doors = useMemo(() => (state ? buildDoors(level, state.days, state.exam) : []), [state?.days, state?.exam, level]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!loaded) return <p className="rounded-3xl bg-white p-6 text-center text-sm font-bold text-slate-500 shadow-sm">Kamp yükleniyor…</p>;
  if (!state) return <Setup level={level} onStart={(exam, days) => save({ exam, days, startedAt: new Date().toISOString(), passed: [], done: {}, opened: {}, scores: {} })} />;

  const openedToday = state.opened[today()] ?? [];
  const isUnlocked = (n: number) => n === 1 || state.passed.includes(n - 1);
  const overLimit = (n: number) => typeof doorLimit === "number" && n > doorLimit;
  const canEnter = (n: number) => isUnlocked(n) && (openedToday.includes(n) || state.passed.includes(n) || openedToday.length < CAMP_DOORS_PER_DAY);

  const enterDoor = (n: number) => {
    if (overLimit(n)) {
      setNote(`Başlangıç paketinde kampın ilk ${doorLimit} kapısı açık. Kampın tamamı Gelişim ve Zirve paketlerinde.`);
      onUpsell?.();
      return;
    }
    if (!isUnlocked(n)) return setNote(`Önce ${n - 1}. kapının sınavını geç.`);
    if (!canEnter(n)) return setNote(`Bugün ${CAMP_DOORS_PER_DAY} kapı açtın. Yeni kapı yarın açılır; bugün açtığın kapılara dönebilirsin.`);
    setNote("");
    if (!openedToday.includes(n) && !state.passed.includes(n)) {
      // Eski günlerin kayıtlarını şişirmemek için son 60 günü tut
      const opened = Object.fromEntries(Object.entries({ ...state.opened, [today()]: [...openedToday, n] }).slice(-60));
      save({ ...state, opened });
    }
    setDoorNo(n);
    setQuiz(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Zayıf konular kapıları: öğrencinin kapı sınavı sonuçlarına göre temalar
  const reviewIndex = (d: CampDoor) => doors.filter((x) => x.review && x.day <= d.day).length - 1;
  const doorThemes = (d: CampDoor) => (d.review ? weakestThemes(level, doors, state.scores, 2, reviewIndex(d) * 2) : d.themes);
  const doorTasks = (d: CampDoor) => (d.review ? [...reviewTasks(level, doorThemes(d)), ...d.tasks] : d.tasks);

  const raw = doorNo ? doors[doorNo - 1] : null;
  const door = raw ? { ...raw, tasks: doorTasks(raw), themes: doorThemes(raw) } : null;

  const openTask = (t: CampTask) => {
    if (t.target.tab === "materials") {
      window.open(t.target.pdf, "_blank", "noopener");
      return;
    }
    if (onOpenTarget) onOpenTarget(t, level);
    else setNote(`Panelde açılır: ${targetLabel(t.target)}`);
  };

  if (door && quiz) {
    return (
      <DoorQuiz
        door={door}
        qs={quiz}
        hasNext={door.day < doors.length}
        onClose={() => setQuiz(null)}
        onFinish={(score) => {
          const best = Math.max(score, state.scores[door.day] ?? 0);
          const passed = score >= CAMP_PASS && !state.passed.includes(door.day) ? [...state.passed, door.day] : state.passed;
          save({ ...state, passed, scores: { ...state.scores, [door.day]: best } });
        }}
        onNext={(ok) => {
          setQuiz(null);
          if (ok) setDoorNo(door.final ? door.day : null);
        }}
      />
    );
  }

  if (door) {
    return (
      <DoorView
        door={door}
        level={level}
        done={state.done[door.day] ?? []}
        passed={state.passed.includes(door.day)}
        best={state.scores[door.day]}
        report={door.final ? <Readiness level={level} doors={doors} scores={state.scores} finalScore={state.scores[door.day]} /> : null}
        onToggle={(id) => {
          const cur = state.done[door.day] ?? [];
          const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
          save({ ...state, done: { ...state.done, [door.day]: next } });
        }}
        onOpen={openTask}
        onQuiz={() => {
          setQuiz(doorQuiz(level, door, Math.floor(Math.random() * 1000), door.themes));
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onBack={() => setDoorNo(null)}
        note={note}
        preview={preview}
      />
    );
  }

  const examLabel = CAMP_EXAMS.find((e) => e.key === state.exam)?.label ?? state.exam;
  const progress = Math.round((state.passed.length / doors.length) * 100);
  const nextDoor = doors.find((d) => !state.passed.includes(d.day));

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
        <p className="mt-2 text-xs text-emerald-50">
          Hazırsan devam et: bir kapının sınavını geçince sıradaki açılır. Aynı gün en fazla {CAMP_DOORS_PER_DAY} kapı açabilirsin.
        </p>
        {nextDoor && (
          <button
            type="button"
            onClick={() => enterDoor(nextDoor.day)}
            data-role="camp-continue"
            className="mt-3 w-full rounded-2xl bg-white px-4 py-3 text-sm font-black text-emerald-800 shadow hover:bg-emerald-50"
          >
            🚪 {nextDoor.day}. kapıya git: {nextDoor.title}
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
        {([1, 2, 3] as const).map((p) => (
          <span key={p} className={`rounded-full px-3 py-1 ${PHASE_STYLE[p].chip}`}>
            {PHASE_INFO[p].name}
          </span>
        ))}
      </div>

      {note && (
        <div className="mt-3 rounded-2xl bg-orange-50 px-4 py-3 text-sm font-bold text-orange-800" aria-live="polite">
          {note}
          {typeof doorLimit === "number" && onUpsell && note.includes("Başlangıç") && (
            <button type="button" onClick={onUpsell} className="mt-2 block rounded-xl bg-orange-500 px-3 py-2 text-xs font-black text-white">
              Gelişim paketine bak
            </button>
          )}
        </div>
      )}

      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-5" data-role="camp-door-grid">
        {doors.map((d) => {
          const passed = state.passed.includes(d.day);
          const unlocked = isUnlocked(d.day) && !overLimit(d.day);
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
                {passed ? "✅" : overLimit(d.day) ? "💎" : unlocked ? "🚪" : "🔒"}
              </span>
              <span className="mt-1 text-lg font-black text-slate-900">{d.day}</span>
              <span className="line-clamp-2 text-[10px] font-bold leading-tight text-slate-500">{d.title}</span>
            </button>
          );
        })}
      </div>

      {typeof doorLimit === "number" && (
        <p className="mt-4 rounded-2xl bg-sky-50 px-4 py-3 text-sm text-sky-900">
          💎 Başlangıç paketinde ilk {doorLimit} kapı açık. Kampın tamamı Gelişim ve Zirve paketlerinde.
          {onUpsell && (
            <button type="button" onClick={onUpsell} className="ml-1 font-black underline">
              Paketlere bak
            </button>
          )}
        </p>
      )}

      {confirmReset ? (
        <div className="mt-6 rounded-2xl bg-red-50 p-4 text-sm text-red-900" data-role="camp-reset-confirm">
          <p className="font-black">Kampı sıfırlarsan geçtiğin kapılar ve puanların silinir. Emin misin?</p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                save(null);
                setConfirmReset(false);
              }}
              className="rounded-xl bg-red-600 px-4 py-2 font-black text-white"
            >
              Evet, sıfırla
            </button>
            <button type="button" onClick={() => setConfirmReset(false)} className="rounded-xl bg-white px-4 py-2 font-black text-slate-700">
              Vazgeç
            </button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setConfirmReset(true)} className="mt-6 text-xs font-bold text-slate-400 underline">
          Kampı sıfırla
        </button>
      )}
    </div>
  );
}

function Setup({ level, onStart }: { level: CampLevel; onStart: (exam: CampExam, days: CampDays) => void }) {
  const [exam, setExam] = useState<CampExam>("telc");
  const [days, setDays] = useState<CampDays>(30);
  const perDay = useMemo(() => Object.fromEntries(CAMP_DAY_OPTIONS.map((d) => [d, averageMinutes(level, d)])) as Record<CampDays, number>, [level]);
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
        Bütün konuları tekrar edip sınava hazır olup olmadığını göreceğiz. Her gün bir kapı açılır; kapının içinde o günün görevleri ve sonunda 10 soruluk kısa bir sınav var. {CAMP_PASS} doğru yaparsan sıradaki kapı açılır.
      </p>
      <ul className="mt-3 grid gap-1.5 text-sm text-slate-700">
        <li>
          <b className="text-sky-700">1. Genel tekrar:</b> 12 temanın dersleri, Fino, Cümle Çalışması, kelime ve Ustalık testleri
        </li>
        <li>
          <b className="text-violet-700">2. Sınav pratiği:</b> seçtiğin sınavın bölümleri, yazma ve konuşma
        </li>
        <li>
          <b className="text-amber-700">3. Deneme ve son tekrar:</b> deneme sınavları, zayıf konuların ve „Sınava hazır mısın?“ raporu
        </li>
      </ul>

      <h3 className="mt-5 text-sm font-black text-slate-800">Hangi sınava gireceksin?</h3>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {CAMP_EXAMS.map((e) => (
          <button
            key={e.key}
            type="button"
            onClick={() => setExam(e.key)}
            data-role={`camp-exam-${e.key}`}
            aria-pressed={exam === e.key}
            className={`rounded-2xl border-2 px-3 py-3 text-sm font-black ${exam === e.key ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "border-slate-200 text-slate-600"}`}
          >
            {e.label}
          </button>
        ))}
      </div>

      <h3 className="mt-5 text-sm font-black text-slate-800">Sınava hazırlanmak için kaç gün istiyorsun?</h3>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {CAMP_DAY_OPTIONS.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDays(d)}
            data-role={`camp-days-${d}`}
            aria-pressed={days === d}
            className={`rounded-2xl border-2 px-3 py-3 text-left ${days === d ? "border-emerald-500 bg-emerald-50" : "border-slate-200"}`}
          >
            <span className="block text-lg font-black text-slate-900">{d} gün</span>
            <span className="block text-xs font-bold text-slate-500">günde ~{perDay[d]} dk</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Gün sayısı arttıkça çalışmalar daha geniş bir zamana yayılır, her gün daha az yük düşer. 20 günlük planda her temanın kısaltılmış hâli çalışılır.
      </p>

      <button type="button" onClick={() => onStart(exam, days)} data-role="camp-start" className="mt-5 w-full rounded-2xl bg-emerald-600 px-5 py-4 text-base font-black text-white shadow hover:bg-emerald-700">
        🏕️ Kampı başlat
      </button>
    </div>
  );
}

function Readiness({ level, doors, scores, finalScore }: { level: CampLevel; doors: CampDoor[]; scores: Record<number, number>; finalScore?: number }) {
  const ts = themeScores(doors, scores);
  const vals = Object.values(scores).filter((n) => typeof n === "number");
  const avg = vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) : 0;
  const weak = weakestThemes(level, doors, scores, 3).filter((t) => (ts.get(t) ?? 100) < 80);
  const ready = typeof finalScore === "number" && finalScore >= 8 && avg >= 75;
  const almost = typeof finalScore === "number" && finalScore >= CAMP_PASS;
  return (
    <div className="mt-4 rounded-3xl border-2 border-amber-300 bg-amber-50 p-5" data-role="camp-readiness">
      <p className="text-sm font-black text-amber-900">📋 Sınava hazır mısın?</p>
      {typeof finalScore !== "number" ? (
        <p className="mt-1 text-sm text-amber-900">Son denemeyi çöz ve kapı sınavını bitir; raporun burada görünecek.</p>
      ) : (
        <>
          <p className="mt-2 text-2xl font-black text-slate-900">{ready ? "✅ Hazırsın!" : almost ? "🟡 Neredeyse hazırsın" : "🟠 Biraz daha tekrar"}</p>
          <p className="mt-1 text-sm text-slate-700">
            Kapı sınavları ortalaman: <b>%{avg}</b> · Son kapı: <b>{finalScore}/10</b>
          </p>
          {weak.length > 0 && (
            <p className="mt-2 text-sm text-slate-700">
              Sınavdan önce şu temalara bir kez daha bak: <b>{weak.map((t) => `${t}. ${themeName(level, t)}`).join(" · ")}</b>
            </p>
          )}
          <p className="mt-2 text-xs text-slate-500">Rapor kamp boyunca çözdüğün kapı sınavlarına göre hesaplanır; resmî sınav sonucunun yerini tutmaz.</p>
        </>
      )}
    </div>
  );
}

function DoorView({
  door,
  done,
  passed,
  best,
  report,
  onToggle,
  onOpen,
  onQuiz,
  onBack,
  note,
}: {
  door: CampDoor;
  level: CampLevel;
  done: string[];
  passed: boolean;
  best?: number;
  report: React.ReactNode;
  onToggle: (id: string) => void;
  onOpen: (t: CampTask) => void;
  onQuiz: () => void;
  onBack: () => void;
  note: string;
  preview: boolean;
}) {
  const st = PHASE_STYLE[door.phase];
  const total = door.tasks.reduce((s, t) => s + t.minutes, 0) + 5;
  const allDone = door.tasks.every((t) => done.includes(t.id));
  return (
    <div data-role="camp-door-view">
      <button type="button" onClick={onBack} className="text-sm font-black text-emerald-700">
        ← Kapılara dön
      </button>
      <div className={`mt-3 rounded-3xl border-2 ${st.ring} bg-white p-5 shadow-sm`}>
        <span className={`rounded-full px-3 py-1 text-xs font-black ${st.chip}`}>{PHASE_INFO[door.phase].name}</span>
        <h2 className="mt-3 text-2xl font-black text-slate-900">🚪 {door.day}. kapı</h2>
        <p className="text-base font-bold text-slate-600">{door.title}</p>
        <p className="mt-2 text-sm text-slate-500">
          Bugünün görevleri · toplam ~{total} dk {passed && <b className="text-emerald-700">· ✅ Geçildi ({best}/10)</b>}
        </p>
        {door.review && <p className="mt-2 rounded-2xl bg-amber-50 px-3 py-2 text-sm text-amber-900">Bu kapının konuları, kapı sınavlarında en çok zorlandığın temalardan seçildi.</p>}
      </div>

      {report}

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
                <button type="button" onClick={() => onOpen(t)} data-role="camp-task-open" className="flex-1 rounded-2xl bg-slate-900 px-3 py-2.5 text-sm font-black text-white hover:bg-slate-800">
                  {t.target.tab === "materials" ? "PDF'i aç ▶" : "Aç ▶"}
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
          10 soru · en az {CAMP_PASS} doğru yaparsan bu adımı geçmişsin demektir{door.final ? "." : " ve sıradaki kapı açılır."}
        </p>
        <button type="button" onClick={onQuiz} disabled={!allDone} data-role="camp-quiz-start" className="mt-3 w-full rounded-2xl bg-slate-900 px-5 py-3.5 text-base font-black text-white disabled:opacity-40">
          {passed ? "Sınavı tekrar çöz" : "Kapı sınavını başlat"}
        </button>
        {!allDone && <p className="mt-2 text-xs font-bold text-slate-800">Önce bugünün görevlerini bitirip „Yaptım“ olarak işaretle.</p>}
      </div>
    </div>
  );
}

function DoorQuiz({
  door,
  qs,
  hasNext,
  onClose,
  onFinish,
  onNext,
}: {
  door: CampDoor;
  qs: CampQuestion[];
  hasNext: boolean;
  onClose: () => void;
  onFinish: (score: number) => void;
  onNext: (ok: boolean) => void;
}) {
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
        <h2 className="mt-2 text-2xl font-black text-slate-900">{ok ? (door.final ? "Kampı bitirdin!" : "Bu adımı geçtin!") : "Az kaldı!"}</h2>
        <p className="mt-1 text-lg font-black text-slate-700">
          {score} / {qs.length} doğru
        </p>
        <p className="mt-2 text-sm text-slate-600">
          {ok
            ? door.final
              ? "Tebrikler! Raporuna bakıp son tekrarlarını yapabilirsin."
              : hasNext
                ? `${door.day + 1}. kapı açıldı. Hazırsan devam edebilirsin.`
                : ""
            : `Geçmek için en az ${CAMP_PASS} doğru gerekiyor. Aşağıdaki konuları tekrar edip yeniden dene; her denemede sorular değişir.`}
        </p>
        {wrongTopics.length > 0 && (
          <div className="mt-4 rounded-2xl bg-orange-50 p-3 text-left text-sm text-orange-900">
            <p className="font-black">Tekrar etmen gereken konular:</p>
            <p className="mt-1">{wrongTopics.join(" · ")}</p>
          </div>
        )}
        <button type="button" onClick={() => onNext(ok)} data-role="camp-quiz-done" className="mt-5 w-full rounded-2xl bg-emerald-600 px-5 py-3.5 text-base font-black text-white">
          {ok ? (door.final ? "Raporumu gör" : "Kapılara dön") : "Görevlere dön"}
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
      <p className="mt-4 text-xs font-black uppercase tracking-wide text-slate-400">{q.topic}</p>
      <p className="mt-1 text-lg font-black text-slate-900">{q.q}</p>
      {q.sub && <p className="mt-1 text-sm text-slate-500">{q.sub}</p>}
      <div className="mt-4 grid gap-2">
        {q.options.map((o, k) => {
          const show = picked !== null;
          const cls = show ? (k === q.answer ? "border-emerald-500 bg-emerald-50" : k === picked ? "border-red-400 bg-red-50" : "border-slate-200 opacity-60") : "border-slate-200 hover:border-emerald-300";
          return (
            <button key={k} type="button" disabled={show} onClick={() => setPicked(k)} data-role="camp-quiz-option" className={`rounded-2xl border-2 px-4 py-3 text-left text-[15px] font-bold text-slate-800 ${cls}`}>
              {o}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={`mt-4 rounded-2xl p-3 text-sm ${picked === q.answer ? "bg-emerald-50 text-emerald-900" : "bg-red-50 text-red-900"}`} aria-live="polite">
          <p className="font-black">{picked === q.answer ? "✓ Doğru!" : `✗ Yanlış · Doğrusu: ${q.options[q.answer]}`}</p>
          {q.explain && <p className="mt-0.5">{q.explain}</p>}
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
