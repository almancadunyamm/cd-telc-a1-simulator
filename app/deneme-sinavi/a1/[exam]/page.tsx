import type { Metadata } from "next";
import { notFound } from "next/navigation";
import A1DemoClient from "@/components/exam/A1DemoClient";

type Params = Promise<{ exam: string }>;

const NAMES = { telc: "telc Deutsch A1 (Start Deutsch 1)", goethe: "Goethe-Zertifikat A1 (Start Deutsch 1)" } as const;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { exam } = await params;
  if (exam !== "telc" && exam !== "goethe") return {};
  return {
    title: `${NAMES[exam]} Hören Teil 1 – ücretsiz online deneme | Almanca Okulum`,
    description: `${NAMES[exam]} sınavının Hören Teil 1 bölümünü gerçek sınav sesiyle kayıt olmadan çöz, sonucunu anında gör.`,
    alternates: { canonical: `https://www.almancaokulum.com/deneme-sinavi/a1/${exam}` },
  };
}

export default async function A1DemoPage({ params }: { params: Params }) {
  const { exam } = await params;
  if (exam !== "telc" && exam !== "goethe") notFound();
  return <A1DemoClient exam={exam} />;
}
