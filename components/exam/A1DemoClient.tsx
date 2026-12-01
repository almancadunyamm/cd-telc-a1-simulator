"use client";

// Ücretsiz A1 deneme: dijital simülatörün Hören Teil 1'i kayıt olmadan çözülür.
import dynamic from "next/dynamic";

const TelcA1Simulator = dynamic(() => import("./TelcA1Simulator"), { ssr: false });
const GoetheA1Simulator = dynamic(() => import("./GoetheA1Simulator"), { ssr: false });

export default function A1DemoClient({ exam }: { exam: "telc" | "goethe" }) {
  return (
    <div>
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5 text-sm shadow-sm">
        <a href="/" className="font-semibold text-slate-600 hover:text-slate-900">← Ana sayfa</a>
        <span className="text-xs font-black uppercase tracking-widest text-blue-600">
          A1 · {exam === "telc" ? "telc" : "Goethe"} · Ücretsiz deneme (Hören Teil 1)
        </span>
        <a href="/register?level=A1&package=starter&free=true" className="rounded-full bg-blue-600 px-3 py-1.5 text-xs font-black text-white hover:bg-blue-700">
          Ücretsiz Kayıt
        </a>
      </div>
      {exam === "telc" ? <TelcA1Simulator demo /> : <GoetheA1Simulator demo />}
    </div>
  );
}
