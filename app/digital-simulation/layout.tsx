import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/digital-simulation",
  title: "Dijital Almanca Kursu: Video Ders ve Sınav Denemeleri | Almanca Okulum",
  description:
    "Kendi hızında Almanca: video dersler, konuşma ve yazma çalışması, sınav düzeninde dijital denemeler. Başlangıç paketi ücretsiz.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
