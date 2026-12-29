"use client";

import { useState } from "react";
import { SAMPLE_LESSON } from "@/lib/sample-lesson";

// Gerçek ders kaydı, kayıt istemeden sayfada izlenir. Video yalnızca tıklanınca yüklenir (sayfa hızlı açılsın).
export default function SampleLesson({ className = "" }: { className?: string }) {
  const [playing, setPlaying] = useState(false);
  const { youtubeId, title, teacher } = SAMPLE_LESSON;
  return (
    <figure className={className} data-role="sample-lesson">
      <div className="relative aspect-video overflow-hidden rounded-3xl bg-[#121D34] shadow-lg">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full" aria-label={`Örnek dersi izle: ${title}`}>
            {/* YouTube kapağı kullanılmaz: ders kaydının karesinde öğrencilerin yüzü ve adı görünüyor */}
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#224DE2] to-[#121D34] px-5 text-center text-white">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 pl-1 text-2xl shadow-lg transition group-hover:scale-110" aria-hidden="true">
                ▶
              </span>
              <span className="text-xl font-black sm:text-2xl">Örnek dersi izle</span>
              <span className="text-sm font-bold text-white/85">{teacher} · A1 kursunun ilk dersi</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-sm text-slate-600">
        <b className="text-[#121D34]">{title}</b> · {teacher} · Kayıt gerekmez
      </figcaption>
    </figure>
  );
}
