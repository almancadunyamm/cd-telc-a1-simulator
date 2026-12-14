import type { Metadata } from "next";
import CampPreviewClient from "./CampPreviewClient";

// Sınav Kampı önizlemesi (kullanıcı onayı için; hiçbir yerden link yok, arama motorlarına kapalı).
export const metadata: Metadata = {
  title: "Sınav Kampı – Önizleme",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CampPreviewClient />;
}
