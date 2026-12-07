import type { Metadata } from "next";
import PartnerCalculator from "./PartnerCalculator";

// AO Partner – Kazanç Hesaplayıcı (ön izleme).
// Bu sayfa hiçbir menüde, panelde, footer'da veya sitemap'te linklenmiyor; yalnızca
// doğrudan URL ile açılır. Arama motorları için noindex (meta + X-Robots-Tag başlığı).
// robots.txt'ye bilerek eklenmedi: robots.txt herkese açıktır ve adresi ifşa eder;
// ayrıca orada engellenen sayfanın noindex etiketini Google göremez.
// Gerçek referans/komisyon/ödeme altyapısı YOKTUR; tamamen istemci tarafı simülasyondur.
export const metadata: Metadata = {
  title: "AO Partner – Kazanç Hesaplayıcı (Ön İzleme)",
  description: "Almanca Okulum Tavsiye Programı ön izleme sayfası.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function PartnerPreviewPage() {
  return <PartnerCalculator />;
}
