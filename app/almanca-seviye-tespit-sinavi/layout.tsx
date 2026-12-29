import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/almanca-seviye-tespit-sinavi",
  title: "Ücretsiz Almanca Seviye Tespit Sınavı (A1–B2) | Almanca Okulum",
  description:
    "Almanca seviyeni ücretsiz öğren: online seviye testini çöz, sonucunu hemen gör ve hangi seviyeden başlayacağını bil.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
