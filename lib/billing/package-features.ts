// Dijital paketlerin (Başlangıç / Gelişim / Zirve) kartlarda görünen avantajları.
// Fiyat sayfası, panel içi paket seçimi ve yükseltme pencereleri bu listeyi kullanır;
// bir avantaj değişirse yalnızca burası güncellenir.
//
// Listeler panelin gerçek erişim kurallarıyla aynıdır (app/dashboard/page.tsx):
// - Video dersler: Başlangıç 1–18 · Gelişim/Zirve hepsi. Çalışma sayfaları videonun paketine göre.
// - Fino ile Öğren, Ustalık Testleri, Kelime Arenası: Başlangıç ilk 6 · Gelişim/Zirve 12.
// - Deneme sınavları: Başlangıç yok · Gelişim 2 · Zirve 10.
// - Sınav Hazırlık (telc / Goethe / ÖSD dijital sınav simülatörü): seviyesi açık herkes.
// - Öğrenci Belgesi (ücretli, karekodlu): Gelişim / Zirve.
// - Erişim: 3 / 6 / 12 ay.
// Konuşma Kulübü dijital paketlere dâhil değil (ayrı üyelik), bu yüzden listede yok.

export type DigitalTier = "starter" | "practice" | "master";
export type PackageLevel = "A1" | "A2" | "B1";

export type PackageFeature = {
  icon: string;
  text: string;
  /** Bir alt pakete göre yeni gelen / büyüyen avantaj (kartta vurgulanır) */
  plus?: boolean;
};

// Ustalık testi tema sayısı (B1 henüz hazırlanıyor)
const MASTERY_THEMES: Record<PackageLevel, number | null> = { A1: 12, A2: 12, B1: null };
// Sınav Hazırlık: bölüm başına dijital sınav seti (components/exam-prep/exams-config.ts)
// A2: telc / Goethe / ÖSD her bölümde 5 set · B1: bölüm başına 3–4 set · A1 hazırlanıyor
const EXAM_PREP_SETS: Record<PackageLevel, string | null> = { A1: null, A2: "5'er", B1: "3–4" };

function lessonsText(level: PackageLevel, full: boolean) {
  // Başlangıç'ta ders sayısı yazılmaz (kullanıcı isteği)
  if (!full) return `${level} seviyesindeki konularla ilgili video dersler ve çalışma sayfaları`;
  if (level === "B1") return "Bütün B1 video dersleri ve çalışma sayfaları (yeni dersler eklendikçe açılır)";
  return "56 video dersin tamamı (bütün konular) ve tüm çalışma sayfaları";
}

function masteryText(level: PackageLevel, full: boolean) {
  const total = MASTERY_THEMES[level];
  if (!total) return "Ustalık Testleri (yakında)";
  // Başlangıç'ta tema sayısı yazılmaz ("yetmez" algısı olmasın diye, kullanıcı isteği)
  return full ? `Ustalık Testleri (${total} tema)` : "Ustalık Testleri";
}

export function getDigitalPackageFeatures(tier: DigitalTier, level: PackageLevel): PackageFeature[] {
  const full = tier !== "starter";
  const isMaster = tier === "master";

  const list: PackageFeature[] = [
    { icon: "🎬", text: lessonsText(level, full), plus: full },
    {
      icon: "🦊",
      text: full
        ? "Fino ile Öğren: 12 ünitenin tamamı (kelime, kural, sesli alıştırma, ünite sınavları)"
        : "Fino ile Öğren (kelime, kural, sesli alıştırma, ünite sınavları)",
      plus: full,
    },
    { icon: "🏆", text: masteryText(level, full), plus: full && !!MASTERY_THEMES[level] },
    { icon: "🎮", text: full ? "Kelime Arenası (12 tema)" : "Kelime Arenası", plus: full },
    { icon: "✍️", text: "Cümle çalışmaları" },
  ];

  if (full) {
    list.push({
      icon: "📝",
      text: isMaster
        ? "10 Goethe ve TELC uyumlu dijital deneme sınavı"
        : "2 Goethe ve TELC uyumlu dijital deneme sınavı",
      plus: true,
    });
  }
  if (isMaster) list.push({ icon: "💎", text: "Zirve'ye özel ek materyaller", plus: true });

  list.push({
    icon: "🎯",
    text: EXAM_PREP_SETS[level]
      ? `Sınav Hazırlık: orijinal sınavla birebir aynı dijital sınav simülatörü — telc, Goethe ve ÖSD'nin her bölümü için ${EXAM_PREP_SETS[level]} dijital sınav`
      : "Sınav Hazırlık: orijinal sınavla birebir aynı dijital sınav simülatörü (A1 yakında)",
  });
  if (full) list.push({ icon: "📄", text: "Karekodlu, doğrulanabilir öğrenci belgesi hakkı", plus: true });
  list.push({ icon: "📈", text: "Günlük görevler, seri ve ilerleme takibi" });
  list.push({ icon: "⏳", text: `${isMaster ? 12 : full ? 6 : 3} ay erişim`, plus: full });

  // Zirve kartında "yeni" vurgusu yalnızca Gelişim'e göre farklı olanlarda
  if (isMaster) {
    return list.map((f) => ({
      ...f,
      plus: f.icon === "📝" || f.icon === "💎" || f.icon === "⏳",
    }));
  }
  return list;
}

/** Kart üstündeki kısa açıklama */
export const DIGITAL_TIER_SUBTITLE: Record<DigitalTier, string> = {
  starter: "Sistemi ücretsiz tanı, ilk temalarla başla",
  practice: "Bütün dersler, Fino'nun tüm üniteleri ve denemeler",
  master: "Gelişim'deki her şey + 10 deneme ve 12 ay",
};
