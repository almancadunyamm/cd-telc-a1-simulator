"use client";

import { useMemo, useState } from "react";
import "@fontsource/nunito/800.css";
import {
  PARTNER_PACKAGES,
  DIRECT_MAX,
  MULT_MAX,
  calculatePartner,
  scenarioComparison,
  parseNumberInput,
  sanitizeDirect,
  sanitizeMultiplier,
  formatTL,
  formatCount,
  formatPercent,
  formatMult,
  type PartnerPackageKey,
} from "@/lib/partner/calc";

// Renkler ana sayfayla aynı: kırık beyaz zemin, lacivert metin, marka mavisi.
// Koyu tema cihaz ayarına (prefers-color-scheme) göre otomatik uygulanır.
const card = "min-w-0 rounded-2xl border border-[#E3E9F5] bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900";
const label = "text-[15px] font-bold text-[#121D34] dark:text-slate-100";
const muted = "text-sm text-slate-500 dark:text-slate-400";
const nunito = { fontFamily: "'Nunito', ui-rounded, system-ui, sans-serif", fontWeight: 800 } as const;

const MULT_CHOICES = [1, 2, 3, 4, 5];

export default function PartnerCalculator() {
  // Ham metin girişi tutulur; geçerli sayı ayrı tutulur (geçersiz girişte son geçerli değer kullanılır).
  const [directRaw, setDirectRaw] = useState("10");
  const [direct, setDirect] = useState(10);
  const [directError, setDirectError] = useState<string | null>(null);

  const [mult, setMult] = useState(2);
  const [customOpen, setCustomOpen] = useState(false);
  const [customRaw, setCustomRaw] = useState("");
  const [multError, setMultError] = useState<string | null>(null);

  const [pkg, setPkg] = useState<PartnerPackageKey>("ortalama");
  const [selectedGen, setSelectedGen] = useState(1);

  const price = PARTNER_PACKAGES.find((p) => p.key === pkg)!.price;
  const result = useMemo(() => calculatePartner(direct, mult, price), [direct, mult, price]);
  const scenarios = useMemo(() => scenarioComparison(direct, price), [direct, price]);

  function onDirectChange(raw: string) {
    setDirectRaw(raw);
    const n = parseNumberInput(raw);
    if (n === null) {
      setDirectError(raw.trim() === "" ? "Bir sayı girin." : "Yalnızca 0 veya pozitif bir tam sayı girin.");
      return;
    }
    if (!Number.isInteger(n)) {
      setDirectError("Öğrenci sayısı tam sayı olmalı; küsurat dikkate alınmadı.");
    } else if (n > DIRECT_MAX) {
      setDirectError(`En fazla ${formatCount(DIRECT_MAX)} girilebilir; hesaplama ${formatCount(DIRECT_MAX)} ile yapıldı.`);
    } else {
      setDirectError(null);
    }
    setDirect(sanitizeDirect(n));
  }

  function stepDirect(delta: number) {
    const next = sanitizeDirect(direct + delta);
    setDirect(next);
    setDirectRaw(String(next));
    setDirectError(null);
  }

  function onCustomChange(raw: string) {
    setCustomRaw(raw);
    const n = parseNumberInput(raw);
    if (n === null) {
      setMultError(raw.trim() === "" ? "Bir sayı girin." : "Yalnızca 0 veya pozitif bir sayı girin (ör. 2,5).");
      return;
    }
    if (n > MULT_MAX) {
      setMultError(`En fazla ${MULT_MAX} girilebilir; hesaplama ${MULT_MAX} ile yapıldı.`);
    } else {
      setMultError(null);
    }
    setMult(sanitizeMultiplier(n));
  }

  const maxStudents = Math.max(...result.rows.map((r) => r.students), 1);
  const maxScenario = Math.max(...scenarios.map((s) => s.totalEarning), 1);
  const sel = result.rows[selectedGen - 1];

  return (
    <div className="min-h-screen bg-[#F5F8FD] text-[#121D34] dark:bg-slate-950 dark:text-slate-100">
      {/* Üst bar */}
      <header className="border-b border-[#E3E9F5] bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:py-4">
          <a href="/" aria-label="Almanca Okulum ana sayfa" className="shrink-0 rounded-lg dark:bg-white dark:px-2 dark:py-1">
            <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-7 w-auto object-contain min-[380px]:h-8 sm:h-10" />
          </a>
          <span
            data-role="preview-badge"
            className="min-w-0 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-center text-[11px] font-bold leading-tight sm:px-3 sm:text-xs text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300"
          >
            Ön İzleme – Henüz Aktif Değil
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl overflow-x-clip px-4 pb-24 pt-6 sm:pb-16 sm:pt-12">
        {/* Başlık */}
        <section className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wider text-[#224DE2] dark:text-blue-400">AO Partner</p>
          <h1 className="mt-2 text-[26px] leading-tight min-[380px]:text-3xl sm:text-4xl" style={nunito}>
            Almanca Okulum Tavsiye Programı
          </h1>
          <p className="mt-3 text-base text-slate-600 sm:text-lg dark:text-slate-300">
            Tavsiye ağınızın potansiyelini keşfedin ve farklı senaryolarda oluşabilecek komisyonları hesaplayın.
          </p>
        </section>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
          {/* Girişler */}
          <section className={`${card} h-fit min-w-0 lg:sticky lg:top-6`} aria-labelledby="inputs-title">
            <h2 id="inputs-title" className="text-lg font-black">Kazanç hesaplayıcı</h2>

            <div className="mt-5">
              <label htmlFor="direct" className={label}>
                Siz doğrudan kaç ücretli öğrenci kazandırabileceğinizi düşünüyorsunuz?
              </label>
              <div className="mt-2 flex items-stretch gap-2">
                <button type="button" onClick={() => stepDirect(-1)} aria-label="Azalt" className="w-11 rounded-xl border border-[#DCE4F5] text-lg font-bold hover:border-[#224DE2] dark:border-slate-700">−</button>
                <input
                  id="direct"
                  data-role="direct-input"
                  inputMode="numeric"
                  value={directRaw}
                  onChange={(e) => onDirectChange(e.target.value)}
                  onBlur={() => { setDirectRaw(String(direct)); }}
                  aria-invalid={!!directError}
                  aria-describedby="direct-help"
                  className="w-full min-w-0 rounded-xl border border-[#DCE4F5] bg-white px-3 py-2.5 text-center text-lg font-bold outline-none focus:border-[#224DE2] focus:ring-2 focus:ring-[#224DE2]/20 dark:border-slate-700 dark:bg-slate-950"
                />
                <button type="button" onClick={() => stepDirect(1)} aria-label="Artır" className="w-11 rounded-xl border border-[#DCE4F5] text-lg font-bold hover:border-[#224DE2] dark:border-slate-700">+</button>
              </div>
              <p id="direct-help" data-role="direct-error" className={`mt-1.5 text-xs ${directError ? "text-red-600 dark:text-red-400" : "text-slate-500 dark:text-slate-400"}`}>
                {directError ?? `0 ile ${formatCount(DIRECT_MAX)} arasında bir tam sayı.`}
              </p>
            </div>

            <div className="mt-6">
              <p className={label} id="mult-label">
                Sizden sonraki her öğrencinin ortalama kaç yeni ücretli öğrenci kazandırabileceğini düşünüyorsunuz?
              </p>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-labelledby="mult-label">
                {MULT_CHOICES.map((m) => {
                  const active = !customOpen && mult === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      data-role={`mult-${m}`}
                      onClick={() => { setMult(m); setCustomOpen(false); setMultError(null); }}
                      className={`h-11 w-11 rounded-xl border text-base font-bold transition-colors ${active ? "border-[#224DE2] bg-[#224DE2] text-white" : "border-[#DCE4F5] hover:border-[#224DE2] dark:border-slate-700"}`}
                    >
                      {m}
                    </button>
                  );
                })}
                <button
                  type="button"
                  role="radio"
                  aria-checked={customOpen}
                  data-role="mult-custom"
                  onClick={() => { setCustomOpen(true); setCustomRaw(String(mult).replace(".", ",")); }}
                  className={`h-11 rounded-xl border px-4 text-sm font-bold transition-colors ${customOpen ? "border-[#224DE2] bg-[#224DE2] text-white" : "border-[#DCE4F5] hover:border-[#224DE2] dark:border-slate-700"}`}
                >
                  Başka
                </button>
              </div>
              {customOpen && (
                <div className="mt-2">
                  <input
                    data-role="mult-input"
                    inputMode="decimal"
                    autoFocus
                    value={customRaw}
                    onChange={(e) => onCustomChange(e.target.value)}
                    aria-label="Kişi başı ortalama yeni öğrenci sayısı"
                    aria-invalid={!!multError}
                    className="w-full rounded-xl border border-[#DCE4F5] bg-white px-3 py-2.5 text-lg font-bold outline-none focus:border-[#224DE2] focus:ring-2 focus:ring-[#224DE2]/20 dark:border-slate-700 dark:bg-slate-950"
                  />
                  <p data-role="mult-error" className={`mt-1.5 text-xs ${multError ? "text-red-600 dark:text-red-400" : "text-slate-500 dark:text-slate-400"}`}>
                    {multError ?? `0 ile ${MULT_MAX} arasında; ondalık girilebilir (ör. 1,5).`}
                  </p>
                </div>
              )}
            </div>

            <fieldset className="mt-6">
              <legend className={label}>Hangi paket üzerinden hesaplama yapmak istersiniz?</legend>
              <div className="mt-2 grid gap-2">
                {PARTNER_PACKAGES.map((p) => {
                  const active = pkg === p.key;
                  return (
                    <label
                      key={p.key}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 transition-colors ${active ? "border-[#224DE2] bg-[#EAF0FE] dark:bg-blue-500/10" : "border-[#DCE4F5] hover:border-[#224DE2] dark:border-slate-700"}`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="pkg"
                          value={p.key}
                          data-role={`pkg-${p.key}`}
                          checked={active}
                          onChange={() => setPkg(p.key)}
                          className="h-4 w-4 accent-[#224DE2]"
                        />
                        <span className="text-[15px] font-semibold">{p.name}</span>
                      </span>
                      <span className="text-[15px] font-bold tabular-nums">{formatTL(p.price)}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </section>

          {/* Sonuçlar */}
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6">
            <section className={card} aria-labelledby="result-title">
              <h2 id="result-title" className="text-lg font-black">Sonuç</h2>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                <Stat label="Doğrudan kazandırılan öğrenci" value={formatCount(result.directStudents)} role="stat-direct" />
                <Stat label="Dolaylı kazandırılan öğrenci" value={formatCount(result.indirectStudents)} role="stat-indirect" />
                <Stat label="Toplam ücretli öğrenci" value={formatCount(result.totalStudents)} role="stat-total-students" className="col-span-2 sm:col-span-1" />
                <Stat label="Doğrudan satışlardan komisyon" value={formatTL(result.directEarning)} role="stat-direct-earning" />
                <Stat label="Alt kuşaklardan komisyon" value={formatTL(result.indirectEarning)} role="stat-indirect-earning" />
                <div className="col-span-2 rounded-xl bg-[#224DE2] p-4 text-white sm:col-span-1" data-role="stat-total-earning">
                  <p className="text-xs font-semibold text-blue-100">Toplam tahmini brüt kazanç</p>
                  <p className="mt-1 text-2xl tabular-nums" style={nunito}>{formatTL(result.totalEarning)}</p>
                </div>
              </div>

              {/* Kuşak tablosu */}
              <div className="mt-5 sm:mt-6">
                <table className="w-full table-fixed text-left text-[13px] sm:text-sm" data-role="gen-table">
                  <thead>
                    <tr className="border-b border-[#E3E9F5] text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <th className="w-[26%] py-2 pr-1 font-semibold sm:w-auto">Kuşak</th>
                      <th className="py-2 pr-2 text-right font-semibold">Öğrenci</th>
                      <th className="py-2 pr-2 text-right font-semibold">Komisyon</th>
                      <th className="py-2 text-right font-semibold">Kazanç</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((r) => (
                      <tr
                        key={r.generation}
                        onClick={() => setSelectedGen(r.generation)}
                        className={`cursor-pointer border-b border-[#EEF2FA] last:border-0 dark:border-slate-800 ${selectedGen === r.generation ? "bg-[#F5F8FD] dark:bg-slate-800/60" : ""}`}
                      >
                        <td className="py-2.5 pr-2 font-semibold">
                          {r.generation}. kuşak{r.generation === 1 && <span className="ml-1 hidden font-normal sm:inline text-slate-500 dark:text-slate-400">(doğrudan)</span>}
                        </td>
                        <td className="py-2.5 pr-2 text-right tabular-nums">{formatCount(r.students)}</td>
                        <td className="py-2.5 pr-2 text-right tabular-nums">{formatPercent(r.rate)}</td>
                        <td className="py-2.5 text-right font-semibold tabular-nums">{formatTL(r.earning)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-[#E3E9F5] font-bold dark:border-slate-700">
                      <td className="py-2.5 pr-2">Toplam</td>
                      <td className="py-2.5 pr-2 text-right tabular-nums">{formatCount(result.totalStudents)}</td>
                      <td className="py-2.5 pr-2 text-right tabular-nums"><span className="sm:hidden">≤ %30</span><span className="hidden sm:inline">en fazla %30</span></td>
                      <td className="py-2.5 text-right tabular-nums">{formatTL(result.totalEarning)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </section>

            {/* Ağ görselleştirmesi */}
            <section className={card} aria-labelledby="net-title">
              <h2 id="net-title" className="text-lg font-black">Tavsiye ağınız kuşak kuşak</h2>
              <p className={`mt-1 ${muted}`}>Her satır bir kuşağı gösterir. Ayrıntısını görmek için bir kuşağa dokunun.</p>

              <div className="mt-5 flex flex-col items-start">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#121D34] text-xs font-bold text-white dark:bg-white dark:text-slate-900">Siz</span>
                </div>
                {result.rows.map((r) => {
                  const ratio = Math.log10(r.students + 1) / Math.log10(maxStudents + 1);
                  const active = selectedGen === r.generation;
                  const dots = Math.min(Math.round(r.students), 6);
                  return (
                    <div key={r.generation} className="flex w-full flex-col items-start">
                      <span className="ml-5 h-3 w-px bg-[#C9D5F0] dark:bg-slate-700" aria-hidden="true" />
                      <button
                        type="button"
                        data-role={`net-gen-${r.generation}`}
                        aria-pressed={active}
                        onClick={() => setSelectedGen(r.generation)}
                        className={`flex w-full min-w-0 items-center gap-2 rounded-xl border px-2 py-2 text-left sm:gap-3 sm:px-3 transition-colors ${active ? "border-[#224DE2] bg-[#EAF0FE] dark:bg-blue-500/10" : "border-transparent hover:bg-[#F5F8FD] dark:hover:bg-slate-800/60"}`}
                      >
                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${active ? "bg-[#224DE2] text-white" : "bg-[#EAF0FE] text-[#224DE2] dark:bg-slate-800 dark:text-blue-300"}`}>
                          {r.generation}
                        </span>
                        <span className="relative h-6 min-w-0 flex-1 overflow-hidden rounded-full bg-[#F0F4FB] dark:bg-slate-800">
                          <span
                            className="absolute inset-y-0 left-0 flex items-center gap-1 overflow-hidden rounded-full bg-[#224DE2]/85 pl-2 transition-[width] duration-300"
                            style={{ width: `${Math.max(r.students > 0 ? 8 : 0, ratio * 100)}%` }}
                          >
                            {Array.from({ length: dots }).map((_, i) => (
                              <span key={i} className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/80" />
                            ))}
                          </span>
                        </span>
                        <span className="w-16 shrink-0 text-right text-sm font-bold tabular-nums sm:w-24">{formatCount(r.students)}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
              <p className={`mt-3 text-xs ${muted}`}>Çubuk uzunlukları logaritmik ölçektedir; büyük kuşaklar okunabilsin diye sıkıştırılmıştır.</p>

              {sel && (
                <div data-role="net-detail" className="mt-4 break-words rounded-xl bg-[#F5F8FD] p-4 text-sm dark:bg-slate-800/60">
                  <p className="font-bold">{sel.generation}. kuşak{sel.generation === 1 ? " (doğrudan kazandırdıklarınız)" : ""}</p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    {sel.generation === 1
                      ? `${formatCount(direct)} öğrenci`
                      : `${formatCount(direct)} × ${formatMult(mult)}${sel.generation > 2 ? `^${sel.generation - 1}` : ""} = ${formatCount(sel.students)} öğrenci`}
                    {" · "}
                    {formatCount(sel.students)} × {formatTL(price)} × {formatPercent(sel.rate)} = <strong className="text-[#121D34] dark:text-white">{formatTL(sel.earning)}</strong>
                  </p>
                </div>
              )}
            </section>

            {/* Senaryo karşılaştırması */}
            <section className={card} aria-labelledby="sc-title">
              <h2 id="sc-title" className="text-lg font-black">Senaryo karşılaştırması</h2>
              <p className={`mt-1 ${muted}`}>
                Doğrudan {formatCount(direct)} öğrenci ve {PARTNER_PACKAGES.find((p) => p.key === pkg)!.name.toLowerCase()} ({formatTL(price)}) sabit; yalnızca kişi başı yeni öğrenci sayısı değişiyor.
              </p>
              <div className="mt-5 grid gap-3" data-role="scenarios">
                {scenarios.map((s) => {
                  const active = !customOpen && mult === s.multiplier;
                  const w = (s.totalEarning / maxScenario) * 100;
                  return (
                    <div key={s.multiplier} data-role={`scenario-${s.multiplier}`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                        <span className={active ? "font-bold text-[#224DE2] dark:text-blue-400" : "font-semibold"}>
                          Her öğrenci {s.multiplier} kişi kazandırırsa
                        </span>
                        <span className="tabular-nums">
                          <span className="text-slate-500 dark:text-slate-400">{formatCount(s.totalStudents)} öğrenci · </span>
                          <strong>{formatTL(s.totalEarning)}</strong>
                        </span>
                      </div>
                      <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-[#F0F4FB] dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full transition-[width] duration-300 ${active ? "bg-[#224DE2]" : "bg-[#9DB3EF] dark:bg-blue-400/50"}`}
                          style={{ width: `${s.totalEarning > 0 ? Math.max(0.6, w) : 0}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className={`mt-3 text-xs ${muted}`}>Bu grafik doğrusal ölçektedir: farklar gerçek oranlarıyla gösterilir.</p>
            </section>

            {/* Açıklama */}
            <p data-role="disclaimer" className="rounded-xl border border-[#E3E9F5] bg-white p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              Bu hesaplama tamamen varsayımsal olup gerçek satış veya gelir garantisi içermez. Program henüz aktif değildir. Komisyon oranları ve katılım koşulları değişebilir.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#E3E9F5] py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © {new Date().getFullYear()} Almanca Okulum · AO Partner ön izleme
      </footer>
    </div>
  );
}

function Stat({ label, value, role, className = "" }: { label: string; value: string; role: string; className?: string }) {
  return (
    <div className={`min-w-0 rounded-xl bg-[#F5F8FD] p-3 sm:p-4 dark:bg-slate-800/60 ${className}`} data-role={role}>
      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 break-words text-lg font-black tabular-nums sm:text-xl">{value}</p>
    </div>
  );
}
