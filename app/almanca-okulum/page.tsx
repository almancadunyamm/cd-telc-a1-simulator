import { pageMeta } from "@/lib/seo";
import CorporateShell from "@/app/components/CorporateShell";
import { LIVE_ACADEMY_VISIBLE } from "@/lib/site-flags";

const features = [
  {
    title: "Dijital Paketler",
    desc: "Seviyene uygun video dersler, PDF materyaller ve alıştırmalarla kendi hızında ilerle.",
  },
  ...(LIVE_ACADEMY_VISIBLE
    ? [
        {
          title: "Canlı Akademi",
          desc: "Eğitmen eşliğinde düzenli canlı derslerle sınav formatına ve konuşma pratiğine hazırlan.",
        },
      ]
    : [
        {
          title: "Sınav Hazırlık",
          desc: "telc, Goethe ve ÖSD sınavlarının Lesen bölümlerini gerçek sınav formatında, Türkçe açıklamalarla çöz.",
        },
      ]),
  {
    title: "Cümle Çalışması",
    desc: "Seviyene uygun cümleleri adım adım kurup sesli tekrar ederek konuşma özgüvenini geliştir.",
  },
  {
    title: "TELC Deneme Sistemi",
    desc: "Gerçek sınav formatına uygun dijital deneme sınavlarıyla seviyeni ölç, eksiklerini gör.",
  },
  {
    title: "Kelime Arenası",
    desc: "Oyunlaştırılmış kelime pratikleriyle kelime dağarcığını eğlenerek genişlet.",
  },
  {
    title: "İlerleme Takibi",
    desc: "Ders, ödev ve sınav performansını tek panelden takip et, gelişimini rozetlerle gör.",
  },
];

export const metadata = pageMeta({ path: "/almanca-okulum", title: "Almanca Okulum Nedir? Sistem Nasıl Çalışır?", description: "Almanca Okulum'daki video dersler, Cümle Çalışması, Kelime Arenası, sınav denemeleri ve ilerleme takibi." });

export default function AlmancaOkulumPage() {
  return (
    <CorporateShell>
      <article className="mx-auto max-w-4xl rounded-[32px] border border-slate-200 bg-white shadow-xl p-8 sm:p-10">
        <div className="mb-10 border-b border-slate-200 pb-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
            Platform
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-tight">
            Almanca Okulum Nedir?
          </h1>

          <p className="mt-4 text-sm text-slate-600 sm:text-base">
            TELC, Goethe ve ÖSD sınavlarına hazırlık için geliştirdiğimiz,
            canlı ders ve dijital içeriği bir arada sunan öğrenme platformu.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <h2 className="text-lg font-bold text-slate-950">
                {feature.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-orange-200 bg-orange-50 p-6 text-sm text-slate-700 sm:text-base">
          Platformu incelemek ve seviyene uygun paketi görmek için{" "}
          <a href="/register" className="font-bold text-orange-600 hover:text-orange-600">
            hemen kayıt ol
          </a>{" "}
          veya{" "}
          <a
            href="/almanca-seviye-tespit-sinavi"
            className="font-bold text-orange-600 hover:text-orange-600"
          >
            ücretsiz seviye tespit sınavına
          </a>{" "}
          göz at.
        </div>
      </article>
    </CorporateShell>
  );
}