// Belge sınavı soru bankası — YALNIZCA SUNUCUDA kullanılır (cevap anahtarı içerir).
// İstemci bileşenlerinden import ETMEYİN; sorular /api/sertifika/sinav/basla ile cevapsız gönderilir.
//
// Sınav içeriği henüz hazırlanmadı (kullanıcıyla sonra hazırlanacak). Bir seviyenin bankası
// doldurulunca o seviyede "Sınava Başla" kendiliğinden açılır. Her bölümün puanı:
// (doğru sayısı / soru sayısı) × bölümün en yüksek puanı (WRITTEN_MAX / ORAL_MAX), 0,5'e yuvarlanır.

import type { CertLevel } from "./config";

export type CertQuestion = {
  id: string;
  prompt: string;
  text?: string;
  audioText?: string;
  options: string[];
  answer: number; // doğru seçeneğin sırası (0'dan)
};

export type CertExamBank = {
  written: [CertQuestion[], CertQuestion[], CertQuestion[], CertQuestion[]]; // okuma, dil yapıları, dinleme, yazılı anlatım
  oral: [CertQuestion[], CertQuestion[], CertQuestion[]]; // sunum, tartışma, problem çözme
};

const BANK: Record<CertLevel, CertExamBank | null> = {
  A1: null,
  A2: null,
  B1: null,
};

// Yalnızca yerel deneme için (CERT_EXAM_TEST=1): her bölümde 2 basit soru. Canlıda kullanılmaz.
function testBank(): CertExamBank {
  const q = (id: string): CertQuestion => ({ id, prompt: `Test sorusu ${id}: „Hallo“ ne demek?`, options: ["Merhaba", "Hoşça kal", "Teşekkürler"], answer: 0 });
  const part = (p: string) => [q(`${p}-1`), q(`${p}-2`)];
  return { written: [part("w0"), part("w1"), part("w2"), part("w3")], oral: [part("o0"), part("o1"), part("o2")] };
}

export function getExamBank(level: CertLevel): CertExamBank | null {
  if (process.env.CERT_EXAM_TEST === "1") return testBank();
  return BANK[level];
}

export function isExamReady(level: CertLevel): boolean {
  const b = getExamBank(level);
  return !!b && [...b.written, ...b.oral].every((p) => p.length > 0);
}
