"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import "@fontsource/nunito/800.css";
import { REFERRAL_OPEN } from "@/lib/site-flags";
import { AO_PARTNER_PUBLIC } from "@/lib/ao-partner/config";
import {
  AO_PACKAGES,
  COMMISSION_RATE,
  FIRST_PAYOUT_MIN_STUDENTS,
  PAYOUT_STATUS_LABEL,
  QUICK_COUNTS,
  REFUND_DAYS,
  CALC_OPTIONS,
  STATUS_LABEL,
  CALC_MAX,
  calcCommission,
  calcEarnings,
  commissionFor,
  formatIban,
  isValidTrIban,
  num,
  referralCommission,
  refundEnds,
  saleAmount,
  sanitizeCount,
  summarize,
  tl,
  trDate,
  type PackageKey,
  type Payout,
  type Referral,
  type ReferralStatus,
  type CalcOption,
} from "@/lib/ao-partner/demo";

// Renkler ana sayfayla aynı: kırık beyaz zemin, lacivert metin, marka mavisi (#224DE2).
// Koyu tema cihaz ayarına göre (prefers-color-scheme) otomatik uygulanır.
const card = "min-w-0 rounded-2xl border border-[#E3E9F5] bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900";
const muted = "text-sm text-slate-500 dark:text-slate-400";
const nunito = { fontFamily: "'Nunito', ui-rounded, system-ui, sans-serif", fontWeight: 800 } as const;
const btn = "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors";
const btnPrimary = `${btn} bg-[#224DE2] text-white hover:bg-[#1b3fc0] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:disabled:bg-slate-700 dark:disabled:text-slate-400`;
const btnGhost = `${btn} border border-[#DCE4F5] bg-white hover:border-[#224DE2] dark:border-slate-700 dark:bg-slate-900`;

const SECTIONS = [
  { id: "genel-bakis", label: "Genel Bakış" },
  { id: "hesaplayici", label: "Kazanç Hesaplayıcı" },
  { id: "davet", label: "Davet Linkim" },
  { id: "ogrenciler", label: "Davet Ettiklerim" },
  { id: "kazanclar", label: "Kazançlarım" },
  { id: "odemeler", label: "Ödeme Geçmişi" },
  { id: "sss", label: "Sıkça Sorulan Sorular" },
];

const STATUS_STYLE: Record<ReferralStatus, string> = {
  free: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  pending: "bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300",
  approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  requested: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  paid: "bg-[#EAF0FE] text-[#224DE2] dark:bg-blue-500/15 dark:text-blue-200",
  cancelled: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300",
};

const REWARD = 1000; // her arkadaş için (lib/billing/a1-live-campaign.ts A1_COURSE.referralReward)
const FRIEND_DISCOUNT = 500;

const FREE_UPGRADE =
  "Davetinle ücretsiz kaydolan arkadaşın daha sonra A1 Canlı Online Kurs'a kaydolursa da kazancın oluşur.";

const TERMS =
  "Davet ödülü, A1 Canlı Online Kurs'a katılan her yeni öğrenci için 1.000 TL'dir; davet edilen kişi ilk ödemesinde 500 TL indirim alır. Kazanılan öğrenci sayısında sınır yoktur. Kampanya koşulları ilerleyen dönemlerde güncellenebilir; değişiklikler daha önce hak edilmiş kazançları etkilemez.";

// Davet mesajı (kullanıcının metni, 7 Aralık 2026). Sonuna kişinin kendi davet bağlantısı eklenir.
const SHARE_TEXT = [
  "Merhaba 😊",
  "Almanca Okulum'da sıfırdan A1 canlı online kurs var: uzman öğretmenle 2 ayda toplam 56 ders (32 canlı ders + 24 ders sınav hazırlığı), ders kayıtları ve QR kodlu sertifika.",
  "Bu linkle kaydolursan ilk ödemende 500 TL indirim alırsın. Birlikte öğrenelim! 🇩🇪",
].join("\n\n");

export type MemberData = { email: string; code: string; link: string; referrals: Referral[]; payouts: Payout[] };

type Props = {
  /** Giriş yapmış ortağın gerçek verileri; null ise yalnızca tanıtım, hesaplayıcı ve SSS gösterilir. */
  member: MemberData | null;
  /** Giriş yapılmamışken panel bölümlerinin yerine gösterilecek içerik (giriş kutusu). */
  authSlot?: React.ReactNode;
  /** Yayın öncesi ön izleme: üst barda yönetici ön izlemesinden çıkış. */
  showGateLogout?: boolean;
  onPayout?: (fullName: string, iban: string) => Promise<{ ok: boolean; reason?: string }>;
  /** Üst çubukta "Panelime dön" (giriş yapmış öğrenci için). Varsayılan: üye verisi varsa. */
  panelLink?: boolean;
  /** Öğrenci panelinin içinde sekme olarak: kendi üst çubuğu ve alt bilgisi yok, her zaman açık renk. */
  embedded?: boolean;
};

export default function PartnerView({ member, authSlot, showGateLogout, onPayout, panelLink, embedded = false }: Props) {
  const showPanelLink = panelLink ?? !!member;
  const referrals = useMemo(() => member?.referrals ?? [], [member]);
  const payouts = useMemo(() => member?.payouts ?? [], [member]);
  const s = useMemo(() => summarize(referrals, payouts), [referrals, payouts]);
  const [requestOpen, setRequestOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  function flash(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  }

  return (
    <div
      className={
        embedded
          ? "ao-light overflow-x-clip text-[#121D34]"
          : "min-h-screen overflow-x-clip bg-[#F5F8FD] text-[#121D34] dark:bg-slate-950 dark:text-slate-100"
      }
      data-role="ao-partner-view"
    >
      {/* Üst bar */}
      {!embedded && (
      <header className="border-b border-[#E3E9F5] bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:py-4">
          <a href="/" aria-label="Almanca Okulum ana sayfa" className="shrink-0 rounded-lg dark:bg-white dark:px-2 dark:py-1">
            <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-7 w-auto object-contain min-[380px]:h-8 sm:h-10" />
          </a>
          <div className="flex min-w-0 items-center gap-2">
            {showPanelLink && (
              <a
                href="/dashboard"
                data-role="back-to-panel"
                className="whitespace-nowrap rounded-xl border border-[#DCE4F5] bg-white px-3 py-2 text-sm font-bold text-[#224DE2] hover:border-[#224DE2] dark:border-slate-700 dark:bg-slate-900 dark:text-blue-300"
              >
                ← Panelime dön
              </a>
            )}
            {!AO_PARTNER_PUBLIC && (
            <span
              data-role="demo-badge"
              className="min-w-0 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-center text-[11px] font-bold leading-tight text-amber-800 sm:px-3 sm:text-xs dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300"
            >
              Ön izleme – Henüz yayında değil
            </span>
            )}
            {showGateLogout && (
            <form method="post" action="/api/ao-partner-preview">
              <input type="hidden" name="action" value="logout" />
              <button type="submit" className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:text-[#224DE2] dark:text-slate-400" title="Ön izlemeden çık">
                Çıkış
              </button>
            </form>
            )}
          </div>
        </div>
      </header>
      )}

      {!REFERRAL_OPEN && (
        <section className={embedded ? "" : "mx-auto max-w-6xl px-4 pt-6"} data-role="referral-closed">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950">
            <h1 className="text-xl font-black">Davet Et, Kazan programı sona erdi</h1>
            <p className="mt-1 text-sm leading-6">
              Yeni davetler artık kazanç oluşturmuyor. Daha önce hak ettiğin kazançlar duruyor; aşağıdan görebilir ve
              IBAN&apos;ına çekebilirsin.
            </p>
          </div>
        </section>
      )}
      {REFERRAL_OPEN && (<>
      {/* Tanıtım */}
      <section className={embedded ? "rounded-2xl border border-[#E3E9F5] bg-white shadow-sm" : "border-b border-[#E3E9F5] bg-white dark:border-slate-800 dark:bg-slate-900"}>
        <div className={`grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center ${embedded ? "p-5 sm:p-7" : "mx-auto max-w-6xl px-4 py-8 sm:py-12"}`}>
          <div className="min-w-0">
            <p className="text-sm font-bold uppercase tracking-wider text-[#224DE2] dark:text-blue-400">Davet Et, Kazan</p>
            <h1 className="mt-2 text-[28px] leading-tight min-[380px]:text-3xl sm:text-4xl" style={nunito}>
              Her arkadaşın için {tl(REWARD)} kazan.
            </h1>
            <div className="mt-4 space-y-3 text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-300">
              <p>
                Davet linkinle gelen arkadaşın <strong className="text-[#121D34] dark:text-white">A1 Canlı Online Kurs</strong>&apos;a
                (2 ayda toplam 56 ders) kaydolursa sen <strong className="text-[#121D34] dark:text-white">{tl(REWARD)}</strong>{" "}
                kazanırsın; arkadaşın da ilk ödemesinde <strong className="text-[#121D34] dark:text-white">{tl(FRIEND_DISCOUNT)} indirim</strong> alır.
              </p>
              <p>
                <strong className="text-[#121D34] dark:text-white">Sınır yok:</strong> 4 arkadaş {tl(4 * REWARD)}, 10 arkadaş{" "}
                {tl(10 * REWARD)}. Davet ettikçe kazanırsın; kazancını IBAN&apos;ına çekersin.
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                <a href="/a1-canli-kurs" className="font-bold text-[#224DE2] hover:underline dark:text-blue-400">A1 Canlı Online Kurs&apos;u incele →</a>
              </p>
            </div>
          </div>

          <ol className="grid min-w-0 gap-3" aria-label="Nasıl çalışır">
            {[
              ["1", "Linkini paylaş", "Sana özel davet linkini WhatsApp'tan arkadaşlarına gönder."],
              ["2", `Arkadaşın ${tl(FRIEND_DISCOUNT)} indirimle kaydolur`, "A1 Canlı Online Kurs'a aylık ya da peşin ödemeyle katılır; ilk ödemesinde indirimi alır."],
              ["3", `${REFUND_DAYS} gün sonra ${tl(REWARD)} bakiyende`, `${REFUND_DAYS} günlük iade süresi dolunca kazancın çekilebilir bakiyene geçer.`],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-3 rounded-xl border border-[#E3E9F5] bg-[#F9FBFE] p-4 dark:border-slate-800 dark:bg-slate-950/40">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF0FE] text-sm font-black text-[#224DE2] dark:bg-blue-500/15 dark:text-blue-300">{n}</span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-bold">{t}</span>
                  <span className="mt-0.5 block text-sm text-slate-500 dark:text-slate-400">{d}</span>
                </span>
              </li>
            ))}
            <li className="rounded-xl bg-[#F5F8FD] px-4 py-3 text-sm text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
              Yalnızca <strong>senin doğrudan davet ettiğin</strong> öğrenciler sayılır. Ekip kurma, alt kuşak veya başkalarının
              satışlarından gelir yoktur.
            </li>
          </ol>
        </div>
      </section>

      </>)}

      {/* Bölüm menüsü */}
      <nav
        aria-label="Bölümler"
        className={
          embedded
            ? "mt-4 rounded-2xl border border-[#E3E9F5] bg-white"
            : "sticky top-0 z-30 border-b border-[#E3E9F5] bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90"
        }
      >
        <div className="mx-auto max-w-6xl px-2 sm:px-4">
          <ul className="flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SECTIONS.filter((x) => REFERRAL_OPEN || (member && !["hesaplayici", "davet", "sss"].includes(x.id))).filter((x) => member || ["genel-bakis", "hesaplayici", "sss"].includes(x.id)).map((x) => (
              <li key={x.id} className="shrink-0">
                <a
                  href={`#${x.id}`}
                  onClick={(e) => {
                    // Adres çubuğuna #… yazılmaz: panelde bu "geri" sayılıp ana sayfaya dönülüyordu
                    e.preventDefault();
                    document.getElementById(x.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  data-role={`section-link-${x.id}`}
                  className="block whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-600 hover:bg-[#F5F8FD] hover:text-[#224DE2] dark:text-slate-300 dark:hover:bg-slate-800">
                  {x.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className={embedded ? "grid grid-cols-1 gap-5 pb-8 pt-4 sm:gap-6" : "mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 pb-28 pt-6 sm:gap-6 sm:pb-16 sm:pt-8"}>
        {/* GENEL BAKIŞ (giriş yapılmamışsa giriş kutusu) */}
        {!member ? (
          <section id="genel-bakis" className={`${card} scroll-mt-16`} aria-label="Panelim">
            {authSlot}
          </section>
        ) : (
        <section id="genel-bakis" className={`${card} scroll-mt-16`} aria-labelledby="gb-title">
          <h2 id="gb-title" className="text-lg font-black">Genel Bakış</h2>
          <p className={`mt-1 ${muted}`}>
            {s.totalReferred === 0
              ? !REFERRAL_OPEN ? "Davetinle kaydolan kimse yok." : "Henüz davetinle kaydolan kimse yok. Davet linkini paylaştığında kayıtlar ve kazancın burada görünür."
              : "Davetinle gelen kişilerin ve kazancının özeti."}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
            <Stat label="Davet ettiğin kişi" value={num(s.totalReferred)} hint="Linkinle kaydolan herkes" role="sum-referred" />
            <Stat
              label="Kursa katılan"
              value={num(s.paidConverted)}
              hint={s.cancelledCount ? `${s.cancelledCount} iade hariç` : "Ödeme yapan arkadaşların"}
              role="sum-paid"
            />
            <Stat
              label="Henüz katılmayan"
              value={num(Math.max(0, s.totalReferred - s.paidConverted - s.cancelledCount))}
              hint="Kaydoldu, ödeme yapmadı"
              role="sum-notyet"
            />
            <Stat label="Kesinleşen kazanç" value={tl(s.totalEarned)} hint="İade süresi dolmuş" role="sum-earned" />
            <Stat label="Bekleyen kazanç" value={tl(s.pending)} hint={`${REFUND_DAYS} günlük iade süresi devam ediyor`} role="sum-pending" />
            <Stat label="Çekilebilir bakiye" value={tl(s.withdrawable)} hint="Talep edilebilir" role="sum-withdrawable" accent />
            <Stat label="Bugüne kadar alınan ödeme" value={tl(s.paidOut)} hint={payouts.length ? `${payouts.filter((p) => p.status === "paid").length} ödeme` : "Henüz ödeme yok"} role="sum-paidout" />
          </div>

          <h3 hidden={!REFERRAL_OPEN} className="mt-6 text-[15px] font-bold">Davet başına kazancın</h3>
          <div hidden={!REFERRAL_OPEN} className="mt-2 overflow-hidden rounded-xl border border-[#E3E9F5] dark:border-slate-800">
            <table className="w-full text-left text-[13px] sm:text-sm" data-role="package-table">
              <thead className="bg-[#F5F8FD] text-xs text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                <tr>
                  <th className="px-2 py-2 sm:px-3 font-semibold">Paket</th>
                  <th className="px-2 py-2 sm:px-3 text-right font-semibold">Fiyat</th>
                  <th className="px-2 py-2 text-right font-semibold max-[379px]:hidden sm:px-3">Arkadaşına</th>
                  <th className="px-2 py-2 sm:px-3 text-right font-semibold"><span className="sm:hidden">Kazanç</span><span className="hidden sm:inline">Kazancınız</span></th>
                </tr>
              </thead>
              <tbody>
                {(["a1kurs"] as PackageKey[]).map((k) => {
                  const free = AO_PACKAGES[k].price === 0;
                  return (
                    <tr key={k} className="border-t border-[#EEF2FA] dark:border-slate-800">
                      <td className="px-2 py-2.5 font-semibold sm:px-3">{AO_PACKAGES[k].name}</td>
                      <td className="whitespace-nowrap px-2 py-2.5 text-right tabular-nums sm:px-3">{free ? "Ücretsiz" : tl(AO_PACKAGES[k].price)}</td>
                      <td className="whitespace-nowrap px-2 py-2.5 text-right tabular-nums max-[379px]:hidden sm:px-3">{k === "a1kurs" ? `${tl(FRIEND_DISCOUNT)} indirim` : `%${free ? 0 : COMMISSION_RATE * 100}`}</td>
                      <td className="whitespace-nowrap px-2 py-2.5 text-right font-bold tabular-nums sm:px-3">{free ? "0 TL" : tl(commissionFor(k))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {REFERRAL_OPEN && <FreeUpgradeNote className="mt-3" />}
          <p className={`mt-2 text-xs ${muted}`}>
            Kazanç, arkadaşının A1 Canlı Online Kurs'a ilk ödemesinden doğar; aylık ya da peşin fark etmez. Ücretsiz kayıt tek
            başına kazanç oluşturmaz; iptal veya iade edilen ödemeler de sayılmaz. 17 Aralık 2026'dan önce Gelişim/Zirve
            paketlerinden kazandığın komisyonlar bakiyende durur.
          </p>
        </section>
        )}

        {/* HESAPLAYICI */}
        {REFERRAL_OPEN && <Calculator />}

        {member && (
        <>
        {/* DAVET BAĞLANTISI */}
        {REFERRAL_OPEN && <InviteLink link={member.link} code={member.code} onCopied={() => flash("Bağlantı kopyalandı")} />}

        {/* KAZANDIRDIĞIM ÖĞRENCİLER */}
        <section id="ogrenciler" className={`${card} scroll-mt-16`} aria-labelledby="og-title">
          <h2 id="og-title" className="text-lg font-black">Davet Ettiklerim</h2>
          <p className={`mt-1 ${muted}`}>
            Bağlantınızla kaydolan kişilerin kimlik bilgileri gizlidir; yalnızca referans numarası ve kısaltılmış ad gösterilir.
          </p>

          {referrals.length === 0 ? (
            <div className="mt-4" data-role="referrals-empty">
              <p className="rounded-xl bg-[#F5F8FD] p-4 text-sm text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                Henüz davetinle kaydolan kimse yok. Linkinle kaydolan herkes burada görünür: kimin kursa kaydolduğunu, kimin henüz
                ödeme yapmadığını ve kazancının durumunu bu listeden takip edersin.
              </p>
            </div>
          ) : (
            <>
              {/* Mobil: kart listesi */}
              <ul className="mt-4 grid gap-2.5 sm:hidden" data-role="referrals-mobile">
                {[...referrals].reverse().map((r) => (
                  <li key={r.ref} className="rounded-xl border border-[#E3E9F5] p-3 dark:border-slate-800">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-bold">{r.ref} <span className="font-normal text-slate-500 dark:text-slate-400">· {r.alias}</span></p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{trDate(r.date)} · {AO_PACKAGES[r.pkg].name}</p>
                      </div>
                      <StatusChip status={r.status} />
                    </div>
                    <div className="mt-2 flex justify-between text-sm">
                      <span className="text-slate-500 dark:text-slate-400">{r.status === "free" ? "Henüz ödeme yapmadı" : AO_PACKAGES[r.pkg].name}</span>
                      <span className="font-bold tabular-nums">{tl(referralCommission(r))}</span>
                    </div>
                    {r.status === "pending" && (
                      <p className="mt-1 text-xs text-amber-700 dark:text-amber-300">İade süresi {trDate(refundEnds(r.date))} tarihinde doluyor.</p>
                    )}
                  </li>
                ))}
              </ul>

              {/* Tablet/masaüstü: tablo */}
              <div className="mt-4 hidden overflow-hidden rounded-xl border border-[#E3E9F5] sm:block dark:border-slate-800">
                <table className="w-full text-left text-sm" data-role="referrals-table">
                  <thead className="bg-[#F5F8FD] text-xs text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Referans</th>
                      <th className="px-3 py-2 font-semibold">Kayıt tarihi</th>
                      <th className="px-3 py-2 font-semibold">Paket</th>
                      <th className="px-3 py-2 text-right font-semibold">Satış</th>
                      <th className="px-3 py-2 text-right font-semibold">Kazancın</th>
                      <th className="px-3 py-2 font-semibold">Durum</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...referrals].reverse().map((r) => (
                      <tr key={r.ref} className="border-t border-[#EEF2FA] dark:border-slate-800">
                        <td className="px-3 py-2.5"><span className="font-semibold">{r.ref}</span> <span className="text-slate-500 dark:text-slate-400">{r.alias}</span></td>
                        <td className="px-3 py-2.5 tabular-nums">{trDate(r.date)}</td>
                        <td className="px-3 py-2.5">{AO_PACKAGES[r.pkg].name}</td>
                        <td className="px-3 py-2.5 text-right tabular-nums">{r.status === "free" ? "–" : tl(saleAmount(r))}</td>
                        <td className="px-3 py-2.5 text-right font-semibold tabular-nums">{tl(referralCommission(r))}</td>
                        <td className="px-3 py-2.5">
                          <StatusChip status={r.status} />
                          {r.status === "pending" && <span className="mt-0.5 block text-[11px] text-slate-500 dark:text-slate-400">{trDate(refundEnds(r.date))} tarihine kadar</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>

        {/* KAZANÇLARIM */}
        <section id="kazanclar" className={`${card} scroll-mt-16`} aria-labelledby="kz-title">
          <h2 id="kz-title" className="text-lg font-black">Kazançlarım</h2>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="min-w-0 rounded-xl bg-[#F5F8FD] p-4 dark:bg-slate-800/60" data-role="earn-breakdown">
              <p className="text-sm font-bold">Hak edilmiş komisyonun dağılımı</p>
              <dl className="mt-3 grid gap-2 text-sm">
                <Row label="Alınan ödemeler" value={tl(s.paidOut)} />
                <Row label="Ödeme talebi bekleyen" value={tl(s.requested)} />
                <Row label="Çekilebilir bakiye" value={tl(s.withdrawable)} />
                <div className="border-t border-[#DCE4F5] pt-2 dark:border-slate-700">
                  <Row label="Toplam kazanılan komisyon" value={tl(s.totalEarned)} strong />
                </div>
              </dl>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Ayrıca {tl(s.pending)} komisyon iade süresinin dolmasını bekliyor. Süre dolunca çekilebilir bakiyeye geçer; iade
                edilen satışlar düşülür.
              </p>
            </div>

            <div className="min-w-0 rounded-xl border border-[#E3E9F5] p-4 dark:border-slate-800" data-role="payout-box">
              <p className="text-sm font-bold">Ödeme talebi</p>
              {(() => {
                const done = Math.min(s.confirmedPaid, FIRST_PAYOUT_MIN_STUDENTS);
                const firstDone = payouts.length > 0;
                return (
                  <>
                    {REFERRAL_OPEN && !firstDone && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-semibold" data-role="progress-text">
                            {done}/{FIRST_PAYOUT_MIN_STUDENTS} öğrenci
                            {done >= FIRST_PAYOUT_MIN_STUDENTS ? " – Ödeme talebinde bulunabilirsiniz." : ""}
                          </span>
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-1.5" aria-hidden="true">
                          {[0, 1].map((i) => (
                            <span key={i} className={`h-2 rounded-full ${i < done ? "bg-emerald-500" : "bg-[#E3E9F5] dark:bg-slate-700"}`} />
                          ))}
                        </div>
                        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                          Yalnızca iade süresi dolmuş ücretli satışlar sayılır. Bu şart yalnızca ilk ödeme talebi için geçerlidir.
                        </p>
                      </div>
                    )}
                    {firstDone && (
                      <p className="mt-3 text-sm text-emerald-700 dark:text-emerald-300" data-role="progress-text">
                        ✓ İlk ödeme şartını tamamladınız. Onaylanan her komisyonu dilediğiniz zaman talep edebilirsiniz.
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Çekilebilir bakiye</p>
                        <p className="text-xl font-black tabular-nums">{tl(s.withdrawable)}</p>
                      </div>
                      <button type="button" className={btnPrimary} disabled={!s.canRequest} onClick={() => setRequestOpen(true)} data-role="request-btn">
                        Ödeme Talep Et
                      </button>
                    </div>
                    {!s.payoutUnlocked && (
                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300" data-role="request-locked">
                        Ödeme talebinde bulunabilmek için en az iki ücretli öğrenci kazandırmanız gerekmektedir.
                      </p>
                    )}
                    {s.payoutUnlocked && s.withdrawable === 0 && (
                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Şu anda talep edilebilecek onaylanmış komisyon yok.</p>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        </section>

        {/* ÖDEME GEÇMİŞİ */}
        <section id="odemeler" className={`${card} scroll-mt-16`} aria-labelledby="od-title">
          <h2 id="od-title" className="text-lg font-black">Ödeme Geçmişi</h2>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <span>Alınan: <strong className="tabular-nums">{tl(s.paidOut)}</strong></span>
            <span>Bekleyen talep: <strong className="tabular-nums">{tl(s.requested)}</strong></span>
            <span>Mevcut bakiye: <strong className="tabular-nums">{tl(s.withdrawable)}</strong></span>
          </div>
          {payouts.length === 0 ? (
            <div className="mt-4" data-role="payouts-empty">
              <p className="rounded-xl bg-[#F5F8FD] p-4 text-sm text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">Henüz ödeme veya ödeme talebi yok.</p>
            </div>
          ) : (
            <ul className="mt-4 grid gap-2.5" data-role="payouts">
              {[...payouts].reverse().map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E3E9F5] p-3 sm:p-4 dark:border-slate-800">
                  <div className="min-w-0">
                    <p className="text-sm font-bold tabular-nums">{p.id}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {p.status === "paid" ? "Ödeme tarihi" : "Talep tarihi"}: {trDate(p.date)} · {p.refs.length} satış
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[15px] font-black tabular-nums">{tl(p.amount)}</span>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${p.status === "paid" ? STATUS_STYLE.paid : STATUS_STYLE.requested}`}>
                      {PAYOUT_STATUS_LABEL[p.status]}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
        </>
        )}

        {/* SSS */}
        {REFERRAL_OPEN && <Faq />}

        {/* Koşullar */}
        <section hidden={!REFERRAL_OPEN} className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-sm leading-relaxed text-slate-700 sm:p-5 dark:border-amber-500/30 dark:bg-amber-500/5 dark:text-slate-300" data-role="terms">
          <p className="font-bold text-[#121D34] dark:text-white">Kampanya koşulları</p>
          <p className="mt-1">{TERMS}</p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Kazanç yalnızca A1 Canlı Online Kurs'a katılan yeni öğrencilerden doğar. Gelişim/Zirve %50 komisyonu 17 Aralık
            2026'da sona erdi. Ödemeler, talebin incelendikten sonra belirttiğin IBAN'a banka havalesiyle yapılır.
          </p>
        </section>
      </main>

      {!embedded && (
      <footer className="border-t border-[#E3E9F5] py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © {new Date().getFullYear()} Almanca Okulum · AO Partner
      </footer>
      )}

      {requestOpen && (
        <RequestModal
          amount={s.withdrawable}
          onClose={() => setRequestOpen(false)}
          onSubmit={async (fullName, iban) => (onPayout ? onPayout(fullName, iban) : { ok: false, reason: "Şu anda kullanılamıyor." })}
        />
      )}

      {toast && (
        <div role="status" className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#121D34] px-4 py-2.5 text-sm font-semibold text-white shadow-lg sm:bottom-8 dark:bg-white dark:text-slate-900">
          {toast}
        </div>
      )}
    </div>
  );
}

// ── Parçalar ──────────────────────────────────────────────────────────

function Stat({ label, value, hint, role, accent }: { label: string; value: string; hint?: string; role: string; accent?: boolean }) {
  return (
    <div
      data-role={role}
      className={`min-w-0 rounded-xl p-3 sm:p-4 ${accent ? "bg-[#224DE2] text-white" : "bg-[#F5F8FD] dark:bg-slate-800/60"}`}
    >
      <p className={`text-xs font-semibold leading-snug ${accent ? "text-blue-100" : "text-slate-500 dark:text-slate-400"}`}>{label}</p>
      <p className="mt-1 break-words text-lg font-black tabular-nums sm:text-xl">{value}</p>
      {hint && <p className={`mt-0.5 text-[11px] ${accent ? "text-blue-100" : "text-slate-500 dark:text-slate-400"}`}>{hint}</p>}
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className={strong ? "font-bold" : "text-slate-600 dark:text-slate-300"}>{label}</dt>
      <dd className={`whitespace-nowrap tabular-nums ${strong ? "font-black" : "font-semibold"}`}>{value}</dd>
    </div>
  );
}

function StatusChip({ status }: { status: ReferralStatus }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold sm:text-xs ${STATUS_STYLE[status]}`}>{STATUS_LABEL[status]}</span>;
}

function CountInput({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  const n = sanitizeCount(value);
  const bad = value.trim() !== "" && (!/^\d+$/.test(value.trim()) || Number(value) > CALC_MAX);
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="text-[15px] font-bold">{label}</label>
      <div className="mt-2 flex items-stretch gap-2">
        <button type="button" aria-label="Azalt" onClick={() => onChange(String(Math.max(0, n - 1)))} className="w-11 shrink-0 rounded-xl border border-[#DCE4F5] text-lg font-bold hover:border-[#224DE2] dark:border-slate-700">−</button>
        <input
          id={id}
          data-role={id}
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => onChange(String(n))}
          aria-invalid={bad}
          className="w-full min-w-0 rounded-xl border border-[#DCE4F5] bg-white px-3 py-2.5 text-center text-lg font-bold outline-none focus:border-[#224DE2] focus:ring-2 focus:ring-[#224DE2]/20 dark:border-slate-700 dark:bg-slate-950"
        />
        <button type="button" aria-label="Artır" onClick={() => onChange(String(Math.min(CALC_MAX, n + 1)))} className="w-11 shrink-0 rounded-xl border border-[#DCE4F5] text-lg font-bold hover:border-[#224DE2] dark:border-slate-700">+</button>
      </div>
      <p className={`mt-1 text-xs ${bad ? "text-red-600 dark:text-red-400" : "text-slate-500 dark:text-slate-400"}`}>
        {bad ? `0 ile ${num(CALC_MAX)} arasında bir tam sayı girin; hesaplama ${num(n)} ile yapıldı.` : `0 ile ${num(CALC_MAX)} arasında bir tam sayı.`}
      </p>
    </div>
  );
}

function Calculator() {
  const [count, setCount] = useState("10");
  const n = sanitizeCount(count);
  return (
    <section id="hesaplayici" className={`${card} scroll-mt-16`} aria-labelledby="hc-title">
      <h2 id="hc-title" className="text-lg font-black">Kazanç Hesaplayıcı</h2>
      <p className={`mt-1 ${muted}`}>Kaç arkadaşını A1 Canlı Online Kurs&apos;a getirebileceğini gir, kazancını hemen gör.</p>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="grid content-start gap-5">
          <CountInput id="calc-count" label="Kaç arkadaşını getirebileceğini düşünüyorsun?" value={count} onChange={setCount} />
        </div>
        <div className="min-w-0 rounded-xl bg-[#F5F8FD] p-4 dark:bg-slate-800/60" data-role="calc-result">
          <dl className="grid gap-2 text-sm">
            <Row label="Arkadaş sayısı" value={num(n)} />
            <Row label="Arkadaş başına kazanç" value={tl(REWARD)} />
          </dl>
          <div className="mt-3 rounded-xl bg-[#224DE2] p-4 text-white">
            <p className="text-xs font-semibold text-blue-100">Tahmini toplam kazanç</p>
            <p className="mt-1 break-words text-2xl tabular-nums sm:text-3xl" style={nunito} data-role="calc-total">{tl(n * REWARD)}</p>
            <p className="mt-1 text-xs text-blue-100">{num(n)} × {tl(REWARD)}</p>
          </div>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Bu tutar varsayımsal bir hesaplamadır; gerçekleşmiş bir kazanç veya gelir garantisi değildir.
          </p>
        </div>
      </div>

      <h3 className="mt-6 text-[15px] font-bold">Hızlı bakış</h3>
      <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6" data-role="quick-table">
        {[1, 2, 4, 5, 10, 20].map((k) => (
          <div key={k} className="rounded-xl border border-[#E3E9F5] p-3 text-center dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">{k} arkadaş</p>
            <p className="mt-0.5 text-sm font-black tabular-nums">{tl(k * REWARD)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FreeUpgradeNote({ className = "" }: { className?: string }) {
  return (
    <p data-role="free-upgrade-note" className={`flex gap-2 rounded-xl border border-[#C9D5F0] bg-[#EAF0FE] p-3 text-sm text-[#1b3a9e] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-200 ${className}`}>
      <span aria-hidden="true">💡</span>
      <span>{FREE_UPGRADE}</span>
    </p>
  );
}

function InviteLink({ link, code, onCopied }: { link: string; code: string; onCopied: () => void }) {
  const [qrOpen, setQrOpen] = useState(false);
  const [qr, setQr] = useState<string | null>(null);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  useEffect(() => {
    if (!qrOpen || qr) return;
    QRCode.toDataURL(link, { width: 480, margin: 1, color: { dark: "#121D34", light: "#ffffff" } })
      .then(setQr)
      .catch(() => setQr(null));
  }, [qrOpen, qr, link]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = link;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    onCopied();
  }

  async function share() {
    if (canShare) {
      try {
        await navigator.share({ title: "Almanca Okulum", text: `${SHARE_TEXT}\n\n${link}` });
        return;
      } catch {
        return; // kullanıcı paylaşımı kapattı
      }
    }
    copy();
  }

  const wa = `https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT}\n\n${link}`)}`;

  return (
    <section id="davet" className={`${card} scroll-mt-16`} aria-labelledby="dv-title">
      <h2 id="dv-title" className="text-lg font-black">Davet Linkim</h2>
      <p className={`mt-1 ${muted}`}>Bu linkle kaydolup A1 Canlı Online Kurs&apos;a katılan her arkadaşın için {tl(REWARD)} kazanırsın; arkadaşın da ilk ödemesinde {tl(FRIEND_DISCOUNT)} indirim alır. Link, A1 kurs sayfasını açar.</p>

      <div className="mt-4 flex min-w-0 items-center gap-2 rounded-xl border border-[#DCE4F5] bg-[#F9FBFE] p-2 pl-3 dark:border-slate-700 dark:bg-slate-950">
        <span className="min-w-0 flex-1 truncate font-mono text-sm" data-role="ref-link">{link}</span>
        <button type="button" onClick={copy} className={`${btn} shrink-0 bg-[#224DE2] px-3 py-2 text-white hover:bg-[#1b3fc0]`} data-role="copy-btn">
          Kopyala
        </button>
      </div>
      <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
        Davet kodunuz: <strong className="font-mono">{code}</strong> · Bağlantıya tıklayan kişi 30 gün içinde kaydolursa size bağlanır.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <button type="button" onClick={copy} className={btnGhost}>Bağlantıyı kopyala</button>
        <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#25D366] text-white hover:bg-[#1ebe5a]`} data-role="wa-btn">WhatsApp&apos;tan davet et</a>
        <button type="button" onClick={share} className={btnGhost} data-role="share-btn">Bağlantıyı paylaş</button>
        <button type="button" onClick={() => setQrOpen((v) => !v)} className={btnGhost} aria-expanded={qrOpen} data-role="qr-btn">
          {qrOpen ? "QR kodu gizle" : "QR kodu göster"}
        </button>
      </div>

      {qrOpen && (
        <div className="mt-4 flex flex-col items-center gap-2 rounded-xl bg-[#F5F8FD] p-4 dark:bg-slate-800/60" data-role="qr-box">
          {qr ? (
            <img src={qr} alt="Davet bağlantısı QR kodu" className="h-48 w-48 rounded-lg bg-white p-2" />
          ) : (
            <span className="h-48 w-48 animate-pulse rounded-lg bg-white/70" />
          )}
          <p className="text-xs text-slate-500 dark:text-slate-400">Telefon kamerasıyla okutulduğunda davet bağlantınız açılır.</p>
          {qr && (
            <a href={qr} download={`almanca-okulum-davet-${code}.png`} className="text-sm font-bold text-[#224DE2] hover:underline dark:text-blue-400">
              QR kodu indir
            </a>
          )}
        </div>
      )}
    </section>
  );
}

function RequestModal({ amount, onClose, onSubmit }: { amount: number; onClose: () => void; onSubmit: (fullName: string, iban: string) => Promise<{ ok: boolean; reason?: string }> }) {
  const [name, setName] = useState("");
  const [iban, setIban] = useState("");
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const nameOk = name.trim().split(/\s+/).filter(Boolean).length >= 2;
  const ibanOk = isValidTrIban(iban);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    setServerError(null);
    if (!nameOk || !ibanOk || busy) return;
    setBusy(true);
    try {
      const r = await onSubmit(name.trim(), iban);
      if (!r.ok) {
        setServerError(r.reason || "Talep oluşturulamadı.");
        return;
      }
      setDone(amount);
      setName("");
      setIban("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[10000] flex items-end justify-center bg-slate-900/50 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="req-title"
        data-role="request-modal"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:max-w-md sm:rounded-2xl sm:p-6 dark:bg-slate-900"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="req-title" className="text-lg font-black">Ödeme talebi</h2>
          <button type="button" onClick={onClose} aria-label="Kapat" className="-mr-1 rounded-lg px-2 py-1 text-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">✕</button>
        </div>
        <p className="mt-1 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
          IBAN bilginiz yalnızca bu ödemeyi yapmak için kullanılır. Hesap adı, girdiğiniz ad ve soyadla aynı olmalıdır.
        </p>

        {done !== null ? (
          <div className="mt-5" data-role="request-done">
            <p className="text-[15px] font-bold text-emerald-700 dark:text-emerald-300">✓ Ödeme talebiniz alındı.</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {tl(done)}{" "}tutarındaki talebiniz Ödeme Geçmişi bölümünde &quot;İnceleniyor&quot; olarak görünür. Ödeme yapıldığında durumu &quot;Ödendi&quot; olur.
            </p>
            <button type="button" onClick={onClose} className={`${btnPrimary} mt-5 w-full`}>Tamam</button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-4 grid gap-4" noValidate>
            <div>
              <label htmlFor="req-name" className="text-sm font-bold">Ad ve soyad</label>
              <input
                id="req-name"
                data-role="req-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="off"
                className="mt-1.5 w-full rounded-xl border border-[#DCE4F5] bg-white px-3 py-2.5 text-base outline-none focus:border-[#224DE2] dark:border-slate-700 dark:bg-slate-950"
              />
              {tried && !nameOk && <p className="mt-1 text-xs text-red-600 dark:text-red-400">Adınızı ve soyadınızı girin.</p>}
            </div>
            <div>
              <label htmlFor="req-iban" className="text-sm font-bold">IBAN</label>
              <input
                id="req-iban"
                data-role="req-iban"
                value={iban}
                onChange={(e) => setIban(formatIban(e.target.value))}
                placeholder="TR00 0000 0000 0000 0000 0000 00"
                autoComplete="off"
                inputMode="text"
                className="mt-1.5 w-full rounded-xl border border-[#DCE4F5] bg-white px-3 py-2.5 font-mono text-base outline-none focus:border-[#224DE2] dark:border-slate-700 dark:bg-slate-950"
              />
              {tried && !ibanOk && <p className="mt-1 text-xs text-red-600 dark:text-red-400" data-role="req-iban-error">Geçerli bir TR IBAN girin (TR ile başlayan 26 karakter).</p>}
            </div>
            <div>
              <p className="text-sm font-bold">Talep edilen ödeme tutarı</p>
              <p className="mt-1.5 rounded-xl bg-[#F5F8FD] px-3 py-2.5 text-lg font-black tabular-nums dark:bg-slate-800/60" data-role="req-amount">{tl(amount)}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Çekilebilir bakiyenizin tamamı talep edilir.</p>
            </div>
            {serverError && <p className="text-sm font-semibold text-red-600 dark:text-red-400" data-role="req-server-error">{serverError}</p>}
            <button type="submit" className={btnPrimary} disabled={busy} data-role="req-submit">{busy ? "Gönderiliyor…" : "Ödeme talebi oluştur"}</button>
          </form>
        )}
      </div>
    </div>
  );
}


const FAQS: [string, string][] = [
  ["Davet Et, Kazan nedir?", "Almanca Okulum'u tavsiye eden kullanıcılarımızın, kendi linkleriyle gelip A1 Canlı Online Kurs'a katılan her yeni öğrenci için 1.000 TL kazandığı bir tavsiye programıdır."],
  ["Ne kadar kazanırım?", `Kursa katılan her arkadaşın için ${tl(REWARD)}. Sınır yok: 4 arkadaş ${tl(4 * REWARD)}, 10 arkadaş ${tl(10 * REWARD)}.`],
  ["Arkadaşım ne kazanır?", `Senin linkinle kaydolan arkadaşın A1 Canlı Online Kurs'un ilk ödemesinde ${tl(FRIEND_DISCOUNT)} indirim alır (ilk ay 1.500 TL ya da peşin 3.000 TL).`],
  ["Arkadaşım aylık öderse de kazanır mıyım?", "Evet. Arkadaşın aylık ya da peşin ödeme yapsın, ilk ödemesiyle birlikte kazancın oluşur."],
  ["Arkadaşım önce ücretsiz kaydolursa ne olur?", "Kayıt senin linkinle yapıldıysa arkadaşın sana bağlı kalır. Daha sonra A1 Canlı Online Kurs'a kaydolduğunda kazancın oluşur."],
  ["Kazancım ne zaman kesinleşir?", `Arkadaşının ödemesinden sonra ${REFUND_DAYS} günlük iade süresi beklenir. Bu sürede kazanç "İade süresi bekleniyor" olarak görünür; süre dolunca "Onaylandı" olur ve çekilebilir bakiyene geçer.`],
  ["Ödeme talebi için şart var mı?", "İlk ödeme talebi için kazancı kesinleşmiş en az iki arkadaş gerekir. Bu şartı bir kez tamamladıktan sonra onaylanan her kazancı yeniden şart olmadan talep edebilirsin."],
  ["Hangi durumlarda kazanç oluşmaz?", "Henüz ödeme yapmamış kayıtlar, iptal ya da iade edilen ödemeler, daha önce kayıtlı öğrencilerin yenilemeleri ve kişinin kendi linkiyle kendi adına yaptığı alımlar kazanç oluşturmaz."],
  ["Gelişim/Zirve komisyonlarım ne oldu?", "Gelişim ve Zirve paketlerindeki %50 komisyon 17 Aralık 2026'da sona erdi. Bu tarihten önce hak ettiğin komisyonlar bakiyende durur ve çekebilirsin."],
  ["Ekip kurmam gerekiyor mu?", "Hayır. Yalnızca senin doğrudan davet ettiğin öğrenciler sayılır. Alt kuşak, ekip veya başkalarının satışlarından kazanç yoktur."],
  ["Kazançlarım vergilendirilir mi?", "Tavsiye kazançlarının vergilendirilmesi kişisel durumuna göre değişebilir. Ödeme koşulları ve gerekebilecek belgeler hakkında sorularınız için bizimle iletişime geçebilirsin."],
];

function Faq() {
  return (
    <section id="sss" className={`${card} scroll-mt-16`} aria-labelledby="sss-title">
      <h2 id="sss-title" className="text-lg font-black">Sıkça Sorulan Sorular</h2>
      <div className="mt-3 divide-y divide-[#EEF2FA] dark:divide-slate-800">
        {FAQS.map(([q, a]) => (
          <details key={q} className="group py-3">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[15px] font-bold [&::-webkit-details-marker]:hidden">
              <span>{q}</span>
              <span className="mt-0.5 shrink-0 text-slate-400 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
