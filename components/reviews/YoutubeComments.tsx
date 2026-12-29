// Rifat Hoca'nın A1 1. ders videosunun altındaki gerçek YouTube yorumları (30 Aralık 2026'da videodan alındı).
// Kelimesi kelimesine aynıdır; yazım hataları düzeltilmez. Hesap adları kısaltılır, yıldız eklenmez
// (YouTube'da yıldız yok). Yorum sahibi kaldırılmasını isterse satırını silmek yeterli.
const VIDEO_URL = "https://www.youtube.com/watch?v=Q155u9kgCto";
const COMMENTS: { name: string; text: string }[] = [
  { name: "Yeliz B.", text: "Hocam bu video serisi sayesinde A1 sınavını gçtim. Size sonsuz minnettarım. Allah razı olsun." },
  { name: "Sevda Ç.", text: "Emeginize saglik hocam cok sade akilda kalici anlatiniz var" },
  { name: "Orçun A.", text: "yemin ederim bu kadar iyi anlatım ve dinletim olsun tebrik ederim harikasınız emeğinize sağlık" },
  { name: "Fesih T.", text: "Çok teşekkürler hocam anlatiminiz ve görsel olarak böylesi yok Allah razı olsun inşallah devamı gelir" },
  { name: "İrem K.", text: "Hocam A1 pdf elinizde var mı çok güzel anlatıyorsunuz devam edin hocam" },
  { name: "Nazife A.", text: "Cok guzel anlatiyorsunuz devam edin" },
];
const COLORS = ["#C2410C", "#5B21B6", "#0F766E", "#1D4ED8", "#A21CAF", "#B45309"];

const YoutubeMark = () => (
  <svg viewBox="0 0 28 20" className="h-4 w-auto" aria-hidden="true">
    <rect width="28" height="20" rx="5" fill="#FF0000" />
    <path d="M11 5.5v9l8-4.5z" fill="#fff" />
  </svg>
);

export default function YoutubeComments({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="yt-yorum-baslik" className={`mx-auto max-w-6xl px-4 pb-12 ${className}`} data-role="youtube-comments">
      <h2 id="yt-yorum-baslik" className="text-2xl font-black sm:text-3xl">
        Rifat Hoca&apos;nın derslerini izleyenler ne diyor?
      </h2>
      <p className="mt-1 flex items-center gap-2 text-slate-600">
        <YoutubeMark /> A1 ders videomuzun altındaki yorumlardan
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {COMMENTS.map((c, i) => (
          <li key={c.name} className="flex gap-3 rounded-2xl border border-[#DCE4F5] bg-white p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white" style={{ background: COLORS[i] }} aria-hidden="true">
              {c.name[0]}
            </span>
            <div className="min-w-0">
              <p className="text-sm">
                <b>{c.name}</b>
              </p>
              <blockquote className="mt-1 break-words text-[15px] leading-6 text-slate-700">{c.text}</blockquote>
            </div>
          </li>
        ))}
      </ul>
      <a href={VIDEO_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center font-black text-[#224DE2] underline">
        Yorumların tamamını YouTube&apos;da oku
      </a>
    </section>
  );
}
