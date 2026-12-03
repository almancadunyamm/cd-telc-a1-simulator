"use client";

// Panel → "Öğrenci Belgesi" sekmesi: belgenin ne işe yaradığı, Türkçe / Almanca örnek belge ve talep kartı.
// Örnek görseller/PDF'ler public/belge/ altında; şablon değişirse yeniden üretilmeli
// (lib/documents/pdf.ts → renderStudentDocumentPdf({ sample: true, … }) → pdftoppm → jpg).

import { useState, type ReactNode } from "react";
import { MyCertificates } from "./CertificateFlow";

const SAMPLES = [
  { lang: "tr", label: "Türkçe", title: "Kursiyer Belgesi" },
  { lang: "de", label: "Almanca", title: "Kursbescheinigung" },
] as const;

// Kurs tamamlama sertifikası örnekleri (kullanıcının gönderdiği tasarımın vektör hâli: lib/documents/certificate-pdf.ts)
const CERT_LANGS = [
  { lang: "tr", label: "Türkçe" },
  { lang: "de", label: "Almanca" },
] as const;
export default function StudentDocumentTab({ level, username, children }: { level: string; username: string; children: ReactNode }) {
  // Örnek sertifika öğrencinin seviyesinde gösterilir (A1 / A2 / B1)
  const lv = ["A1", "A2", "B1"].includes(level) ? level.toLowerCase() : "a1";
  const CERT_SAMPLES = CERT_LANGS.map((c) => ({
    ...c,
    image: `/belge/ornek-sertifika-${lv}-${c.lang}.jpg`,
    pdf: `/belge/ornek-sertifika-${lv}-${c.lang}.pdf`,
  }));
  const [lang, setLang] = useState<(typeof SAMPLES)[number]["lang"] | null>(null);
  const sample = SAMPLES.find((s) => s.lang === lang);
  const [certLang, setCertLang] = useState<string | null>(null);
  const cert = CERT_SAMPLES.find((c) => c.lang === certLang);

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
        <div className="mt-3 grid grid-cols-2 gap-2">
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

      {/* Kurs tamamlama sertifikası */}
      <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-white to-orange-50 p-5 shadow-lg ring-1 ring-amber-100 sm:p-6">
        <p className="text-xs font-black uppercase tracking-widest text-amber-600">Kursu bitirenlere</p>
        <h2 className="mt-1 text-xl font-black text-slate-900 sm:text-2xl">🏅 Kurs tamamlama sertifikası</h2>
        <p className="mt-2 text-sm leading-6 text-slate-700 sm:text-base">
          Kursunu tamamlayan öğrencilerimize, o seviyede Almanca kursunu bitirdiklerini gösteren bir sertifika veriyoruz.
        </p>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-3.5 text-sm leading-6 text-slate-700 ring-1 ring-amber-100">
            <p className="font-black text-slate-900">Kimler alabilir?</p>
            <ul className="mt-1 space-y-1">
              <li>💎 <b>Gelişim</b> veya <b>Zirve</b> paketi öğrencileri</li>
              <li>📊 Panelin <b>İlerleme</b> bölümünde o seviyeyi <b>%100</b> tamamlayanlar <b>belge sınavına</b> girer</li>
              <li>🏅 Sınavı geçen, sertifikasını buradan <b>Türkçe veya Almanca</b> indirir</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-3.5 text-sm leading-6 text-slate-700 ring-1 ring-amber-100">
            <p className="font-black text-slate-900">Nerede işine yarar?</p>
            <ul className="mt-1 space-y-1">
              <li>🎓 Yurt dışı okul başvurularında ön kabul için Almanca kursu aldığını göstermek istediğinde (bazı okullar bunu yeterli görür)</li>
              <li>🏢 Almanca eğitimi aldığını başka kurumlara belgelemen gerektiğinde</li>
            </ul>
          </div>
        </div>
        <p className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
          <b>Bilmen gerekenler:</b> Sertifika, dil kursu aldığını gösterir; vize başvurularında istenen telc veya Goethe gibi sınav
          sertifikalarının yerine geçmez.
        </p>
        <MyCertificates username={username} />
        {CERT_SAMPLES.length > 0 && (
          <div className="mt-4">
            <p className="text-sm font-black text-slate-900">Örnek {level} sertifikası</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {CERT_SAMPLES.map((c) => (
                <button
                  key={c.lang}
                  type="button"
                  data-role="sample-cert"
                  aria-pressed={certLang === c.lang}
                  onClick={() => setCertLang(certLang === c.lang ? null : c.lang)}
                  className={`min-h-12 rounded-2xl border-2 px-2 py-2 text-sm font-black transition ${
                    certLang === c.lang
                      ? "border-amber-500 bg-amber-500 text-white"
                      : "border-amber-200 bg-white text-amber-700 hover:border-amber-400"
                  }`}
                >
                  🏅 {c.label}
                </button>
              ))}
            </div>
            {cert && (
              <figure className="mt-4">
                <img
                  src={cert.image}
                  alt={`Örnek kurs tamamlama sertifikası (${cert.label})`}
                  className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 shadow-md"
                />
                <figcaption className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs text-slate-500">
                  <span>Örnektir; bilgiler temsilîdir.</span>
                  <a href={cert.pdf} download className="font-black text-amber-700 hover:underline">
                    ⬇ Örneği indir (PDF)
                  </a>
                </figcaption>
              </figure>
            )}
          </div>
        )}
      </div>

      {/* Talep kartı (mevcut) */}
      {children}
    </section>
  );
}
