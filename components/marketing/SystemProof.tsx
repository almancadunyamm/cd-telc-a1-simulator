// "Sistem seni nasıl çalıştırır?": Cümle Çalışması'nın gerçek bir kartı ve üç adımlı çalışma düzeni.
// Cümle, B1 Cümle Çalışması 1. temadan (lib/cumle/b1-themes-1-4.ts).
const STEPS = [
  ["🎥", "Derste öğren", "Rifat Hoca konuyu canlı derste anlatır. Kaçırırsan ders kaydını izlersin."],
  ["🗣️", "Sistemde söyle ve yaz", "Türkçe cümleyi görürsün, Almancasını sesli söylersin. Durağın sonunda bir de yazarsın."],
  ["🔓", "Geçince ilerle", "Cümlelerin en az %80'ini bilmeden sıradaki durak açılmaz. İlerlemeni yüzde olarak görürsün."],
] as const;

export default function SystemProof({ title = "Dinleyip geçmek yok, konuşmayı öğretiyoruz" }: { title?: string }) {
  return (
    <section aria-labelledby="sistem-baslik" className="mx-auto max-w-5xl px-4 pb-10">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 id="sistem-baslik" className="text-2xl font-black sm:text-3xl">
            {title}
          </h2>
          <ol className="mt-4 space-y-4">
            {STEPS.map(([icon, t, d]) => (
              <li key={t} className="flex gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EAF0FE] text-xl" aria-hidden="true">
                  {icon}
                </span>
                <span>
                  <b className="block leading-tight">{t}</b>
                  <span className="mt-0.5 block text-[15px] leading-6 text-slate-600">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-3xl bg-[#121D34] p-5 text-white shadow-lg sm:p-6" aria-label="Cümle Çalışması örneği">
          <p className="text-xs font-bold text-white/60">Cümle Çalışması · örnek kart</p>
          <p className="mt-2 rounded-2xl bg-white/10 p-4 text-lg font-black leading-snug">O zamanlar küçük bir köyde yaşıyorduk.</p>
          <p className="mt-3 rounded-2xl border border-red-400/50 bg-red-500/15 p-3 text-[15px]">
            <span aria-hidden="true">🎤 </span>
            <span lang="de">„Damals wir leben in ein Dorf.“</span>
            <span className="mt-1 block text-sm font-bold text-red-200">✗ Olmadı, tekrar söyle</span>
          </p>
          <p className="mt-2 rounded-2xl border border-emerald-400/50 bg-emerald-500/15 p-3 text-[15px]">
            <span aria-hidden="true">🎤 </span>
            <span lang="de">„Damals lebten wir in einem kleinen Dorf.“</span>
            <span className="mt-1 block text-sm font-bold text-emerald-200">✓ Doğru, sıradaki cümle</span>
          </p>
        </div>
      </div>
    </section>
  );
}
