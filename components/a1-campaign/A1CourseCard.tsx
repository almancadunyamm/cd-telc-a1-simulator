"use client";

// Öğrenci paneli: A1 Canlı Online Kurs kartı.
// Aylık planda sonraki ödeme hatırlatması + tek tuşla ödeme; arkadaş daveti (her arkadaş 1.000 TL).

import { useState } from "react";
import PaytrCheckoutModal from "@/components/PaytrCheckoutModal";
import { A1_COURSE, A1_MONTHLY_SLUG, formatTL, inviteMessage } from "@/lib/billing/a1-live-campaign";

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

const FRIEND_STATE: Record<string, string> = {
  registered: "Kaydoldu, henüz ödeme yapmadı",
  started: "Kursa başladı",
  pending: "Sayılıyor",
  earned: `${formatTL(A1_COURSE.referralReward)} kazandın 🎉`,
  requested: `${formatTL(A1_COURSE.referralReward)} · ödeme talep edildi`,
  paid: `${formatTL(A1_COURSE.referralReward)} · ödendi ✓`,
  cancelled: "İptal edildi",
};

export default function A1CourseCard({ status, username }: { status: A1StatusData; username: string }) {
  const [paySlug, setPaySlug] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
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

  const counted = status.friends.filter((f) => ["pending", "earned", "requested", "paid"].includes(f.state)).length;
  const target = A1_COURSE.months;
  const goal = 4; // 4 arkadaş × 1.000 TL = kursun ücreti

  async function copy() {
    try {
      await navigator.clipboard.writeText(status.inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* yok say */
    }
  }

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

      {/* Arkadaş daveti */}
      <div className="border-t border-blue-100 p-4 sm:p-6" data-role="a1-invite">
        <h3 className="text-base font-black text-slate-900 sm:text-lg">Arkadaşını getir, kazan 🎁</h3>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Davet ettiğin her arkadaş için <b>{formatTL(A1_COURSE.referralReward)}</b> kazanırsın; arkadaşın da{" "}
          <b>{formatTL(A1_COURSE.friendDiscount)} indirimle</b> kaydolur. {goal} arkadaş = {formatTL(goal * A1_COURSE.referralReward)}:
          kursunun parası geri gelir.
        </p>

        <div className="mt-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>
              {counted} arkadaş · {formatTL(counted * A1_COURSE.referralReward)}
            </span>
            <span>{counted >= goal ? "Kursunun parası geri geldi! 🎉" : `${goal - counted} arkadaş daha`}</span>
          </div>
          <div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all"
              style={{ width: `${Math.min(100, (counted / goal) * 100)}%` }}
            />
          </div>
          {(status.earned || 0) > 0 && (
            <p className="mt-2 text-xs text-slate-600">
              Kesinleşen kazancın: <b>{formatTL(status.earned || 0)}</b>.{" "}
              <a href="/ao-partner" className="font-black text-blue-700 underline">
                Kazancını çek →
              </a>
            </p>
          )}
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(inviteMessage(status.inviteLink))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 text-sm font-black text-white hover:bg-[#1ebe5a]"
          >
            💬 WhatsApp&apos;tan davet et
          </a>
          <button
            type="button"
            onClick={copy}
            className="rounded-2xl border border-slate-300 px-4 py-3 text-sm font-black text-slate-700 hover:bg-slate-50"
          >
            {copied ? "Link kopyalandı ✓" : "🔗 Davet linkimi kopyala"}
          </button>
        </div>
        <p className="mt-2 break-all text-xs text-slate-400">{status.inviteLink}</p>

        {status.friends.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {status.friends.map((f, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm">
                <span className="font-bold text-slate-800">{f.alias}</span>
                <span className="text-xs text-slate-600">
                  {f.state === "pending" && f.countsAt ? `${trDate(f.countsAt)} tarihinde sayılacak` : FRIEND_STATE[f.state] || ""}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 text-[11px] leading-5 text-slate-400">
          Arkadaşının ilk kurs ödemesinden 7 gün (iade süresi) sonra kesinleşir; kazancını IBAN&apos;ına çekebilirsin.
        </p>
      </div>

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
