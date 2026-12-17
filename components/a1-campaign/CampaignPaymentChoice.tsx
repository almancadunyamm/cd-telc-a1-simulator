"use client";

// A1 canlı kurs kampanyası: kayıttan sonra ödeme yöntemi seçimi.
// Peşin → banka havalesi (IBAN + dekontu WhatsApp'tan gönder), Kredi kartı → PayTR penceresi.

import { useState } from "react";
import {
  A1_CAMPAIGN_CARD_SLUG,
  A1_CAMPAIGN_PRICES,
  BANK_TRANSFER,
  formatTL,
  whatsappLink,
} from "@/lib/billing/a1-live-campaign";

type Method = "havale" | "kart" | null;

type Props = {
  username: string;
  displayName: string;
  /** Kredi kartı seçilince PayTR penceresini açar */
  onCardPayment: (slug: string) => void;
  /** Havale seçildiğinde (sipariş kaydı gerekiyorsa) çağrılır */
  onHavaleSelected?: () => void;
};

export default function CampaignPaymentChoice({ username, displayName, onCardPayment, onHavaleSelected }: Props) {
  const [method, setMethod] = useState<Method>(null);
  const [copied, setCopied] = useState(false);
  const hasIban = BANK_TRANSFER.iban.trim().length > 0;

  const who = [displayName, username].filter(Boolean).join(" – ");

  const dekontText =
    `Merhaba, A1 Canlı Online Kurs için peşin ödememi (${formatTL(A1_CAMPAIGN_PRICES.pesin)}) banka havalesiyle yaptım. ` +
    `Dekontum ekte.\nAd soyad / e-posta: ${who}`;
  const askIbanText =
    `Merhaba, A1 Canlı Online Kurs'a kaydoldum ve peşin (${formatTL(A1_CAMPAIGN_PRICES.pesin)}) banka havalesiyle ödemek istiyorum. ` +
    `Banka bilgilerini gönderebilir misiniz?\nAd soyad / e-posta: ${who}`;

  function pickHavale() {
    setMethod("havale");
    onHavaleSelected?.();
  }

  async function copyIban() {
    try {
      await navigator.clipboard.writeText(BANK_TRANSFER.iban.replace(/\s+/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* kopyalama desteklenmiyorsa sessizce geç */
    }
  }

  const selStyle = (on: boolean) =>
    on
      ? { borderColor: "#2563eb", backgroundColor: "#eff6ff", boxShadow: "0 0 0 3px #bfdbfe" }
      : { borderColor: "#e2e8f0", backgroundColor: "#ffffff" };

  const optionBase =
    "w-full rounded-2xl border-2 p-4 text-left transition focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200";

  return (
    <div className="text-left" data-role="a1-campaign-payment">
      <p className="text-center text-xs font-black uppercase tracking-wide text-orange-600">A1 Canlı Online Kurs</p>
      <h1 className="mt-1 text-center text-2xl font-black text-slate-900">Ödeme yöntemini seç</h1>
      <p className="mt-2 text-center text-sm leading-6 text-slate-600">
        Hesabın oluşturuldu. Ödemen onaylanınca kursun açılır.
      </p>

      <div className="mt-5 grid gap-3" role="radiogroup" aria-label="Ödeme yöntemi">
        <button
          type="button"
          role="radio"
          aria-checked={method === "havale"}
          onClick={pickHavale}
          style={selStyle(method === "havale")}
          className={`${optionBase} ${method === "havale" ? "border-blue-600 bg-blue-50" : "border-slate-200 bg-white hover:border-blue-300"}`}
        >
          <span className="flex items-start justify-between gap-3">
            <span>
              <span className="block font-black text-slate-900">🏦 Peşin ödeme (banka havalesi)</span>
              <span className="mt-1 block text-xs leading-5 text-slate-600">
                En avantajlı seçenek. Havale / EFT ile öde, dekontu WhatsApp'tan gönder.
              </span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-lg font-black text-blue-700">{formatTL(A1_CAMPAIGN_PRICES.pesin)}</span>
              <span className="block text-[11px] font-bold text-emerald-700">
                {formatTL(A1_CAMPAIGN_PRICES.card - A1_CAMPAIGN_PRICES.pesin)} indirimli
              </span>
            </span>
          </span>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={method === "kart"}
          onClick={() => setMethod("kart")}
          style={selStyle(method === "kart")}
          className={`${optionBase} ${method === "kart" ? "border-blue-600 bg-blue-50" : "border-slate-200 bg-white hover:border-blue-300"}`}
        >
          <span className="flex items-start justify-between gap-3">
            <span>
              <span className="block font-black text-slate-900">💳 Kredi kartı</span>
              <span className="mt-1 block text-xs leading-5 text-slate-600">
                Güvenli ödeme sayfasında kartınla öde. İstersen taksitlendirebilirsin.
              </span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-lg font-black text-blue-700">{formatTL(A1_CAMPAIGN_PRICES.card)}</span>
              <span className="block text-[11px] font-bold text-slate-500">
                {A1_CAMPAIGN_PRICES.installments} taksitte aylık {formatTL(A1_CAMPAIGN_PRICES.monthly)}
              </span>
            </span>
          </span>
        </button>
      </div>

      {method === "havale" && (
        <div className="mt-4 rounded-2xl border border-blue-100 bg-white p-4" data-role="havale-info">
          {hasIban ? (
            <>
              <p className="text-sm font-black text-slate-900">Banka bilgileri</p>
              <dl className="mt-2 space-y-1.5 text-sm">
                {BANK_TRANSFER.recipient && (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="text-slate-500">Alıcı:</dt>
                    <dd className="font-bold text-slate-900">{BANK_TRANSFER.recipient}</dd>
                  </div>
                )}
                {BANK_TRANSFER.bank && (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="text-slate-500">Banka:</dt>
                    <dd className="font-bold text-slate-900">{BANK_TRANSFER.bank}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-slate-500">IBAN:</dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="break-all font-mono text-[15px] font-bold text-slate-900">{BANK_TRANSFER.iban}</span>
                    <button
                      type="button"
                      onClick={copyIban}
                      className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-black text-slate-700 hover:bg-slate-50"
                    >
                      {copied ? "Kopyalandı ✓" : "Kopyala"}
                    </button>
                  </dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-slate-500">Tutar:</dt>
                  <dd className="font-bold text-slate-900">{formatTL(A1_CAMPAIGN_PRICES.pesin)}</dd>
                </div>
              </dl>
              <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Açıklama kısmına <b>adını soyadını</b> ve <b>{username || "e-posta adresini"}</b> yaz.
              </p>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-xs leading-5 text-slate-600">
                <li>Havaleyi / EFT'yi yap.</li>
                <li>Dekontu aşağıdaki butonla WhatsApp'tan bize gönder.</li>
                <li>Ödemeni kontrol edip kursunu açıyoruz, sana haber veriyoruz.</li>
              </ol>
              <a
                href={whatsappLink(dekontText)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-black text-white hover:bg-[#1ebe5a]"
              >
                📎 Dekontu WhatsApp'tan gönder
              </a>
            </>
          ) : (
            <>
              <p className="text-sm font-black text-slate-900">Banka bilgilerini WhatsApp'tan gönderiyoruz</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs leading-5 text-slate-600">
                <li>Aşağıdaki butonla bize yaz, banka bilgilerini hemen gönderelim.</li>
                <li>{formatTL(A1_CAMPAIGN_PRICES.pesin)} havaleyi / EFT'yi yap.</li>
                <li>Dekontu aynı WhatsApp yazışmasından gönder; kursunu açıp sana haber verelim.</li>
              </ol>
              <a
                href={whatsappLink(askIbanText)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-black text-white hover:bg-[#1ebe5a]"
              >
                💬 Banka bilgilerini WhatsApp'tan iste
              </a>
            </>
          )}
        </div>
      )}

      {method === "kart" && (
        <div className="mt-4" data-role="kart-info">
          <div className="rounded-2xl border border-blue-100 bg-white p-4 text-xs leading-5 text-slate-600">
            <p>
              Kartından <b className="text-slate-900">{formatTL(A1_CAMPAIGN_PRICES.card)}</b> çekilir.{" "}
              {A1_CAMPAIGN_PRICES.installments} taksite bölersen aylık{" "}
              <b className="text-slate-900">{formatTL(A1_CAMPAIGN_PRICES.monthly)}</b>'ye denk gelir.
            </p>
            <p className="mt-2">
              <b className="text-slate-900">Taksit nasıl yapılır?</b> Ödeme sayfasında kartına uygun taksit seçenekleri
              görünürse oradan seçebilirsin. Görünmezse ödemeden sonra bankanın mobil uygulamasından ya da müşteri
              hizmetlerinden bu harcamayı taksitlendirebilirsin. Taksit koşulları bankana göre değişir.
            </p>
            <p className="mt-2 rounded-xl bg-emerald-50 p-2.5 text-emerald-900">
              Peşin ödemek istersen banka havalesiyle{" "}
              <b>{formatTL(A1_CAMPAIGN_PRICES.pesin)}</b> ödersin.{" "}
              <button type="button" onClick={pickHavale} className="font-black underline">
                Havale bilgilerini göster
              </button>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onCardPayment(A1_CAMPAIGN_CARD_SLUG)}
            className="mt-3 w-full rounded-2xl bg-blue-600 px-5 py-4 text-sm font-black text-white hover:bg-blue-700"
          >
            💳 Kredi kartıyla öde ({formatTL(A1_CAMPAIGN_PRICES.card)})
          </button>
          <p className="mt-2 text-center text-xs leading-5 text-slate-500">
            Ödeme PayTR güvenli ödeme sayfasında yapılır. Ödeme tamamlanınca kursun otomatik açılır.
          </p>
        </div>
      )}
    </div>
  );
}
