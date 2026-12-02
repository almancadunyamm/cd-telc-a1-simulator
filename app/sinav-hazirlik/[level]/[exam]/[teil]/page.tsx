import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicShell, { SITE_URL } from "@/components/exam-prep/PublicShell";
import PanelLink from "@/components/exam-prep/PanelLink";
import LibraryShowcase from "@/components/exam-prep/LibraryShowcase";
import MaskotTip from "@/components/MaskotTip";
import { findPublicExam, teilSlug } from "@/components/exam-prep/exams-config";

type Params = Promise<{ level: string; exam: string; teil: string }>;

async function resolve(params: Params) {
  const { level, exam, teil } = await params;
  const found = findPublicExam(level, exam);
  if (!found) return null;
  const teilIndex = found.exam.teile.findIndex((t) => teilSlug(t) === teil);
  if (teilIndex < 0) return null;
  return { ...found, teilIndex, teil: found.exam.teile[teilIndex] };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const { exam, teil, level } = r;
  const url = `${SITE_URL}/sinav-hazirlik/${level.toLowerCase()}/${exam.key}/${teilSlug(teil)}`;
  const short = `${exam.name} ${level} ${teil.title.replace(",", "")}`;
  return {
    title: `${exam.full} ${teil.title} – Übungen als PDF | Almanca Okulum`,
    description: `${short}: ücretsiz PDF çalışma sayfası – ${teil.desc}. Gerçek sınav formatında, strateji ipuçları; dijital çözüm ve Türkçe açıklamalar ücretsiz üyelikte.`,
    alternates: { canonical: url },
    openGraph: { title: `${short} – Übungen als PDF`, url, type: "article" },
  };
}

export default async function TeilPage({ params }: { params: Params }) {
  const r = await resolve(params);
  if (!r) notFound();
  const { level, exam, teil, teilIndex } = r;
  const examHref = `/sinav-hazirlik/${level.toLowerCase()}/${exam.key}`;
  const pdfHref = `/calisma-sayfalari/sinav/${level.toLowerCase()}-${exam.key}-${teilSlug(teil)}.pdf`;

  return (
    <PublicShell
      crumbs={[
        { label: "Ana Sayfa", href: "/" },
        { label: "Sınav Hazırlık", href: "/sinav-hazirlik" },
        { label: exam.full, href: examHref },
        { label: teil.title },
      ]}
    >
      <header className="mb-4">
        <h1 className="text-2xl font-black leading-tight text-slate-900 md:text-3xl">
          {exam.full} · <span lang="de">{teil.title}</span>
          <span className="block text-base font-bold text-slate-500 md:text-lg">Übungen · ücretsiz PDF çalışma sayfası ve dijital alıştırma</span>
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {teil.desc}
          {teil.points ? ` · Sınavda: ${teil.points}` : ""}
        </p>
      </header>

      <MaskotTip
        greeting="Hallo! 👋"
        message={`Bu bölümü üç yoldan çalışabilirsin: örnek alıştırmayı PDF olarak indir, ücretsiz üye olup ${teil.sets.length} alıştırmanın hepsini dijital çöz ya da ${level} video derslerine göz at.`}
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <a
          href={pdfHref}
          download
          className="group flex flex-col rounded-3xl border-2 border-emerald-300 bg-emerald-50 p-4 transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <span className="text-2xl">📄</span>
          <span className="mt-1 font-black text-slate-900">Çalışma sayfası (PDF)</span>
          <span className="text-xs leading-5 text-slate-600">
            Yazdırılabilir örnek alıştırma. {teil.sets.length} alıştırmanın tamamı, cevap anahtarları ve açıklamalar dijital panelde.
          </span>
          <span className="mt-auto pt-3 text-sm font-black text-emerald-700">⬇ Ücretsiz indir</span>
        </a>
        <PanelLink
          level={level}
          next={`/dashboard?sekme=sinav-hazirlik&seviye=${level}&sinav=${exam.key}&bolum=${teilIndex}`}
          className="group flex flex-col rounded-3xl border-2 border-blue-300 bg-blue-50 p-4 transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <span className="text-2xl">💻</span>
          <span className="mt-1 font-black text-slate-900">Dijital çöz</span>
          <span className="text-xs leading-5 text-slate-600">
            {teil.sets.length} alıştırmanın hepsi gerçek sınav formatında; anında puan ve her soruya Türkçe açıklama.
          </span>
          <span className="mt-auto pt-3 text-sm font-black text-blue-700">▶ Ücretsiz üye ol ve çöz</span>
        </PanelLink>
        <a href="#panel" className="group flex flex-col rounded-3xl border-2 border-violet-300 bg-violet-50 p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
          <span className="text-2xl">🎬</span>
          <span className="mt-1 font-black text-slate-900">{level} video dersler</span>
          <span className="text-xs leading-5 text-slate-600">{level} seviyesinin bütün konularını anlatan video dersler ve çalışma sayfaları.</span>
          <span className="mt-auto pt-3 text-sm font-black text-violet-700">🎁 Ücretsiz üyelikle</span>
        </a>
      </div>

      <LibraryShowcase level={level} />

      <section className="mt-10">
        <h2 className="text-lg font-black text-slate-900">{exam.full}: diğer bölümler</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {exam.teile.map((t, i) =>
            i === teilIndex ? null : (
              <a
                key={t.no}
                lang="de"
                href={`${examHref}/${teilSlug(t)}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:border-blue-300 hover:text-blue-700"
              >
                {t.title}
              </a>
            )
          )}
        </div>
      </section>
    </PublicShell>
  );
}
