"use client";

// Herkese açık /sinav-hazirlik/[seviye]/[sinav]/[bolum] sayfasındaki alıştırma alanı.
// Kayıtsız ziyaretçi yalnızca sınavın 1. bölümünün (Teil 1 / Aufgabe 1) 1. alıştırmasını çözer.
// Diğer bölümlerin soruları görünür (Google için), işaretlemek ücretsiz kayıt davetini açar.

import { useEffect, useRef, useState } from "react";
import { PracticeShell, TipsBox } from "./ExamPrepTab";
import { EXAMS_BY_LEVEL, teilSlug, type Level } from "./exams-config";

type Props = { level: Level; examKey: string; teilIndex: number };

export default function PublicPractice({ level, examKey, teilIndex }: Props) {
  const exam = EXAMS_BY_LEVEL[level].find((e) => e.key === examKey)!;
  const teil = exam.teile[teilIndex];
  const nextTeil = exam.teile[teilIndex + 1];
  const firstTeil = exam.teile[0];
  const [loggedIn, setLoggedIn] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const gateRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      setLoggedIn(!!window.localStorage.getItem("mock_logged_user"));
    } catch {
      /* depolama yoksa misafir say */
    }
  }, []);

  // Herkese açık sayfada yalnızca 1. bölümün 1. alıştırması çözülür (üye olsun olmasın; tamamı panelde).
  const free = teilIndex === 0;
  const examBase = `/sinav-hazirlik/${level.toLowerCase()}/${exam.key}`;
  const registerHref = `/register?level=${level}&package=starter&free=true`;

  const openGate = () => {
    setGateOpen(true);
    setTimeout(() => gateRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  };

  const Gate = ({ compact = false }: { compact?: boolean }) => (
    <div className={`rounded-3xl border-2 border-blue-300 bg-gradient-to-br from-blue-50 to-indigo-50 ${compact ? "mt-4 p-4" : "p-6"} shadow-sm`}>
      <p className="text-xs font-black uppercase tracking-widest text-blue-700">🎁 Ücretsiz üyelikle devam et</p>
      <h3 className="mt-1 text-lg font-black text-slate-900">
        {loggedIn
          ? `${exam.name} ${level} alıştırmalarının tamamı panelinde`
          : teilIndex === 0 && nextTeil
          ? `Sırada ${nextTeil.title} var: devam etmek için ücretsiz üye ol`
          : `${teil.title} üyelere açık`}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-700">
        {loggedIn
          ? "Öğrenci panelinde Sınav Hazırlık menüsünden bütün alıştırmaları çözebilir, ilerlemeni takip edebilirsin."
          : `Ücretsiz ${level} Başlangıç üyeliğiyle telc, Goethe ve ÖSD formatındaki bütün ${level} bölümlerini ve alıştırmalarını çöz; video dersler, çalışma sayfaları ve Kelime Arenası da hediye. Kredi kartı gerekmez.`}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {loggedIn ? (
          <a href="/dashboard" className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow hover:bg-blue-700">
            Panelde devam et →
          </a>
        ) : (
          <>
            <a href={registerHref} className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow hover:bg-blue-700">
              Ücretsiz Kayıt Ol ({level})
            </a>
            <a href="/login" className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-black text-slate-700 hover:bg-slate-50">
              Giriş Yap
            </a>
            {teilIndex > 0 && (
              <a href={`${examBase}/${teilSlug(firstTeil)}`} className="rounded-2xl border border-emerald-300 bg-emerald-50 px-5 py-3 text-sm font-black text-emerald-700 hover:bg-emerald-100">
                ▶ Önce {firstTeil.title} ücretsiz dene
              </a>
            )}
          </>
        )}
      </div>
    </div>
  );

  return (
    <div>
      {!free && (
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-slate-700">
          <p>
            🔒 <b>Bu bölüm üyelere açık.</b> Soruları inceleyebilirsin; çözmek için ücretsiz üye ol.
          </p>
          <a href={`${examBase}/${teilSlug(firstTeil)}`} className="shrink-0 rounded-full bg-emerald-600 px-4 py-2 text-xs font-black text-white hover:bg-emerald-700">
            ▶ {firstTeil.title} ücretsiz
          </a>
        </div>
      )}

      <PracticeShell
        exam={exam}
        teil={teil}
        setIndex={0}
        onBack={() => listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
        backLabel="↓ Strateji ipuçları"
        nextLabel={nextTeil ? `${nextTeil.title} →` : "Sonraki Alıştırma →"}
        onNext={openGate}
        onScore={() => {}}
        afterCheck={<Gate compact />}
        onLocked={free ? undefined : openGate}
      />

      <div ref={gateRef} className="mt-6">
        {gateOpen && <Gate />}
      </div>

      <div ref={listRef} className="mt-8">
        <TipsBox teil={teil} />
      </div>
    </div>
  );
}
