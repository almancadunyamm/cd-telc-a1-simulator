// Sınava başlama / teslim için ortak kontroller.
import { getServiceSupabase } from "@/lib/documents/server";
import { RETRY_HOURS, type CertLevel } from "./config";
import { isExamReady } from "./exam-bank";
import { hasCertificatePackage } from "./server";

export async function examGate(username: string, level: CertLevel): Promise<string | null> {
  if (!isExamReady(level)) return `${level} belge sınavı henüz hazırlanıyor.`;
  if (!(await hasCertificatePackage(username, level)))
    return `${level} belge sınavı için ${level} seviyesinde aktif Gelişim, Zirve ya da canlı kurs paketi gerekiyor.`;
  const db = getServiceSupabase();
  const { data: cert } = await db
    .from("level_certificates")
    .select("id")
    .eq("username", username)
    .eq("level", level)
    .neq("status", "revoked")
    .maybeSingle();
  if (cert) return `${level} sertifikan zaten var.`;
  const { data: last } = await db
    .from("certificate_exam_attempts")
    .select("created_at")
    .eq("username", username)
    .eq("level", level)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (last && Date.now() - new Date(last.created_at).getTime() < RETRY_HOURS * 3600_000)
    return `Sınava ${RETRY_HOURS} saatte bir girebilirsin. Biraz dinlenip tekrar dene.`;
  return null;
}
