import Footer from "@/app/components/Footer";
import ReviewForm from "@/components/reviews/ReviewForm";
import ReviewList from "@/components/reviews/ReviewList";
import YoutubeComments from "@/components/reviews/YoutubeComments";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/yorumlar",
  title: "Öğrenci Yorumları | Almanca Okulum",
  description: "Almanca Okulum öğrencilerinin canlı dersler ve çalışma sistemi hakkındaki yorumları. Sen de yıldız ver, deneyimini yaz.",
});

export default function YorumlarPage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F5F8FD] text-[#121D34]">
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
      <div className="mx-auto max-w-5xl px-4 pb-10 pt-6 sm:pt-10">
        <h1 className="text-[2.1rem] font-black leading-tight sm:text-5xl">Öğrenci yorumları</h1>
        <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">
          Herkes yorum yazabilir. Yorumları yayınlamadan önce kontrol ederiz, metnini ve yıldızını değiştirmeyiz.
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start">
          <div className="order-2 lg:order-1">
            <ReviewList />
          </div>
          <div className="order-1 lg:sticky lg:top-4 lg:order-2">
            <ReviewForm />
          </div>
        </div>
      </div>
      <YoutubeComments className="!max-w-5xl" />
      <Footer />
    </main>
  );
}
