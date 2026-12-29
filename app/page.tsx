import HomeSwitch from "./components/home/HomeSwitch";
import JsonLd from "@/components/marketing/JsonLd";
import { ORGANIZATION_LD, SITE_URL, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/",
  title: "Online Almanca Kursu: Canlı Ders ve Konuşturan Sistem | Almanca Okulum",
  description:
    "Online Almanca öğren: canlı dersler, video dersler, seni konuşturan ve yazdıran çalışma sistemi. A1, A2, B1; Goethe, ÖSD ve telc sınavlarına hazırlık. Ücretsiz başla.",
});

const WEBSITE_LD = { "@context": "https://schema.org", "@type": "WebSite", name: "Almanca Okulum", url: SITE_URL, inLanguage: "tr" };

export default function Page() {
  return (
    <>
      <JsonLd data={[ORGANIZATION_LD, WEBSITE_LD]} />
      <HomeSwitch />
    </>
  );
}
