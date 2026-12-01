// Herkese açık sayfalarda "Panelde seni neler bekliyor" bölümü: seviyenin video dersleri ve
// çalışma sayfaları (başlıklar kilitli). Veriler öğretmen panelindeki dijital paket içeriğinden gelir.
import { getLevelLibrary } from "@/lib/public/library";

const SHOW = 6;

export default async function LibraryShowcase({ level }: { level: string }) {
  const lib = await getLevelLibrary(level);
  const registerHref = `/register?level=${level}&package=starter&free=true`;
  const videos = lib?.videoTitles || [];
  const sheets = lib?.worksheetTitles || [];

  const List = ({ items, total }: { items: string[]; total: number }) => (
    <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
      {items.slice(0, SHOW).map((t, i) => (
        <li key={`${t}-${i}`} className="flex items-start gap-2">
          <span className="mt-0.5 text-xs">🔒</span>
          <span className="line-clamp-1">{t}</span>
        </li>
      ))}
      {total > SHOW && <li className="pl-6 text-xs font-bold text-slate-500">+ {total - SHOW} tane daha</li>}
    </ul>
  );

  return (
    <section id="panel" className="mt-10 scroll-mt-6 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-600">Ücretsiz üyelikte seni neler bekliyor</p>
      <h2 className="mt-1 text-2xl font-black text-slate-900">{level} panelinde: video dersler, çalışma sayfaları, dijital sınav alıştırmaları</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-3xl">🎬</p>
          <p className="mt-2 text-lg font-black text-slate-900">
            {lib && lib.videoCount > 0 ? `${lib.videoCount} video ders` : "Video dersler"}
          </p>
          <p className="text-sm text-slate-600">{level} seviyesinin bütün konuları, Türkçe anlatım.</p>
          {videos.length > 0 && <List items={videos} total={videos.length} />}
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-3xl">📄</p>
          <p className="mt-2 text-lg font-black text-slate-900">
            {lib && lib.worksheetCount > 0 ? `${lib.worksheetCount} çalışma sayfası` : "Çalışma sayfaları"}
          </p>
          <p className="text-sm text-slate-600">Derslere eşlik eden, cevap anahtarlı PDF alıştırmalar.</p>
          {sheets.length > 0 && <List items={sheets} total={sheets.length} />}
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-3xl">💻</p>
          <p className="mt-2 text-lg font-black text-slate-900">Dijital sınav alıştırmaları</p>
          <p className="text-sm text-slate-600">telc, Goethe ve ÖSD formatında; anında puan ve her soruya Türkçe açıklama.</p>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
            <li>✓ Lesen ve Sprachbausteine bölümleri</li>
            <li>✓ Strateji ipuçları</li>
            <li>✓ İlerleme takibi</li>
          </ul>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a href={registerHref} className="rounded-2xl bg-blue-600 px-6 py-3 text-sm font-black text-white shadow hover:bg-blue-700">
          🎁 Ücretsiz {level} üyeliğiyle başla
        </a>
        <span className="text-xs text-slate-500">Kredi kartı gerekmez. Ücretsiz Başlangıç paketinde içeriğin bir bölümü açılır; tamamı için <a href="/fiyatlar" className="font-bold underline">paketler</a>.</span>
      </div>
    </section>
  );
}
