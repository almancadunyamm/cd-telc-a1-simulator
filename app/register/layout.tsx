import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/register",
  title: "Ücretsiz Kayıt Ol | Almanca Okulum",
  description:
    "Almanca Okulum'da ücretsiz hesap aç, video dersleri ve çalışma sistemini hemen dene.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
