"use client";

import { MASKOT } from "@/lib/maskot";
import { DIGITAL_TIER_SUBTITLE, getDigitalPackageFeatures, type PackageFeature } from "@/lib/billing/package-features";
import { useEffect, useState } from "react";
import { getPricedProduct } from "@/lib/billing/pricing";

// Öğrenci panelinden açılan paket seçim ekranı.
// "digital": Dijital Simülasyon sayfasındaki Başlangıç / Gelişim / Zirve kartları
// "live":    Canlı Akademi sayfasındaki Tek Seviye / Hızlandırılmış / Tam Hazırlık kartları
// Öğrenci paketi seçince onSelect(slug) çağrılır; panel mevcut PayTR ödeme
// penceresini açar. Fiyatlar tek fiyat kaynağı olan PRICING_CATALOG'dan gelir.

type Level = "A1" | "A2" | "B1";
type DoubleLevel = "A1+A2" | "A2+B1";

function formatPrice(slug: string) {
  const product = getPricedProduct(slug);
  if (!product) return "";
  if (product.amountKurus === 0) return "Ücretsiz";
  return `₺${(product.amountKurus / 100).toLocaleString("tr-TR")}`;
}

/** Süreli kampanya varsa indirimsiz fiyat ve oran (₺1.890 · %50) */
function formatOldPrice(slug: string) {
  const product = getPricedProduct(slug);
  if (!product?.listAmountKurus) return undefined;
  return { old: `₺${(product.listAmountKurus / 100).toLocaleString("tr-TR")}`, percent: product.campaignPercent ?? 0 };
}

function LevelToggle<T extends string>({
  options,
  value,
  onChange,
  dark,
}: {
  options: T[];
  value: T;
  onChange: (value: T) => void;
  dark?: boolean;
}) {
  return (
    <div className="mt-5 flex gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`flex-1 rounded-full px-3 py-2.5 text-sm font-black transition ${
            value === option
              ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
              : dark
              ? "bg-white/10 text-white hover:bg-white/20"
              : "bg-orange-50 text-orange-600 hover:bg-orange-100"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function PlanCard({
  label,
  name,
  price,
  oldPrice,
  subtitle,
  features,
  highlight,
  toggle,
  cta,
  onSelect,
  disabled,
  mascot,
}: {
  label: string;
  name: string;
  price: string;
  oldPrice?: { old: string; percent: number };
  subtitle?: string;
  features: (string | PackageFeature)[];
  highlight?: boolean;
  toggle?: React.ReactNode;
  cta: string;
  onSelect?: () => void;
  disabled?: boolean;
  /** Başlık alanının sağında büyük Fino */
  mascot?: boolean;
}) {
  return (
    <div
      className={`relative flex flex-col rounded-[32px] border p-6 shadow-xl ${
        highlight
          ? "border-orange-300 bg-slate-950 text-white ring-4 ring-orange-100"
          : "border-slate-200 bg-white text-slate-950"
      }`}
    >
      {highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-orange-500 px-4 py-1 text-xs font-black text-white shadow-lg">
          En Çok Tercih Edilen
        </span>
      )}
      {mascot && (
        <img
          src={MASKOT.foxImage}
          alt=""
          aria-hidden
          draggable={false}
          className="pointer-events-none absolute right-4 top-5 h-24 w-auto select-none drop-shadow-md sm:right-5 sm:h-28"
        />
      )}

      <p
        className={`text-xs font-black uppercase tracking-[0.2em] ${
          highlight ? "text-yellow-300" : "text-orange-600"
        }`}
      >
        {label}
      </p>
      <h3 className="mt-3 text-2xl font-black">{name}</h3>
      {oldPrice && (
        <p className="mt-3 flex items-center gap-2 text-sm font-black">
          <span className={`line-through ${highlight ? "text-white/60" : "text-slate-400"}`}>{oldPrice.old}</span>
          <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">%{oldPrice.percent} indirim</span>
        </p>
      )}
      <p className={`${oldPrice ? "mt-1" : "mt-3"} text-4xl font-black ${highlight ? "text-white" : "text-orange-500"}`}>
        {price}
      </p>
      {mascot ? (
        // Fino'nun konuşma balonu (ok yukarıdaki Fino'yu gösterir)
        <p className="relative mt-4 rounded-2xl border-2 border-orange-200 bg-orange-50 px-4 py-3 text-sm font-black text-orange-800">
          <span aria-hidden className="absolute -top-2 right-14 h-3.5 w-3.5 rotate-45 border-l-2 border-t-2 border-orange-200 bg-orange-50" />
          {MASKOT.slogan}
        </p>
      ) : subtitle ? (
        <p
          className={`mt-3 rounded-2xl px-4 py-3 text-sm font-bold ${
            highlight ? "bg-white/10 text-white" : "bg-orange-50 text-slate-800"
          }`}
        >
          {subtitle}
        </p>
      ) : null}

      {toggle}

      <ul className="mt-5 flex-1 space-y-2.5 text-sm font-semibold">
        {features.map((raw) => {
          const feature: PackageFeature = typeof raw === "string" ? { icon: "✓", text: raw } : raw;
          return (
            <li key={feature.text} className="flex items-start gap-2">
              <span className={`w-5 shrink-0 text-center ${highlight ? "text-orange-400" : "text-orange-500"}`} aria-hidden>
                {feature.icon}
              </span>
              <span className={feature.plus ? (highlight ? "font-black text-yellow-200" : "font-black text-slate-950") : undefined}>
                {feature.text}
                {feature.plus && (
                  <span
                    className={`ml-1.5 inline-block rounded-full px-1.5 py-0.5 align-middle text-[10px] font-black uppercase ${
                      highlight ? "bg-yellow-300 text-slate-950" : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    ekstra
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={onSelect}
        disabled={disabled}
        className={`mt-6 w-full rounded-full px-6 py-3.5 text-sm font-black transition ${
          disabled
            ? "cursor-default bg-slate-200 text-slate-500"
            : highlight
            ? "bg-orange-500 text-white hover:bg-orange-400"
            : "bg-slate-950 text-white hover:bg-slate-800"
        }`}
      >
        {cta}
      </button>
    </div>
  );
}

type LevelPackage = "starter" | "practice" | "master" | null;

const PACKAGE_RANK: Record<"starter" | "practice" | "master", number> = {
  starter: 1,
  practice: 2,
  master: 3,
};

export default function PackagePickerModal({
  mode,
  defaultLevel,
  levelPackages,
  onSelect,
  onFreeStart,
  freeStartRenewLevels = [],
  onClose,
}: {
  // Erişim süresi dolan seviyeler: ücretsiz Başlangıç burada 3 ay daha uzatılabilir
  freeStartRenewLevels?: Level[];
  // "choose": önce "Dijital paketle aç" / "Canlı kursu incele" seçimi sorulur
  mode: "digital" | "live" | "choose";
  defaultLevel: Level;
  // Öğrencinin her seviyedeki mevcut paketi (canlı kurs = practice sayılır)
  levelPackages?: Partial<Record<Level, LevelPackage>>;
  onSelect: (slug: string) => void;
  // Paketi olmayan seviyede ücretsiz Başlangıç'ı açar
  onFreeStart?: (level: Level) => void;
  onClose: () => void;
}) {
  const [step, setStep] = useState<"digital" | "live" | "choose">(mode);
  const [starterLevel, setStarterLevel] = useState<Level>(defaultLevel);
  const [practiceLevel, setPracticeLevel] = useState<Level>(defaultLevel);
  const [masterLevel, setMasterLevel] = useState<Level>(defaultLevel);
  const [singleLevel, setSingleLevel] = useState<Level>(defaultLevel);
  const [doubleLevel, setDoubleLevel] = useState<DoubleLevel>(
    defaultLevel === "A1" ? "A1+A2" : "A2+B1"
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const levels: Level[] = ["A1", "A2", "B1"];
  const doubleSlug = doubleLevel === "A1+A2" ? "live-a1-a2" : "live-a2-b1";

  // Seçilen seviyede öğrencinin paketi bu kartın paketini zaten kapsıyor mu?
  function ownsAtLeast(level: Level, tier: "starter" | "practice" | "master") {
    const owned = levelPackages?.[level];
    return !!owned && PACKAGE_RANK[owned] >= PACKAGE_RANK[tier];
  }

  function ownedLabel(level: Level, tier: "starter" | "practice" | "master") {
    return levelPackages?.[level] === tier ? "Mevcut Paketin" : "Paketine Dahil";
  }

  if (step === "choose") {
    return (
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 px-4 py-8 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label={`${defaultLevel} seviyesi kilitli`}
        onClick={onClose}
      >
        <div
          className="w-full max-w-2xl rounded-[32px] border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-6 shadow-2xl sm:p-8"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs font-black uppercase tracking-widest text-amber-700">
              🔒 {defaultLevel} seviyesi kilitli
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-base font-black text-slate-600 shadow hover:bg-slate-100"
            >
              ✕
            </button>
          </div>

          <h3 className="mt-2 text-2xl font-black text-slate-900">
            {defaultLevel} seviyesi seni bekliyor
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Bu seviye şu anda hesabında açık değil. {defaultLevel} dijital paketiyle kendi
            hızında başlayabilir ya da {defaultLevel} canlı kursuna katılarak öğretmenle
            ilerleyebilirsin.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setStep("digital")}
              className="flex-1 rounded-2xl bg-slate-900 px-5 py-4 text-sm font-black text-white hover:bg-slate-800"
            >
              🚀 Dijital Paketle Aç
            </button>
            <button
              type="button"
              onClick={() => setStep("live")}
              className="flex-1 rounded-2xl border border-amber-300 bg-white px-5 py-4 text-sm font-black text-amber-700 hover:bg-amber-50"
            >
              🎓 {defaultLevel} Canlı Kursunu İncele
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/50 px-4 py-8 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={step === "digital" ? "Dijital paket seç" : "Canlı kurs paketi seç"}
      onClick={onClose}
    >
      <div
        className="mx-auto w-full max-w-6xl rounded-[36px] bg-gradient-to-br from-orange-50 via-white to-yellow-50 p-5 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-600">
              {step === "digital" ? "Dijital Paketler" : "Canlı Akademi"}
            </p>
            <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
              {step === "digital"
                ? "Sana uygun dijital paketi seç"
                : "Sana uygun canlı kurs paketini seç"}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Paketini ve seviyeni seç; kredi kartıyla güvenli ödeme ekranı açılır.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-lg font-black text-slate-600 shadow hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {step === "digital" ? (
            <>
              <PlanCard
                label={`${starterLevel} Başlangıç`}
                name="Başlangıç"
                price="Ücretsiz"
                mascot
                subtitle={DIGITAL_TIER_SUBTITLE.starter}
                toggle={<LevelToggle options={levels} value={starterLevel} onChange={setStarterLevel} />}
                features={getDigitalPackageFeatures("starter", starterLevel)}
                cta={
                  ownsAtLeast(starterLevel, "starter")
                    ? ownedLabel(starterLevel, "starter")
                    : freeStartRenewLevels.includes(starterLevel)
                    ? "Ücretsiz 90 Gün Uzat"
                    : "Ücretsiz Başla"
                }
                disabled={ownsAtLeast(starterLevel, "starter") || !onFreeStart}
                onSelect={() => onFreeStart?.(starterLevel)}
              />
              <PlanCard
                label={`${practiceLevel} Gelişim`}
                name="Gelişim"
                price={formatPrice(`${practiceLevel.toLowerCase()}-practice`)}
                oldPrice={formatOldPrice(`${practiceLevel.toLowerCase()}-practice`)}
                subtitle={DIGITAL_TIER_SUBTITLE.practice}
                highlight
                toggle={
                  <LevelToggle options={levels} value={practiceLevel} onChange={setPracticeLevel} dark />
                }
                features={getDigitalPackageFeatures("practice", practiceLevel)}
                cta={ownsAtLeast(practiceLevel, "practice") ? ownedLabel(practiceLevel, "practice") : "Paketi Seç"}
                disabled={ownsAtLeast(practiceLevel, "practice")}
                onSelect={() => onSelect(`${practiceLevel.toLowerCase()}-practice`)}
              />
              <PlanCard
                label={`${masterLevel} Zirve`}
                name="Zirve"
                price={formatPrice(`${masterLevel.toLowerCase()}-master`)}
                subtitle={DIGITAL_TIER_SUBTITLE.master}
                toggle={<LevelToggle options={levels} value={masterLevel} onChange={setMasterLevel} />}
                features={getDigitalPackageFeatures("master", masterLevel)}
                cta={ownsAtLeast(masterLevel, "master") ? ownedLabel(masterLevel, "master") : "Paketi Seç"}
                disabled={ownsAtLeast(masterLevel, "master")}
                onSelect={() => onSelect(`${masterLevel.toLowerCase()}-master`)}
              />
            </>
          ) : (
            <>
              <PlanCard
                label={singleLevel}
                name="Tek Seviye"
                price={formatPrice(`live-${singleLevel.toLowerCase()}`)}
                toggle={<LevelToggle options={levels} value={singleLevel} onChange={setSingleLevel} />}
                features={[
                  `Toplam 56 ders kapsamlı ${singleLevel} eğitimi`,
                  "20 ders öğretmen rehberliğinde sınav hazırlığı",
                  "Tüm ders kayıtlarına erişim",
                  "Dijital öğrenci paneli (Çalışma sayfaları, ustalık testleri, kelime oyunu)",
                  "Cümle Çalışması ile konuşma pratiği",
                  "Ödev takibi ve öğretmen geri bildirimi",
                  "Orijinal sınavla birebir aynı dijital denemeler",
                ]}
                cta="Paketi Seç"
                onSelect={() => onSelect(`live-${singleLevel.toLowerCase()}`)}
              />
              <PlanCard
                label={doubleLevel}
                name="Hızlandırılmış"
                price={formatPrice(doubleSlug)}
                highlight
                toggle={
                  <LevelToggle
                    options={["A1+A2", "A2+B1"] as DoubleLevel[]}
                    value={doubleLevel}
                    onChange={setDoubleLevel}
                    dark
                  />
                }
                features={[
                  "72 canlı Zoom dersi (2 seviye)",
                  "40 ders öğretmen rehberliğinde sınav hazırlığı",
                  "Toplam 112 ders kapsamlı eğitim",
                  "Tüm ders kayıtlarına sınırsız erişim",
                  "Dijital öğrenci paneli (PDF, ustalık testleri, kelime oyunu)",
                  "Cümle Çalışması ile konuşma pratiği",
                  "Ödev takibi ve öğretmen geri bildirimi",
                ]}
                cta="Paketi Seç"
                onSelect={() => onSelect(doubleSlug)}
              />
              <PlanCard
                label="A1 + A2 + B1"
                name="Tam Hazırlık"
                price={formatPrice("live-a1-a2-b1")}
                features={[
                  "108 canlı Zoom dersi (3 seviye)",
                  "60 ders öğretmen rehberliğinde sınav hazırlığı",
                  "Toplam 168 ders kapsamlı eğitim",
                  "Tüm ders kayıtlarına sınırsız erişim",
                  "Dijital öğrenci paneli (PDF, ustalık testleri, kelime oyunu)",
                  "Cümle Çalışması ile konuşma pratiği",
                  "Ödev takibi ve öğretmen geri bildirimi",
                ]}
                cta="Paketi Seç"
                onSelect={() => onSelect("live-a1-a2-b1")}
              />
            </>
          )}
        </div>

        {step === "digital" && (
          <p className="mt-5 text-center text-xs font-semibold text-slate-600">
            <span className="mr-1 rounded-full bg-orange-100 px-1.5 py-0.5 text-[10px] font-black uppercase text-orange-700">Ekstra</span>
            Gelişim'de Başlangıç'a göre, Zirve'de Gelişim'e göre fazladan gelen avantajlar.
          </p>
        )}
        <p className="mt-3 text-center text-xs text-slate-500">
          Kredi kartıyla güvenli ödeme · Ödeme onaylandıktan sonra paketin panelinde otomatik açılır
        </p>
      </div>
    </div>
  );
}
