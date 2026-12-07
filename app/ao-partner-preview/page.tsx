import type { Metadata } from "next";
import { cookies } from "next/headers";
import { PREVIEW_COOKIE, isPreviewConfigured, isValidPreviewToken } from "@/lib/ao-partner/preview-auth";
import PartnerDemo from "./PartnerDemo";

// AO Partner – Tavsiye ve Kazanç Programı (DEMO, henüz aktif değil).
// - Hiçbir menüde, öğrenci panelinde, bildirimde, footer'da veya sitemap'te bağlantısı yok.
// - Arama motorlarına kapalı: meta robots + X-Robots-Tag (next.config.ts).
// - Sunucu tarafı koruma: yönetici şifresi (ADMIN_DOCUMENT_SECRET) girilmeden demo içeriği hiç gönderilmez.
// - Veritabanı, referans takibi, komisyon veya ödeme altyapısı YOK; bütün veriler örnektir.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AO Partner – Demo",
  description: "Almanca Okulum AO Partner tavsiye programı demo sayfası.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

const ERRORS: Record<string, string> = {
  "1": "Şifre hatalı.",
  rate: "Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin.",
  config: "Sunucuda yönetici şifresi tanımlı değil.",
};

export default async function AoPartnerPreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const store = await cookies();
  if (isValidPreviewToken(store.get(PREVIEW_COOKIE)?.value)) return <PartnerDemo />;

  const sp = await searchParams;
  const e = typeof sp.e === "string" ? sp.e : "";
  const error = ERRORS[e] || (!isPreviewConfigured() ? ERRORS.config : "");

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F8FD] px-4 py-10 text-[#121D34] dark:bg-slate-950 dark:text-slate-100">
      <div className="w-full max-w-sm rounded-2xl border border-[#E3E9F5] bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-lg dark:bg-white dark:px-2 dark:py-1">
            <img src="/images/logo-trim.png" alt="Almanca Okulum" className="h-8 w-auto" />
          </span>
          <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300">
            Yalnızca yönetici
          </span>
        </div>
        <h1 className="mt-5 text-lg font-black">Ön izleme erişimi</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Bu sayfa henüz yayında değildir. Devam etmek için yönetici belge şifresini girin.
        </p>
        <form method="post" action="/api/ao-partner-preview" className="mt-5 grid gap-3">
          <input type="hidden" name="action" value="login" />
          <label htmlFor="pw" className="text-sm font-bold">Yönetici şifresi</label>
          <input
            id="pw"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full rounded-xl border border-[#DCE4F5] bg-white px-3 py-2.5 text-base outline-none focus:border-[#224DE2] focus:ring-2 focus:ring-[#224DE2]/20 dark:border-slate-700 dark:bg-slate-950"
          />
          {error && <p className="text-sm font-semibold text-red-600 dark:text-red-400" data-role="gate-error">{error}</p>}
          <button type="submit" className="rounded-xl bg-[#224DE2] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1b3fc0]">
            Giriş
          </button>
        </form>
      </div>
    </main>
  );
}
