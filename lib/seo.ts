import type { Metadata } from "next";

// Arama motorları için tek adres: site www'lu adresten yayınlanır (www'suz adres oraya yönlenir),
// bu yüzden canonical, sitemap ve robots hep www'lu yazılır.
export const SITE_URL = "https://www.almancaokulum.com";

/** Herkese açık sayfaların başlık, açıklama, canonical ve paylaşım bilgisi. */
export function pageMeta(input: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  const url = `${SITE_URL}${input.path === "/" ? "" : input.path}`;
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      title: input.title,
      description: input.description,
      url,
      type: "website",
      locale: "tr_TR",
      siteName: "Almanca Okulum",
      images: [{ url: `${SITE_URL}/images/app-icon-512.png`, width: 512, height: 512, alt: "Almanca Okulum" }],
    },
    ...(input.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${SITE_URL}/#okul`,
  name: "Almanca Okulum",
  url: SITE_URL,
  logo: `${SITE_URL}/images/app-icon-512.png`,
  sameAs: ["https://www.instagram.com/almancaokulum/", "https://www.youtube.com/@almancaokulum"],
  email: "almancaokulum.info@gmail.com",
  telephone: "+90 542 695 44 19",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Alaaddin Topuz Caddesi No: 13",
    addressLocality: "Sultangazi",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
};

export type QA = { q: string; a: string };
export const faqLd = (items: QA[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbLd = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
    { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
  ],
});
