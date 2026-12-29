import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/login",
  title: "Öğrenci Girişi | Almanca Okulum",
  description:
    "Almanca Okulum öğrenci paneline giriş yap.",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
