"use client";

// Panel → "Öğrenci Belgesi" sekmesi: belgenin ne işe yaradığı, 3 dilde örnek belge ve talep kartı.
// Örnek görseller/PDF'ler public/belge/ altında; şablon değişirse yeniden üretilmeli
// (lib/documents/pdf.ts → renderStudentDocumentPdf({ sample: true, … }) → pdftoppm → jpg).

import { useState, type ReactNode } from "react";

const SAMPLES = [
  { lang: "tr", label: "Türkçe", title: "Kursiyer Belgesi" },
  { lang: "de", label: "Almanca", title: "Kursbescheinigung" },
  { lang: "en", label: "İngilizce", title: "Certificate of Enrolment" },
] as const;

export default function StudentDocumentTab({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<(typeof SAMPLES)[number]["lang"] | null>(null);
  const sample = SAMPLES.find((s) => s.lang === lang);

  return (
    <section className="mb-8 space-y-4">
      {/* Ne işe yarar? */}
      <div className="rounded-3xl bg-white p-5 shadow-lg sm:p-6">
        <h2 className="text-xl font-black text-slate-900 sm:text-2xl">Öğrenci belgesi ne işe yarar?</h2>
        <p className="mt-2 text-sm leading-6 text-slate-700 sm:text-base">
          Öğrenci belgesi, Almanca Okulum’da <b>Almanca kursuna kayıtlı olduğunu ve derslere devam ettiğini</b> gösteren bir
          kurs belgesidir. Gerektiğinde kurumlara ibraz edebilirsin.
        </p>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <li className="flex gap-3 rounded-2xl bg-blue-50 p-3.5 text-sm leading-6 text-slate-700">
            <span aria-hidden className="text-xl">🎓</span>
            <span>
              <b className="text-slate-900">Yurt dışı üniversite ve okul başvuruları:</b> Bazı okullar ön koşul olarak yalnızca Almanca kursu
              gördüğünü belgelemeni ister. Bu belge tam olarak bunu gösterir.
            </span>
          </li>
          <li className="flex gap-3 rounded-2xl bg-blue-50 p-3.5 text-sm leading-6 text-slate-700">
            <span aria-hidden className="text-xl">🏢</span>
            <span>
              <b className="text-slate-900">İşveren ve diğer kurumlar:</b> Almanca eğitimi aldığını göstermen gereken her yerde ibraz
              edebilirsin.
            </span>
          </li>
          <li className="flex gap-3 rounded-2xl bg-blue-50 p-3.5 text-sm leading-6 text-slate-700">
            <span aria-hidden className="text-xl">🔎</span>
            <span>
              <b className="text-slate-900">Karekodla doğrulanır:</b> Belgeyi alan kurum karekodu okutarak ya da belge kodunu girerek
              gerçekliğini internetten kontrol edebilir.
            </span>
          </li>
          <li className="flex gap-3 rounded-2xl bg-blue-50 p-3.5 text-sm leading-6 text-slate-700">
            <span aria-hidden className="text-xl">🌍</span>
            <span>
              <b className="text-slate-900">Türkçe veya Almanca:</b> Belgeyi başvuracağın kuruma uygun dilde alabilirsin.
            </span>
          </li>
        </ul>
        <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
          <b>Bilmen gerekenler:</b> Bu belge bir dil yeterlilik belgesi ya da sınav sertifikası değildir; Goethe, telc veya ÖSD sertifikasının
          yerine geçmez. Vize başvurularında dil yeterliliği belgesi olarak kabul edilmez. Kurs gördüğünü gösteren bir belgedir.
        </p>
      </div>

      {/* Örnek belge */}
      <div className="rounded-3xl bg-white p-5 shadow-lg sm:p-6">
        <h2 className="text-lg font-black text-slate-900 sm:text-xl">Örnek belge</h2>
        <p className="mt-1 text-sm text-slate-600">Hangi dilde görmek istiyorsan ona dokun.</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {SAMPLES.map((s) => (
            <button
              key={s.lang}
              type="button"
              data-role="sample-doc"
              aria-pressed={lang === s.lang}
              onClick={() => setLang(lang === s.lang ? null : s.lang)}
              className={`min-h-12 rounded-2xl border-2 px-2 py-2 text-sm font-black transition ${
                lang === s.lang
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-blue-100 bg-blue-50 text-blue-700 hover:border-blue-300"
              }`}
            >
              📄 {s.label}
            </button>
          ))}
        </div>

        {sample && (
          <figure className="mt-4">
            <img
              src={`/belge/ornek-belge-${sample.lang}.jpg`}
              alt={`Örnek öğrenci belgesi (${sample.label}): ${sample.title}`}
              width={800}
              height={1131}
              className="mx-auto w-full max-w-xl rounded-2xl border border-slate-200 shadow-md"
            />
            <figcaption className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs text-slate-500">
              <span>Örnektir; bilgiler temsilîdir. Gerçek belgede senin bilgilerin ve imza yer alır.</span>
              {sample.lang === "en" && (
                <span className="basis-full font-bold text-amber-700">
                  İngilizce belge talebi henüz açılmadı; şu an Türkçe veya Almanca belge alabilirsin.
                </span>
              )}
              <a
                href={`/belge/ornek-belge-${sample.lang}.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-black text-blue-600 hover:underline"
              >
                PDF olarak aç ↗
              </a>
            </figcaption>
          </figure>
        )}
      </div>

      {/* Talep kartı (mevcut) */}
      {children}
    </section>
  );
}
