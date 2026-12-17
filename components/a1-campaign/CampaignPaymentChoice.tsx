"use client";

// A1 canlı kurs: kayıttan sonra ödeme planı seçimi. Ödeme yalnızca kredi kartıyla (PayTR).
//   • Aylık 2.000 TL: bu ay çekilir, 2. ay panelden hatırlatmayla ödenir.
//   • Peşin 3.500 TL: 2 ayın tamamı.
// Davetle gelen öğrencinin ilk ödemesinde 500 TL indirim (tutar sunucuda hesaplanır).

import { useEffect, useState } from "react";
import { A1_COURSE, A1_MONTHLY_SLUG, A1_PESIN_SLUG, formatTL } from "@/lib/billing/a1-live-campaign";

type Plan = "aylik" | "pesin";

type Props = {
  username: string;
  /** Kredi kartı ödeme penceresini açar */
  onCardPayment: (slug: string) => void;
};

export default function CampaignPaymentChoice({ username, onCardPayment }: Props) {
  const [plan, setPlan] = useState<Plan>("aylik");
  const [discount, setDiscount] = useState(false);

  useEffect(() => {
    if (!username) return;
    fetch(`/api/a1-kurs?u=${encodeURIComponent(username)}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setDiscount(d?.status === "success" && !!d.friendDiscount))
      .catch(() => {});
  }, [username]);

  const off = discount ? A1_COURSE.friendDiscount : 0;
  const firstMonth = A1_COURSE.monthly - off;
  const pesin = A1_COURSE.pesin - off;
  const pay = plan === "aylik" ? firstMonth : pesin;

  const selStyle = (on: boolean) =>
    on
      ? { borderColor: "#2563eb", backgroundColor: "#eff6ff", boxShadow: "0 0 0 3px #bfdbfe" }
      : { borderColor: "#e2e8f0", backgroundColor: "#ffffff" };
  const optionBase = "w-full rounded-2xl border-2 p-4 text-left transition focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200";

  return (
    <div className="text-left" data-role="a1-campaign-payment">
      <p className="text-center text-xs font-black uppercase tracking-wide text-orange-600">A1 Canlı Online Kurs</p>
      <h1 className="mt-1 text-center text-2xl font-black text-slate-900">Ödeme planını seç</h1>
      <p className="mt-2 text-center text-sm leading-6 text-slate-600">Hesabın oluşturuldu. Ödemen tamamlanınca kursun açılır.</p>

      {discount && (
        <p className="mt-4 rounded-2xl bg-emerald-50 p-3 text-center text-sm font-bold text-emerald-800" data-role="friend-discount">
          🎁 Arkadaşın seni davet etti: ilk ödemende {formatTL(A1_COURSE.friendDiscount)} indirim!
        </p>
      )}

      <div className="mt-4 grid gap-3" role="radiogroup" aria-label="Ödeme planı">
        <button
          type="button"
          role="radio"
          aria-checked={plan === "aylik"}
          onClick={() => setPlan("aylik")}
          style={selStyle(plan === "aylik")}
          className={optionBase}
        >
          <span className="flex items-start justify-between gap-3">
            <span>
              <span className="block font-black text-slate-900">📅 Aylık ödeme</span>
              <span className="mt-1 block text-xs leading-5 text-slate-600">
                Bu ay için kartından {formatTL(firstMonth)} çekilir. 2. ayı panelinden, ay bitmeden ödersin.
              </span>
            </span>
            <span className="shrink-0 text-right">
              {off > 0 && <span className="block text-xs font-bold text-slate-400 line-through">{formatTL(A1_COURSE.monthly)}</span>}
              <span className="block text-lg font-black text-blue-700">{formatTL(firstMonth)}</span>
              <span className="block text-[11px] font-bold text-slate-500">{off > 0 ? "ilk ay" : "/ ay"}</span>
            </span>
          </span>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={plan === "pesin"}
          onClick={() => setPlan("pesin")}
          style={selStyle(plan === "pesin")}
          className={optionBase}
        >
          <span className="flex items-start justify-between gap-3">
            <span>
              <span className="block font-black text-slate-900">⭐ Peşin ödeme (2 ay)</span>
              <span className="mt-1 block text-xs leading-5 text-slate-600">
                Kursun tamamı ({A1_COURSE.totalLessons} ders). Aylık ödemeye göre {formatTL(A1_COURSE.total - A1_COURSE.pesin)} daha avantajlı. Taksit
                seçenekleri bankana göre değişir.
              </span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-xs font-bold text-slate-400 line-through">{formatTL(A1_COURSE.total)}</span>
              <span className="block text-lg font-black text-blue-700">{formatTL(pesin)}</span>
            </span>
          </span>
        </button>
      </div>

      <button
        type="button"
        data-role="a1-pay"
        onClick={() => onCardPayment(plan === "aylik" ? A1_MONTHLY_SLUG : A1_PESIN_SLUG)}
        className="mt-4 w-full rounded-2xl bg-blue-600 px-5 py-4 text-sm font-black text-white hover:bg-blue-700"
      >
        💳 Kredi kartıyla öde ({formatTL(pay)})
      </button>
      <p className="mt-2 text-center text-xs leading-5 text-slate-500">
        Ödeme PayTR güvenli ödeme sayfasında yapılır. Ödeme tamamlanınca kursun otomatik açılır.
      </p>
      <p className="mt-3 rounded-xl bg-orange-50 p-3 text-center text-xs leading-5 text-orange-900" data-role="invite-info">
        🎁 <b>Arkadaşını getir, kazan:</b> davet ettiğin her arkadaş için {formatTL(A1_COURSE.referralReward)} kazanırsın;
        arkadaşın da {formatTL(A1_COURSE.friendDiscount)} indirimle kaydolur. Davet linkin ödemeden sonra panelinde.
      </p>
    </div>
  );
}
