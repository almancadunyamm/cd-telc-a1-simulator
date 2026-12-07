import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AO_PARTNER_PUBLIC } from "@/lib/ao-partner/config";
import { PREVIEW_COOKIE, isPreviewConfigured, isValidPreviewToken } from "@/lib/ao-partner/preview-auth";
import PreviewGate from "@/components/ao-partner/PreviewGate";
import PartnerClient from "./PartnerClient";

// Davet Et, Kazan (AO Partner). AO_PARTNER_PUBLIC=false iken yalnızca yönetici şifresiyle açılır,
// hiçbir menüde bağlantısı yoktur ve arama motorlarına kapalıdır.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Davet Et, Kazan – AO Partner | Almanca Okulum",
  description: "Almanca Okulum'u arkadaşlarınıza tavsiye edin, davetinizle alınan ilk ücretli paketin %50'sini kazanın.",
  robots: AO_PARTNER_PUBLIC
    ? { index: false, follow: true }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default async function AoPartnerPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  let gated = false;
  if (!AO_PARTNER_PUBLIC) {
    const store = await cookies();
    if (!isValidPreviewToken(store.get(PREVIEW_COOKIE)?.value)) {
      const sp = await searchParams;
      return <PreviewGate errorKey={typeof sp.e === "string" ? sp.e : ""} configured={isPreviewConfigured()} />;
    }
    gated = true;
  }
  return <PartnerClient showGateLogout={gated} />;
}
