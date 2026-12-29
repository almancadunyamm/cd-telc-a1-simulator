import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/academy-live",
  title: "Canlı Akademi | Almanca Okulum",
  description:
    "Almanca Okulum canlı kurs paketleri.",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
