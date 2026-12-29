// ── Sınav Kampı: plan üretici ─────────────────────────────────────────────
// Öğrenci seviye + sınav + gün sayısı (20/30/40/50) seçer; plan "kapılara" bölünür.
// Her kapı: o günün görevleri + 10 soruluk kapı sınavı (7 doğru = geçti).
// İçerik elle yazılmaz: mevcut modüllerden (Dersler, Fino, Cümle + konu anlatımı PDF, Kelime Arenası,
// Ustalık, Sınav Hazırlık, Deneme Sınavları) üretilir. Şu an A2 hazır.

import { FINO_UNITS } from "@/lib/fino/units";
import type { FinoExercise, FinoUnit } from "@/lib/fino/types";
import { cumleThemes } from "@/lib/cumle";
import { cumleWorksheetUrl } from "@/lib/cumle/lessons";
import { EXAMS_BY_LEVEL } from "@/components/exam-prep/exams-config";

export type CampLevel = "A1" | "A2" | "B1";
export type CampDays = 20 | 30 | 40 | 50;
export const CAMP_DAY_OPTIONS: CampDays[] = [20, 30, 40, 50];
export const CAMP_READY_LEVELS: CampLevel[] = ["A1", "A2"];
export const CAMP_PASS = 7; // 10 sorudan
export const CAMP_QUIZ_SIZE = 10;
export const CAMP_DOORS_PER_DAY = 2; // aynı gün en fazla iki kapı
export const CAMP_STARTER_DOORS = 3; // Başlangıç öğrencisi ilk 3 kapı

export type CampExam = "telc" | "goethe" | "osd";
export const CAMP_EXAMS: { key: CampExam; label: string }[] = [
  { key: "telc", label: "telc" },
  { key: "goethe", label: "Goethe" },
  { key: "osd", label: "ÖSD" },
];

/** Görevin açtığı panel bölümü */
export type CampTarget =
  | { tab: "lessons"; lesson: number }
  | { tab: "materials"; pdf: string }
  | { tab: "fino"; unit: number }
  | { tab: "cumle"; station: string }
  | { tab: "wordgame"; theme: number }
  | { tab: "vocabulary"; theme: number }
  | { tab: "examprep"; exam: CampExam; part: number }
  | { tab: "speaking" }
  | { tab: "exams" };

export type CampTask = { id: string; icon: string; title: string; detail: string; minutes: number; target: CampTarget };
export type CampQuestion = { q: string; sub?: string; options: string[]; answer: number; explain: string; topic: string; theme: number };

export type CampPhase = 1 | 2 | 3;
export const PHASE_INFO: Record<CampPhase, { name: string }> = {
  1: { name: "Genel tekrar" },
  2: { name: "Sınav pratiği" },
  3: { name: "Deneme ve son tekrar" },
};

export type CampDoor = {
  day: number;
  phase: CampPhase;
  title: string;
  /** Kapı sınavı sorularının çekileceği temalar */
  themes: number[];
  tasks: CampTask[];
  /** Son kapı: "Sınava hazır mısın?" raporu */
  final?: boolean;
  /** Zayıf konular kapısı: görevler öğrencinin kapı sınavı sonuçlarına göre eklenir */
  review?: boolean;
};

// Gün sayısına göre evre dağılımı (genel tekrar / sınav pratiği / deneme)
const PHASE_SPLIT: Record<CampDays, [number, number, number]> = {
  20: [12, 5, 3],
  30: [18, 8, 4],
  40: [24, 11, 5],
  50: [30, 14, 6],
};

// ── Yardımcılar ───────────────────────────────────────────────────────────
function rng(seed: number) {
  let s = Math.abs(Math.floor(seed)) % 233280;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  const r = rng(seed);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function levelUnits(level: CampLevel): FinoUnit[] {
  return FINO_UNITS.filter((u) => u.level === level).sort((a, b) => a.no - b.no);
}
export function themeName(level: CampLevel, theme: number): string {
  return levelUnits(level).find((u) => u.no === theme)?.title ?? `Tema ${theme}`;
}

// A1'de Cümle Çalışması temaları Fino ünitelerinden farklı sırada: Fino ünitesi → konuya uyan Cümle durakları
const A1_CUMLE_MAP: Record<number, string[]> = {
  1: ["a1-cumle-t1-s1", "a1-cumle-t1-s2"],
  2: ["a1-cumle-t3-s1", "a1-cumle-t3-s2"],
  3: ["a1-cumle-t1-s3", "a1-cumle-t2-s3"],
  4: ["a1-cumle-t5-s1", "a1-cumle-t5-s2"],
  5: ["a1-cumle-t4-s1", "a1-cumle-t4-s3"],
  6: ["a1-cumle-t4-s2", "a1-cumle-t9-s3"],
  7: ["a1-cumle-t7-s1", "a1-cumle-t7-s3"],
  8: ["a1-cumle-t6-s1", "a1-cumle-t6-s2"],
  9: ["a1-cumle-t8-s2", "a1-cumle-t8-s3"],
  10: ["a1-cumle-t10-s1", "a1-cumle-t10-s2"],
  11: ["a1-cumle-t12-s1", "a1-cumle-t11-s1"],
  12: ["a1-cumle-t2-s1", "a1-cumle-t10-s3"],
};

function cumleStationById(level: CampLevel, id: string) {
  for (const th of cumleThemes(level)) {
    const st = th.stations.find((x) => x.id === id);
    if (st) return st;
  }
  return null;
}

function themeCumleStations(level: CampLevel, t: number) {
  if (level === "A1") return (A1_CUMLE_MAP[t] ?? []).map((id) => cumleStationById(level, id)).filter((x): x is NonNullable<typeof x> => !!x);
  return cumleThemes(level).find((c) => c.no === t)?.stations ?? [];
}

function cumleTask(level: CampLevel, id: string, icon: string, title: string, detail: string, minutes = 15): CampTask[] {
  const st = cumleStationById(level, id);
  if (!st) return [];
  const pdf = cumleWorksheetUrl(id);
  return [
    ...(pdf ? [{ id: `${id}-pdf`, icon: "📘", title: `Konu anlatımı: ${st.title}`, detail: "Kuralları oku, alıştırmaları çöz ve cevap anahtarından kontrol et.", minutes: 10, target: { tab: "materials", pdf } as CampTarget }] : []),
    { id, icon, title: `${title}: ${st.title}`, detail, minutes, target: { tab: "cumle", station: id } },
  ];
}

// ── 1. evre: tema görevleri ───────────────────────────────────────────────
/** Bir temanın görevleri. light = 20 günlük plan (kısaltılmış). */
function themeTasks(level: CampLevel, unit: FinoUnit, light: boolean): CampTask[] {
  const t = unit.no;
  const tasks: CampTask[] = [];
  const lessons = [3 * t - 2, 3 * t - 1, 3 * t];
  const cumleStations = themeCumleStations(level, t).slice(0, light ? 1 : 2);
  const finoStations = unit.stations.slice(0, 2);

  // Sıra: video → Fino → konu anlatımı + Cümle → video 2 → Fino 2 → Cümle 2 → Kelime → Ustalık
  const rounds = light ? 1 : 2;
  for (let r = 0; r < Math.max(rounds, finoStations.length); r++) {
    if (r < rounds)
      tasks.push({
        id: `t${t}-video-${lessons[r]}`,
        icon: "🎬",
        title: `Video ders ${lessons[r]}: izle ve tekrar et`,
        detail: `${unit.title}: konuyu dinle, örnek cümleleri yüksek sesle tekrar et.`,
        minutes: 15,
        target: { tab: "lessons", lesson: lessons[r] },
      });
    const s = finoStations[r];
    if (s)
      tasks.push({
        id: `t${t}-fino-${r + 1}`,
        icon: "🦊",
        title: `Fino ile Öğren: Ünite ${t}, Durak ${r + 1}`,
        detail: `„${s.title}“: ${s.subtitle}. Dinle, söyle, kur.`,
        minutes: 10,
        target: { tab: "fino", unit: t },
      });
    const st = cumleStations[r];
    if (st) {
      const pdf = cumleWorksheetUrl(st.id);
      if (pdf)
        tasks.push({
          id: `t${t}-pdf-${r + 1}`,
          icon: "📘",
          title: `Konu anlatımı: ${st.title}`,
          detail: "Kuralları oku, alıştırmaları çöz ve cevap anahtarından kontrol et.",
          minutes: 10,
          target: { tab: "materials", pdf },
        });
      tasks.push({
        id: `t${t}-cumle-${r + 1}`,
        icon: "✍️",
        title: `Cümle Çalışması: ${st.title}`,
        detail: `Türkçe cümleleri Almanca söyle. En az %80 ile durağı geç.`,
        minutes: 10,
        target: { tab: "cumle", station: st.id },
      });
    }
  }
  tasks.push({
    id: `t${t}-kelime`,
    icon: "🎮",
    title: `Kelime Arenası: Tema ${t}`,
    detail: `${unit.title} kelimelerini oyunla tekrar et.`,
    minutes: 5,
    target: { tab: "wordgame", theme: t },
  });
  tasks.push({
    id: `t${t}-ustalik`,
    icon: "📚",
    title: `Ustalık Testi: Tema ${t}`,
    detail: "15 soru. Temayı ne kadar oturttuğunu gör.",
    minutes: 10,
    target: { tab: "vocabulary", theme: t },
  });
  return tasks;
}

/** Görevleri sırayı bozmadan n kapıya, dakikaları dengeleyerek böler. */
function splitTasks<T extends { task: CampTask }>(items: T[], n: number): T[][] {
  const total = items.reduce((s, x) => s + x.task.minutes, 0);
  const out: T[][] = Array.from({ length: n }, () => []);
  let acc = 0;
  let door = 0;
  items.forEach((x, idx) => {
    const remainingItems = items.length - idx;
    const remainingDoorsAfter = n - door - 1;
    const target = ((door + 1) * total) / n;
    if (door < n - 1 && out[door].length > 0) {
      // Bu görevi eklemek hedefi aşıyorsa ve sonraki kapıya geçmek hedefe daha yakınsa geç
      const over = acc + x.task.minutes - target;
      const under = target - acc;
      if ((over > 0 && over > under) || remainingItems <= remainingDoorsAfter) door++;
    }
    out[door].push(x);
    acc += x.task.minutes;
  });
  return out;
}

function themesTitle(level: CampLevel, themes: number[]) {
  const names = themes.map((t) => themeName(level, t));
  return themes.length > 1 ? `Tema ${themes[0]}–${themes[themes.length - 1]}: ${names.join(" + ")}` : `Tema ${themes[0]}: ${names[0]}`;
}

// ── 2. evre: sınav pratiği ────────────────────────────────────────────────
// A1: Sınav Hazırlık bölümü henüz yok → sınav pratiği yazma, konuşma ve deneme bölümleriyle
const A1_EXAM_STEPS: { title: string; tasks: CampTask[] }[] = [
  {
    title: "Schreiben: form doldurma",
    tasks: [
      { id: "a1-fino-12", icon: "🦊", title: "Fino ile Öğren: Ünite 12 (Form doldurma)", detail: "Formdaki alanları (Name, Geburtsdatum, Wohnort …) tanı ve doğru doldur.", minutes: 15, target: { tab: "fino", unit: 12 } },
    ],
  },
  { title: "Sprechen 1: kendini tanıt", tasks: [] },
  { title: "Schreiben: kısa mesaj", tasks: [] },
  { title: "Sprechen 2: soru sor, cevap ver", tasks: [] },
  {
    title: "Lesen + Hören: deneme bölümleri",
    tasks: [
      { id: "a1-deneme-lh", icon: "📝", title: "Deneme Sınavları: Lesen ve Hören bölümleri", detail: "Bir A1 denemesinin yalnızca Lesen ve Hören bölümlerini çöz; yanlışlarının açıklamasını oku.", minutes: 30, target: { tab: "exams" } },
    ],
  },
  { title: "Sprechen 3: rica et, teklif et", tasks: [] },
];
function a1StepTasks(i: number, title: string, base: CampTask[]): CampTask[] {
  const sp = (station: string, detail: string): CampTask => ({ id: `a1-speak-${i}`, icon: "🎙️", title: "Sesli konuşma alıştırması", detail, minutes: 15, target: { tab: "cumle", station } });
  if (title.startsWith("Schreiben: form")) return [...base, ...cumleTask("A1", "a1-cumle-t2-s1", "✍️", "Cümle Çalışması", "Form bilgilerini tam cümleyle söyle.")];
  if (title.startsWith("Sprechen 1")) return [...cumleTask("A1", "a1-cumle-t1-s1", "✍️", "Cümle Çalışması", "Adın, yaşın, ülken, dillerin, mesleğin: sınavdaki gibi kendini tanıt."), sp("a1-cumle-t1-s1", "Kendini 6–8 cümleyle tanıt: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby.")];
  if (title.startsWith("Schreiben: kısa")) return [...cumleTask("A1", "a1-cumle-t10-s3", "✍️", "Cümle Çalışması", "Randevu iptali, haber verme: kısa mesaj kalıplarını söyle."), { id: `a1-fino-12b-${i}`, icon: "🦊", title: "Fino ile Öğren: Ünite 12 (Mektup başı, sonu ve cümleleri)", detail: "Liebe … / Viele Grüße kalıplarıyla kısa bir mesaj yaz ve sesli oku.", minutes: 15, target: { tab: "fino", unit: 12 } }];
  if (title.startsWith("Sprechen 2")) return [...cumleTask("A1", "a1-cumle-t2-s2", "✍️", "Cümle Çalışması", "W-soruları ve evet/hayır soruları kur; cevapla."), sp("a1-cumle-t2-s2", "Bir kelime kartı seç (ör. Wohnung, Geburtstag) ve onunla bir soru sor, cevabını söyle.")];
  if (title.startsWith("Sprechen 3")) return [...cumleTask("A1", "a1-cumle-t6-s3", "✍️", "Cümle Çalışması", "Kibarca rica et ve teklif et: Können Sie …? Ich möchte …"), sp("a1-cumle-t6-s3", "Bir resim düşün (ör. pencere, kahve) ve ondan bir rica cümlesi kur: Machen Sie bitte das Fenster auf!")];
  return base;
}

function examPracticeDoors(level: CampLevel, exam: CampExam, n: number, startDay: number): CampDoor[] {
  if (level === "A1") {
    const all = levelUnits(level).map((u) => u.no);
    return Array.from({ length: n }, (_, i) => {
      const day = startDay + i;
      const step = A1_EXAM_STEPS[i % A1_EXAM_STEPS.length];
      const repeat = i >= A1_EXAM_STEPS.length;
      const themes = shuffle(all, 97 * day).slice(0, 3).sort((a, b) => a - b);
      const tasks: CampTask[] = [
        ...a1StepTasks(i, step.title, step.tasks).map((t) => ({ ...t, id: `${t.id}-${i}` })),
        { id: `mix-ustalik-${i}`, icon: "📚", title: `Karışık tekrar: Ustalık Tema ${themes[0]}`, detail: `${themeName(level, themes[0])} testini tekrar çöz; unuttuğun kelimeleri not al.`, minutes: 10, target: { tab: "vocabulary", theme: themes[0] } },
      ];
      return { day, phase: 2 as CampPhase, title: `${step.title}${repeat ? " (tekrar)" : ""}`, themes, tasks };
    });
  }
  const cfg = EXAMS_BY_LEVEL[level].find((e) => e.key === exam);
  const parts = cfg?.teile ?? [];
  const lv = level.toLowerCase();
  const writeSt = `${lv}-cumle-t12-s3`;
  const writePdf = cumleWorksheetUrl(writeSt);
  const extras: CampTask[][] = [
    [
      ...(writePdf
        ? [{ id: "schreiben-pdf", icon: "📘", title: "Yazma kalıpları (konu anlatımı)", detail: "Mesaj ve e-posta kalıplarını oku: hitap, sebep, rica, kapanış.", minutes: 10, target: { tab: "materials", pdf: writePdf } as CampTarget }]
        : []),
      { id: "schreiben", icon: "✉️", title: "Schreiben: kısa mesaj / e-posta", detail: "Cümle Çalışması Tema 12'deki yazma durağını yap; sonra kendi kısa e-postanı yaz.", minutes: 15, target: { tab: "cumle", station: writeSt } },
    ],
    [
      { id: "sprechen", icon: "🎙️", title: "Sprechen: sesli konuşma", detail: "Cümle Çalışması'ndan bir durak seç; cümleleri yüksek sesle söyle (kendini tanıt, soru sor, plan yap).", minutes: 20, target: { tab: "cumle", station: `${lv}-cumle-t1-s1` } },
    ],
  ];
  const doors: CampDoor[] = [];
  const allThemes = levelUnits(level).map((u) => u.no);
  for (let i = 0; i < n; i++) {
    const day = startDay + i;
    const partIdx = parts.length ? i % parts.length : 0;
    const p = parts[partIdx];
    const repeat = parts.length > 0 && i >= parts.length;
    const extra = extras[i % extras.length];
    const themes = shuffle(allThemes, 97 * day).slice(0, 3).sort((a, b) => a - b);
    const tasks: CampTask[] = [];
    if (p)
      tasks.push({
        id: `exam-${partIdx}-${i}`,
        icon: "🎯",
        title: `${cfg?.name ?? exam}: ${p.title}${repeat ? " (tekrar)" : ""}`,
        detail: repeat
          ? "Bu bölümden çözmediğin 2 set seç ve süre tutarak çöz. Yanlışlarının açıklamasını mutlaka oku."
          : "Önce ipuçlarını oku, sonra bu bölümden 2 set çöz. Yanlışlarının açıklamasını oku.",
        minutes: 25,
        target: { tab: "examprep", exam, part: partIdx },
      });
    tasks.push(...extra);
    tasks.push({
      id: `mix-ustalik-${i}`,
      icon: "📚",
      title: `Karışık tekrar: Ustalık Tema ${themes[0]}`,
      detail: `${themeName(level, themes[0])} testini tekrar çöz; unuttuğun kelimeleri not al.`,
      minutes: 10,
      target: { tab: "vocabulary", theme: themes[0] },
    });
    const extraName = extra[extra.length - 1].title.split(":")[0];
    doors.push({ day, phase: 2, title: p ? `${p.title}${repeat ? " (tekrar)" : ""} + ${extraName}` : `Sınav pratiği + ${extraName}`, themes, tasks });
  }
  return doors;
}

// ── 3. evre: deneme ve son tekrar ────────────────────────────────────────
function finalDoors(level: CampLevel, n: number, startDay: number): CampDoor[] {
  const all = levelUnits(level).map((u) => u.no);
  const doors: CampDoor[] = [];
  let reviewNo = 0;
  for (let i = 0; i < n; i++) {
    const day = startDay + i;
    const last = i === n - 1;
    if (i === 0 || last) {
      doors.push({
        day,
        phase: 3,
        title: last ? "Büyük deneme + Sınava hazır mısın?" : "Deneme sınavı",
        themes: all,
        final: last,
        tasks: [
          {
            id: `deneme-${i}`,
            icon: "📝",
            title: last ? "Son deneme sınavını çöz" : "Deneme sınavını çöz",
            detail: last
              ? "Daha önce çözmediğin denemeyi seç. Gerçek sınav gibi: süre tut, ara verme, sözlük kullanma."
              : "Gerçek sınav gibi: süre tut, ara verme, sözlük kullanma. Sonra yanlışlarını incele.",
            minutes: 60,
            target: { tab: "exams" },
          },
        ],
      });
    } else {
      reviewNo++;
      doors.push({
        day,
        phase: 3,
        title: `Zayıf konuların tekrarı${n > 3 ? ` ${reviewNo}` : ""}`,
        themes: all,
        review: true,
        tasks: [
          {
            id: `review-speak-${i}`,
            icon: "🎙️",
            title: "Sesli konuşma alıştırması",
            detail: "Sınavın konuşma bölümü için bir cümle durağını yüksek sesle baştan sona yap.",
            minutes: 15,
            target: { tab: "cumle", station: `${level.toLowerCase()}-cumle-t1-s1` },
          },
        ],
      });
    }
  }
  return doors;
}

/** Temalara göre kapı sınavı ortalamaları (yüzde) */
export function themeScores(doors: CampDoor[], scores: Record<number, number>): Map<number, number> {
  const sum = new Map<number, { s: number; c: number }>();
  for (const d of doors) {
    if (d.phase !== 1) continue;
    const sc = scores[d.day];
    if (typeof sc !== "number") continue;
    for (const t of d.themes) {
      const cur = sum.get(t) ?? { s: 0, c: 0 };
      sum.set(t, { s: cur.s + sc, c: cur.c + 1 });
    }
  }
  const out = new Map<number, number>();
  sum.forEach((v, k) => out.set(k, Math.round((v.s / v.c) * 10)));
  return out;
}

/** En zayıf temalar (kapı sınavı puanı en düşük olanlar) */
export function weakestThemes(level: CampLevel, doors: CampDoor[], scores: Record<number, number>, count: number, skip = 0): number[] {
  const ts = themeScores(doors, scores);
  const all = levelUnits(level).map((u) => u.no);
  return [...all].sort((a, b) => (ts.get(a) ?? 100) - (ts.get(b) ?? 100) || a - b).slice(skip, skip + count);
}

/** Zayıf konular kapısının öğrenciye göre görevleri */
export function reviewTasks(level: CampLevel, weak: number[]): CampTask[] {
  return weak.flatMap((t) => [
    {
      id: `rv-fino-${t}`,
      icon: "🦊",
      title: `Fino: Ünite ${t} sınavı`,
      detail: `${themeName(level, t)} ünitesini kısaca gözden geçir ve ünite sınavını çöz.`,
      minutes: 15,
      target: { tab: "fino", unit: t } as CampTarget,
    },
    {
      id: `rv-ustalik-${t}`,
      icon: "📚",
      title: `Ustalık Testi: Tema ${t} (tekrar)`,
      detail: "Testi tekrar çöz; bu kez daha az hata hedefle.",
      minutes: 10,
      target: { tab: "vocabulary", theme: t } as CampTarget,
    },
  ]);
}

/** Planın bütün kapıları */
export function buildDoors(level: CampLevel, days: CampDays, exam: CampExam = "telc"): CampDoor[] {
  const [p1, p2, p3] = PHASE_SPLIT[days];
  const units = levelUnits(level);
  const light = days === 20;
  const items = units.flatMap((u) => themeTasks(level, u, light).map((task) => ({ task, theme: u.no })));
  const groups = splitTasks(items, p1);
  const doors: CampDoor[] = groups.map((g, i) => {
    const themes = Array.from(new Set(g.map((x) => x.theme)));
    return { day: i + 1, phase: 1 as CampPhase, title: themesTitle(level, themes), themes, tasks: g.map((x) => x.task) };
  });
  doors.push(...examPracticeDoors(level, exam, p2, p1 + 1));
  doors.push(...finalDoors(level, p3, p1 + p2 + 1));
  return doors;
}

/** Kurulum ekranı için: kapı başına ortalama süre (dk, kapı sınavı dahil) */
export function averageMinutes(level: CampLevel, days: CampDays): number {
  const doors = buildDoors(level, days, "telc");
  const total = doors.reduce((s, d) => s + d.tasks.reduce((a, t) => a + t.minutes, 0) + (d.review ? 50 : 0) + 5, 0);
  return Math.round(total / doors.length / 5) * 5;
}

// ── Kapı sınavı soruları (Fino ünitelerinin alıştırmalarından) ──────────
function toQuestion(ex: FinoExercise, topic: string, theme: number, seed: number): CampQuestion | null {
  let q: string;
  let sub: string | undefined;
  let options: string[];
  let answer: string;
  let explain: string;
  switch (ex.type) {
    case "gap":
      q = ex.sentence;
      sub = ex.tr;
      options = ex.options;
      answer = ex.answer;
      explain = ex.hint;
      break;
    case "translate":
      q = `„${ex.tr}“`;
      sub = "Almancası hangisi?";
      options = ex.options;
      answer = ex.answer;
      explain = ex.hint;
      break;
    case "dialog":
      q = ex.line;
      sub = ex.lineTr ? `(${ex.lineTr}) En uygun cevap hangisi?` : "En uygun cevap hangisi?";
      options = ex.options;
      answer = ex.answer;
      explain = ex.hint;
      break;
    case "listen":
      q = `„${ex.de}“`;
      sub = "Türkçesi hangisi?";
      options = ex.options;
      answer = ex.answer;
      explain = ex.hint;
      break;
    default:
      return null;
  }
  if (options.length < 2 || !options.includes(answer) || new Set(options).size !== options.length) return null;
  const opts = shuffle(options, seed);
  return { q, sub, options: opts, answer: opts.indexOf(answer), explain, topic, theme };
}

const bankCache = new Map<string, CampQuestion[]>();
/** Bir temanın soru bankası (istasyon alıştırmaları + ünite sınavı) */
export function themeQuestionBank(level: CampLevel, theme: number): CampQuestion[] {
  const key = `${level}-${theme}`;
  const hit = bankCache.get(key);
  if (hit) return hit;
  const u = levelUnits(level).find((x) => x.no === theme);
  if (!u) return [];
  const exs: { ex: FinoExercise; topic: string }[] = [
    ...u.stations.flatMap((s) => s.exercises.map((ex) => ({ ex, topic: s.title }))),
    ...u.exam.questions.map((ex) => ({ ex, topic: u.title })),
  ];
  const seen = new Set<string>();
  const out = exs
    .map((x, i) => toQuestion(x.ex, x.topic, theme, theme * 1000 + i))
    .filter((x): x is CampQuestion => {
      if (!x || seen.has(x.q)) return false;
      seen.add(x.q);
      return true;
    });
  bankCache.set(key, out);
  return out;
}

/** Kapı sınavı: kapının temalarından 10 soru. attempt her denemede farklı soru seçer. */
export function doorQuiz(level: CampLevel, door: CampDoor, attempt = 0, themesOverride?: number[]): CampQuestion[] {
  const themes = themesOverride && themesOverride.length ? themesOverride : door.themes;
  const banks = themes.map((t) => shuffle(themeQuestionBank(level, t), door.day * 31 + t * 7 + attempt * 101));
  const out: CampQuestion[] = [];
  let k = 0;
  while (out.length < CAMP_QUIZ_SIZE && banks.some((b) => b.length > 0)) {
    const q = banks[k % banks.length].shift();
    if (q) out.push(q);
    k++;
  }
  return shuffle(out, door.day * 13 + attempt * 7);
}

/** Görevin hangi bölümü açtığını söyleyen kısa metin */
export function targetLabel(t: CampTarget): string {
  switch (t.tab) {
    case "lessons":
      return `Dersler → Ders ${t.lesson}`;
    case "materials":
      return "Çalışma Sayfaları → Konu anlatımı (PDF)";
    case "fino":
      return `Fino ile Öğren → Ünite ${t.unit}`;
    case "cumle":
      return "Cümle Çalışması";
    case "wordgame":
      return `Kelime Arenası → Tema ${t.theme}`;
    case "vocabulary":
      return `Ustalık Testleri → Tema ${t.theme}`;
    case "examprep":
      return `Sınav Hazırlık → ${t.exam} · Bölüm ${t.part + 1}`;
    case "speaking":
      return "Konuşma Kulübü";
    case "exams":
      return "Deneme Sınavları";
  }
}
