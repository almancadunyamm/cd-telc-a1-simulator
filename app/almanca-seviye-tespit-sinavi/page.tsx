"use client";

import { useState } from "react";
import Footer from "../components/Footer";
import { MASKOT } from "@/lib/maskot";
import { supabase } from "@/lib/supabase";
import { LIVE_ACADEMY_VISIBLE } from "@/lib/site-flags";
import { scoreLevelTest, type ScoredAnswer, type CefrLevel } from "@/lib/level-test/scoring";

type Question = {
  id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: "a" | "b" | "c" | "d";
  cefr_level: CefrLevel;
  weight: number;
  passage_id: string | null;
  passage_text?: string | null;
  passage_title?: string | null;
};

type Stage = "intro" | "quiz" | "lead" | "result";

const WHATSAPP_NUMBER = "905013434419";

const LEVEL_TARGETS: Record<CefrLevel, number> = {
  A1: 8,
  A2: 10,
  B1: 12,
  B2: 10,
};

const LEVEL_ORDER: CefrLevel[] = ["A1", "A2", "B1", "B2"];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function LevelTestPage() {
  const [stage, setStage] = useState<Stage>("intro");
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, "a" | "b" | "c" | "d">>({});
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [startTime, setStartTime] = useState<number>(0);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [wantsContact, setWantsContact] = useState(false);
  const [leadSaved, setLeadSaved] = useState(false);

  const [scoring, setScoring] = useState<ReturnType<typeof scoreLevelTest> | null>(null);

  async function startTest() {
    setLoading(true);

    const { data, error } = await supabase
      .from("level_test_questions")
      .select(
        "id, question_text, option_a, option_b, option_c, option_d, correct_answer, cefr_level, weight, passage_id, level_test_passages(title, passage_text)"
      )
      .eq("is_active", true);

    if (error || !data || data.length === 0) {
      alert("Sınav soruları yüklenemedi. Lütfen daha sonra tekrar deneyin.");
      setLoading(false);
      return;
    }

    const normalized: Question[] = (data as any[]).map((q) => ({
      ...q,
      passage_title: q.level_test_passages?.title ?? null,
      passage_text: q.level_test_passages?.passage_text ?? null,
    }));

    let selected: Question[] = [];
    for (const level of LEVEL_ORDER) {
      const pool = shuffle(normalized.filter((q) => q.cefr_level === level));
      const target = LEVEL_TARGETS[level];
      selected = selected.concat(pool.slice(0, target));
    }

    if (selected.length === 0) {
      alert("Sınav soruları yüklenemedi. Lütfen daha sonra tekrar deneyin.");
      setLoading(false);
      return;
    }

    const { data: attempt, error: attemptError } = await supabase
      .from("level_test_attempts")
      .insert({
        status: "in_progress",
        question_ids: selected.map((q) => q.id),
      })
      .select("id")
      .single();

    if (attemptError || !attempt) {
      console.error("Deneme kaydı oluşturulamadı:", attemptError);
    } else {
      setAttemptId(attempt.id);
    }

    setQuestions(selected);
    setCurrentIndex(0);
    setAnswers({});
    setStartTime(Date.now());
    setStage("quiz");
    setLoading(false);
  }

  function selectAnswer(option: "a" | "b" | "c" | "d") {
    const q = questions[currentIndex];
    setAnswers((prev) => ({ ...prev, [q.id]: option }));
  }

  async function goNext() {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      await finishQuiz();
    }
  }

  function goPrev() {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  }

  async function finishQuiz() {
    setLoading(true);

    const scoredAnswers: ScoredAnswer[] = questions.map((q) => {
      const selected = answers[q.id];
      return {
        cefr_level: q.cefr_level,
        is_correct: selected === q.correct_answer,
        weight: q.weight,
      };
    });

    const result = scoreLevelTest(scoredAnswers);
    setScoring(result);

    const durationSeconds = Math.round((Date.now() - startTime) / 1000);

    if (attemptId) {
      const answerRows = questions.map((q) => ({
        attempt_id: attemptId,
        question_id: q.id,
        selected_answer: answers[q.id] || null,
        is_correct: answers[q.id] === q.correct_answer,
      }));

      await supabase.from("level_test_answers").insert(answerRows);

      await supabase
        .from("level_test_attempts")
        .update({
          status: "completed",
          result_level: result.resultLevel,
          result_sublevel: result.resultSublevel,
          a1_percent: result.percentages.A1,
          a2_percent: result.percentages.A2,
          b1_percent: result.percentages.B1,
          b2_percent: result.percentages.B2,
          total_weighted_score: result.totalWeightedScore,
          duration_seconds: durationSeconds,
          completed_at: new Date().toISOString(),
        })
        .eq("id", attemptId);
    }

    setLoading(false);
    setStage("lead");
  }

  async function saveLead() {
    if (!attemptId) {
      setStage("result");
      return;
    }

    if (name.trim() || phone.trim() || email.trim()) {
      await supabase
        .from("level_test_attempts")
        .update({
          name: name.trim() || null,
          phone: phone.trim() || null,
          email: email.trim() || null,
          wants_contact: wantsContact,
        })
        .eq("id", attemptId);
      setLeadSaved(true);
    }

    setStage("result");
  }

  function skipLead() {
    setStage("result");
  }

  async function handleCourseClick() {
    if (attemptId) {
      await supabase
        .from("level_test_attempts")
        .update({ clicked_course_button: true })
        .eq("id", attemptId);
    }

    const level = scoring?.resultLevel || "A1";
    const targetLevel = level === "B2" ? "B1" : level;

    window.location.href = LIVE_ACADEMY_VISIBLE
      ? `/academy-live?level=${targetLevel}#kayit`
      : `/register?level=${targetLevel}&package=starter&free=true`;
  }

  async function handleWhatsappClick() {
    if (attemptId) {
      await supabase
        .from("level_test_attempts")
        .update({ clicked_whatsapp_button: true })
        .eq("id", attemptId);
    }

    const level = scoring?.resultSublevel || "";
    const text = encodeURIComponent(
      `Merhaba, Almanca seviye tespit sınavını tamamladım. Sonucum: ${level}. Kurslar hakkında bilgi almak istiyorum.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  }

  // ─────────────────────────────────────────────────────────
  // INTRO
  // ─────────────────────────────────────────────────────────
  if (stage === "intro") {
    return (
      <Shell>
        <section className="mx-auto max-w-3xl px-4 pt-10 sm:pt-14">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#224DE2]">Ücretsiz · Üyelik gerektirmez</p>
            <h1 className="mt-3 text-[2rem] font-black leading-tight sm:text-5xl">Almanca seviyeni öğren</h1>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base">
              A1–B2 arasında seviyeni ölçen ücretsiz sınav. Sorular ilerledikçe zorlaşır; sonunda mevcut
              seviyeni ve sana önerilen eğitim seviyesini görürsün.
            </p>
          </div>

          <div className="mt-8 rounded-[1.75rem] border border-[#DCE4F5] bg-white p-5 shadow-[0_20px_60px_-35px_rgba(18,29,52,0.35)] sm:p-7">
            <FinoSays size="lg" mood="wave">
              <span className="font-black text-[#224DE2]">Hallo, ben {MASKOT.name}!</span> Sınav boyunca yanındayım.
              Emin olmadığın soruda en yakın cevabı işaretle, acele etme.
            </FinoSays>

            <div className="mt-6 grid grid-cols-2 gap-2.5 text-sm font-bold sm:grid-cols-4">
              {[
                ["📝", "40 soru"],
                ["⏱️", "15–20 dakika"],
                ["🎯", "A1 – B2"],
                ["🆓", "Ücretsiz"],
              ].map(([ic, t]) => (
                <div key={t} className="flex items-center gap-2 rounded-2xl border border-[#E3E9F5] bg-[#F5F8FD] px-3.5 py-3">
                  <span aria-hidden>{ic}</span>
                  {t}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={startTest}
              disabled={loading}
              data-role="start-level-test"
              className="mt-6 w-full rounded-2xl bg-[#224DE2] px-6 py-4 text-base font-black text-white shadow-[0_14px_30px_-14px_rgba(34,77,226,0.8)] transition hover:bg-[#1B3FBD] disabled:opacity-60"
            >
              {loading ? "Yükleniyor..." : "Sınava başla"}
            </button>
          </div>

          <p className="mx-auto mt-5 max-w-md text-center text-xs leading-5 text-slate-400">
            Bu sınav resmî Goethe, TELC veya ÖSD sınavı değildir. Sonuçlar mevcut Almanca seviyeni tahmini olarak
            belirlemek amacıyla hazırlanmıştır.
          </p>
        </section>

        <SeoSection />
      </Shell>
    );
  }

  // ─────────────────────────────────────────────────────────
  // QUIZ
  // ─────────────────────────────────────────────────────────
  if (stage === "quiz") {
    const q = questions[currentIndex];
    const selected = answers[q.id];
    const progress = Math.round(((currentIndex + 1) / questions.length) * 100);
    const remaining = questions.length - currentIndex - 1;

    const options: Array<{ key: "a" | "b" | "c" | "d"; text: string }> = [
      { key: "a", text: q.option_a },
      { key: "b", text: q.option_b },
      { key: "c", text: q.option_c },
      { key: "d", text: q.option_d },
    ];

    let tip: React.ReactNode;
    if (currentIndex === 0) tip = <><b className="text-[#224DE2]">Viel Erfolg!</b> İlk sorular kolay, ısınma turu.</>;
    else if (q.passage_text) tip = <>Önce metni dikkatlice oku, sonra soruya geç. 📖</>;
    else if (remaining === 0) tip = <><b className="text-[#224DE2]">Son soru!</b> Bitirince sonucunu hemen göstereceğim.</>;
    else if (remaining <= 4) tip = <><b className="text-[#224DE2]">Fast fertig!</b> Sadece {remaining + 1} soru kaldı.</>;
    else if (progress >= 50 && progress < 60) tip = <><b className="text-[#224DE2]">Super!</b> Yarıyı geçtin, böyle devam.</>;
    else if (selected) tip = <>Tamam, cevabını aldım. Hazırsan ileri. 👍</>;
    else tip = <>Sorular zorlaşıyor; bilmediğin yerde tahminini işaretlemen yeterli.</>;

    return (
      <Shell>
        <section className="mx-auto max-w-2xl px-4 pt-8">
          <div className="flex items-center justify-between text-sm font-bold text-slate-500">
            <span>Soru {currentIndex + 1} / {questions.length}</span>
            <span>%{progress}</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#E3E9F5]">
            <div className="h-full rounded-full bg-[#224DE2] transition-all" style={{ width: `${progress}%` }} />
          </div>

          <div className="mt-5">
            <FinoSays size="sm" key={`tip-${currentIndex}-${selected ? 1 : 0}`}>{tip}</FinoSays>
          </div>

          {q.passage_text && (
            <div className="mt-4 rounded-[1.5rem] border border-[#DCE4F5] bg-[#EAF0FE] p-5 sm:p-6">
              {q.passage_title && (
                <p className="mb-2 text-xs font-black uppercase tracking-widest text-[#224DE2]">{q.passage_title}</p>
              )}
              <p className="whitespace-pre-line text-sm leading-7 text-slate-700">{q.passage_text}</p>
            </div>
          )}

          <div className="mt-4 rounded-[1.75rem] border border-[#DCE4F5] bg-white p-5 shadow-[0_20px_60px_-35px_rgba(18,29,52,0.35)] sm:p-7">
            <h2 className="text-lg font-black leading-relaxed sm:text-xl">{q.question_text}</h2>

            <div className="mt-5 grid gap-2.5">
              {options.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => selectAnswer(opt.key)}
                  className={`flex items-start gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-[15px] font-bold transition ${
                    selected === opt.key
                      ? "border-[#224DE2] bg-[#EAF0FE] text-[#1B3FBD]"
                      : "border-[#E3E9F5] bg-white text-slate-700 hover:border-[#B9C9F5] hover:bg-[#F5F8FD]"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black uppercase ${
                      selected === opt.key ? "bg-[#224DE2] text-white" : "bg-[#F5F8FD] text-slate-500"
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="pt-0.5">{opt.text}</span>
                </button>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentIndex === 0}
                className="rounded-2xl border border-[#DCE4F5] px-5 py-3 text-sm font-black text-slate-600 hover:bg-[#F5F8FD] disabled:opacity-40"
              >
                ← Geri
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!selected || loading}
                className="rounded-2xl bg-[#224DE2] px-7 py-3 text-sm font-black text-white hover:bg-[#1B3FBD] disabled:opacity-40"
              >
                {loading ? "Hesaplanıyor..." : currentIndex + 1 === questions.length ? "Sınavı bitir" : "İleri →"}
              </button>
            </div>
          </div>
        </section>
      </Shell>
    );
  }

  // ─────────────────────────────────────────────────────────
  // LEAD CAPTURE
  // ─────────────────────────────────────────────────────────
  if (stage === "lead") {
    const input =
      "w-full rounded-2xl border border-[#DCE4F5] bg-[#F5F8FD] px-4 py-3 text-[15px] outline-none focus:border-[#224DE2] focus:bg-white";
    return (
      <Shell>
        <section className="mx-auto max-w-md px-4 pt-10">
          <FinoSays size="md" mood="wave">
            <b className="text-[#224DE2]">Geschafft!</b> Sınavı bitirdin. Sonucunu göstermeden önce bir şey sorayım.
          </FinoSays>

          <div className="mt-5 rounded-[1.75rem] border border-[#DCE4F5] bg-white p-6 shadow-[0_20px_60px_-35px_rgba(18,29,52,0.35)] sm:p-7">
            <h2 className="text-xl font-black">Sonucunu kaydetmek ister misin?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Bu adım isteğe bağlı. Bilgilerini bırakırsan eğitim danışmanımız seninle iletişime geçebilir.
            </p>

            <div className="mt-5 space-y-3">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ad Soyad" className={input} />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Telefon" className={input} />
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-posta" type="email" className={input} />
              <label className="flex items-start gap-2 pt-1 text-xs leading-5 text-slate-500">
                <input type="checkbox" checked={wantsContact} onChange={(e) => setWantsContact(e.target.checked)} className="mt-0.5" />
                Eğitim danışmanımızın benimle iletişime geçmesini istiyorum. Bilgilerimin bu amaçla işlenmesini kabul
                ediyorum.
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                onClick={saveLead}
                className="w-full rounded-2xl bg-[#224DE2] px-5 py-4 text-sm font-black text-white hover:bg-[#1B3FBD]"
              >
                Kaydet ve sonucu gör
              </button>
              <button
                type="button"
                onClick={skipLead}
                className="w-full rounded-2xl border border-[#DCE4F5] px-5 py-4 text-sm font-black text-slate-600 hover:bg-[#F5F8FD]"
              >
                Geç, sadece sonucu göster
              </button>
            </div>
          </div>
        </section>
      </Shell>
    );
  }

  // ─────────────────────────────────────────────────────────
  // RESULT
  // ─────────────────────────────────────────────────────────
  if (stage === "result" && scoring) {
    const pct = scoring.percentages;

    return (
      <Shell>
        <section className="mx-auto max-w-2xl px-4 pt-10">
          <FinoSays size="md" mood="wave">
            <b className="text-[#224DE2]">Glückwunsch!</b> Seviyen belli oldu:{" "}
            <b>{scoring.resultSublevel}</b>.{" "}
            {scoring.resultLevel === "B2"
              ? "Çok iyi bir seviyedesin!"
              : `${scoring.resultLevel} ile ücretsiz başlayıp seninle birlikte ilerleyebiliriz.`}
          </FinoSays>

          <div className="mt-5 rounded-[1.75rem] border border-[#DCE4F5] bg-white p-6 text-center shadow-[0_20px_60px_-35px_rgba(18,29,52,0.35)] sm:p-8">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#224DE2]">Seviye tespit sonucun</p>
            <h2 className="mt-3 text-6xl font-black text-[#224DE2]">{scoring.resultSublevel}</h2>
            <p className="mt-2 text-sm font-bold text-slate-500">Tahmini mevcut seviyen: {scoring.resultLevel}</p>

            <div className="mx-auto mt-7 grid max-w-sm gap-3 text-left">
              {(["A1", "A2", "B1", "B2"] as CefrLevel[]).map((lvl) => {
                const val = pct[lvl];
                if (val === null) return null;
                return (
                  <div key={lvl}>
                    <div className="flex justify-between text-xs font-bold text-slate-600">
                      <span>{lvl} yeterliliği</span>
                      <span>%{val}</span>
                    </div>
                    <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-[#E3E9F5]">
                      <div className="h-full rounded-full bg-[#224DE2]" style={{ width: `${val}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mx-auto mt-7 max-w-lg text-sm leading-6 text-slate-600">{scoring.explanation}</p>

            {leadSaved && (
              <p className="mt-4 text-xs font-bold text-emerald-600">✓ Bilgilerin kaydedildi, danışmanımız seninle iletişime geçecek.</p>
            )}

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              {scoring.resultLevel !== "B2" && (
                <button
                  type="button"
                  onClick={handleCourseClick}
                  className="rounded-2xl bg-[#224DE2] px-7 py-4 text-sm font-black text-white shadow-[0_14px_30px_-14px_rgba(34,77,226,0.8)] hover:bg-[#1B3FBD]"
                >
                  {LIVE_ACADEMY_VISIBLE ? `${scoring.resultLevel} kursunu incele` : `${scoring.resultLevel} ile ücretsiz başla`}
                </button>
              )}
              <button
                type="button"
                onClick={handleWhatsappClick}
                className="rounded-2xl border border-[#DCE4F5] bg-white px-7 py-4 text-sm font-black hover:bg-[#F5F8FD]"
              >
                💬 WhatsApp'tan bilgi al
              </button>
            </div>
          </div>
        </section>

        <SeoSection />
      </Shell>
    );
  }

  return null;
}

// Ana sayfayla aynı çerçeve: beyaz üst bar (logo · Kayıt ol · Giriş yap), açık mavi zemin, alt menü
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F5F8FD] text-[#121D34]">
      <header className="border-b border-[#E3E9F5] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4">
          <a href="/" className="shrink-0" aria-label="Almanca Okulum ana sayfa">
            <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-9 w-auto object-contain max-[380px]:h-8 sm:h-11" />
          </a>
          <nav aria-label="Ana menü" className="flex items-center gap-1 sm:gap-3">
            <a href="/register" className="whitespace-nowrap rounded-xl px-3 py-2 text-[15px] font-bold hover:bg-[#F5F8FD] max-[380px]:px-2 max-[380px]:text-sm sm:px-4">
              Kayıt ol
            </a>
            <a
              href="/login"
              className="whitespace-nowrap rounded-xl border border-[#DCE4F5] px-3.5 py-2 text-[15px] font-bold text-[#224DE2] hover:border-[#224DE2] max-[380px]:px-2.5 max-[380px]:text-sm sm:px-5"
            >
              Giriş yap
            </a>
          </nav>
        </div>
      </header>
      <div className="pb-16">{children}</div>
      <Footer />
    </main>
  );
}

// Fino + konuşma balonu
function FinoSays({
  children,
  size = "md",
  mood,
}: {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  mood?: "wave";
}) {
  const img = size === "lg" ? "h-20 sm:h-24" : size === "md" ? "h-16 sm:h-20" : "h-12 sm:h-14";
  return (
    <div className="flex items-end gap-2.5 sm:gap-3" data-role="fino-says">
      <style>{`
        @keyframes lt-fino-wave { 0%{transform:rotate(0)} 30%{transform:rotate(-7deg) translateY(-3px)} 60%{transform:rotate(4deg) translateY(-1px)} 100%{transform:rotate(0)} }
        @keyframes lt-fino-pop { 0%{transform:scale(.85);opacity:0} 100%{transform:scale(1);opacity:1} }
        .lt-fino-wave { animation: lt-fino-wave 1.4s ease-in-out .2s 1 both; transform-origin: 50% 90%; }
        .lt-bubble { animation: lt-fino-pop .25s ease-out both; transform-origin: 0 100%; }
        @media (prefers-reduced-motion: reduce) { .lt-fino-wave, .lt-bubble { animation: none; } }
      `}</style>
      <img
        src={MASKOT.foxImage}
        alt={MASKOT.foxAlt}
        draggable={false}
        className={`${img} w-auto shrink-0 select-none ${mood === "wave" ? "lt-fino-wave" : ""}`}
      />
      <div className="lt-bubble relative mb-1.5 min-w-0 flex-1 rounded-3xl border border-[#DCE4F5] bg-white px-4 py-3 shadow-[0_12px_30px_-20px_rgba(18,29,52,0.4)]">
        <span aria-hidden className="absolute -left-2 bottom-4 h-4 w-4 rotate-45 border-b border-l border-[#DCE4F5] bg-white" />
        <p className={`${size === "sm" ? "text-sm" : "text-[15px] sm:text-base"} font-semibold leading-snug text-slate-700`} aria-live="polite">
          {children}
        </p>
      </div>
    </div>
  );
}

function SeoSection() {
  return (
    <div className="mx-auto mt-16 max-w-3xl px-6 text-left">
      <h2 className="text-2xl font-black text-slate-900">Almanca seviyeleri nelerdir?</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600">
        Almanca dil seviyeleri Avrupa Ortak Diller Çerçevesi'ne (CEFR) göre A1, A2, B1,
        B2, C1 ve C2 olarak sınıflandırılır. A1 ve A2 temel seviyeleri, B1 ve B2 orta
        seviyeleri, C1 ve C2 ise ileri seviyeleri ifade eder.
      </p>

      <h3 className="mt-6 text-lg font-black text-slate-900">A1 ile A2 arasındaki fark nedir?</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        A1 seviyesinde temel selamlaşma, tanışma ve günlük ihtiyaçları ifade edebilecek
        düzeyde Almanca kullanılır. A2 seviyesinde ise günlük hayatta sık karşılaşılan
        konularda daha akıcı iletişim kurulabilir.
      </p>

      <h3 className="mt-6 text-lg font-black text-slate-900">B1 Almanca seviyesi ne anlama gelir?</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        B1 seviyesi, günlük yaşamda ve iş ortamında bağımsız iletişim kurabilme
        yeteneğini ifade eder. Bu seviyedeki kişiler karmaşık olmayan metinleri
        anlayabilir ve görüşlerini ifade edebilir.
      </p>

      <h3 className="mt-6 text-lg font-black text-slate-900">B2 Almanca seviyesi ne anlama gelir?</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        B2 seviyesi orta-ileri düzeyi ifade eder. Bu seviyedeki kişiler karmaşık
        metinleri anlayabilir, soyut konularda akıcı şekilde tartışabilir ve ileri
        düzey dil yapılarını kullanabilir.
      </p>
    </div>
  );
}