import type { QA } from "@/lib/seo";

export default function Faq({ items }: { items: QA[] }) {
  return (
    <section aria-labelledby="sss-baslik" className="mx-auto max-w-5xl px-4 pb-12">
      <h2 id="sss-baslik" className="text-2xl font-black sm:text-3xl">
        Sık sorulan sorular
      </h2>
      <div className="mt-4 space-y-2">
        {items.map((f) => (
          <details key={f.q} className="group rounded-2xl border border-[#DCE4F5] bg-white p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-black">
              {f.q}
              <span className="shrink-0 text-slate-400 transition group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-2 text-[15px] leading-7 text-slate-600">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
