import type { ReactNode } from "react";
import Footer from "@/app/components/Footer";
import { A1_COURSE, formatTL } from "@/lib/billing/a1-live-campaign";
import { A1_SALE_PRICE } from "@/lib/billing/a1-sale";
import { ORGANIZATION_LD, breadcrumbLd, faqLd, type QA } from "@/lib/seo";
import Faq from "./Faq";
import JsonLd from "./JsonLd";
import SampleLesson from "./SampleLesson";
import SystemProof from "./SystemProof";

// Google'dan gelen ziyaretçi için konu sayfası çerçevesi (online kurs, aile birleşimi, Goethe, telc).
const RELATED = [
  ["/online-almanca-kursu", "Online Almanca kursu"],
  ["/aile-birlesimi-a1-almanca-kursu", "Aile birleşimi A1 kursu"],
  ["/goethe-a1-sinavi-hazirlik", "Goethe A1 sınavına hazırlık"],
  ["/telc-sinavi-hazirlik", "telc sınavına hazırlık"],
  ["/a1-canli-kurs", "A1 canlı online kurs"],
  ["/almanca-seviye-tespit-sinavi", "Ücretsiz seviye testi"],
] as const;

export default function SeoLanding({
  path,
  crumb,
  h1,
  lead,
  children,
  faq,
  cta = { href: "/a1-canli-kurs", label: "A1 canlı kursu incele" },
  secondary = { href: "/register?level=A1&package=starter&free=true", label: "Ücretsiz hesap aç" },
  showCourse = true,
}: {
  path: string;
  crumb: string;
  h1: string;
  lead: string;
  children: ReactNode;
  faq: QA[];
  cta?: { href: string; label: string };
  secondary?: { href: string; label: string };
  showCourse?: boolean;
}) {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F5F8FD] text-[#121D34]">
      <JsonLd data={[ORGANIZATION_LD, breadcrumbLd(crumb, path), faqLd(faq)]} />
      <header className="border-b border-[#E3E9F5] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3 sm:py-4">
          <a href="/" className="shrink-0" aria-label="Almanca Okulum ana sayfa">
            <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-9 w-auto object-contain sm:h-11" />
          </a>
          <a href="/login" className="whitespace-nowrap rounded-xl border border-[#DCE4F5] px-3.5 py-2 text-[15px] font-bold text-[#224DE2] hover:border-[#224DE2] sm:px-5">
            Giriş yap
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 pb-10 pt-5 sm:pt-8">
        <nav aria-label="breadcrumb" className="text-xs font-bold text-slate-500">
          <a href="/" className="hover:text-[#224DE2]">
            Ana Sayfa
          </a>{" "}
          › <span className="text-slate-800">{crumb}</span>
        </nav>
        <div className="mt-4 grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-10">
          <div>
            <h1 className="text-[2.1rem] font-black leading-[1.08] tracking-tight sm:text-5xl">{h1}</h1>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{lead}</p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <a href={cta.href} className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#224DE2] px-6 text-base font-black text-white hover:bg-[#1a3fc0]">
                {cta.label}
              </a>
              <a href={secondary.href} className="inline-flex min-h-12 items-center justify-center rounded-2xl border-2 border-[#C9D6F3] bg-white px-6 text-base font-black text-[#224DE2] hover:border-[#224DE2]">
                {secondary.label}
              </a>
            </div>
          </div>
          <SampleLesson />
        </div>
      </section>

      <article className="mx-auto max-w-5xl space-y-8 px-4 pb-12 text-[16px] leading-7 text-slate-700 [&_a]:font-bold [&_a]:text-[#224DE2] [&_a]:underline [&_h2]:text-2xl [&_h2]:font-black [&_h2]:text-[#121D34] sm:[&_h2]:text-3xl [&_li]:mt-1.5 [&_p]:mt-3 [&_p]:max-w-3xl [&_td]:border-t [&_td]:border-[#E3E9F5] [&_td]:px-3 [&_td]:py-2.5 [&_th]:px-3 [&_th]:py-2.5 [&_th]:text-left [&_ul]:mt-3 [&_ul]:max-w-3xl [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </article>

      <SystemProof />

      {showCourse && (
        <section className="mx-auto max-w-5xl px-4 pb-10">
          <div className="flex flex-col gap-4 rounded-3xl bg-gradient-to-r from-[#224DE2] to-[#3B6CF5] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h2 className="text-xl font-black sm:text-2xl">Rifat Hoca ile A1 canlı online kurs</h2>
              <p className="mt-1 text-white/90">
                {A1_COURSE.termStart} başlıyor · {A1_COURSE.hours} · {A1_COURSE.totalLessons} ders · {formatTL(A1_SALE_PRICE)}
              </p>
            </div>
            <a href="/a1-canli-kurs" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-2xl bg-white px-6 font-black text-[#224DE2] hover:bg-orange-50">
              Kursu incele
            </a>
          </div>
        </section>
      )}

      <Faq items={faq} />

      <nav aria-label="İlgili sayfalar" className="mx-auto max-w-5xl px-4">
        <h2 className="text-lg font-black">Bunlar da işine yarayabilir</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {RELATED.filter(([href]) => href !== path).map(([href, label]) => (
            <li key={href}>
              <a href={href} className="inline-flex rounded-xl border border-[#DCE4F5] bg-white px-3.5 py-2 text-sm font-bold text-[#224DE2] hover:border-[#224DE2]">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <Footer />
    </main>
  );
}

export function InfoTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="mt-4 max-w-3xl overflow-x-auto rounded-2xl border border-[#DCE4F5] bg-white">
      <table className="w-full text-[15px]">
        <thead className="bg-[#EAF0FE] text-sm">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, k) => (
                <td key={k}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
