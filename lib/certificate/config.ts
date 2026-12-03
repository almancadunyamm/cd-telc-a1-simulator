// Kurs tamamlama sertifikası + belge sınavı — hem istemci hem sunucuda kullanılabilen sabitler.

export type CertLevel = "A1" | "A2" | "B1";
export const CERT_LEVELS: CertLevel[] = ["A1", "A2", "B1"];

// Sertifikadaki puan tablosu (tasarımla aynı): yazılı 4 bölüm (225), sözlü 3 bölüm (75), toplam 300
export const WRITTEN_MAX = [75, 30, 75, 45] as const; // okuma, dil yapıları, dinleme, yazılı anlatım
export const ORAL_MAX = [25, 25, 25] as const; // sunum, tartışma, problem çözme
export const WRITTEN_TOTAL = 225;
export const ORAL_TOTAL = 75;
export const EXAM_TOTAL = 300;

// Geçme: yazılı ve sözlü bölümlerin her birinde en az %60
export const PASS_RATIO = 0.6;

// Bir seviyede iki deneme arası bekleme (saat)
export const RETRY_HOURS = 24;

export type CertGrade = "sehr_gut" | "gut" | "befriedigend" | "ausreichend";
export function gradeFor(total: number): CertGrade {
  if (total >= 270) return "sehr_gut";
  if (total >= 225) return "gut";
  if (total >= 195) return "befriedigend";
  return "ausreichend";
}
export const GRADE_LABEL: Record<CertGrade, { de: string; tr: string }> = {
  sehr_gut: { de: "Sehr gut", tr: "Çok iyi" },
  gut: { de: "Gut", tr: "İyi" },
  befriedigend: { de: "Befriedigend", tr: "Orta" },
  ausreichend: { de: "Ausreichend", tr: "Yeterli" },
};

export const WRITTEN_PART_TR = ["Okuduğunu Anlama", "Dil Yapıları", "Dinlediğini Anlama", "Yazılı Anlatım"];
export const ORAL_PART_TR = ["Sunum", "Tartışma", "Problem Çözme"];

// Sınav sırasında öğrenciye gönderilen soru (cevap anahtarı YOK)
export type PublicCertQuestion = {
  id: string;
  part: string; // "w0".."w3" | "o0".."o2"
  prompt: string;
  text?: string; // okuma metni / durum açıklaması
  audioText?: string; // dinleme: tarayıcı sesiyle okunur
  options: string[];
};
