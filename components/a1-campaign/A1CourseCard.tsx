"use client";

// Öğrenci paneli: A1 Canlı Online Kurs kartı.
// Aylık planda sonraki ödeme hatırlatması + tek tuşla ödeme.

import { useState } from "react";
import PaytrCheckoutModal from "@/components/PaytrCheckoutModal";
import { A1_COURSE, A1_MONTHLY_SLUG, formatTL } from "@/lib/billing/a1-live-campaign";

export type A1StatusData = {
  plan: "monthly" | "pesin" | null;
  startedAt: string | null;
  paidMonths: number;
  freeMonths: number;
  coveredMonths: number;
  coveredUntil: string | null;
  accessEnd: string | null;
  complete: boolean;
  nextDueAt: string | null;
  inviteLink: string;
  freeMonthsEarned: number;
  earned?: number;
  pending?: number;
  friends: { alias: string; joinedAt: string; state: string; countsAt?: string }[];
};

const DAY = 86_400_000;
const trDate = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : "";

export default function A1CourseCard({ status, username }: { status: A1StatusData; username: string }) {
  const [paySlug, setPaySlug] = useState<string | null>(null);
  if (!status?.plan) return null;

  const now = Date.now();
  const monthly = status.plan === "monthly";
  const due = status.nextDueAt ? new Date(status.nextDueAt).getTime() : null;
  const accessEnd = status.accessEnd ? new Date(status.accessEnd).getTime() : null;
  const daysToDue = due ? Math.ceil((due - now) / DAY) : null;
  const inGrace = monthly && !status.complete && due !== null && now >= due && accessEnd !== null && now < accessEnd;
  const stopped = monthly && !status.complete && accessEnd !== null && now >= accessEnd;
  const remind = monthly && !status.complete && daysToDue !== null && daysToDue <= A1_COURSE.remindDays;
  const nextMonthNo = status.coveredMonths + 1;
  // Şu an kursun kaçıncı ayı (ödenmiş/bedava aylar içinde)
  const elapsed = status.startedAt ? Math.floor((now - new Date(status.startedAt).getTime()) / (30.44 * DAY)) + 1 : 1;
  const currentMonth = Math.max(1, Math.min(status.coveredMonths, elapsed));

  const target = A1_COURSE.months;

  return (
    <section data-role="a1-course-card" className="mb-5 overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-lg">
      {/* Ödeme durumu */}
      <div
        className={`p-4 sm:p-6 ${
          stopped ? "bg-red-50" : inGrace || remind ? "bg-amber-50" : "bg-gradient-to-r from-blue-50 to-indigo-50"
        }`}
      >
        <p className="text-xs font-black uppercase tracking-wide text-orange-600">A1 Canlı Online Kurs</p>
        {monthly ? (
          <>
            <h2 className="mt-1 text-lg font-black text-slate-900 sm:text-xl">
              {status.complete
                ? "Kursunun ödemesi tamam 🎉"
                : stopped
                ? "Kurs erişimin durdu"
                : inGrace
                ? `${nextMonthNo}. ay ödemen bekleniyor`
                : `Kursun ${currentMonth}. ayındasın`}
            </h2>
            <div className="mt-3 flex gap-1.5" aria-label={`${status.coveredMonths} / ${target} ay`}>
              {Array.from({ length: target }).map((_, i) => {
                const paid = i < status.paidMonths;
                const free = !paid && i < status.coveredMonths;
                return (
                  <span
                    key={i}
                    className={`flex h-8 flex-1 items-center justify-center rounded-lg text-[11px] font-black ${
                      paid ? "bg-blue-600 text-white" : free ? "bg-emerald-500 text-white" : "bg-white text-slate-400 ring-1 ring-slate-200"
                    }`}
                  >
                    {i + 1}. ay{free ? " 🎁" : ""}
                  </span>
                );
              })}
            </div>
            {!status.complete && (
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-6 text-slate-700">
                  {stopped ? (
                    <>Ödemeni yaptığında kursun kaldığın yerden devam eder.</>
                  ) : inGrace ? (
                    <>
                      Ek süren <b>{trDate(status.accessEnd)}</b> tarihinde bitiyor. Devam etmek istiyorsan ödemeni yap.
                    </>
                  ) : (
                    <>
                      {nextMonthNo}. ay ödemesi: <b>{trDate(status.nextDueAt)}</b>
                      {daysToDue !== null && daysToDue >= 0 ? ` (${daysToDue} gün sonra)` : ""}.
                      {remind ? " Kursa devam etmek istiyor musun?" : ""}
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setPaySlug(A1_MONTHLY_SLUG)}
                  className={`shrink-0 rounded-2xl px-5 py-3 text-sm font-black ${
                    stopped || inGrace || remind
                      ? "bg-orange-500 text-white hover:bg-orange-600"
                      : "border border-blue-200 bg-white text-blue-700 hover:bg-blue-50"
                  }`}
                >
                  {stopped || inGrace
                    ? `💳 ${nextMonthNo}. ayı öde ve devam et (${formatTL(A1_COURSE.monthly)})`
                    : remind
                    ? `💳 Evet, ${nextMonthNo}. ayı öde (${formatTL(A1_COURSE.monthly)})`
                    : `Şimdiden öde (${formatTL(A1_COURSE.monthly)})`}
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <h2 className="mt-1 text-lg font-black text-slate-900 sm:text-xl">Kursun {A1_COURSE.months} ay boyunca açık ✅</h2>
            <p className="mt-1 text-sm text-slate-700">Erişim bitişi: {trDate(status.accessEnd)}</p>
          </>
        )}
      </div>

      {/* Davet programı kapandı; daha önce hak edilen kazanç görünür kalır */}
      {((status.earned || 0) > 0 || (status.pending || 0) > 0) && (
        <p className="border-t border-blue-100 p-4 text-sm text-slate-600 sm:px-6">
          Davet kazancın: <b>{formatTL((status.earned || 0) + (status.pending || 0))}</b>.{" "}
          <a href="/ao-partner" className="font-black text-blue-700 underline">
            Kazancını gör →
          </a>
        </p>
      )}

      <PaytrCheckoutModal
        open={!!paySlug}
        slug={paySlug}
        username={username}
        onClose={() => setPaySlug(null)}
        onSuccess={() => {
          setPaySlug(null);
          window.location.reload();
        }}
      />
    </section>
  );
}
