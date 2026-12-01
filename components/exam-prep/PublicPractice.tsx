"use client";

// Herkese açık /sinav-hazirlik/[seviye]/[sinav]/[bolum] sayfasındaki deneme alanı.
// Bölümün 1. alıştırması görünür; yalnızca ilk 2 görev çözülür (anında Türkçe açıklama).
// Diğer görevlere tıklamak veya "Devamını çöz" ücretsiz kayıt davetini açar.

import { useEffect, useRef, useState } from "react";
import { PracticeShell, TipsBox } from "./ExamPrepTab";
import { EXAMS_BY_LEVEL, type Level } from "./exams-config";

type Props = { level: Level; examKey: string; teilIndex: number };

export default function PublicPractice({ level, examKey, teilIndex }: Props) {
  const exam = EXAMS_BY_LEVEL[level].find((e) => e.key === examKey)!;
  const teil = exam.teile[teilIndex];
  const total = teil.sets.length;
  const [loggedIn, setLoggedIn] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const gateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      setLoggedIn(!!window.localStorage.getItem("mock_logged_user"));
    } catch {
      /* depolama yoksa misafir say */
    }
  }, []);

  const registerHref = `/register?level=${level}&package=starter&free=true`;

  const openGate = () => {
    setGateOpen(true);
    setTimeout(() => gateRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  };

  const Gate = ({ compact = false }: { compact?: boolean }) => (
    <div className={`rounded-3xl border-2 border-blue-300 bg-gradient-to-br from-blue-50 to-indigo-50 ${compact ? "mt-4 p-4" : "p-6"} shadow-sm`}>
      <p className="text-xs font-black uppercase tracking-widest text-blue-700">🎁 Ücretsiz üyelikle devam et</p>
      <h3 className="mt-1 text-lg font-black text-slate-900">
        {loggedIn ? `${exam.name} ${level} alıştırmalarının tamamı panelinde` : `Bu bölümde ${total} alıştırma var: hepsini dijital olarak çöz`}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-700">
        {loggedIn
          ? "Öğrenci panelinde Sınav Hazırlık menüsünden bütün bölümleri ve alıştırmaları çözebilir, ilerlemeni takip edebilirsin."
          : `Ücretsiz ${level} Başlangıç üyeliğiyle telc, Goethe ve ÖSD formatındaki bütün ${level} alıştırmalarını anında puan ve Türkçe açıklamalarla çöz; ${level} video dersleri ve çalışma sayfaları da panelinde. Kredi kartı gerekmez.`}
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
          </>
        )}
      </div>
    </div>
  );

  return (
    <div>
      <PracticeShell
        exam={exam}
        teil={teil}
        setIndex={0}
        onBack={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        backLabel="↑ Yukarı"
        onNext={openGate}
        onScore={() => {}}
        afterCheck={<Gate compact />}
        onLocked={openGate}
        freeCount={2}
      />
      <div ref={gateRef} className="mt-6">
        {gateOpen && <Gate />}
      </div>
      <div className="mt-8">
        <TipsBox teil={teil} />
      </div>
    </div>
  );
}
