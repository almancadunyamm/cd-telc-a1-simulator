"use client";
import { AO_PARTNER_MENU, AO_PARTNER_MENU_KEY, AO_PARTNER_PUBLIC } from "@/lib/ao-partner/config";
import PartnerClient from "@/app/ao-partner/PartnerClient";
import { supabase } from "@/lib/supabase";
import PaytrCheckoutModal from "@/components/PaytrCheckoutModal";
import StudentDocumentCard from "@/components/dashboard/StudentDocumentCard";
import StudentDocumentTab from "@/components/dashboard/StudentDocumentTab";
import { B1_PROTECTED_CLASS_NAME, computeLevelAccessEnds } from "@/lib/access/level-access";
import { CertificateExamCard } from "@/components/dashboard/CertificateFlow";
import FinoTour from "@/components/FinoTour";
import PackageFeatureList from "@/components/PackageFeatureList";
import PackagePickerModal from "@/components/PackagePickerModal";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { getTrialClassIds } from "@/lib/trial";
const KelimeOyunu = dynamic(() => import("@/components/KelimeOyunu"), { ssr: false });
const ExamPrepTab = dynamic(() => import("@/components/exam-prep/ExamPrepTab"), { ssr: false });
const ExamCamp = dynamic(() => import("@/components/exam-camp/ExamCamp"), { ssr: false });
import { CAMP_READY_LEVELS, type CampLevel, type CampTask } from "@/lib/exam-camp/plan";
import ClassLeagueTab from "@/components/ClassLeagueTab";
import {
  getActiveOrderForUserAndLevel,
  getOrders,
  getPendingOrders,
} from "@/lib/billing/orders";
import {
  getRemainingDays,
  isAccessExpired,
} from "../../lib/access/access-control";
import {
  Rocket,
  Crown,
  Target,
  Lock,
  GraduationCap,
  FileText,
  MessageCircle,
} from "lucide-react";
import { theme1Questions } from "@/app/data/mastery/theme1";
import { theme2Questions } from "@/app/data/mastery/theme2";
import { theme3Questions } from "@/app/data/mastery/theme3";
import { theme4Questions } from "@/app/data/mastery/theme4";
import { theme5Questions } from "@/app/data/mastery/theme5";
import { theme6Questions } from "@/app/data/mastery/theme6";
import { theme7Questions } from "@/app/data/mastery/theme7";
import { theme8Questions } from "@/app/data/mastery/theme8";
import { theme9Questions } from "@/app/data/mastery/theme9";
import { theme10Questions } from "@/app/data/mastery/theme10";
import { theme11Questions } from "@/app/data/mastery/theme11";
import { theme12Questions } from "@/app/data/mastery/theme12";
import { a2Theme1Questions } from "@/app/data/mastery-a2/theme1";
import { a2Theme2Questions } from "@/app/data/mastery-a2/theme2";
import { a2Theme3Questions } from "@/app/data/mastery-a2/theme3";
import { a2Theme4Questions } from "@/app/data/mastery-a2/theme4";
import { a2Theme5Questions } from "@/app/data/mastery-a2/theme5";
import { a2Theme6Questions } from "@/app/data/mastery-a2/theme6";
import { a2Theme7Questions } from "@/app/data/mastery-a2/theme7";
import { a2Theme8Questions } from "@/app/data/mastery-a2/theme8";
import { a2Theme9Questions } from "@/app/data/mastery-a2/theme9";
import { a2Tema4Questions } from "@/app/data/mastery-a2/tema4";
import { a2Tema5Questions } from "@/app/data/mastery-a2/tema5";
import { a2Tema6Questions } from "@/app/data/mastery-a2/tema6";
import { a2Tema7Questions } from "@/app/data/mastery-a2/tema7";
import { a2Tema8Questions } from "@/app/data/mastery-a2/tema8";
import { a2Tema9Questions } from "@/app/data/mastery-a2/tema9";
import { a2Tema10Questions } from "@/app/data/mastery-a2/tema10";
import { a2Tema11Questions } from "@/app/data/mastery-a2/tema11";
import { a2Tema12Questions } from "@/app/data/mastery-a2/tema12";
import { getSpeakingExplanation } from "@/app/data/speaking_explanations_b1";
import {
  normalizeWhatsappNumber,
  SPEAKING_FRIEND_ROLE,
  type FriendLookupResult,
} from "@/lib/speaking/auto-match";
import { SPEAKING_CLUB_VISIBLE } from "@/lib/site-flags";
import { requestAutoMatch, requestFriendLookup, requestFriendMatch } from "@/lib/speaking/match-client";
import {
  getSpeakingPatterns,
  getSpeakingStepCount,
  getSpeakingStepLabel,
  getSpeakingThemeNumber,
  getSpeakingStepSentenceCount,
  getSpeakingCumulativeCount,
  isSpeakingSplitLevel,
  SPEAKING_TASKS_PER_STEP,
} from "@/app/data/speaking_patterns";
import AnnouncementPopup from "@/components/AnnouncementPopup";
import A1CourseCard, { type A1StatusData } from "@/components/a1-campaign/A1CourseCard";
import A1CampaignPopup from "@/components/a1-campaign/A1CampaignPopup";
import { isA1CourseSlug } from "@/lib/billing/a1-live-campaign";
import { MASKOT } from "@/lib/maskot";
import MaskotTip from "@/components/MaskotTip";
import FinoTab, { finoNextStep } from "@/components/fino/FinoTab";
import CumleTab from "@/components/cumle/CumleTab";
import GrammarWorksheets from "@/components/materials/GrammarWorksheets";
import { createPortal } from "react-dom";
import { cumleStations, type CumleLevel } from "@/lib/cumle";
import { useFinoProgress } from "@/lib/fino/progress";
import { WhatsAppLink } from "@/app/components/WhatsAppButton";

// Sınıf Ligi (ClassLeagueTab) gereksiz yere çok sık veri çektiği için
// şimdilik menüden kaldırıldı. Yeniden açmak için bunu true yapmak yeterli.
const CLASS_LEAGUE_ENABLED = false;
// Mobil panel menüsü: "drawer" = ☰ ile soldan açılan yarı saydam menü (7 Aralık 2026, deneme)
// "slider" = eski yatay kaydırmalı menü. Eskisine dönmek için sadece burayı "slider" yapmak yeterli.
const MOBILE_MENU_STYLE: "drawer" | "slider" = "drawer";

type Level = "A1" | "A2" | "B1";
type PackageType = "starter" | "practice" | "master";

type LoggedUser = {
  username: string;
  role: string;
  label: string;
  name?: string;
};

type AdminClass = {
  id: string;
  name: string;
  level: Level;
  teacherName: string;
  teacherId: string;
  isDefaultSalesClass?: boolean;
  classType?: "live" | "digital";
};

type TeacherLesson = {
  id?: string;
  title: string;
  contentType?: "liveClass" | "digitalPackage";
  pdfVisibility?: "classOnly" | "digitalPackage";
  videoUrl: string;
  packageType?: PackageType;

  pdfTitle?: string;
  pdfUrl?: string;

  homework?: string;

  // 🔥 YENİ EKLEDİKLERİMİZ
  worksheetTitle?: string;
  worksheetUrl?: string;
  worksheetPackageType?: PackageType;
  worksheets?: {
  id: string;
  title: string;
  url: string;
  packageType: PackageType;
}[];

  classId?: string;
  level?: Level;
};

type StudentClassAccess = {
  username: string;
  mainClassId: string;
  extraClassAccess: string[];
};

const LEVELS: Level[] = ["A1", "A2", "B1"];

function getEmbedUrl(url: string) {
  if (!url) return "";

  const params =
    "rel=0&modestbranding=1&playsinline=1&fs=1";

  if (url.includes("youtube.com/embed/")) {
    return `${url}${url.includes("?") ? "&" : "?"}${params}`;
  }

  if (url.includes("watch?v=")) {
    const videoId = url.split("watch?v=")[1]?.split("&")[0];

    return videoId
      ? `https://www.youtube.com/embed/${videoId}?${params}`
      : "";
  }

  if (url.includes("youtu.be/")) {
    const videoId = url.split("youtu.be/")[1]?.split("?")[0];

    return videoId
      ? `https://www.youtube.com/embed/${videoId}?${params}`
      : "";
  }

  return url;
}

function getPackageLabel(packageType?: string) {
  if (packageType === "master") return "Zirve";
  if (packageType === "practice") return "Gelişim";
  if (packageType === "starter") return "Başlangıç";

  return "Paket yok";
}

function getPackageValue(packageType?: PackageType) {
  if (packageType === "master") return 3;
  if (packageType === "practice") return 2;
  if (packageType === "starter") return 1;
  return 0;
}

function canAccessLessonPackage(
  userPackage?: PackageType,
  lessonPackage?: PackageType
) {
  return getPackageValue(userPackage) >= getPackageValue(lessonPackage || "starter");
}

function getUpgradeOffers(packageType?: PackageType) {
  if (packageType === "starter") {
    return [
      {
        type: "practice" as PackageType,
        title: "Gelişim’e geç",
        text: "2 TELC deneme, 36 ders offline anlatım ve daha fazla PDF içerik açılır.",
      },
      {
        type: "master" as PackageType,
        title: "Zirve’ye geç",
        text: "10 TELC deneme, 12 ay offline ders ve tam hazırlık sistemi açılır.",
      },
    ];
  }

  if (packageType === "practice") {
    return [
      {
        type: "master" as PackageType,
        title: "Zirve’ye geç",
        text: "10 TELC deneme, 12 ay offline ders ve tam hazırlık sistemi açılır.",
      },
    ];
  }

  return [];
}

function getLevelFromSlug(slug: string): Level {
  const normalized = slug.toLowerCase();

  if (normalized.includes("a1")) return "A1";
  if (normalized.includes("a2")) return "A2";
  return "B1";
}
function getLevelsFromSlug(slug?: string): Level[] {
  const value = String(slug || "").toLowerCase();

  if (
    value.includes("a1-a2-b1") ||
    value.includes("a1a2b1") ||
    value.includes("triple") ||
    value.includes("uclu")
  ) {
    return ["A1", "A2", "B1"];
  }

  if (
    value.includes("a1-a2") ||
    value.includes("a1a2") ||
    value.includes("double") ||
    value.includes("ikili")
  ) {
    return ["A1", "A2"];
  }

  if (value.includes("a2-b1") || value.includes("a2b1")) {
    return ["A2", "B1"];
  }

  if (value.includes("a1")) return ["A1"];
  if (value.includes("a2")) return ["A2"];
  if (value.includes("b1")) return ["B1"];

  return ["A1"];
}

function isLiveCourseSlug(slug?: string) {
  return String(slug || "").startsWith("live-");
}


// Bölüme girince tilkinin söylediği kısa yönlendirme
const SECTION_TIPS: Record<string, string> = {
  fino: "Benimle adım adım öğren! Her durakta 3–5 yeni kelime, bazen de kısa bir kural var. Sıradaki durağa dokun, ünite sonunda seni sınav yapacağım.",
  lessons: "Bugünkü dersini aç ve videoyu sonuna kadar izle. Sonra dersin çalışma sayfasını çözmeyi unutma!",
  materials: "Ders PDF'leri ve çalışma sayfaları burada. Bugünkü dersin sayfasını indir, çöz ve cevaplarını kontrol et.",
  vocabulary: "Sıradaki temayı seç ve Ustalık Testini çöz: 15 soru, 3 can. En az 11 doğru yaparsan sonraki tema açılır.",
  wordgame: "Bir tema seç ve bir tur oyna. Her doğru kelime seni bir sonraki rozete yaklaştırır!",
  speaking: "Partnerinle her gün kısa bir konuşma yap: biri Türkçesini söyler, diğeri Almancasını. Görevi bitirince ikiniz de bildirin, seviye böyle açılır.",
  kamp: "Sınava kaç günde hazırlanmak istediğini seç. Her gün bir kapı aç, görevleri yap ve 10 soruluk kapı sınavını geç. Telefonda ve bilgisayarda kaldığın yerden devam edersin.",
  examprep: "Gireceğin sınavı seç ve gerçek sınavla aynı formattaki alıştırmaları çöz. Hören'de resmî kaydı dinleyip soruları burada cevaplayabilirsin.",
  classleague: "Sınıfındaki yerini gör. Ustalık testlerini çözdükçe yukarı çıkarsın!",
  exams: "Deneme sınavını gerçek sınav gibi çöz: süreyi başlat ve ara verme.",
  document: "Almanca kursu gördüğünü gösteren belgeni buradan alabilirsin. Önce ne işe yaradığını oku, örnek belgeye bak.",
  progress: "Cümle Çalışması, Ustalık ve Kelime Arenası'nda ne kadar ilerlediğini burada görürsün. Eksik kalan bölüme dokunup devam et.",
  settings: "Profil bilgilerini ve şifreni buradan güncelleyebilirsin.",
};

const speakingTasksA1 = [
  "Kendini tanıt: adın, yaşın, nerede yaşadığın ve nereden geldiğin.",
  "Aileni anlat: annen, baban, kardeşlerin kimler?",
  "En yakın arkadaşını anlat.",
  "Mesleğini veya olmak istediğin mesleği anlat.",
  "Günlük rutinini anlat: sabah ne yaparsın?",
  "Sevdiğin yemekleri ve içecekleri anlat.",
  "Markette alışveriş yaptığını hayal ederek konuş.",
  "Evinin odalarını ve yaşadığın yeri anlat.",
  "Boş zamanında ne yaparsın?",
  "Bir yere nasıl gideceğini tarif et.",
  "Hasta olduğunda ne yaparsın?",
  "Bir tatil planını anlat.",
];
const speakingTasksB1 = [
  {
    week: 1,
    theme: "Aile ve İnsan İlişkileri",
    title: "Aileni ve ilişkilerini anlat",
    task: "Aileni tanıt. Aile içinde kiminle daha yakın olduğunu, birlikte neler yaptığınızı ve aile içi ilişkilerin senin için neden önemli olduğunu anlat.",
    grammar: "Präsens / Perfekt / weil-denn-deshalb",
  },
  {
    week: 1,
    theme: "Günlük Hayat ve Rutinler",
    title: "Günlük yaşamını anlat",
    task: "Bir gününü baştan sona anlat. Sabah rutinin, iş/okul düzenin, boş zamanın ve zaman planlaman hakkında konuş.",
    grammar: "Trennbare Verben / Modalverben / Uhrzeit",
  },
  {
    week: 1,
    theme: "Okul ve Eğitim",
    title: "Eğitim hayatını değerlendir",
    task: "Okul hayatını veya eğitim sürecini anlat. Hangi dersleri sevdiğini, nasıl ders çalıştığını ve eğitimde yaşanan problemler hakkındaki düşüncelerini açıkla.",
    grammar: "Dativ / Akkusativ-Dativ / obwohl-trotzdem",
  },
  {
    week: 2,
    theme: "Meslek ve İş Hayatı",
    title: "Meslek hedefini anlat",
    task: "Yapmak istediğin mesleği anlat. Bu mesleği neden seçtiğini, iş hayatında hangi özelliklerin önemli olduğunu ve gelecekte nerede çalışmak istediğini açıkla.",
    grammar: "werden / Konjunktiv II höflich",
  },
  {
    week: 2,
    theme: "İş Başvurusu",
    title: "Bir işe başvurduğunu anlat",
    task: "Bir işe başvurduğunu düşün. Kendini tanıt, neden bu işe uygun olduğunu söyle ve işverenden nazikçe bilgi iste.",
    grammar: "Nebensätze / formelle Ausdrücke",
  },
  {
    week: 2,
    theme: "Boş Zaman ve Hobiler",
    title: "Hobilerini ve planlarını anlat",
    task: "Boş zamanlarında neler yaptığını anlat. Sevdiğin hobileri, spor aktivitelerini ve hafta sonu için yapmak istediğin bir planı açıkla.",
    grammar: "Modalverben / Vergleich als-wie / Vorschläge machen",
  },
  {
    week: 3,
    theme: "Tatil ve Seyahat",
    title: "Tatil planını anlat",
    task: "Bir tatil planı yap. Nereye gitmek istediğini, nasıl gideceğini, nerede kalacağını ve tatilde ne yapmak istediğini anlat.",
    grammar: "Futur I / Wechselpräpositionen",
  },
  {
    week: 3,
    theme: "Ulaşım ve Trafik",
    title: "Bir yolculuğu anlat",
    task: "Toplu taşıma veya özel araçla yaptığın bir yolculuğu anlat. Yol tarifi ver ve trafikte yaşanabilecek sorunlara çözüm öner.",
    grammar: "Präpositionen / Imperativ / Wegbeschreibung",
  },
  {
    week: 3,
    theme: "Ev ve Yaşam",
    title: "Yaşadığın evi anlat",
    task: "Evinin bölümlerini anlat. Evinin nasıl olduğunu, taşınma düşüncen olup olmadığını ve evde hangi kuralların önemli olduğunu açıkla.",
    grammar: "Adjektivdeklination / Relativsatz / dürfen-müssen",
  },
  {
    week: 4,
    theme: "Alışveriş",
    title: "Alışveriş deneyimini anlat",
    task: "Bir ürün satın alma deneyimini anlat. Ürünleri karşılaştır, hangisini tercih ettiğini söyle ve gerekirse bir şikâyet durumunu açıkla.",
    grammar: "Artikel / Komparativ-Superlativ / formelle Beschwerde",
  },
  {
    week: 4,
    theme: "Yemek ve Beslenme",
    title: "Beslenme alışkanlıklarını anlat",
    task: "Ne yemeyi sevdiğini, sağlıklı beslenme hakkında ne düşündüğünü ve restoranda sipariş verirken nelere dikkat ettiğini anlat.",
    grammar: "Rezept erzählen / müssen-sollen / Empfehlungen",
  },
  {
    week: 4,
    theme: "Sağlık ve Hastalık",
    title: "Sağlık hakkında konuş",
    task: "Bir sağlık problemi yaşadığını düşün. Şikâyetlerini doktora anlat, tavsiye iste ve sağlıklı yaşamak için neler yapılması gerektiğini açıkla.",
    grammar: "Reflexive Verben / wenn-Sätze / Konjunktiv II",
  },
];

// ── Konuşma Kulübü — seviye erişim mantığı ──────────────────────────────
// Seviye bitti mi: son adımın tüm görevleri onaylandı (current_gorev > SPEAKING_TASKS_PER_STEP)
// ya da final sınavı geçildi (son adım + 1).
function isSpeakingProgressFinished(prog: any): boolean {
  if (!prog) return false;
  const max = getSpeakingStepCount(String(prog.level || "A1"));
  const tema = Number(prog.current_tema || 0);
  const gorev = Number(prog.current_gorev || 0);
  return tema > max || (tema >= max && gorev > SPEAKING_TASKS_PER_STEP);
}

// Konuşma final sınavı süresi: dakikada 15 cümle (A1/A2 12. temada 180 cümle = 12 dk).
function getSpeakingExamMinutes(sentenceCount: number): number {
  return Math.max(1, Math.ceil(sentenceCount / 15));
}
const SPEAKING_LEVEL_ORDER: Level[] = ["A1", "A2", "B1"];
const SPEAKING_LEVEL_SENTENCE_TARGET: Record<Level, number> = {
  A1: 180,
  A2: 180,
  B1: 400,
};
const SPEAKING_CLUB_TOTAL_SENTENCES = 760;
// İçeriği hazır olan Konuşma Kulübü seviyeleri (B1 hazır olunca buraya eklenir).
const SPEAKING_CLUB_CONTENT_LEVELS: Level[] = ["A1", "A2", "B1"];
// Temaları Ustalık ilerlemesine bağlı açılan seviyeler (B1 Ustalık içeriği henüz yok → B1'de şart yok).
const SPEAKING_MASTERY_GATED_LEVELS: Level[] = ["A1", "A2"];

// ── Konuşma Kulübü seviye temaları ──────────────────────────────────────
// Tailwind v4 renkleri CSS değişkeni olarak kullandığı için, Konuşma Kulübü bölümünde
// emerald/teal değişkenleri seviyenin paletine yeniden eşlenir; böylece bölümün tüm
// vurgu renkleri (butonlar, rozetler, çubuklar) seviyeye göre değişir.
type SpeakingTheme = {
  label: string;
  title: string;
  hero: string;
  glow: string;
  accent: string;
  pageBg: string;
  vars: Record<string, string>;
};
const SPEAKING_LEVEL_THEMES: Record<Level, SpeakingTheme> = {
  A1: {
    label: "Temel Konuşma",
    title: "Her Gün Konuş, Her Gün Geliş",
    hero: "linear-gradient(135deg, #022c22 0%, #065f46 48%, #0f766e 100%)",
    glow: "rgba(52, 211, 153, 0.35)",
    accent: "#6ee7b7",
    pageBg: "linear-gradient(180deg, #d1fae5 0px, #ecfdf5 260px, #f1f5f9 640px)",
    vars: {},
  },
  A2: {
    label: "Akıcı Konuşma",
    title: "Cümlelerini Büyüt, Akıcılığını Artır",
    hero: "linear-gradient(135deg, #1e1b4b 0%, #3730a3 50%, #6d28d9 100%)",
    glow: "rgba(165, 180, 252, 0.4)",
    accent: "#c7d2fe",
    pageBg: "linear-gradient(180deg, #e0e7ff 0px, #eef2ff 260px, #f1f5f9 640px)",
    vars: {
      "--color-emerald-50": "#eef2ff",
      "--color-emerald-100": "#e0e7ff",
      "--color-emerald-200": "#c7d2fe",
      "--color-emerald-300": "#a5b4fc",
      "--color-emerald-400": "#818cf8",
      "--color-emerald-500": "#6366f1",
      "--color-emerald-600": "#4f46e5",
      "--color-emerald-700": "#4338ca",
      "--color-emerald-800": "#3730a3",
      "--color-teal-50": "#f5f3ff",
      "--color-teal-100": "#ede9fe",
      "--color-teal-400": "#a78bfa",
      "--color-teal-500": "#8b5cf6",
      "--color-teal-600": "#7c3aed",
    },
  },
  B1: {
    label: "İleri Konuşma",
    title: "Fikrini Söyle, Kendini İfade Et",
    hero: "linear-gradient(135deg, #1c1917 0%, #451a03 40%, #92400e 78%, #b45309 100%)",
    glow: "rgba(252, 211, 77, 0.35)",
    accent: "#fcd34d",
    pageBg: "linear-gradient(180deg, #fef3c7 0px, #fffbeb 260px, #f1f5f9 640px)",
    vars: {
      "--color-emerald-50": "#fffbeb",
      "--color-emerald-100": "#fef3c7",
      "--color-emerald-200": "#fde68a",
      "--color-emerald-300": "#fcd34d",
      "--color-emerald-400": "#f59e0b",
      "--color-emerald-500": "#d97706",
      "--color-emerald-600": "#b45309",
      "--color-emerald-700": "#92400e",
      "--color-emerald-800": "#78350f",
      "--color-teal-50": "#fff7ed",
      "--color-teal-100": "#ffedd5",
      "--color-teal-400": "#fb923c",
      "--color-teal-500": "#f97316",
      "--color-teal-600": "#ea580c",
    },
  },
};

type SpeakingAccessStatus = "open" | "purchase" | "sequence" | "soon";

const SPEAKING_CLUB_PACKAGES: {
  slug: string;
  label: string;
  levels: string;
  priceLabel: string;
  featured?: boolean;
  features: string[];
}[] = [
  {
    slug: "konusma-a1",
    label: "Tek Seviye",
    levels: "A1",
    priceLabel: "₺5.000",
    features: [
      "2 ay süren eğitim (A1)",
      "Kişisel konuşma partneri eşleşmesi",
      "Öğretmen rehberliğinde haftalık görevler",
      "İstediğin zaman üst seviyeye geçiş imkanı",
    ],
  },
  {
    slug: "konusma-a1-a2",
    label: "Hızlandırılmış",
    levels: "A1 + A2",
    priceLabel: "₺9.000",
    featured: true,
    features: [
      "4 ay süren eğitim (A1 + A2)",
      "Kişisel konuşma partneri eşleşmesi",
      "Öğretmen rehberliğinde haftalık görevler",
      "B1'e geçtiğinde tek seviye fiyatına devam etme",
    ],
  },
  {
    slug: "konusma-a1-a2-b1",
    label: "Tam Konuşma Programı",
    levels: "A1 + A2 + B1",
    priceLabel: "₺12.000",
    features: [
      "6 ay süren eğitim (A1 + A2 + B1)",
      "Her seviyede kişisel konuşma partneri",
      "Öğretmen rehberliğinde haftalık görevler",
      "Tüm seviyelerde ilerleme ve bildirim takibi",
    ],
  },
];

function SpeakingClubAccessCard({
  status,
  level,
  blockingLevel,
  onSelectPackage,
  onGoToLevel,
}: {
  status: Exclude<SpeakingAccessStatus, "open">;
  level: Level;
  blockingLevel?: Level | null;
  onSelectPackage: (slug: string) => void;
  onGoToLevel: (level: Level) => void;
}) {
  if (status === "sequence" && blockingLevel) {
    return (
      <div className="rounded-[2rem] bg-gradient-to-br from-amber-50 to-orange-50 p-8 text-center shadow-sm border border-amber-200">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-4xl">🔒</div>
        <h2 className="mt-5 text-2xl font-black text-slate-900">{level} Konuşma Kulübü</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600 max-w-md mx-auto">
          {level} Konuşma Kulübüne başlayabilmen için önce <strong>{blockingLevel} Konuşma Kulübünü</strong> tamamlaman
          gerekiyor. Kademeli ilerleme, her seviyede gerçekten akıcı konuşmanı sağlıyor.
        </p>
        <button
          type="button"
          onClick={() => onGoToLevel(blockingLevel)}
          className="mt-6 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-black text-white hover:bg-slate-800"
        >
          {blockingLevel} Konuşma Kulübüne Geç
        </button>
      </div>
    );
  }

  if (status === "soon") {
    return (
      <div className="rounded-[2rem] bg-gradient-to-br from-slate-50 to-slate-100 p-8 text-center shadow-sm border border-slate-200">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-200 text-4xl">🛠️</div>
        <h2 className="mt-5 text-2xl font-black text-slate-900">{level} Konuşma Kulübü</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600 max-w-md mx-auto">
          {level} seviyesi için erişimin açık — içerik ekibimiz bu seviyenin konuşma görevlerini hazırlıyor.
          Çok yakında burada da her gün konuşarak ilerleyebileceksin.
        </p>
      </div>
    );
  }

  // status === "purchase" — dijital öğrenci için özendirici kayıt ekranı
  const target = SPEAKING_LEVEL_SENTENCE_TARGET[level];

  return (
    <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-50 via-teal-50 to-white shadow-sm border border-emerald-100">
      <div className="px-8 pt-10 pb-8 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl">🎙️</div>
        <p className="mt-5 text-xs font-black uppercase tracking-widest text-emerald-700">{level} Konuşma Kulübü</p>
        <h2 className="mt-2 text-3xl font-black text-slate-900">Almanca Konuşmayı Gerçekten Öğren</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600">
          Konuşma Kulübü, Başlangıç ve Gelişim paketlerinden bağımsız, ayrı bir bölümdür. Kayıt olduğunda sistem
          sana bir <strong className="text-slate-900">konuşma partneri</strong> atar; öğretmen rehberliğinde,
          basit cümlelerden başlayıp adım adım gelişmiş cümlelere ilerlersiniz. Bol tekrar esasıyla{" "}
          <strong className="text-slate-900">{level} seviyesinde {target} cümleyi akıcı bir şekilde</strong> söyleyebilecek
          konuma gelirsin.
        </p>
        <div className="mx-auto mt-6 grid max-w-xl gap-3 sm:grid-cols-3">
          {(["A1", "A2", "B1"] as Level[]).map((lvl) => (
            <div
              key={lvl}
              className={`rounded-2xl p-4 border shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${lvl === level ? "bg-emerald-100 border-emerald-300" : "bg-white border-slate-200"}`}
            >
              <p className="text-xs font-black uppercase tracking-wider text-slate-500">{lvl}</p>
              <p className="mt-1 text-xl font-black text-slate-900">{SPEAKING_LEVEL_SENTENCE_TARGET[lvl]} cümle</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600">
          Bütün seviyeleri tamamlayan bir öğrenci, en çok konuşulan{" "}
          <strong className="text-slate-900">{SPEAKING_CLUB_TOTAL_SENTENCES} Almanca cümle kalıbını</strong> akıcı bir
          şekilde söyleyebilir hâle gelir. Bu kalıpları benzer cümlelere uyarlayarak konuşabilen bir öğrenci,
          artık orta seviyede bir konuşma becerisine sahip demektir.
        </p>
      </div>

      <div className="border-t border-emerald-100 bg-white/60 px-6 pb-10 pt-8 sm:px-10">
        <h3 className="text-center text-xl font-black text-slate-900">Sana uygun Konuşma Kulübü paketini seç</h3>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-slate-500">
          Tek seviye ile başlayabilir veya A1'den B1'e kadar birlikte kayıt olarak avantajlı fiyattan yararlanabilirsin.
        </p>
        <div className="mx-auto mt-8 grid max-w-4xl gap-5 sm:grid-cols-3">
          {SPEAKING_CLUB_PACKAGES.map((pkg) => (
            <div
              key={pkg.slug}
              className={`relative rounded-3xl border p-6 text-left shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                pkg.featured
                  ? "border-emerald-500 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            >
              {pkg.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-500 px-3 py-1 text-xs font-black text-white">
                  En Çok Tercih Edilen
                </span>
              )}
              <p className={`text-xs font-black uppercase tracking-widest ${pkg.featured ? "text-emerald-400" : "text-emerald-700"}`}>
                {pkg.levels}
              </p>
              <p className={`mt-1 text-lg font-black ${pkg.featured ? "text-white" : "text-slate-900"}`}>{pkg.label}</p>
              <p className={`mt-3 text-3xl font-black ${pkg.featured ? "text-white" : "text-slate-900"}`}>{pkg.priceLabel}</p>
              <ul className="mt-5 space-y-2 text-sm leading-6">
                {pkg.features.map((f) => (
                  <li key={f} className={`flex gap-2 ${pkg.featured ? "text-slate-200" : "text-slate-600"}`}>
                    <span>✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onSelectPackage(pkg.slug)}
                className={`mt-6 w-full rounded-2xl px-4 py-3 text-sm font-black ${
                  pkg.featured
                    ? "bg-emerald-500 text-white hover:bg-emerald-400"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                Paketi Seç
              </button>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">
          Kredi kartıyla güvenli ödeme · Ödeme onaylandıktan sonra erişimin otomatik olarak açılır
        </p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [pwaPrompt, setPwaPrompt] = useState<any>(null);
  const [speakingTab, setSpeakingTab] = useState<"durum" | "gorev" | "partner" | "talep">("durum");
  // Konuşma kalıpları listesinde açıklaması açık olan cümle ("tema-sıra").
  const [acikAciklama, setAcikAciklama] = useState<string | null>(null);
const [speakingProgress, setSpeakingProgress] = useState<any>(null);
const [speakingProgressLoading, setSpeakingProgressLoading] = useState(true);
const [speakingGorevBildiriliyor, setSpeakingGorevBildiriliyor] = useState(false);
const [bildirimUyariModal, setBildirimUyariModal] = useState(false);
const [speakingTeşvikMesaj, setSpeakingTeşvikMesaj] = useState<{icon: string, baslik: string, mesaj: string, renk: string} | null>(null);
const [speakingBildirimGonderildi, setSpeakingBildirimGonderildi] = useState(false);
const [speakingRol, setSpeakingRol] = useState<"konusan" | "dinleyen">("konusan");
const [speakingTemaId, setSpeakingTemaId] = useState(1);
const [speakingCinsiyet, setSpeakingCinsiyet] = useState("fark_etmez");
// Öğrencinin kendi cinsiyeti (otomatik eşleştirmede karşı tarafın tercihine uyum için).
const [speakingKendiCinsiyet, setSpeakingKendiCinsiyet] = useState("");
// Otomatik eşleşme sonrası Konuşma Kulübü verilerini yeniden yüklemek için sayaç.
const [speakingReloadKey, setSpeakingReloadKey] = useState(0);
// Rehber kartı için: bu görevde kim bildirim gönderdi, bekleyen partner talebi var mı.
const [speakingSessionDurum, setSpeakingSessionDurum] = useState<{ ben: boolean; partner: boolean }>({ ben: false, partner: false });
const [speakingTalepBekliyor, setSpeakingTalepBekliyor] = useState(false);
const [speakingTalepRol, setSpeakingTalepRol] = useState<string>("");
// Partner talebi modu: sistem rastgele bulsun ya da sınıf arkadaşıyla eşleşsin.
const [speakingEslesmeModu, setSpeakingEslesmeModu] = useState<"sistem" | "arkadas">("sistem");
const [speakingArkadasTelefon, setSpeakingArkadasTelefon] = useState("");
const [speakingArkadasAd, setSpeakingArkadasAd] = useState("");
const [speakingArkadasEmail, setSpeakingArkadasEmail] = useState("");
const [speakingArkadasSonuc, setSpeakingArkadasSonuc] = useState<{
  tip: "basari" | "uyari";
  mesaj: string;
  kaydetSecenegi?: boolean;
} | null>(null);
// "Partnerin bulundu" bildirimi (panele girişte gösterilir).
const [partnerBildirimleri, setPartnerBildirimleri] = useState<
  { level: Level; partnerEmail: string; partnerName: string }[]
>([]);
const [speakingMusait, setSpeakingMusait] = useState("");
const [speakingTelefon, setSpeakingTelefon] = useState("");
const [speakingGonderildi, setSpeakingGonderildi] = useState(false);
const [teacherWhatsapp, setTeacherWhatsapp] = useState<string>("905013434419");
const [speakingEslesmeler, setSpeakingEslesmeler] = useState<any[]>([]);
const [allSpeakingProgress, setAllSpeakingProgress] = useState<any[]>([]);
const hasAutoSelectedLevelRef = useRef(false);
const [paytrCheckoutSlug, setPaytrCheckoutSlug] = useState<string | null>(null);
// Paket seçim ekranı (dijital: Gelişim/Zirve, canlı: Canlı Akademi paketleri)
const [packagePicker, setPackagePicker] = useState<{ mode: "digital" | "live" | "choose"; level: Level } | null>(null);

function openPaytrCheckout(slug: string) {
  setPaytrCheckoutSlug(slug);
}
const [hocaAtamaBildirimi, setHocaAtamaBildirimi] = useState<any[]>([]);
const [speakingYukleniyor, setSpeakingYukleniyor] = useState(false);
const [partnerTelefon, setPartnerTelefon] = useState<string>("");
const [pwaGoster, setPwaGoster] = useState(false);
const [pwaKuruldu, setPwaKuruldu] = useState(false);

useEffect(() => {
  // Telefona yüklenebilmesi için (Samsung Internet vb. service worker ister); önbellek yok
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
  const onInstalled = () => {
    setPwaGoster(false);
    setPwaKuruldu(true);
  };
  window.addEventListener("appinstalled", onInstalled);
  return () => window.removeEventListener("appinstalled", onInstalled);
}, []);

useEffect(() => {
  const handler = (e: any) => {
    e.preventDefault();
    setPwaPrompt(e);
    setPwaGoster(true);
  };
  window.addEventListener("beforeinstallprompt", handler);
  return () => window.removeEventListener("beforeinstallprompt", handler);
}, []);

const pwaYukle = async () => {
  if (!pwaPrompt) return;
  pwaPrompt.prompt();
  const result = await pwaPrompt.userChoice;
  if (result.outcome === "accepted") {
    setPwaGoster(false);
    setPwaKuruldu(true);
  }
};
  const [streak, setStreak] = useState(0);
  const [inactiveDays, setInactiveDays] = useState(0);
const [lastActiveDate, setLastActiveDate] = useState<string | null>(null);
  type DailyTaskKey = "watch" | "cumle" | "lesson" | "pdf" | "speaking";

const dailyTasks: {
  key: DailyTaskKey;
  title: string;
  desc: string;
}[] = [
  {
    key: "watch",
    title: "Bir ders izle",
    desc: "Bugün en az bir video dersi aç.",
  },
  {
    key: "cumle",
    title: "Cümle Çalışması yap",
    desc: "Bugün en az bir durağı geç.",
  },
  {
    key: "lesson",
    title: "Ustalık Testi çöz",
    desc: "Bugün en az bir tema testini tamamla.",
  },
  {
    key: "pdf",
    title: "Kelime Arenasında oyna",
    desc: "En az 1 tur kelime pratiği yap.",
  },
  {
    key: "speaking",
    title: "Konuşma görevi gönder",
    desc: "Partnerinle görüş veya WhatsApp'tan gönder.",
  },
];

const todayKey = new Date().toISOString().slice(0, 10);
useEffect(() => {
  if (!lastActiveDate) return;

  const today = new Date();
  const lastDate = new Date(lastActiveDate);

  const diffTime = today.getTime() - lastDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  setInactiveDays(diffDays);
}, [lastActiveDate]);
const loggedUser =
  typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("mock_logged_user") || "{}")
    : {};
const currentUsername = loggedUser?.username || "guest";
const studentKey = String(currentUsername || "")
  .trim()
  .toLowerCase();
useEffect(() => {
  // İlk kontrol 2. saniyede, sonra dakikada bir ve yalnızca sekme açıkken (her istek sunucudan geçer).
  const refresh = async () => {
    if (document.hidden) return;
    const rawLoggedUser = localStorage.getItem("mock_logged_user");

if (!rawLoggedUser) return;

const logged = JSON.parse(rawLoggedUser);
const normalizedUsername = String(logged.username || "")
  .trim()
  .toLowerCase();

const { data: activeUsers } = await supabase
  .from("users")
  .select("is_active")
  .eq("email", normalizedUsername)
  .limit(1);

const latestUser = activeUsers?.[0];

if (latestUser?.is_active === true) {
      const autoReloadKey = `auto_reload_after_activation_${logged.username}`;

if (!localStorage.getItem(autoReloadKey)) {
  localStorage.setItem(autoReloadKey, "true");
  window.location.reload();
  return;
}
  const todayLessonKey = `today_lesson_${logged.username}_${todayKey}`;

  localStorage.removeItem(todayLessonKey);

  const rawOrders = localStorage.getItem("billing_orders");
const orders = rawOrders ? JSON.parse(rawOrders) : [];

const hasWaitingPayment = orders.some(
  (order: any) =>
    String(order.username || "").trim().toLowerCase() ===
      String(logged.username || "").trim().toLowerCase() &&
    order.status === "pending_payment"
);

setIsStudentActive(true);

if (!hasWaitingPayment) {
  setHidePendingOrderNotice(true);
  setPendingPaymentSlug("");
}

setDashboardRefreshKey((prev) => prev + 1);
}

    const { data: classesFromDb } = await supabase
  .from("classes")
  .select("*");

const { data: lessonsFromDb } = await supabase
  .from("teacher_lessons")
  .select("*")
  .order("lesson_order", { ascending: true, nullsFirst: false })
.order("created_at", { ascending: true });
    const rawAccess = localStorage.getItem("student_class_access");

    setClasses(
  (classesFromDb || []).map((item: any) => ({
    id: item.id,
    name: item.name,
    level: item.level,
    teacherId: item.teacher_id,
    teacherName: item.teacher_name,
    isDefaultSalesClass: item.is_default_sales_class,
    classType: item.class_type || "live",
  }))
);

setLessons(
  (lessonsFromDb || [])
    // Deneme Sınıfı dersleri yalnızca /deneme-dersi panelinde görünür.
    .filter((lesson: any) => !getTrialClassIds(classesFromDb).has(lesson.class_id))
    .map((lesson: any) => ({
    id: lesson.id,
    title: lesson.title,
    videoUrl: lesson.video_url,
    packageType: lesson.package_type,
    contentType: lesson.content_type,
    pdfTitle: lesson.pdf_title,
    pdfUrl: lesson.pdf_url,
    pdfVisibility: lesson.pdf_visibility,
    homework: lesson.homework,
    worksheets: lesson.worksheets || [],
    classId: lesson.class_id,
    level: lesson.level,
  }))
);

    const { data: accessFromDb } = await supabase
  .from("student_class_access")
  .select("*")
  .eq("username", normalizedUsername);

const allAccessIds = (accessFromDb || []).map((item: any) => item.main_class_id).filter(Boolean);

setStudentAccess(
  allAccessIds.length > 0
    ? {
        username: normalizedUsername,
        mainClassId: allAccessIds[0],
        extraClassAccess: allAccessIds.slice(1),
      }
    : null
);
  };
  const first = setTimeout(refresh, 2000);
  const interval = setInterval(refresh, 60_000);

  return () => {
    clearTimeout(first);
    clearInterval(interval);
  };
}, []);

const taskStorageKey = `dashboard_daily_tasks_${currentUsername}_${todayKey}`;

const [completedTasks, setCompletedTasks] = useState<Record<DailyTaskKey, boolean>>({
  watch: false,
  cumle: false,
  lesson: false,
  pdf: false,
  speaking: false,
});
const [lastLesson, setLastLesson] = useState<any>(null);
const [showResetConfirm, setShowResetConfirm] = useState(false);
const [todayLesson, setTodayLesson] = useState<any>(null);
const [dashboardRefreshKey, setDashboardRefreshKey] = useState(0);
useEffect(() => {
  const savedStreak = localStorage.getItem("user_streak");
  const savedDate = localStorage.getItem("last_active_date");

  if (savedStreak) setStreak(Number(savedStreak));
  if (savedDate) setLastActiveDate(savedDate);
}, []);

useEffect(() => {
  const saved = localStorage.getItem(taskStorageKey);

  if (saved) {
    setCompletedTasks(JSON.parse(saved));
  }
}, [taskStorageKey]);
useEffect(() => {
  const saved = localStorage.getItem("last_selected_lesson");

if (saved) {
  setLastLesson(JSON.parse(saved));
}
}, []);


function handleRestoreStudyData(
  event: React.ChangeEvent<HTMLInputElement>
) {
  const file = event.target.files?.[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result as string);

      if (!parsed.data) {
        alert("Geçersiz yedek dosyası");
        return;
      }

      Object.entries(parsed.data).forEach(([key, value]) => {
        localStorage.setItem(key, String(value));
      });

      alert("Çalışma verileri başarıyla geri yüklendi.");
      window.location.reload();
    } catch (error) {
      alert("Yedek dosyası okunamadı.");
    }
  };

  reader.readAsText(file);
}
const toggleTask = (key: DailyTaskKey) => {
  setCompletedTasks((prev) => {
    const updated = {
      ...prev,
      [key]: !prev[key],
    };

    localStorage.setItem(taskStorageKey, JSON.stringify(updated));
    return updated;
  });
};
const completeDailyTask = (key: DailyTaskKey) => {

  setCompletedTasks((prev) => {
    const updated = {
      ...prev,
      [key]: true,
    };

    localStorage.setItem(taskStorageKey, JSON.stringify(updated));
    return updated;
  });
};
const completeSpeakingTask = () => {
  setCompletedTasks((prev) => {
    const updated = {
      ...prev,
      speaking: true,
    };

    localStorage.setItem(taskStorageKey, JSON.stringify(updated));
    return updated;
  });
};

// Konuşma görevi: öğrenci bugün Konuşma Kulübü'nde görev bildirimini
// gönderdiyse (speaking_progress.son_bildirim_tarihi = bugün) hangi cihazdan
// girerse girsin tik görünür.
useEffect(() => {
  const todayUtc = new Date().toISOString().slice(0, 10);
  if (speakingProgress?.son_bildirim_tarihi === todayUtc && !completedTasks.speaking) {
    completeSpeakingTask();
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [speakingProgress?.son_bildirim_tarihi, completedTasks.speaking]);

const completedCount = Object.values(completedTasks).filter(Boolean).length;
const progressPercent = Math.round(
  (completedCount / dailyTasks.length) * 100
);
const getWeekIndex = () => {
  const start = new Date("2026-01-01");
  const now = new Date();

  const diff = now.getTime() - start.getTime();
  const week = Math.floor(diff / (1000 * 60 * 60 * 24 * 7));

  return week % 12;
};
  const router = useRouter();

  const [currentUser, setCurrentUser] = useState<LoggedUser | null>(null);
  const [isStudentActive, setIsStudentActive] = useState(false);
  const [pendingPaymentSlug, setPendingPaymentSlug] = useState("");
  const [hidePendingOrderNotice, setHidePendingOrderNotice] = useState(false);
  const [paymentNoticeRefreshKey, setPaymentNoticeRefreshKey] = useState(0);
  const [dbPendingOrders, setDbPendingOrders] = useState<any[]>([]);
  const [dashboardDataLoaded, setDashboardDataLoaded] = useState(false);
  const [dbActiveOrders, setDbActiveOrders] = useState<any[]>([]);
  // A1 Canlı Online Kurs: aylık plan ve davetle kazanılan bedava aylar (/api/a1-kurs)
  const [a1Status, setA1Status] = useState<A1StatusData | null>(null);
  // Siparişler yüklendi mi (kampanya penceresi paket bilgisi gelmeden karar vermesin)
  const [ordersReady, setOrdersReady] = useState(false);
  // Hesabın kayıt tarihi (siparişi olmayan öğrencide erişim süresi buradan sayılır)
  const [userRegisteredAt, setUserRegisteredAt] = useState<string | null>(null);
  const [classes, setClasses] = useState<AdminClass[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [lessons, setLessons] = useState<TeacherLesson[]>([]);
  const [studentAccess, setStudentAccess] = useState<StudentClassAccess | null>(
    null
  );

  // Admin panelindeki "Şu An Online" sayacı için: öğrenci panel açıkken
  // periyodik olarak bir "ping" kaydı düşer. Sekmeyi kapatınca ping durur,
  // ~3 dakika sonra admin panelinde otomatik olarak "online" görünmez olur.
  useEffect(() => {
    const username = currentUser?.username;
    if (!username) return;

    // Hata öğrenciye gösterilmez; yalnızca geliştirici konsoluna bir kez yazılır.
    // (Sorun admin panelinde "aktivite kaydı gelmedi" uyarısı olarak görünür.)
    let warned = false;
    const ping = () => {
      supabase
        .from("user_activity_ping")
        .insert({ username })
        .then(({ error }) => {
          if (error && !warned) {
            warned = true;
            console.warn("[aktivite] user_activity_ping kaydı yazılamadı:", error.message);
          }
        });
    };

    ping();
    const interval = setInterval(ping, 90 * 1000);
    return () => clearInterval(interval);
  }, [currentUser?.username]);

  const [selectedLevel, setSelectedLevel] = useState<Level>("A1");
  // Çalışma Sayfaları: ders materyalleri / gramer çalışma sayfaları
  const [materialsView, setMaterialsView] = useState<"lessons" | "grammar">("lessons");
  const [activeDashboardTab, setActiveDashboardTab] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  useEffect(() => setPortalReady(true), []);
  // Açık menü: Esc ile kapanır, arka plan kaymaz
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileMenuOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  // Telefonun / tarayıcının geri tuşu: panel sekmeleri tarayıcı geçmişine
  // eklenir; geri tuşu panelden çıkmak yerine önceki sekmeye (en sonunda
  // Ana Sayfa'ya) döner.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const currentState = window.history.state || {};
    if (activeDashboardTab === "home") return;
    if (currentState.dashboardTab === activeDashboardTab) return;
    // Yeni sekme kaydı: önceki sekmenin açık dersi / sınav hazırlık ekranı taşınmaz
    window.history.pushState({ ...currentState, dashboardTab: activeDashboardTab, lessonId: null, ep: undefined }, "");
  }, [activeDashboardTab]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onPopState = (event: PopStateEvent) => {
      const tab = event.state?.dashboardTab;
      // Kaldırılan bölüm eski tarayıcı geçmişinden açılmaya çalışılırsa Ana Sayfa gösterilir
      setActiveDashboardTab(typeof tab === "string" && (SPEAKING_CLUB_VISIBLE || tab !== "speaking") ? tab : "home");
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // ── İlerleme sekmesi: gerçek veriler (Supabase) ────────────────────────
  // Ustalık testleri (mastery_progress), Kelime Arenası (word_progress) ve
  // panel aktivitesi (user_activity_ping, panel açıkken ~90 sn'de bir kayıt).
  const WORD_ARENA_THEMES_PER_LEVEL = 12;
  const SPEAKING_CLUB_THEMES_PER_LEVEL = 12;
  // Konuşma Kulübü içeriği açık olan seviyeler (A1, A2, B1).
  const SPEAKING_CLUB_PROGRESS_LEVELS: Level[] = ["A1", "A2", "B1"];
  // İlerleme sekmesinde gösterilen seviye (panelin genel seçili seviyesinden bağımsız)
  const [progressLevel, setProgressLevel] = useState<Level | null>(null);
  const [progressStats, setProgressStats] = useState<{
    level: Level | null;
    masteryDone: number;
    wordDone: number;
    activityDays: { key: string; label: string; minutes: number }[];
    activityStreak: number;
    loaded: boolean;
  }>({ level: null, masteryDone: 0, wordDone: 0, activityDays: [], activityStreak: 0, loaded: false });

  useEffect(() => {
    const username = String(currentUser?.username || "").trim().toLowerCase();
    if (!username) return;
    if (activeDashboardTab !== "progress" && activeDashboardTab !== "home") return;

    let cancelled = false;

    function localDayKey(date: Date) {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }

    const statsLevel: Level = progressLevel || selectedLevel;

    async function loadProgressStats() {
      const [{ data: masteryRows }, { data: wordRows }] = await Promise.all([
        supabase
          .from("mastery_progress")
          .select("theme_id")
          .eq("student_key", username)
          .eq("level", statsLevel)
          .eq("status", "completed"),
        supabase
          .from("word_progress")
          .select("tema_key, tamamlandi")
          .eq("user_email", username)
          .eq("level", statsLevel)
          .eq("tamamlandi", true),
      ]);

      const masteryDone = new Set((masteryRows || []).map((row: any) => row.theme_id)).size;
      const wordDone = new Set(
        (wordRows || [])
          .map((row: any) => String(row.tema_key || ""))
          .filter((key: string) => /^tema\d+$/.test(key))
      ).size;

      // Son 30 günün aktivite kayıtları (sayfalı okunur)
      const since = new Date();
      since.setHours(0, 0, 0, 0);
      since.setDate(since.getDate() - 30);

      const pingsPerDay: Record<string, number> = {};
      for (let page = 0; page < 10; page++) {
        const { data: pings, error } = await supabase
          .from("user_activity_ping")
          .select("seen_at")
          .eq("username", username)
          .gte("seen_at", since.toISOString())
          .order("seen_at", { ascending: false })
          .range(page * 1000, page * 1000 + 999);

        if (error || !pings || pings.length === 0) break;

        pings.forEach((row: any) => {
          const key = localDayKey(new Date(row.seen_at));
          pingsPerDay[key] = (pingsPerDay[key] || 0) + 1;
        });

        if (pings.length < 1000) break;
      }

      const dayLabels = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cts"];
      const activityDays = Array.from({ length: 7 }, (_, index) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - index));
        const key = localDayKey(date);
        return {
          key,
          label: index === 6 ? "Bugün" : dayLabels[date.getDay()],
          minutes: Math.round((pingsPerDay[key] || 0) * 1.5),
        };
      });

      // Günlük seri: bugünden (bugün henüz kayıt yoksa dünden) geriye
      // kesintisiz aktif gün sayısı
      let activityStreak = 0;
      const cursor = new Date();
      if (!pingsPerDay[localDayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
      while (pingsPerDay[localDayKey(cursor)]) {
        activityStreak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }

      if (!cancelled) {
        setProgressStats({ level: statsLevel, masteryDone, wordDone, activityDays, activityStreak, loaded: true });
        setStreak(activityStreak);
      }
    }

    loadProgressStats();
    return () => {
      cancelled = true;
    };
  }, [currentUser?.username, selectedLevel, progressLevel, activeDashboardTab]);
  type MasteryQuestion = {
  id: number;
  themeId: number;
  themeTitle: string;
  lessonNumber: number;
  lessonTitle: string;
  tr: string;
  de: string;
  options: string[];
  difficulty?: "easy" | "medium" | "hard";
};
const a2MasteryThemes = [
  {
    id: 1,
    title: "Kişisel Bilgiler & Tanışma",
    germanTitle: "Persönliche Informationen",
    lessons: [
      { number: 1, title: "Kendini Daha Detaylı Tanıtma" },
      { number: 2, title: "Geçmiş Hayatımı Anlatıyorum" },
      { number: 3, title: "Sebep Söyleme – weil" },
    ],
  },
  {
    id: 2,
    title: "Günlük Hayat & Zaman",
    germanTitle: "Alltag & Zeit",
    lessons: [
      { number: 4, title: "Günlük Rutin – Dativ" },
      { number: 5, title: "Öneriler – könnte & würde" },
      { number: 6, title: "Planlar & Şartlar – wenn" },
    ],
  },
  {
    id: 3,
    title: "Yemek & Sağlık",
    germanTitle: "Essen & Gesundheit",
    lessons: [
      { number: 7, title: "Yemekleri Karşılaştırma – Komparativ" },
      { number: 8, title: "En Sevdiğim Yemekler – Superlativ" },
      { number: 9, title: "Doktorda – müssen & Imperativ" },
    ],
  },
  {
    id: 4,
    title: "Ev & Taşınma",
    germanTitle: "Wohnen & Umzug",
    lessons: [
      { number: 10, title: "Ev Tanıtımı – Es gibt – Mobilyalar" },
      { number: 11, title: "Wo? Wohin? – Yer Edatları" },
      { number: 12, title: "Relativsatz" },
    ],
  },
{
    id: 5,
    title: "Alışveriş & Hizmetler",
    germanTitle: "Einkaufen & Dienstleistungen",
    lessons: [
      { number: 13, title: "Preisvergleich – dieser/diese/dieses" },
      { number: 14, title: "darüber – daran – darauf – dagegen" },
      { number: 15, title: "Könnten Sie – Konjunktiv II" },
    ],
  },
   {
    id: 6,
    title: "Ulaşım & Yolculuk",
    germanTitle: "Verkehr & Reisen",
    lessons: [
      { number: 16, title: "Geçmiş Yolculuk – Perfekt – Modal" },
      { number: 17, title: "Seyahat Planları – Futur I – damit" },
      { number: 18, title: "Yolculuk Problemleri – wenn/falls – dass" },
    ],
  },
  {
    id: 7,
    title: "İş Hayatı & Meslekler",
    germanTitle: "Berufsleben",
    lessons: [
      { number: 19, title: "N-Deklination – Genitiv – İş Başvurusu" },
      { number: 20, title: "weil/da – dass-Satz – Meslek Seçimi" },
      { number: 21, title: "Resmî E-posta – Konjunktiv II – Indirekte Fragen" },
    ],
  },
  {
    id: 8,
    title: "Boş Zaman & Kültür",
    germanTitle: "Freizeit & Kultur",
    lessons: [
      { number: 22, title: "Hobiler – sich interessieren für – Präpositionalobjekte" },
      { number: 23, title: "Geçen Hafta Sonu – Präteritum" },
      { number: 24, title: "Etkinlik Anlatımı – nachdem – bevor – als" },
    ],
  },
  {
    id: 9,
    title: "Hava Durumu & Çevre",
    germanTitle: "Wetter & Umwelt",
    lessons: [
      { number: 25, title: "Hava Durumu – sonnig/regnerisch/windig" },
      { number: 26, title: "Gelecekte Hava – Futur I" },
      { number: 27, title: "Çevreyi Koruma – wenn + könnte/würde" },
    ],
  },
  {
    id: 10,
    title: "Aile & Sosyal İlişkiler",
    germanTitle: "Familie & Soziales",
    lessons: [
      { number: 28, title: "Reflexive Verben – sich freuen/ärgern/erinnern" },
      { number: 29, title: "Davetler & Kutlamalar – einladen/gratulieren" },
      { number: 30, title: "Kibar İstekler – Konjunktiv II" },
    ],
  },
  {
    id: 11,
    title: "Medya & Güncel Bilgi",
    germanTitle: "Medien & Aktuelles",
    lessons: [
      { number: 31, title: "İnternet & Sosyal Medya – dieser/welcher" },
      { number: 32, title: "Haberler – ob – Indirekte Fragen" },
      { number: 33, title: "Passiv – werden + Partizip II" },
    ],
  },
  {
    id: 12,
    title: "TELC/Goethe A2 Sınav Hazırlık",
    germanTitle: "Prüfungsvorbereitung A2",
    lessons: [
      { number: 34, title: "Schreiben – E-posta – Mesaj – Davet" },
      { number: 35, title: "Sprachbausteine – Relativsatz – weil – dass – wenn" },
      { number: 36, title: "Sprechen – Planlama – Ortak Karar Verme" },
    ],
  },
];
const masteryThemes = [
  {
    id: 1,
    title: "Kendini Tanıtma",
    germanTitle: "Sich vorstellen",
    lessons: [
      { number: 1, title: "Tanışma + sein fiili" },
      { number: 2, title: "Kişi zamirleri + cümle kurma" },
      { number: 3, title: "Soru cümleleri (W-Fragen)" },
    ],
  },
  {
    id: 2,
    title: "Aile ve Arkadaşlar",
    germanTitle: "Familie & Freunde",
    lessons: [
      { number: 4, title: "Aile bireyleri + haben" },
      { number: 5, title: "İyelik: mein / dein" },
      { number: 6, title: "Basit sıfatlar + cümle kurma" },
    ],
  },
  {
    id: 3,
    title: "Meslek",
    germanTitle: "Beruf",
    lessons: [
      { number: 7, title: "Meslekler + arbeiten" },
      { number: 8, title: "Artikel: der / die / das" },
      { number: 9, title: "Çoğul: Plural" },
    ],
  },
  {
    id: 4,
    title: "Günlük Hayat",
    germanTitle: "Tagesablauf",
    lessons: [
      { number: 10, title: "Günlük fiiller + Sayılar" },
      { number: 11, title: "Saatler" },
      { number: 12, title: "Fiil çekimi: Präsens" },
    ],
  },
  {
    id: 5,
    title: "Yemek & İçecek",
    germanTitle: "Essen & Trinken",
    lessons: [
      { number: 13, title: "Yiyecekler + Saatler" },
      { number: 14, title: "mögen + gern" },
      { number: 15, title: "Akkusativ" },
    ],
  },
  {
    id: 6,
    title: "Alışveriş",
    germanTitle: "Einkaufen",
    lessons: [
      { number: 16, title: "Fiyat sorma" },
      { number: 17, title: "möchten" },
      { number: 18, title: "haben fiili" },
    ],
  },
  {
    id: 7,
    title: "Ev & Yaşam",
    germanTitle: "Wohnen",
    lessons: [
      { number: 19, title: "Ev bölümleri" },
      { number: 20, title: "es gibt" },
      { number: 21, title: "Yer edatları" },
    ],
  },
  {
    id: 8,
    title: "Boş Zaman",
    germanTitle: "Freizeit",
    lessons: [
      { number: 22, title: "Hobiler ve aktiviteler" },
      { number: 23, title: "können" },
      { number: 24, title: "Cümle genişletme" },
    ],
  },
  {
    id: 9,
    title: "Ulaşım & Yol Tarifi",
    germanTitle: "Verkehr & Wegbeschreibung",
    lessons: [
      { number: 25, title: "Genel konuşma kalıpları" },
      { number: 26, title: "Ulaşım araçları + Emir cümlesi" },
      { number: 27, title: "Yönler" },
    ],
  },
  {
    id: 10,
    title: "Sağlık",
    germanTitle: "Gesundheit",
    lessons: [
      { number: 28, title: "Vücut" },
      { number: 29, title: "müssen" },
      { number: 30, title: "Basit tavsiye cümleleri" },
    ],
  },
  {
    id: 11,
    title: "Tatil",
    germanTitle: "Urlaub & Otel & Farben",
    lessons: [
      { number: 31, title: "Tatil-Aylar-Havadurumu" },
      { number: 32, title: "Perfekt tanıtım" },
      { number: 33, title: "Otel+Günler+Renkler" },
    ],
  },
  {
    id: 12,
    title: "Schreiben ( Mektup & Form)",
    germanTitle: "Termin & Kommunikation",
    lessons: [
      { number: 34, title: "Form doldurma + Mektup" },
      { number: 35, title: "Örnek mektup kalıpları" },
      { number: 36, title: "Genel tekrar" },
    ],
  },
];

const masteryQuestions: MasteryQuestion[] = [
  ...theme1Questions.map((question: any) => ({
    ...question,
    options: [...question.options],
  })),

  ...theme2Questions.map((question: any) => ({
    ...question,
    options: [...question.options],
  })),
  ...theme3Questions.map((question) => ({
  ...question,
  options: [...question.options],
})),
...theme4Questions.map((question: any) => ({
  ...question,
  options: [...question.options],
})),
...theme5Questions.map((question: any) => ({
  ...question,
  options: [...question.options],
})),
...theme6Questions.map((question: any) => ({
  ...question,
  options: [...question.options],
})),
...theme7Questions.map((question: any) => ({
  ...question,
  options: [...question.options],
})),
...theme8Questions.map((question: any) => ({
  ...question,
  options: [...question.options],
})),
...theme9Questions.map((question: any) => ({
  ...question,
  options: [...question.options],
})),
...theme10Questions.map((question: any) => ({
  ...question,
  options: [...question.options],
})),
...theme11Questions.map((question: any) => ({
  ...question,
  options: [...question.options],
})),
...theme12Questions.map((question: any) => ({
  ...question,
  options: [...question.options],
})),
];

const a2MasteryQuestions: MasteryQuestion[] = [
  ...a2Theme1Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 1, lessonNumber: 1 })),
  ...a2Theme2Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 1, lessonNumber: 2 })),
  ...a2Theme3Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 1, lessonNumber: 3 })),
  ...a2Theme4Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 2, lessonNumber: 4 })),
  ...a2Theme5Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 2, lessonNumber: 5 })),
  ...a2Theme6Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 2, lessonNumber: 6 })),
  ...a2Theme7Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 3, lessonNumber: 7 })),
  ...a2Theme8Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 3, lessonNumber: 8 })),
  ...a2Theme9Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 3, lessonNumber: 9 })),
  ...a2Tema4Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 4, lessonNumber: q.lessonNumber })),
  ...a2Tema5Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 5, lessonNumber: q.lessonNumber })),
  ...a2Tema6Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 6, lessonNumber: q.lessonNumber })),
  ...a2Tema7Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 7, lessonNumber: q.lessonNumber })),
  ...a2Tema8Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 8, lessonNumber: q.lessonNumber })),
  ...a2Tema9Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 9, lessonNumber: q.lessonNumber })),
  ...a2Tema10Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 10, lessonNumber: q.lessonNumber })),
  ...a2Tema11Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 11, lessonNumber: q.lessonNumber })),
  ...a2Tema12Questions.map((q: any) => ({ ...q, options: [...q.options], themeId: 12, lessonNumber: q.lessonNumber })),
];
const [selectedMasteryLevel, setSelectedMasteryLevel] = useState<"A1" | "A2" | "B1">("A1");
const [selectedMasteryThemeId, setSelectedMasteryThemeId] = useState(1);
const [masteryIndex, setMasteryIndex] = useState(0);
const [masteryLives, setMasteryLives] = useState(3);
const [masteryAnswers, setMasteryAnswers] = useState<MasteryQuestion[]>([]);
const [activeMasteryQuestions, setActiveMasteryQuestions] = useState<MasteryQuestion[]>([]);
const [masteryFinished, setMasteryFinished] = useState(false);
const [masteryFeedback, setMasteryFeedback] = useState<"correct" | "wrong" | null>(null);
const [completedMasteryThemes, setCompletedMasteryThemes] = useState<number[]>([]);
const completedThemeCount = completedMasteryThemes.length;
const isTelcChampion = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].every((id) =>
  completedMasteryThemes.includes(id)
);
const [masteryLockModal, setMasteryLockModal] = useState<{
  type: "premium" | "sequence";
  themeId: number;
} | null>(null);

const masteryBadgeTitle =
  completedThemeCount >= 12
    ? "TELC Şampiyonu"
    : completedThemeCount >= 9
    ? "Süper Usta"
    : completedThemeCount >= 6
    ? "Kelime Ustası"
    : completedThemeCount >= 3
    ? "Tema Avcısı"
    : "Başlangıç Yolcusu";
const getMasteryBadgeByThemeCount = (themeCount: number) => {
  if (themeCount >= 12) return "TELC Şampiyonu";
  if (themeCount >= 9) return "Süper Usta";
  if (themeCount >= 6) return "Kelime Ustası";
  if (themeCount >= 3) return "Tema Avcısı";
  return "Başlangıç Yolcusu";
};

const nextBadgeTarget =
  completedThemeCount >= 12
    ? 12
    : completedThemeCount >= 9
    ? 12
    : completedThemeCount >= 6
    ? 9
    : completedThemeCount >= 3
    ? 6
    : 3;

const remainingThemesForBadge = Math.max(
  0,
  nextBadgeTarget - completedThemeCount
);

useEffect(() => {
  async function loadMasteryProgress() {
    const username = String(currentUser?.username || currentUsername || "")
  .trim()
  .toLowerCase();

    if (!username || username === "guest") return;

    const { data, error } = await supabase
      .from("mastery_progress")
      .select("theme_id")
      .eq("student_key", studentKey)
      .eq("level", selectedMasteryLevel)
      .eq("status", "completed");

    if (error) {
      console.log("Mastery progress yüklenemedi:", error);
      return;
    }

    setCompletedMasteryThemes(
      (data || []).map((item: any) => item.theme_id)
    );
  }

  loadMasteryProgress();
}, [currentUser, currentUsername, studentKey, selectedMasteryLevel]);

const firstIncompleteThemeId =
  selectedMasteryLevel === "A2"
    ? a2MasteryThemes.find((theme) => !completedMasteryThemes.includes(theme.id))?.id || 1
    : masteryThemes.find((theme) => !completedMasteryThemes.includes(theme.id))?.id || 1;
useEffect(() => {
  if (completedMasteryThemes.length === 0) return;

  setSelectedMasteryThemeId(firstIncompleteThemeId);
}, [selectedMasteryLevel, firstIncompleteThemeId]);
    const selectedMasteryTheme = selectedMasteryLevel === "A2"
  ? a2MasteryThemes.find((theme) => theme.id === selectedMasteryThemeId)
  : masteryThemes.find((theme) => theme.id === selectedMasteryThemeId);
const getRandomMasteryQuestions = (themeId: number) => {

  const theme = masteryThemes.find((item) => item.id === themeId);



  if (!theme) return [];



  return theme.lessons.flatMap((lesson) => {

    const lessonQuestions = masteryQuestions.filter(

      (question) =>

        question.themeId === themeId &&

        question.lessonNumber === lesson.number

    );



    return [...lessonQuestions]
  .sort(() => Math.random() - 0.5)
  .slice(0, 5)
  .map((question) => ({
    ...question,
    options: [...question.options].sort(() => Math.random() - 0.5),
  }));

  });

};
const getRandomA2MasteryQuestions = (themeId: number) => {
  if (themeId > 12) return [];
  const a2Theme = a2MasteryThemes.find((item) => item.id === themeId);
  if (!a2Theme) return [];
  const allThemeQuestions = a2MasteryQuestions.filter(
    (q) => q.themeId === themeId
  );
  return [...allThemeQuestions]
    .sort(() => Math.random() - 0.5)
    .slice(0, 15)
    .map((question) => ({
      ...question,
      options: [...question.options].sort(() => Math.random() - 0.5),
    }));
};
const selectedMasteryQuestions =
  activeMasteryQuestions.length > 0
    ? activeMasteryQuestions
    : selectedMasteryLevel === "A2"
      ? getRandomA2MasteryQuestions(selectedMasteryThemeId)
      : getRandomMasteryQuestions(selectedMasteryThemeId);
const currentMasteryQuestion = selectedMasteryQuestions[masteryIndex];

const getLessonScore = (lessonNumber: number) => {
  return masteryAnswers.filter(
    (answer) => answer.lessonNumber === lessonNumber
  ).length;
};

const PASSING_SCORE = 11;

const isThemePassed = masteryAnswers.length >= PASSING_SCORE;
  const getThemeProgressPercent = (themeId: number) => {
  if (completedMasteryThemes.includes(themeId)) return 100;
  if (themeId !== selectedMasteryThemeId) return 0;

  return Math.min(
    100,
    Math.round((masteryAnswers.length / 15) * 100)
  );
};


const resetMasteryTest = (themeId = selectedMasteryThemeId) => {
  setSelectedMasteryThemeId(themeId);
  if (selectedMasteryLevel === "A2") {
    setActiveMasteryQuestions(getRandomA2MasteryQuestions(themeId));
  } else {
    setActiveMasteryQuestions(getRandomMasteryQuestions(themeId));
  }
  setMasteryIndex(0);
  setMasteryLives(3);
  setMasteryAnswers([]);
  setMasteryFinished(false);
  setMasteryFeedback(null);
};
useEffect(() => {
  if (activeDashboardTab === "vocabulary" && activeMasteryQuestions.length === 0) {
    if (selectedMasteryLevel === "A2") {
      setActiveMasteryQuestions(getRandomA2MasteryQuestions(selectedMasteryThemeId));
    } else {
      setActiveMasteryQuestions(getRandomMasteryQuestions(selectedMasteryThemeId));
    }
  }
}, [activeDashboardTab, activeMasteryQuestions.length, selectedMasteryThemeId, selectedMasteryLevel]);

const handleMasteryAnswer = (answer: string) => {
  if (!currentMasteryQuestion || masteryFeedback) return;

  if (answer === currentMasteryQuestion.de) {
    setMasteryFeedback("correct");

    setTimeout(async () => {
      const nextIndex = masteryIndex + 1;

      setMasteryAnswers((prev) => [...prev, currentMasteryQuestion]);
      completeDailyTask("lesson");
      setMasteryFeedback(null);

      if (nextIndex >= selectedMasteryQuestions.length) {
  setMasteryFinished(true);

  const updatedAnswers = [...masteryAnswers, currentMasteryQuestion];
  const PASSING_SCORE = 11;

const passedAllLessons = updatedAnswers.length >= PASSING_SCORE;

  if (passedAllLessons) {
    setCompletedMasteryThemes((prev) =>
  prev.includes(selectedMasteryThemeId)
    ? prev
    : [...prev, selectedMasteryThemeId]
);
if (passedAllLessons) {
  const completedThemeId = selectedMasteryThemeId;

  setCompletedMasteryThemes((prev) =>
    prev.includes(completedThemeId)
      ? prev
      : [...prev, completedThemeId]
  );

  const { data: existingMastery } = await supabase
    .from("mastery_progress")
    .select("id")
    .eq("student_key", studentKey)
    .eq("level", selectedMasteryLevel)
    .eq("theme_id", completedThemeId)
    .maybeSingle();

  if (!existingMastery) {
    const { error: masterySaveError } = await supabase
      .from("mastery_progress")
      .insert({
        student_key: studentKey,
        username: currentUser?.name || profileName || studentKey,
        level: selectedMasteryLevel,
        theme_id: completedThemeId,
        status: "completed",
      });

    if (masterySaveError) {
      alert("Ustalık ilerlemesi kaydedilemedi: " + masterySaveError.message);
      return;
    }
  }

  const nextThemeId = completedThemeId + 1;

  if (nextThemeId <= 12) {
    setSelectedMasteryThemeId(nextThemeId);
    resetMasteryTest(nextThemeId);
  }
}

const { data: existingMastery } = await supabase
  .from("mastery_progress")
  .select("id")
  .eq("student_key", studentKey)
  .eq("level", selectedMasteryLevel)
  .eq("theme_id", selectedMasteryThemeId)
  .maybeSingle();

if (!existingMastery) {
  const { error: masterySaveError } = await supabase
    .from("mastery_progress")
    .insert({
      student_key: studentKey,
      username: currentUser?.name || profileName || studentKey,
      level: selectedMasteryLevel,
      theme_id: selectedMasteryThemeId,
      status: "completed",
    });

  if (masterySaveError) {
    alert("Ustalık ilerlemesi kaydedilemedi: " + masterySaveError.message);
  } else {
    setCompletedMasteryThemes((prev) =>
      prev.includes(selectedMasteryThemeId) ? prev : [...prev, selectedMasteryThemeId]
    );
  }
}
  }
} else {
  setMasteryIndex(nextIndex);
}
    }, 1200);

    return;
  }

  setMasteryFeedback("wrong");

  setTimeout(() => {
    setMasteryFeedback(null);

    if (masteryLives <= 1) {
      setMasteryFinished(true);
      return;
    }

    setMasteryLives((prev) => prev - 1);
  }, 3600);
};
  
  const openedLessonCount = Number(
  localStorage.getItem(`opened_lesson_count_${currentUsername}`) || "0"
);
const level = Math.floor(openedLessonCount / 5) + 1;
const [lastSeenLevel, setLastSeenLevel] = useState(level);
const [showLevelUpPopup, setShowLevelUpPopup] = useState(false);
const [prevLevel, setPrevLevel] = useState(level);
const [showLevelUp, setShowLevelUp] = useState(false);

const levelLabel =
  level === 1
    ? "Başlangıç"
    : level === 2
    ? "Isınıyorsun"
    : level === 3
    ? "İlerliyorsun"
    : "Hazırsın";
useEffect(() => {
  const savedLevel = Number(localStorage.getItem(`last_seen_level_${currentUsername}`) || level);

  if (level > savedLevel) {
    setShowLevelUpPopup(true);
    setLastSeenLevel(level);
    localStorage.setItem(`last_seen_level_${currentUsername}`, String(level));

    setTimeout(() => {
      setShowLevelUpPopup(false);
    }, 3000);
  }
}, [level, currentUsername]);
const currentThemeIndex = Math.min(
  Math.floor(openedLessonCount / 3),
  11
);
const currentB1Week = Math.min(4, Math.floor(currentThemeIndex / 3) + 1);

const currentB1Tasks = speakingTasksB1.filter(
  (task) => task.week === currentB1Week
);

const currentB1Task =
  currentB1Tasks[currentThemeIndex % 3] || currentB1Tasks[0];

  const speakingTask =
  selectedLevel === "A1"
    ? speakingTasksA1[currentThemeIndex]
    : selectedLevel === "B1"
    ? currentB1Task?.task || "B1 konuşma görevi hazırlanıyor..."
    : "Konuşma görevi hazırlanıyor...";
  
  const [selectedLesson, setSelectedLesson] = useState<TeacherLesson | null>(
    null
  );
  // Tarayıcı geçmişi: açılan ders ayrı bir geçmiş kaydıdır; geri tuşu dersi kapatıp listeye döner.
  // Kayıt: history.state.lessonId (dashboardTab gibi diğer alanlar korunur).
  const lessonsRef = useRef<TeacherLesson[]>([]);
  lessonsRef.current = lessons;
  const lessonNavStarted = useRef(false);
  // Günlük görev "Bir ders izle": videolu bir ders açılınca tamamlanır
  useEffect(() => {
    if (selectedLesson?.videoUrl) completeDailyTask("watch");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLesson?.id]);
  useEffect(() => {
    const onPop = (event: PopStateEvent) => {
      const lid = event.state?.lessonId ?? null;
      setSelectedLesson(lid ? lessonsRef.current.find((l) => l.id === lid) ?? null : null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    const st = window.history.state || {};
    const id = selectedLesson?.id ?? null;
    if ((st.lessonId ?? null) === id) return;
    if (!lessonNavStarted.current) {
      lessonNavStarted.current = true;
      window.history.replaceState({ ...st, lessonId: id }, "");
      return;
    }
    window.history.pushState({ ...st, lessonId: id }, "");
  }, [selectedLesson?.id]);
  useEffect(() => {
  if (!selectedLesson) return;

  setTimeout(() => {
    const player = document.getElementById("lesson-player");

    if (!player) return;

    player.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 500);
}, [selectedLesson]);
  const [showUpsell, setShowUpsell] = useState(false);
  const [upsellPackage, setUpsellPackage] = useState<PackageType>("practice");
  const [showExamNotice, setShowExamNotice] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [profileName, setProfileName] = useState("");
const [profileEmail, setProfileEmail] = useState("");
const [profilePassword, setProfilePassword] = useState("");

  useEffect(() => {
  const rawPaymentAttempt = localStorage.getItem("last_payment_attempt");

  if (!rawPaymentAttempt) return;

  try {
    const paymentAttempt = JSON.parse(rawPaymentAttempt);

    const isRecent =
  Date.now() - Number(paymentAttempt.time || 0) < 1000 * 60 * 15;
  if (!isRecent) {
  localStorage.removeItem("last_payment_attempt");
}
    if (isRecent && paymentAttempt.slug) {
      setPendingPaymentSlug(paymentAttempt.slug);
    }
  } catch {
    localStorage.removeItem("last_payment_attempt");
  }
}, []);
  useEffect(() => {
  async function loadDashboardData() {
    const rawUser = localStorage.getItem("mock_logged_user");

    if (!rawUser) {
      router.push("/login");
      return;
    }

    const parsedUser = JSON.parse(rawUser) as LoggedUser;
    setCurrentUser(parsedUser);
    setProfileName(parsedUser.name || "");
setProfileEmail(parsedUser.username || "");
    const savedPendingSlug =
  localStorage.getItem("pending_payment_slug") ||
  localStorage.getItem("selected_product_slug") ||
  localStorage.getItem("selectedProductSlug") ||
  "";

setPendingPaymentSlug(savedPendingSlug);
    if (parsedUser.role !== "student") {
  router.push("/login");
  return;
}

const normalizedUsername = String(parsedUser.username || "")
  .trim()
  .toLowerCase();

const { data: activeUsers } = await supabase
  .from("users")
  .select("id, name, email, is_active, created_at")
  .eq("email", normalizedUsername)
  .limit(1);

const activeStudent = activeUsers?.[0];
setUserRegisteredAt(activeStudent?.created_at || null);

if (!activeStudent || activeStudent.is_active !== true) {
  setIsStudentActive(false);

  const { data: pendingOrdersFromDb } = await supabase
    .from("orders")
    .select("*")
    .eq("username", normalizedUsername)
    .in("status", ["pending_payment", "paid_waiting_activation"])
    .order("created_at", { ascending: false })
    .limit(1);

  const latestPendingOrder = pendingOrdersFromDb?.[0];
  setDbPendingOrders(pendingOrdersFromDb || []);

  if (latestPendingOrder?.product_slug) {
    setPendingPaymentSlug(latestPendingOrder.product_slug);
  }
} else {
  setIsStudentActive(true);

  const { data: activeOrdersFromDb } = await supabase
    .from("orders")
    .select("*")
    .eq("username", normalizedUsername)
    .in("status", ["pending_payment", "paid_waiting_activation", "completed"])
    .order("created_at", { ascending: false });
    setDbActiveOrders(activeOrdersFromDb || []);
    setOrdersReady(true);

  const latestLiveOrder = activeOrdersFromDb?.find((order: any) =>
    String(order.product_slug || "").includes("live")
  );

  if (latestLiveOrder?.product_slug) {
    localStorage.setItem("selected_product_slug", latestLiveOrder.product_slug);
  }

  localStorage.removeItem("pending_payment_slug");
  localStorage.removeItem("selectedProductSlug");
}

    const { data: classesFromDb } = await supabase
  .from("classes")
  .select("*");
  const { data: teachersFromDb } = await supabase
  .from("users")
  .select("id, name, email, whatsapp")
  .eq("role", "teacher");

setTeachers(teachersFromDb || []);

setClasses(
  (classesFromDb || []).map((item: any) => ({
    id: item.id,
    name: item.name,
    level: item.level,
    teacherId: item.teacher_id,
    teacherName: item.teacher_name,
    isDefaultSalesClass: item.is_default_sales_class,
    classType: item.class_type || "live",
  }))
);

const { data: lessonsFromDb } = await supabase
  .from("teacher_lessons")
  .select("*")
  .order("lesson_order", { ascending: true, nullsFirst: false })
.order("created_at", { ascending: true });

setLessons(
  (lessonsFromDb || [])
    // Deneme Sınıfı dersleri yalnızca /deneme-dersi panelinde görünür.
    .filter((lesson: any) => !getTrialClassIds(classesFromDb).has(lesson.class_id))
    .map((lesson: any) => ({
    id: lesson.id,
    title: lesson.title,
    videoUrl: lesson.video_url,
    packageType: lesson.package_type,
    contentType: lesson.content_type,
    pdfTitle: lesson.pdf_title,
    pdfUrl: lesson.pdf_url,
    pdfVisibility: lesson.pdf_visibility,
    homework: lesson.homework,
    worksheets: lesson.worksheets || [],
    classId: lesson.class_id,
    level: lesson.level,
  }))
);

    const { data: accessFromDb } = await supabase
  .from("student_class_access")
  .select("*")
  .eq("username", normalizedUsername);

const allAccess = accessFromDb || [];

// Tüm sınıf ID'lerini topla
const allClassIds = allAccess.map((item: any) => item.main_class_id).filter(Boolean);

setStudentAccess(
  allClassIds.length > 0
    ? {
        username: normalizedUsername,
        mainClassId: allClassIds[0],
        extraClassAccess: allClassIds.slice(1),
      }
    : null
);
if (allClassIds.length > 0) {
  const { data: classData } = await supabase
    .from("classes")
    .select("teacher_id")
    .eq("id", allClassIds[0])
    .maybeSingle();
  if (classData?.teacher_id) {
    const { data: teacherData } = await supabase
      .from("users")
      .select("whatsapp")
      .eq("email", classData.teacher_id)
      .maybeSingle();
    if (teacherData?.whatsapp) {
      setTeacherWhatsapp(teacherData.whatsapp);
    }
  }
}
  }

  loadDashboardData().finally(() => setDashboardDataLoaded(true));
}, [router]);

  const accessibleClassIds = useMemo(() => {
  if (!studentAccess) return [];
  // Tüm class ID'leri: mainClass + extraClassAccess
  const allIds = [
    studentAccess.mainClassId,
    ...(studentAccess.extraClassAccess || []),
  ].filter(Boolean);

  // Eğer hiç class yoksa, aynı level'daki varsayılan sınıfları da ekle
  if (allIds.length === 0) return [];

  return allIds;
}, [studentAccess]);

  const userClasses = useMemo(() => {
    return classes.filter((item) => accessibleClassIds.includes(item.id));
  }, [classes, accessibleClassIds]);

  // ── Konuşma Kulübü erişim hesaplaması ─────────────────────────────────
  // Canlı öğrenci: en yüksek canlı seviyesine kadar tüm kulüplere otomatik hak kazanır.
  const speakingLiveEntitledLevels = useMemo(() => {
    const liveLevels = new Set(
      userClasses
        .filter((item) => item.classType === "live")
        .map((item) => item.level)
    );
    let highestIdx = -1;
    SPEAKING_LEVEL_ORDER.forEach((lvl, idx) => {
      if (liveLevels.has(lvl)) highestIdx = Math.max(highestIdx, idx);
    });
    return highestIdx === -1 ? [] : SPEAKING_LEVEL_ORDER.slice(0, highestIdx + 1);
  }, [userClasses]);

  // Dijital öğrenci: "konusma-..." siparişi (tekli ya da paket, örn. konusma-a1-a2)
  // aktifse, slug içinde geçen tüm seviyelere hak kazanır.
  const speakingPurchasedLevels = useMemo(() => {
    if (!currentUser) return [];
    const uname = String(currentUser.username || "").trim().toLowerCase();
    const levelsSet = new Set<Level>();

    dbActiveOrders.forEach((order: any) => {
      const slug = String(order.product_slug || order.productSlug || "").toLowerCase();
      if (!slug.startsWith("konusma-")) return;
      if (String(order.username || "").trim().toLowerCase() !== uname) return;
      if (!["completed", "active"].includes(order.status)) return;

      SPEAKING_LEVEL_ORDER.forEach((lvl) => {
        if (slug.includes(lvl.toLowerCase())) levelsSet.add(lvl);
      });
    });

    return Array.from(levelsSet);
  }, [currentUser, dbActiveOrders]);

  const speakingEntitledLevels = useMemo(
    () => Array.from(new Set([...speakingLiveEntitledLevels, ...speakingPurchasedLevels])),
    [speakingLiveEntitledLevels, speakingPurchasedLevels]
  );

  function isSpeakingLevelCompleted(lvl: Level) {
    const prog = allSpeakingProgress.find((p: any) => p.level === lvl);
    if (!prog) return false;
    const maxTema = getSpeakingStepCount(lvl);
    return prog.current_tema > maxTema || (prog.current_tema === maxTema && prog.current_gorev > SPEAKING_TASKS_PER_STEP);
  }

  // Konuşma Kulübü'nün üstündeki A1/A2/B1 sekmeleri: yalnızca Konuşma Kulübü'nü etkiler.
  // Panelin genel seviyesi değişince sekme de o seviyeye geçer.
  const [speakingViewLevel, setSpeakingViewLevel] = useState<Level>(selectedLevel);
  useEffect(() => {
    setSpeakingViewLevel(selectedLevel);
  }, [selectedLevel]);

  const speakingAccessStatus: SpeakingAccessStatus = useMemo(() => {
    if (!speakingEntitledLevels.includes(speakingViewLevel)) return "purchase";
    // Önceki seviyeyi bitirmek ŞART DEĞİL (29 Ekim 2026, kullanıcı kararı);
    // yalnızca tavsiye edilir (bkz. speakingRecommendedLevel).
    return SPEAKING_CLUB_CONTENT_LEVELS.includes(speakingViewLevel) ? "open" : "soon";
  }, [speakingEntitledLevels, speakingViewLevel, allSpeakingProgress]);

  const speakingBlockingLevel: Level | null = useMemo(() => {
    const idx = SPEAKING_LEVEL_ORDER.indexOf(speakingViewLevel);
    for (let i = 0; i < idx; i++) {
      if (!isSpeakingLevelCompleted(SPEAKING_LEVEL_ORDER[i])) return SPEAKING_LEVEL_ORDER[i];
    }
    return null;
  }, [speakingViewLevel, allSpeakingProgress]);

  // Tavsiye: bir ÖNCEKİ seviye (B1'de A2, A2'de A1) öğrencinin hakkı olup henüz bitmediyse önerilir.
  const speakingRecommendedLevel: Level | null = useMemo(() => {
    const idx = SPEAKING_LEVEL_ORDER.indexOf(speakingViewLevel);
    if (idx <= 0) return null;
    const onceki = SPEAKING_LEVEL_ORDER[idx - 1];
    return speakingEntitledLevels.includes(onceki) && !isSpeakingLevelCompleted(onceki) ? onceki : null;
  }, [speakingViewLevel, speakingEntitledLevels, allSpeakingProgress]);

  // Konuşma Kulübü'nün çalıştığı seviye: panelde seçili seviye (içeriği hazırsa).
  const speakingLevel: Level = SPEAKING_CLUB_CONTENT_LEVELS.includes(speakingViewLevel)
    ? speakingViewLevel
    : "A1";
  const speakingPatternsForLevel = getSpeakingPatterns(speakingLevel);
  const speakingNeedsMastery = SPEAKING_MASTERY_GATED_LEVELS.includes(speakingLevel);
  const speakingTheme = SPEAKING_LEVEL_THEMES[speakingViewLevel];
  const speakingSentenceTotal = speakingPatternsForLevel.reduce((sum, t) => sum + t.cumleler.length, 0);
  // Adım sistemi: A1/A2 12 adım (= tema); B1 24 adım (her tema A/B).
  const speakingStepTotal = speakingPatternsForLevel.length;
  const speakingIsSplit = isSpeakingSplitLevel(speakingLevel);
  const stepLabel = (step: number) => getSpeakingStepLabel(speakingLevel, step);
  const stepThemeNo = (step: number) => getSpeakingThemeNumber(speakingLevel, step);
  const stepCount = (step: number) => getSpeakingStepSentenceCount(speakingLevel, step);
  const stepCumulative = (step: number) => getSpeakingCumulativeCount(speakingLevel, step);
  const speakingThemeTitles: Record<number, string> = Object.fromEntries(
    speakingPatternsForLevel.map((t) => [t.temaId, t.temaAd])
  );

  // Konuşma temalarının kilidi, aynı seviyedeki Ustalık ilerlemesine göre açılır
  // (Ustalık sekmesinde o an hangi seviye seçili olursa olsun).
  const [speakingMasteryCompletedCount, setSpeakingMasteryCompletedCount] = useState(0);
  useEffect(() => {
    if (!SPEAKING_CLUB_VISIBLE) return;
    if (!SPEAKING_MASTERY_GATED_LEVELS.includes(speakingLevel)) {
      // Bu seviyede Ustalık şartı yok: tüm temalar Konuşma Kulübü ilerlemesine göre açılır.
      setSpeakingMasteryCompletedCount(12);
      return;
    }
    const username = String(currentUser?.username || "").trim().toLowerCase();
    if (!username || !studentKey) return;
    let cancelled = false;
    supabase
      .from("mastery_progress")
      .select("theme_id")
      .eq("student_key", studentKey)
      .eq("level", speakingLevel)
      .eq("status", "completed")
      .then(({ data }) => {
        if (cancelled) return;
        setSpeakingMasteryCompletedCount(new Set((data || []).map((r: any) => r.theme_id)).size);
      });
    return () => {
      cancelled = true;
    };
  }, [currentUser, studentKey, speakingLevel, completedMasteryThemes.length]);

  // Seçili seviyeye kadar (dahil) sahip olmadığı seviyeler — kayıt olunca alınacak paket bundan çıkar.
  // Örn: hiçbir şeyi yokken B1 seçiliyse → ["A1","A2","B1"] → slug: konusma-a1-a2-b1
  //      A1'i zaten varken A2 seçiliyse → ["A2"] → slug: konusma-a2
  const speakingMissingLevelsForSelected: Level[] = useMemo(() => {
    const idx = SPEAKING_LEVEL_ORDER.indexOf(speakingViewLevel);
    return SPEAKING_LEVEL_ORDER.slice(0, idx + 1).filter(
      (lvl) => !speakingEntitledLevels.includes(lvl)
    );
  }, [speakingViewLevel, speakingEntitledLevels]);

  function handleSpeakingClubRegister() {
    if (!currentUser || speakingMissingLevelsForSelected.length === 0) return;
    const slug = `konusma-${speakingMissingLevelsForSelected.map((l) => l.toLowerCase()).join("-")}`;
    openPaytrCheckout(slug);
  }
  function handleSpeakingPackageSelect(slug: string) {
    if (!currentUser) return;
    openPaytrCheckout(slug);
  }
  const activeTeacherWhatsapp = useMemo(() => {
  const defaultWhatsapp = "905013434419";

  if (!studentAccess) return defaultWhatsapp;

  const studentClassIds = [
    studentAccess.mainClassId,
    ...(studentAccess.extraClassAccess || []),
  ].filter(Boolean);

  const activeClass = classes.find(
    (classItem) =>
      studentClassIds.includes(classItem.id) &&
      classItem.level === selectedLevel
  );

  if (!activeClass) return defaultWhatsapp;

  if (activeClass.isDefaultSalesClass) return defaultWhatsapp;

  const activeTeacherKeys = [
    activeClass.teacherId,
    activeClass.teacherName,
  ]
    .map((item) => String(item || "").trim().toLowerCase())
    .filter(Boolean);

  const matchedTeacher = teachers.find((teacher: any) => {
    const teacherKeys = [
      teacher.teacher_id,
      teacher.teacherId,
      teacher.name,
      teacher.full_name,
      teacher.email,
    ]
      .map((item) => String(item || "").trim().toLowerCase())
      .filter(Boolean);

    return teacherKeys.some((key) => activeTeacherKeys.includes(key));
  });

  return matchedTeacher?.whatsapp || defaultWhatsapp;
}, [studentAccess, classes, selectedLevel, teachers]);
const isInDefaultClassForSelectedLevel = useMemo(() => {
  if (!studentAccess) return false;

  const studentClassIds = [
    studentAccess.mainClassId,
    ...(studentAccess.extraClassAccess || []),
  ].filter(Boolean);

  const activeClass = classes.find(
    (classItem) =>
      studentClassIds.includes(classItem.id) &&
      classItem.level === selectedLevel
  );

  return !!activeClass?.isDefaultSalesClass;
}, [studentAccess, classes, selectedLevel]);

// ── Genel WhatsApp butonu görünürlüğü ─────────────────────────────────
// Panelde yalnızca dijital öğrencilere görünür. Canlı sınıfa atanmış
// (class_type = "live") veya canlı kurs siparişi olan öğrencide gizlenir.
const isLiveClassStudent = useMemo(() => {
  const hasLiveClass = userClasses.some((item) => item.classType === "live");
  const hasLiveOrder = dbActiveOrders.some(
    (order: any) =>
      order.status === "completed" &&
      isLiveCourseSlug(order.product_slug || order.productSlug)
  );
  const hasPendingLiveOrder =
    !isStudentActive &&
    dbPendingOrders.some((order: any) =>
      isLiveCourseSlug(order.product_slug || order.productSlug)
    );
  return hasLiveClass || hasLiveOrder || hasPendingLiveOrder;
}, [userClasses, dbActiveOrders, dbPendingOrders, isStudentActive]);

const showWhatsAppButton = dashboardDataLoaded && !isLiveClassStudent;

  const selectedLevelClasses = useMemo(() => {
    return classes.filter((item) => item.level === selectedLevel);
  }, [classes, selectedLevel]);

  const activeDigitalOrder = useMemo(() => {
  if (!currentUser) return undefined;

  const activeOrders = dbActiveOrders
    .map((order: any) => ({
      ...order,
      productSlug: order.product_slug || order.productSlug,
      packageType: order.package_type || order.packageType,
    }))
    .filter(
      (order: any) =>
        String(order.username || "").trim().toLowerCase() ===
          String(currentUser.username || "").trim().toLowerCase() &&
        ["completed", "active"].includes(order.status) &&
        !isLiveCourseSlug(order.productSlug) &&
        getLevelsFromSlug(order.productSlug).includes(selectedLevel)
    );

  function getOrderPackageValue(order: any) {
    const slug = String(order.productSlug || "").toLowerCase();

    if (slug.includes("master")) return 3;
    if (slug.includes("zirve")) return 3;
    if (slug.includes("practice")) return 2;
    if (slug.includes("gelisim")) return 2;
    if (slug.includes("starter")) return 1;

    return getPackageValue(order.packageType as PackageType);
  }

  return activeOrders.sort(
    (a, b) => getOrderPackageValue(b) - getOrderPackageValue(a)
  )[0];
}, [currentUser, selectedLevel, dbActiveOrders, dashboardRefreshKey]);

  const activeLiveCourseLevels = useMemo(() => {
  if (!currentUser) return [];

  const liveOrders = getOrders().filter(
    (order) =>
      order.username === currentUser.username &&
      order.status === "active" &&
      isLiveCourseSlug(order.productSlug)
  );

  return Array.from(
    new Set(liveOrders.flatMap((order) => getLevelsFromSlug(order.productSlug)))
  );
}, [currentUser]);

const firstActiveLiveLevel = LEVELS.find((level) =>
  activeLiveCourseLevels.includes(level)
);

const isFutureLiveCourseLevel =
  activeLiveCourseLevels.includes(selectedLevel) &&
  firstActiveLiveLevel !== selectedLevel;
      const activeLiveOrder = useMemo(() => {
  if (!currentUser || !firstActiveLiveLevel) return undefined;

  return getOrders().find((order) => {
    if (
      order.username !== currentUser.username ||
      order.status !== "active" ||
      !isLiveCourseSlug(order.productSlug)
    ) {
      return false;
    }

    const orderLevels = getLevelsFromSlug(order.productSlug);

    return (
      selectedLevel === firstActiveLiveLevel &&
      orderLevels.includes(selectedLevel)
    );
  });
}, [currentUser, selectedLevel, firstActiveLiveLevel]);
  const hasA1CourseOrder = dbActiveOrders.some((o: any) => isA1CourseSlug(o.product_slug || o.productSlug));
  useEffect(() => {
    if (!currentUser?.username || !hasA1CourseOrder) return;
    let alive = true;
    fetch(`/api/a1-kurs?u=${encodeURIComponent(String(currentUser.username).trim().toLowerCase())}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (alive && d?.status === "success") setA1Status(d as A1StatusData);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [currentUser?.username, hasA1CourseOrder]);
  const a1FreeMonths = a1Status?.freeMonthsEarned || 0;

  // ── Seviye seviye erişim bitiş tarihleri (tek kaynak) ─────────────────
  // Sipariş varsa: o seviyeyi kapsayan siparişlerin en geç biteni (Başlangıç 3, Gelişim/canlı 6, Zirve 12 ay).
  // Hiç süreli siparişi yoksa: hesabın kayıt tarihinden (canlı sınıf 6 ay, diğer 3 ay).
  // Siparişi olmayan seviye (örn. yalnızca sınıfa eklenmiş): kayıt tarihinden. Süresiz seviye yok.
  // Süresi dolan seviyenin paketi kapanır: dersler, çalışma sayfaları, denemeler, Fino, Ustalık,
  // Kelime Arenası, Sınav Hazırlık o seviyede kilitlenir (kullanıcı kararı, 3 Aralık 2026).
  // "B1 Kursu 2026 (Rifat Hoca)" sınıfındaki öğrencilerin B1'i 28 Şubat 2027'de kapanır.
  const levelAccessEnd = useMemo(() => {
    if (!currentUser) return { A1: null, A2: null, B1: null } as Record<Level, string | null>;
    return computeLevelAccessEnds({
      username: String(currentUser.username || ""),
      orders: dbActiveOrders,
      registeredAt: userRegisteredAt,
      hasLiveClass: userClasses.some((c) => c.classType === "live"),
      inB1Class: classes.filter((c) => c.name === B1_PROTECTED_CLASS_NAME).some((c) => accessibleClassIds.includes(c.id)),
      a1FreeMonths,
    }) as Record<Level, string | null>;
  }, [currentUser, dbActiveOrders, userRegisteredAt, userClasses, classes, accessibleClassIds, a1FreeMonths]);

  const expiredLevels: Level[] = useMemo(() => {
    const now = Date.now();
    return (["A1", "A2", "B1"] as Level[]).filter((lv) => {
      const end = levelAccessEnd[lv];
      return !!end && new Date(end).getTime() <= now;
    });
  }, [levelAccessEnd]);

  // Ücretsiz Başlangıç siparişleri sayılmadan hesaplanan erişimi dolmuş seviyeler.
  // Canlı kurs / Gelişim / Zirve süresi bitmiş, seviyeyi yalnızca ücretsiz Başlangıç
  // açık tutuyorsa öğrenci o seviyede Başlangıç öğrencisidir: canlı sınıf dersleri ve
  // Gelişim içeriği açılmaz, yalnızca ilk 18 ders (6 tema) görünür (kullanıcı kararı, 9 Aralık 2026).
  const paidExpiredLevels: Level[] = useMemo(() => {
    if (!currentUser) return [];
    const paidEnds = computeLevelAccessEnds({
      username: String(currentUser.username || ""),
      orders: dbActiveOrders.filter(
        (o: any) => !String(o.product_slug || o.productSlug || "").toLowerCase().includes("starter")
      ),
      registeredAt: userRegisteredAt,
      hasLiveClass: userClasses.some((c) => c.classType === "live"),
      inB1Class: classes.filter((c) => c.name === B1_PROTECTED_CLASS_NAME).some((c) => accessibleClassIds.includes(c.id)),
      a1FreeMonths,
    }) as Record<Level, string | null>;
    const now = Date.now();
    return (["A1", "A2", "B1"] as Level[]).filter((lv) => {
      const end = paidEnds[lv];
      return !!end && new Date(end).getTime() <= now;
    });
  }, [currentUser, dbActiveOrders, userRegisteredAt, userClasses, classes, accessibleClassIds, a1FreeMonths]);

  // Kampanya penceresi kime açılır (kullanıcı kararı, 15 Aralık 2026):
  // yeni kaydolan ücretsiz Başlangıç öğrencisi ilk girişlerde görmesin ("ücretli" diye kaçmasın).
  // Görenler: ücretli erişimi (canlı sınıf / Gelişim / Zirve) bitmiş öğrenciler ve
  // sistemi en az CAMPAIGN_MIN_DAYS gündür kullanan öğrenciler.
  const CAMPAIGN_MIN_DAYS = 3;
  const campaignAudience = useMemo(() => {
    if (paidExpiredLevels.length > 0) return true;
    const dates = [userRegisteredAt, ...dbActiveOrders.map((o: any) => o.created_at)]
      .map((d) => (d ? Date.parse(d) : NaN))
      .filter((t) => Number.isFinite(t));
    if (!dates.length) return false;
    return Date.now() - Math.min(...dates) >= CAMPAIGN_MIN_DAYS * 86400000;
  }, [paidExpiredLevels, userRegisteredAt, dbActiveOrders]);

  // Ders listesi için sınıf erişimi: ücretli süresi dolan seviyenin canlı sınıfı ders açmaz.
  const lessonClassIds: string[] = useMemo(
    () =>
      accessibleClassIds.filter((id) => {
        const cls = classes.find((c) => c.id === id);
        return !(cls && cls.classType === "live" && paidExpiredLevels.includes(cls.level as Level));
      }),
    [accessibleClassIds, classes, paidExpiredLevels]
  );

  const activeAccessLevels: string[] = useMemo(() => {
  if (!currentUser) return [selectedLevel];

  const completedOrders = dbActiveOrders.filter(
    (order: any) =>
      String(order.username || "").trim().toLowerCase() ===
        String(currentUser.username || "").trim().toLowerCase() &&
      ["completed", "active"].includes(order.status)
  );

  const levelsFromOrders = completedOrders.flatMap((order: any) =>
    getLevelsFromSlug(order.product_slug || order.productSlug || "")
  );

  const levelsFromAccess = accessibleClassIds
    .map((classId) => classes.find((c) => c.id === classId)?.level)
    .filter(Boolean) as string[];

  const allLevels = Array.from(new Set([...levelsFromOrders, ...levelsFromAccess]));
  const openLevels = allLevels.filter((lv) => !expiredLevels.includes(lv as Level));

  if (allLevels.length === 0) return [selectedLevel];
  return openLevels;
}, [currentUser, selectedLevel, dbActiveOrders, accessibleClassIds, classes, expiredLevels]);

// Seçili seviyenin süresi dolduysa ve açık başka bir seviye varsa panel o seviyeye geçer
useEffect(() => {
  if (!expiredLevels.includes(selectedLevel as Level)) return;
  const firstOpen = (["A1", "A2", "B1"] as Level[]).find((lv) => activeAccessLevels.includes(lv));
  if (firstOpen && firstOpen !== selectedLevel) setSelectedLevel(firstOpen);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [expiredLevels.join(","), activeAccessLevels.join(",")]);

// Ustalık testleri: öğrencinin paketinin kapsadığı seviye doğrudan açıktır
// (önceki seviyeyi bitirme şartı yok). Erişim bilgisi yüklendiğinde seçili
// Ustalık seviyesi erişimi olmayan bir seviyeyse ilk erişimli seviyeye geçilir.
useEffect(() => {
  if (!activeAccessLevels.includes(selectedMasteryLevel)) {
    const firstLevel = (["A1", "A2", "B1"] as const).find((lvl) => activeAccessLevels.includes(lvl));
    if (firstLevel) setSelectedMasteryLevel(firstLevel);
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [activeAccessLevels.join(",")]);

  const hasAnyLiveCourseOrder =
  // Seçili seviyede ücretli süre (canlı kurs dahil) bittiyse o seviyede canlı kurs
  // öğrencisi sayılmaz; seviyeyi açık tutan yalnızca ücretsiz Başlangıç olabilir.
  !paidExpiredLevels.includes(selectedLevel as Level) && (
  // Canlı kurs öğrencisi olup olmadığı yalnızca gerçek verilere göre
  // belirlenir: canlı sınıf ataması veya tamamlanmış canlı kurs siparişi.
  // (Tarayıcıdaki "selected_product_slug" gibi değerler, öğrenci sadece
  // Canlı Akademi sayfasında bir pakete tıkladığında bile "live-..." olabilir;
  // bu yüzden karar için kullanılmaz.)
  userClasses.some((classItem) => classItem.classType === "live") ||
  activeLiveCourseLevels.length > 0 ||
  dbActiveOrders.some(
    (order: any) =>
      order.status === "completed" &&
      isLiveCourseSlug(order.product_slug || order.productSlug)
  ));

  // Günlük görevler: Cümle Çalışması + Ustalık + Kelime Arenası (herkes için aynı).
  // Ders izleme görev sayılmaz; Konuşma yalnızca kulüp açıkken canlı kurs öğrencilerine görünür.
  const visibleDailyTasks = dailyTasks.filter(
    (t) => t.key !== "watch" && (t.key !== "speaking" || (SPEAKING_CLUB_VISIBLE && hasAnyLiveCourseOrder))
  );
  const visibleDoneCount = visibleDailyTasks.filter((t) => completedTasks[t.key]).length;
  const dailyProgressPercent = Math.round((visibleDoneCount / visibleDailyTasks.length) * 100);

  // ── Karşılama alanı (maskot balonu) ─────────────────────────────────
  const welcomeFirstName = (() => {
    const raw = String(currentUser?.name || currentUser?.label || currentUser?.username || "").trim();
    const base = raw.includes("@") ? raw.split("@")[0] : raw;
    const first = base.split(/\s+/)[0] || "";
    return first ? first.charAt(0).toLocaleUpperCase("tr-TR") + first.slice(1) : "";
  })();
  const remainingDailyTasks = Math.max(0, visibleDailyTasks.length - visibleDoneCount);
  const welcomeMessage =
    remainingDailyTasks === 0
      ? `Aferin${welcomeFirstName ? `, ${welcomeFirstName}` : ""}! Bugünkü görevlerini tamamladın.`
      : remainingDailyTasks === 1
      ? `Hallo${welcomeFirstName ? `, ${welcomeFirstName}` : ""}! Bugün bir görevin kaldı.`
      : `Hallo${welcomeFirstName ? `, ${welcomeFirstName}` : ""}! Bugün seni ${remainingDailyTasks} görev bekliyor. Hadi birinden başlayalım!`;

  // ── Fino ile panel tanıtımı: ilk girişte bir kez, sonra "Paneli tanı" ile ──
  const [showFinoTour, setShowFinoTour] = useState(false);
  const finoTourKey = currentUser?.username ? `fino_tour_done:${String(currentUser.username).toLowerCase()}` : "";
  useEffect(() => {
    if (!finoTourKey || activeDashboardTab !== "home") return;
    let seen = false;
    try {
      seen = !!localStorage.getItem(finoTourKey);
    } catch {}
    if (seen) return;
    const t = window.setTimeout(() => setShowFinoTour(true), 1200);
    return () => window.clearTimeout(t);
    // yalnızca kullanıcı belli olunca bir kez dene
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finoTourKey]);
  function closeFinoTour() {
    setShowFinoTour(false);
    try {
      if (finoTourKey) localStorage.setItem(finoTourKey, new Date().toISOString());
    } catch {}
  }

  function scrollToDailyTasks() {
    const el = document.getElementById("bugunku-gorevler");
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  // ── Fino ile Öğren ──────────────────────────────────────────────────
  const finoUsername = String(currentUser?.username || (currentUsername !== "guest" ? currentUsername : "") || "")
    .trim()
    .toLowerCase();
  const { progress: finoProgress, complete: completeFino, loaded: finoLoaded } = useFinoProgress(finoUsername);
  // Fino seviyesi: panelde seçili seviye A2 ise A2 yolu, değilse A1 yolu (sekmede değiştirilebilir)
  const [finoLevel, setFinoLevel] = useState<"A1" | "A2" | "B1">("A1");
  useEffect(() => {
    setFinoLevel(selectedLevel === "A2" || selectedLevel === "B1" ? selectedLevel : "A1");
  }, [selectedLevel]);
  const [finoAutoStart, setFinoAutoStart] = useState(false);
  // Cümle Çalışması seviyesi (A1–B2); varsayılan panelde seçili seviye
  const [cumleLevel, setCumleLevel] = useState<CumleLevel>("A1");
  // Sınav Kampı seviyesi: panelde seçili seviye (kampı hazır olan seviyelerden), değilse A2
  const [campLevel, setCampLevel] = useState<CampLevel>("A2");
  useEffect(() => {
    if (CAMP_READY_LEVELS.includes(selectedLevel as CampLevel)) setCampLevel(selectedLevel as CampLevel);
  }, [selectedLevel]);
  useEffect(() => {
    setCumleLevel(selectedLevel === "A2" || selectedLevel === "B1" ? selectedLevel : "A1");
  }, [selectedLevel]);
  function openFinoLesson(lessonNo: number, lessonLevel: "A1" | "A2" | "B1" = "A1") {
    const lesson = lessons.find(
      (l) =>
        l.level === lessonLevel &&
        l.contentType === "digitalPackage" &&
        Number(String(l.title).match(/^\s*(\d+)/)?.[1]) === lessonNo
    );
    setSelectedLevel(lessonLevel);
    // Paketinde açık değilse dersi doğrudan açma; liste kilitli hâliyle görünür
    const lessonOpen =
      !!lesson &&
      ((lesson.packageType || "starter") === "starter" ||
        canAccessLessonPackage(effectivePackageType, lesson.packageType || "starter"));
    if (lesson && lessonOpen) {
      setSelectedLesson(lesson);
      setShowUpsell(false);
    }
    setActiveDashboardTab("lessons");
  }

  // Sınav Kampı görevlerindeki "Aç ▶": ilgili bölümü kampın seviyesinde açar
  function openCampTask(task: CampTask, lv: CampLevel) {
    const t = task.target;
    window.scrollTo({ top: 0 });
    switch (t.tab) {
      case "lessons":
        openFinoLesson(t.lesson, lv);
        return;
      case "fino":
        setFinoLevel(lv);
        setActiveDashboardTab("fino");
        return;
      case "cumle":
        setCumleLevel(lv);
        setActiveDashboardTab("cumle");
        return;
      case "vocabulary":
        setSelectedMasteryLevel(lv);
        setActiveDashboardTab("vocabulary");
        return;
      case "examprep":
        setSelectedLevel(lv);
        setExamPrepInitial({ exam: t.exam, teil: t.part });
        setActiveDashboardTab("examprep");
        return;
      case "exams":
        setSelectedLevel(lv);
        setActiveDashboardTab("exams");
        return;
      case "speaking":
        if (!SPEAKING_CLUB_VISIBLE) {
          setCumleLevel(lv);
          setActiveDashboardTab("cumle");
          return;
        }
        setSpeakingViewLevel(lv);
        setActiveDashboardTab("speaking");
        return;
      case "wordgame":
        setActiveDashboardTab("wordgame");
        return;
      case "materials":
        window.open(t.pdf, "_blank", "noopener");
        return;
    }
  }

  const welcomeAudioRef = useRef<HTMLAudioElement | null>(null);
  function playWelcomeAudio() {
    if (!MASKOT.greetingAudio) return;
    if (!welcomeAudioRef.current) welcomeAudioRef.current = new Audio(MASKOT.greetingAudio);
    const audio = welcomeAudioRef.current;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }

  const baseEffectivePackageType: PackageType | undefined =
  activeDigitalOrder?.productSlug?.includes("master")
    ? "master"
    : activeDigitalOrder?.productSlug?.includes("practice")
    ? "practice"
    : activeDigitalOrder?.productSlug?.includes("starter")
    ? "starter"
    : (activeDigitalOrder?.packageType as PackageType | undefined) ||
      (activeLiveOrder || isStudentActive ? "starter" : undefined);

  // Canlı kurs öğrencisi doğrudan Gelişim öğrencisi sayılır (yükseltme
  // gerekmez). Zirve'ye geçmişse Zirve olarak kalır.
  const effectivePackageType: PackageType | undefined =
    hasAnyLiveCourseOrder && baseEffectivePackageType !== "master"
      ? "practice"
      : baseEffectivePackageType;
  const profileLevel = activeAccessLevels[0] || selectedLevel;
    const packageStudentLabel =
  hasAnyLiveCourseOrder
    ? `${profileLevel} Canlı Kurs Öğrencisi`
    : effectivePackageType === "starter"
    ? `${profileLevel} Başlangıç Öğrencisi`
    : effectivePackageType === "practice"
    ? `${profileLevel} Gelişim Öğrencisi`
    : effectivePackageType === "master"
    ? `${profileLevel} Zirve Öğrencisi`
    : `${profileLevel} Öğrencisi`;
    const isDigitalStarterStudent =
  effectivePackageType === "starter" && !hasAnyLiveCourseOrder;
  // ── Paket erişim süresi ──────────────────────────────────────────────
  // Her seviye ayrı hesaplanır. Seviyeyi kapsayan her tamamlanmış sipariş
  // kendi tarihinden bir bitiş tarihi üretir; en geç biten geçerlidir:
  //   dijital Başlangıç 3 ay · dijital Gelişim 6 ay · Zirve 12 ay
  //   canlı kurs 6 ay (canlı öğrenci doğrudan Gelişim öğrencisidir)
  // Yükseltmede süre yükseltme tarihinden sıfırdan başlar; önceki pakette
  // kalan süre eklenmez.
  const packageDefaultDays =
    effectivePackageType === "master"
      ? 365
      : effectivePackageType === "practice"
      ? 180
      : 90;

  const activeAccessEndDate = levelAccessEnd[selectedLevel as Level] ?? null;

const remainingDays =
  activeAccessEndDate
    ? getRemainingDays(activeAccessEndDate)
    : packageDefaultDays;

const accessExpired = expiredLevels.includes(selectedLevel as Level);

paymentNoticeRefreshKey;  
const pendingOrders =
  currentUser !== null
    ? dbPendingOrders.map((order: any) => ({
        id: order.id,
        username: order.username,
        productSlug: order.product_slug,
        level: order.level,
        status: order.status,
        createdAt: order.created_at,
        updatedAt: order.created_at,
        packageType: "starter",
      }))
    : [];

  const isWaitingPaymentOrActivation = pendingOrders.length > 0;
  const hasPendingOrder = pendingOrders.length > 0;
  useEffect(() => {
  if (!currentUser || hasAutoSelectedLevelRef.current) return;

  // Önce eski (localStorage) canlı kurs siparişine bak
  const activeOrder = getOrders().find(
    (order) =>
      order.username === currentUser.username &&
      order.status === "active"
  );

  if (activeOrder) {
    setSelectedLevel(getLevelFromSlug(activeOrder.productSlug));
    hasAutoSelectedLevelRef.current = true;
    return;
  }

  // Supabase tabanlı dijital paket / canlı sınıf erişimi henüz yüklenmediyse bekle
  if (dbActiveOrders.length === 0 && accessibleClassIds.length === 0) return;

  if (activeAccessLevels.length > 0) {
    setSelectedLevel(activeAccessLevels[0] as Level);
  }
  hasAutoSelectedLevelRef.current = true;
}, [currentUser, dbActiveOrders, accessibleClassIds, activeAccessLevels]);

  // Derin bağlantı: /dashboard?sekme=sinav-hazirlik&seviye=A2&sinav=telc&bolum=0
  // (ana sayfadaki örnek alıştırmadan kayıt / giriş sonrası aynı alıştırmaya dönüş)
  const [examPrepInitial, setExamPrepInitial] = useState<{ exam: string; teil: number } | null>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const q = new URLSearchParams(window.location.search);
    if (q.get("sekme") !== "sinav-hazirlik") return;
    const lv = (q.get("seviye") || "").toUpperCase();
    if (lv === "A1" || lv === "A2" || lv === "B1") {
      setSelectedLevel(lv as Level);
      hasAutoSelectedLevelRef.current = true;
    }
    const ex = q.get("sinav");
    const bolum = Number(q.get("bolum"));
    if (ex) setExamPrepInitial({ exam: ex, teil: Number.isFinite(bolum) && bolum >= 0 ? bolum : 0 });
    setActiveDashboardTab("examprep");
    window.history.replaceState(window.history.state, "", "/dashboard");
  }, []);

  // ── Canlı kurs öğrencisi için sistemin asıl başlangıç dersleri ─────────
  // Canlı kurs alan öğrenci önce seviyenin varsayılan satış sınıfına
  // (örn. "A1 Rifat Hoca Akşam Grubu") atanır; sistemin asıl başlangıç
  // videoları bu sınıfa yüklüdür. Öğrenci daha sonra kendi öğretmeninin
  // sınıfına taşındığında varsayılan sınıf erişimi silinse bile bu
  // başlangıç dersleri Başlangıç sekmesinde görünmeye devam etmelidir.
  const defaultLiveStarterClassIds = useMemo(() => {
    const liveLevels = new Set<string>([
      ...userClasses
        .filter((item) => item.classType === "live")
        .map((item) => String(item.level)),
      ...activeLiveCourseLevels.map(String),
      ...dbActiveOrders
        .filter(
          (order: any) =>
            order.status === "completed" &&
            isLiveCourseSlug(order.product_slug || order.productSlug)
        )
        .flatMap((order: any) =>
          getLevelsFromSlug(order.product_slug || order.productSlug).map(String)
        ),
    ]);

    return classes
      .filter(
        (item) =>
          item.isDefaultSalesClass &&
          (item.classType || "live") === "live" &&
          liveLevels.has(String(item.level))
      )
      .map((item) => item.id);
  }, [userClasses, activeLiveCourseLevels, dbActiveOrders, classes]);

  function isDefaultLiveStarterLesson(lesson: TeacherLesson) {
    return (
      lesson.contentType === "liveClass" &&
      (lesson.packageType || "starter") === "starter" &&
      !!lesson.classId &&
      defaultLiveStarterClassIds.includes(lesson.classId)
    );
  }

  // Canlı öğrencinin kendi canlı sınıfında aynı başlıklı bir ders varsa, ortak
  // dijital başlangıç havuzundaki kopyası listede ikinci kez gösterilmez
  // (örn. B1 dijital dersleri B1 canlı kurs derslerinden kopyalanmıştır).
  const accessibleLiveLessonTitles = useMemo(() => {
    const norm = (t: unknown) => String(t || "").trim().toLowerCase().replace(/\s+/g, " ");
    return new Set(
      lessons
        .filter(
          (lesson) =>
            lesson.contentType === "liveClass" &&
            !!lesson.classId &&
            (lessonClassIds.includes(lesson.classId) ||
              defaultLiveStarterClassIds.includes(lesson.classId))
        )
        .map((lesson) => `${lesson.level}|${norm(lesson.title)}`)
    );
  }, [lessons, lessonClassIds, defaultLiveStarterClassIds]);

  const selectedLevelLessons = useMemo(() => {
  const normTitle = (t: unknown) => String(t || "").trim().toLowerCase().replace(/\s+/g, " ");
  return lessons.filter((lesson) => {
    if (lesson.level !== selectedLevel) return false;

    const isLiveLesson = lesson.contentType === "liveClass";
    const isDigitalLesson = lesson.contentType === "digitalPackage";

    const hasClassAccess = lesson.classId
      ? lessonClassIds.includes(lesson.classId)
      : false;

    if (hasAnyLiveCourseOrder) {
  const lessonPackage = lesson.packageType || "starter";
  const isDigitalStarterLesson =
    isDigitalLesson &&
    lessonPackage === "starter" &&
    !accessibleLiveLessonTitles.has(`${lesson.level}|${normTitle(lesson.title)}`);
  const isAccessibleLiveLessonAnyPackage = isLiveLesson && hasClassAccess;
  return (
    isDigitalStarterLesson ||
    isAccessibleLiveLessonAnyPackage ||
    isDefaultLiveStarterLesson(lesson)
  );
}

    if (isDigitalLesson) {
      return true;
    }

    return false;
  });
}, [
  lessons,
  selectedLevel,
  lessonClassIds,
  hasAnyLiveCourseOrder,
  defaultLiveStarterClassIds,
  accessibleLiveLessonTitles,
]);

  const visibleLessons = useMemo(() => {
  return [...selectedLevelLessons].sort((a, b) => {
    const aNum = Number(String(a.title).match(/^\s*(?:ders\s*)?(\d+)/i)?.[1] || 999);
    const bNum = Number(String(b.title).match(/^\s*(?:ders\s*)?(\d+)/i)?.[1] || 999);

    return aNum - bNum;
  });
}, [selectedLevelLessons]);
  const selectedLevelHasAccess = isStudentActive;
  const selectedLevelIsUnlocked =
  activeAccessLevels.includes(selectedLevel);
  const upsellTitle = selectedLevelHasAccess
  ? `${getPackageLabel(upsellPackage)} paketiyle daha hızlı hazırlan`
  : `🚀 ${selectedLevel} Premium Arşivi`;

const upsellDescription = selectedLevelHasAccess
  ? `Bu içerik ${getPackageLabel(
      upsellPackage
    )} paketinde açık. Yükseltince aşağıdakilerin hepsi açılır; şu anki ilerlemen olduğu gibi kalır.`
  : `${selectedLevel} seviyesi henüz hesabında açık değil. Gelişim paketiyle bütün dersler, Fino ile Öğren'in 12 ünitesi, deneme sınavları ve 6 ay erişim seni bekliyor.`;

const upsellBadgeText = selectedLevelHasAccess
  ? "Bir üst seviyeye geç"
  : `${selectedLevel} seviyesi kilitli`;

const lessonsForList = selectedLevelHasAccess
  ? visibleLessons
  : selectedLevelLessons;
  const hideEmptyWatchArea = !selectedLesson && lessonsForList.length > 0;
  const sortedLessonsForList = [...lessonsForList].sort((a, b) => {
  const aNum = Number(String(a.title).match(/^\s*(?:ders\s*)?(\d+)/i)?.[1] || 999);
  const bNum = Number(String(b.title).match(/^\s*(?:ders\s*)?(\d+)/i)?.[1] || 999);

  return aNum - bNum;
});
  const pdfMaterials = useMemo(() => {
  return selectedLevelLessons.flatMap((lesson) => {
    const isDigitalPackagePdf =
      lesson.pdfVisibility === "digitalPackage";

    const hasClassAccess = lesson.classId
      ? lessonClassIds.includes(lesson.classId)
      : false;

    // Dijital öğrenci için dijital paket dersinin materyalleri, dersin
    // PDF görünürlük ayarından bağımsız olarak dijital materyaldir.
    const isDigitalLessonForDigitalStudent =
      !hasAnyLiveCourseOrder && lesson.contentType === "digitalPackage";

    const canShowLessonPdf =
      hasClassAccess ||
      isDigitalPackagePdf ||
      isDigitalLessonForDigitalStudent ||
      (hasAnyLiveCourseOrder && isDefaultLiveStarterLesson(lesson));

    if (!canShowLessonPdf) return [];

    const lessonPackageType: PackageType = lesson.packageType || "starter";
    const materialSource: "class" | "digital" =
      isDigitalPackagePdf || isDigitalLessonForDigitalStudent ? "digital" : "class";

    // Dijital derslerde çalışma sayfası, ait olduğu videonun paketinden
    // daha düşük bir pakette görünmez (Gelişim videosunun çalışma sayfaları
    // Gelişim grubunda yer alır). Canlı sınıf materyalleri değişmez.
    function getWorksheetGroup(worksheetPackageType: PackageType): PackageType {
      if (!isDigitalLessonForDigitalStudent) return worksheetPackageType;
      return getPackageValue(worksheetPackageType) >= getPackageValue(lessonPackageType)
        ? worksheetPackageType
        : lessonPackageType;
    }

    const materials: {
      id: string;
      title: string;
      url: string;
      packageType: PackageType;
      lessonTitle: string;
      type: "pdf" | "worksheet";
      source: "class" | "digital";
    }[] = [];

    if (lesson.pdfUrl) {
      materials.push({
        id: `${lesson.id || lesson.title}-main-pdf`,
        title: lesson.pdfTitle || "PDF Materyali",
        url: lesson.pdfUrl,
        packageType: lessonPackageType,
        lessonTitle: lesson.title,
        type: "pdf",
        source: materialSource,
      });
    }

    const worksheets =
      lesson.worksheets && lesson.worksheets.length > 0
        ? lesson.worksheets
        : lesson.worksheetUrl
        ? [
            {
              id: "legacy-worksheet",
              title: lesson.worksheetTitle || "Ek çalışma sayfası",
              url: lesson.worksheetUrl,
              packageType: lesson.worksheetPackageType || "practice",
            },
          ]
        : [];

    worksheets.forEach((worksheet) => {
      materials.push({
        id: `${lesson.id || lesson.title}-${worksheet.id}`,
        title: worksheet.title,
        url: worksheet.url,
        packageType: getWorksheetGroup(worksheet.packageType || "practice"),
        lessonTitle: lesson.title,
        type: "worksheet",
        source: materialSource,
      });
    });

    return materials;
  });
}, [selectedLevelLessons, lessonClassIds, hasAnyLiveCourseOrder, defaultLiveStarterClassIds]);
  useEffect(() => {
  if (visibleLessons.length === 0) return;

  const todayLessonKey = `today_lesson_${currentUsername}_${todayKey}`;
  const lessonProgressKey = `lesson_progress_${currentUsername}`;
const savedLessonProgress = Number(localStorage.getItem(lessonProgressKey) || "0");
  const savedTodayLessonId = localStorage.getItem(todayLessonKey);

  const savedLesson = visibleLessons.find((lesson) => {
  if (lesson.id !== savedTodayLessonId) return false;

  if (activeLiveOrder && lesson.contentType === "digitalPackage") {
    return false;
  }

  if (!activeLiveOrder && lesson.contentType === "liveClass") {
    return false;
  }

  return true;
});

if (savedLesson) {
  setTodayLesson(savedLesson);
  return;
}

localStorage.removeItem(todayLessonKey);

  const firstLesson =
  visibleLessons.find((lesson) =>
    activeLiveOrder
      ? lesson.contentType === "liveClass"
      : lesson.contentType === "digitalPackage"
  ) || visibleLessons[0];

if (!firstLesson?.id) {
  return;
}

setTodayLesson(firstLesson);
localStorage.setItem(todayLessonKey, firstLesson.id);
}, [visibleLessons, currentUsername, todayKey]);
useEffect(() => {
  if (!SPEAKING_CLUB_VISIBLE) return;
  if (!currentUser) return;
  supabase
    .from("speaking_sinav_talepleri")
    .select("*")
    .eq("atanan_hoca", currentUser.username)
    .eq("durum", "bekliyor")
    .then(({ data }) => {
      if (data && data.length > 0) setHocaAtamaBildirimi(data);
    });
}, [currentUser]);

useEffect(() => {
  if (!SPEAKING_CLUB_VISIBLE) return;
  if (!currentUser) return;
  async function loadEslesmeler() {
    const { data } = await supabase
      .from("speaking_matches")
      .select("*")
      .or(`konusan_email.eq.${currentUser?.username},dinleyen_email.eq.${currentUser?.username}`)
      .order("created_at", { ascending: false });
    if (data) setSpeakingEslesmeler(data);
  }
  loadEslesmeler();
}, [currentUser]);
useEffect(() => {
  if (!SPEAKING_CLUB_VISIBLE) return;
  if (!currentUser) return;
  supabase
    .from("speaking_progress")
    .select("*")
    .eq("username", currentUser.username)
    .then(({ data }) => {
      if (data) setAllSpeakingProgress(data);
    });
}, [currentUser, speakingBildirimGonderildi, speakingReloadKey]);
useEffect(() => {
  if (!SPEAKING_CLUB_VISIBLE) return;
  if (!currentUser) return;
  async function loadSpeakingProgress() {
    setSpeakingProgressLoading(true);
    setPartnerTelefon("");
    const { data } = await supabase
      .from("speaking_progress")
      .select("*")
      .eq("username", currentUser!.username)
      .eq("level", speakingLevel)
      .maybeSingle();
if (data) {
      let calismaData = data;

      // Küme düşme kontrolü: 3+ gün üst üste bildirim yoksa hem kendisi hem partneri bir tema geri düşer.
      // Seviyeyi bitirmiş (12. tema tamamlandı ya da final sınavı geçildi) öğrenci ASLA geri düşmez.
      if (calismaData.son_bildirim_tarihi && !isSpeakingProgressFinished(calismaData)) {
        const son = new Date(calismaData.son_bildirim_tarihi);
        const bugun = new Date();
        const fark = Math.floor((bugun.getTime() - son.getTime()) / (1000 * 60 * 60 * 24));
        if (fark >= 3 && calismaData.current_tema > 1) {
          const yeniTema = calismaData.current_tema - 1;
          const bugunStr = bugun.toISOString().split("T")[0];

          await supabase.from("speaking_progress")
            .update({
              current_tema: yeniTema,
              current_gorev: 1,
              sinav_bekleniyor: false,
              son_bildirim_tarihi: bugunStr,
            })
            .eq("id", calismaData.id);

          calismaData = {
            ...calismaData,
            current_tema: yeniTema,
            current_gorev: 1,
            sinav_bekleniyor: false,
            son_bildirim_tarihi: bugunStr,
          };

          if (calismaData.partner_email) {
            const { data: partnerProg } = await supabase
              .from("speaking_progress")
              .select("*")
              .eq("username", calismaData.partner_email)
              .eq("level", speakingLevel)
              .maybeSingle();

            if (partnerProg && partnerProg.current_tema > 1 && !isSpeakingProgressFinished(partnerProg)) {
              await supabase.from("speaking_progress")
                .update({
                  current_tema: partnerProg.current_tema - 1,
                  current_gorev: 1,
                  sinav_bekleniyor: false,
                  son_bildirim_tarihi: bugunStr,
                })
                .eq("id", partnerProg.id);
            }
          }

          setSpeakingTeşvikMesaj({
            icon: "📉",
            baslik: "Tema Geri Düştü",
            mesaj: "3 gündür bildirim atılmadığı için sen ve partnerin bir tema geri düştünüz.",
            renk: "from-red-500 to-orange-500",
          });
        }
      }

      // Adımın tüm görevleri bitmişse bir sonraki adıma geçir. Görev sayısı 3'ten 2'ye
      // indiği için eski sistemde 3. görevde bekleyen öğrenciler de burada otomatik ilerler.
      if (calismaData.current_gorev > SPEAKING_TASKS_PER_STEP) {
        const sonAdim = getSpeakingStepCount(speakingLevel);
        const finalTemaTamamlandi = calismaData.current_tema >= sonAdim;
        const yeniTema = finalTemaTamamlandi ? sonAdim : calismaData.current_tema + 1;
        const duzeltilmis = {
          ...calismaData,
          current_tema: yeniTema,
          current_gorev: finalTemaTamamlandi ? SPEAKING_TASKS_PER_STEP + 1 : 1,
          sinav_bekleniyor: false,
        };
        await supabase.from("speaking_progress")
          .update({
            current_tema: duzeltilmis.current_tema,
            current_gorev: duzeltilmis.current_gorev,
            sinav_bekleniyor: false,
          })
          .eq("id", calismaData.id);
        setSpeakingProgress(duzeltilmis);
      } else {
        if (calismaData.sinav_bekleniyor && calismaData.current_tema < getSpeakingStepCount(speakingLevel)) {
          await supabase.from("speaking_progress")
            .update({ sinav_bekleniyor: false })
            .eq("id", calismaData.id);
          calismaData = { ...calismaData, sinav_bekleniyor: false };
        }
        setSpeakingProgress(calismaData);
      }
    } else {
      setSpeakingProgress(null);
    }

    // Partner telefon numarasını çek
    if (data?.partner_email) {
      const { data: partnerReq } = await supabase
        .from("speaking_requests")
        .select("telefon, user_name")
        .eq("user_email", data.partner_email)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      setPartnerTelefon(partnerReq?.telefon || "");
    }

    setSpeakingProgressLoading(false);
  }

  loadSpeakingProgress();
}, [currentUser, speakingBildirimGonderildi, speakingLevel, speakingReloadKey]);

// ── Rehber kartı verileri: mevcut görev oturumu ve bekleyen partner talebi ──
useEffect(() => {
  const me = String(currentUser?.username || "");
  const partner = String(speakingProgress?.partner_email || "");
  if (!me || !speakingProgress || !partner) {
    setSpeakingSessionDurum({ ben: false, partner: false });
    return;
  }
  let cancelled = false;
  supabase
    .from("speaking_sessions")
    .select("*")
    .eq("tema_no", speakingProgress.current_tema)
    .eq("gorev_no", speakingProgress.current_gorev)
    .eq("level", speakingLevel)
    .eq("onaylandi", false)
    .then(({ data }) => {
      if (cancelled) return;
      const ses = (data || []).find((x: any) =>
        [x.kullanici1_email, x.kullanici2_email, x.konusan_email, x.dinleyen_email].some(
          (e: string) => e === me || e === partner
        )
      );
      const bildirdi = (email: string) =>
        !!ses &&
        ((ses.kullanici1_email === email && ses.kullanici1_bildirdi) ||
          (ses.kullanici2_email === email && ses.kullanici2_bildirdi) ||
          (ses.konusan_email === email && ses.konusan_bildirdi) ||
          (ses.dinleyen_email === email && ses.dinleyen_bildirdi));
      setSpeakingSessionDurum({ ben: bildirdi(me), partner: bildirdi(partner) });
    });
  return () => {
    cancelled = true;
  };
}, [
  currentUser?.username,
  speakingProgress?.id,
  speakingProgress?.current_tema,
  speakingProgress?.current_gorev,
  speakingProgress?.partner_email,
  speakingLevel,
  speakingBildirimGonderildi,
]);

useEffect(() => {
  if (!SPEAKING_CLUB_VISIBLE) return;
  const me = String(currentUser?.username || "");
  if (!me) return;
  let cancelled = false;
  supabase
    .from("speaking_requests")
    .select("id, rol")
    .eq("user_email", me)
    .eq("level", speakingLevel)
    .eq("durum", "bekliyor")
    .order("created_at", { ascending: false })
    .limit(1)
    .then(({ data }) => {
      if (cancelled) return;
      setSpeakingTalepBekliyor((data || []).length > 0);
      setSpeakingTalepRol(String(data?.[0]?.rol || ""));
    });
  return () => {
    cancelled = true;
  };
}, [currentUser?.username, speakingLevel, speakingGonderildi, speakingReloadKey]);

// ── Otomatik partner eşleştirme: panele girişte bekleyen talep varsa uygun partner aranır ──
useEffect(() => {
  if (!SPEAKING_CLUB_VISIBLE) return;
  const username = String(currentUser?.username || "").trim();
  if (!username) return;
  let cancelled = false;
  (async () => {
    let eslesti = false;
    for (const lvl of SPEAKING_CLUB_CONTENT_LEVELS) {
      const sonuc = await requestAutoMatch(lvl);
      if (sonuc.matched) eslesti = true;
    }
    if (!cancelled && eslesti) setSpeakingReloadKey((k) => k + 1);
  })();
  return () => {
    cancelled = true;
  };
}, [currentUser?.username]);

// ── "Partnerin bulundu" bildirimi: son 14 gün içinde eşleşip henüz görülmemiş partnerler ──
useEffect(() => {
  const username = String(currentUser?.username || "").trim().toLowerCase();
  if (!username || allSpeakingProgress.length === 0) return;
  const sinir = new Date();
  sinir.setDate(sinir.getDate() - 14);
  const sinirStr = sinir.toISOString().slice(0, 10);
  const yeni = allSpeakingProgress.filter((row: any) => {
    if (!row.partner_email || !row.esleme_tarihi || String(row.esleme_tarihi) < sinirStr) return false;
    try {
      return localStorage.getItem(`ak_partner_goruldu_${username}_${row.level}`) !== row.partner_email;
    } catch {
      return false;
    }
  });
  if (yeni.length === 0) return;
  let cancelled = false;
  (async () => {
    const liste = await Promise.all(
      yeni.map(async (row: any) => {
        const { data } = await supabase
          .from("speaking_requests")
          .select("user_name")
          .eq("user_email", row.partner_email)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();
        return {
          level: row.level as Level,
          partnerEmail: row.partner_email as string,
          partnerName: (data?.user_name as string) || row.partner_email,
        };
      })
    );
    if (!cancelled) setPartnerBildirimleri(liste);
  })();
  return () => {
    cancelled = true;
  };
}, [currentUser?.username, allSpeakingProgress]);

function partnerBildiriminiKapat() {
  const username = String(currentUser?.username || "").trim().toLowerCase();
  partnerBildirimleri.forEach((b) => {
    try {
      localStorage.setItem(`ak_partner_goruldu_${username}_${b.level}`, b.partnerEmail);
    } catch {
      /* tarayıcı depolaması kapalıysa bildirim bir sonraki girişte tekrar görünür */
    }
  });
  setPartnerBildirimleri([]);
}

  const activePackageCount = userClasses.length;
  const upgradeOffers = getUpgradeOffers(effectivePackageType);

  async function handleUpdateProfile() {
  if (!currentUser) return;

  const oldEmail = String(currentUser.username || "")
    .trim()
    .toLowerCase();

  const newEmail = profileEmail.trim().toLowerCase();
  const newName = profileName.trim();
  const newPassword = profilePassword.trim();

  const oldStudentKey = String(currentUsername || "")
  .trim()
  .toLowerCase();

const newStudentKey = String(profileEmail || currentUsername || "")
  .trim()
  .toLowerCase();

const newDisplayName = String(profileName || "").trim();

  if (!newEmail || !newName) {
    alert("Ad soyad ve email boş bırakılamaz.");
    return;
  }

  const profileResult = await fetch("/api/auth/profile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ currentEmail: oldEmail, email: newEmail, name: newName, password: newPassword }),
  })
    .then((res) => res.json())
    .catch(() => null);

  if (profileResult?.status !== "success") {
    alert("Profil güncellenemedi: " + (profileResult?.reason || "Bağlantı hatası."));
    return;
  }

  // Siparişler, sınıf erişimi ve ilerleme kayıtları sunucuda yeni e-postaya taşındı.
  const updatedUser = {
    ...currentUser,
    username: newEmail,
    name: newName,
  };

  localStorage.setItem("mock_logged_user", JSON.stringify(updatedUser));
  setCurrentUser(updatedUser);
  setProfilePassword("");

  alert("Profil bilgileri güncellendi.");
}
  function handleLogout() {
    localStorage.removeItem("mock_logged_user");
    fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    router.push("/");
  }

  function getClassName(classId?: string) {
    if (!classId) return "Sınıf bilgisi yok";

    return (
      classes.find((item) => item.id === classId)?.name || "Sınıf bulunamadı"
    );
  }

  function handleBackupStudyData() {
  const backupData: Record<string, string> = {};

  Object.keys(localStorage).forEach((key) => {
    if (
      key.includes(currentUsername) ||
      key === "user_streak" ||
      key === "last_active_date" ||
      key === "last_selected_lesson"
    ) {
      const value = localStorage.getItem(key);

      if (value !== null) {
        backupData[key] = value;
      }
    }
  });

  const fileContent = JSON.stringify(
    {
      createdAt: new Date().toISOString(),
      username: currentUsername,
      data: backupData,
    },
    null,
    2
  );

  const blob = new Blob([fileContent], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `almanca-okulum-yedek-${currentUsername}.json`;
  link.click();

  URL.revokeObjectURL(url);
}

  function handleLessonClick(lesson: TeacherLesson) {
  setSelectedLesson(lesson);
  setShowUpsell(false);

  localStorage.setItem("last_selected_lesson", JSON.stringify(lesson));
}

  async function handleUpgrade(packageType: PackageType) {
  if (!currentUser) return;

  const finalPackageType: PackageType = selectedLevelHasAccess
  ? packageType
  : "practice";
  const slug = `${selectedLevel.toLowerCase()}-${finalPackageType}`;

  setShowUpsell(false);
  openPaytrCheckout(slug);
}

  async function handleStartPendingPayment() {
  if (!currentUser || !pendingPaymentSlug) return;
  openPaytrCheckout(pendingPaymentSlug);
}
  function handleContinuePayment() {
    const pendingOrder = pendingOrders[0];

    if (!pendingOrder) {
      alert("Bekleyen bir ödeme bulunamadı.");
      return;
    }

    openPaytrCheckout(pendingOrder.productSlug);
  }

  function getSpeakingUnlockedThemeCount(masteryCompletedCount: number): number {
  return Math.min(12, masteryCompletedCount + 1);
}
function getSpeakingRozet(temaNo: number, sinavaGecildi: boolean): string {
  if (temaNo >= 12 && sinavaGecildi) return "🏆 Konuşma Şampiyonu";
  if (temaNo >= 9 && sinavaGecildi) return "🥇 Altın Konuşmacı";
  if (temaNo >= 6 && sinavaGecildi) return "🥈 Gümüş Konuşmacı";
  if (temaNo >= 3 && sinavaGecildi) return "🥉 Bronz Konuşmacı";
  return "🎤 Aday";
}

function getSinavSuresi(temaNo: number): number {
  return (temaNo / 3) * 180; // Her 3 temada 180 saniye (3 dk)
}

function getSinavSuresiLabel(sentenceCount: number): string {
  return getSpeakingExamMinutes(sentenceCount) + " dakika";
}

// Partner talebini kaydeder: bu seviyede bekleyen talebim varsa günceller, yoksa yeni ekler
// (aynı öğrenci için çift talep oluşmasın).
async function saveSpeakingRequest(rol: string, telefon: string) {
  if (!currentUser || !speakingProgress) return { error: { message: "Önce Konuşma Kulübünü başlat." } };
  const kayit = {
    user_email: currentUser.username,
    user_name: currentUser.name || currentUser.username,
    tema_id: speakingProgress.current_tema,
    level: speakingLevel,
    rol,
    cinsiyet: speakingKendiCinsiyet || null,
    cinsiyet_tercihi: speakingCinsiyet,
    musait_saat: speakingMusait || "Arkadaşımla ayarlayacağım",
    telefon,
    durum: "bekliyor",
  };
  const { data: mevcut } = await supabase
    .from("speaking_requests")
    .select("id")
    .eq("user_email", currentUser.username)
    .eq("level", speakingLevel)
    .eq("durum", "bekliyor")
    .limit(1);
  if (mevcut && mevcut.length > 0) {
    return await supabase.from("speaking_requests").update(kayit).eq("id", mevcut[0].id);
  }
  return await supabase.from("speaking_requests").insert(kayit);
}

function arkadasSonucMesaji(r: FriendLookupResult): { mesaj: string; kaydetSecenegi?: boolean } {
  if (r.ok) return { mesaj: "" };
  const ad = r.friendName || "Arkadaşın";
  switch (r.reason) {
    case "invalid_input":
      return { mesaj: "Arkadaşının ad soyadını ve en az e-posta adresini ya da WhatsApp numarasını yaz." };
    case "own_number":
      return { mesaj: "Buraya kendi numaranı değil, arkadaşının WhatsApp numarasını yazmalısın." };
    case "own_email":
      return { mesaj: "Buraya kendi e-posta adresini değil, arkadaşının e-posta adresini yazmalısın." };
    case "not_found":
      return {
        mesaj:
          "⚠️ Bu bilgilerle (ad soyad, e-posta, WhatsApp) sistemde kayıtlı bir öğrenci bulunamadı. Sadece sistemde kayıtlı öğrencilerle eşleşebilirsin. " +
          "Önce bilgileri kontrol et; e-posta, arkadaşının panele giriş yaptığı adres olmalı. Bilgiler doğruysa talebini şimdi kaydet, " +
          "arkadaşın kendi panelinde \"Sınıf arkadaşımla eşleş\"i seçip senin bilgilerini yazdığı anda eşleşirsiniz.",
        kaydetSecenegi: true,
      };
    case "ambiguous_name":
      return { mesaj: "Bu ad soyadla birden fazla öğrenci var. Lütfen arkadaşının e-posta adresini ya da WhatsApp numarasını da yaz." };
    case "conflict":
      return { mesaj: "Yazdığın bilgiler farklı öğrencilere ait görünüyor (örneğin e-posta bir kişiye, telefon başka birine). Lütfen bilgileri kontrol et." };
    case "not_started_level":
      return {
        mesaj: `${ad} sistemde kayıtlı ama ${speakingLevel} Konuşma Kulübü'ne henüz başlamamış. Talebini kaydet; o da ${speakingLevel} Konuşma Kulübü'nü başlatıp "Sınıf arkadaşımla eşleş"te senin bilgilerini yazınca eşleşirsiniz.`,
        kaydetSecenegi: true,
      };
    case "friend_has_partner":
      return { mesaj: `${ad} zaten başka bir partnerle eşleşmiş. Başka bir arkadaşının numarasını yazabilir ya da "Sistem bana partner bulsun"u seçebilirsin.` };
    case "already_partners":
      return { mesaj: `${ad} ile zaten eşleşmişsiniz. 🤝` };
    case "friend_finished":
      return { mesaj: `${ad} ${speakingLevel} Konuşma Kulübü'nü bitirmiş, bu seviyede partner olamaz.` };
    case "different_step":
      return {
        mesaj: `${ad} Tema ${stepLabel(r.friendTema || 1)}'de, sen Tema ${stepLabel(r.myTema || 1)}'desin. Birlikte çalışabilmek için aynı temada olmanız gerekiyor.`,
      };
    default:
      return { mesaj: "Şu an eşleşme yapılamadı. Sayfayı yenileyip tekrar dene." };
  }
}

async function handleArkadasEslesme(kaydetBekle = false) {
  if (!currentUser || !speakingProgress) return;
  const benimTelefon = normalizeWhatsappNumber(speakingTelefon);
  if (!benimTelefon) {
    setSpeakingArkadasSonuc({ tip: "uyari", mesaj: "Önce kendi WhatsApp numaranı doğru yaz (örnek: 905321234567)." });
    return;
  }
  setSpeakingYukleniyor(true);
  setSpeakingArkadasSonuc(null);
  try {
    if (kaydetBekle) {
      const { error } = await saveSpeakingRequest(SPEAKING_FRIEND_ROLE, benimTelefon);
      setSpeakingArkadasSonuc(
        error
          ? { tip: "uyari", mesaj: "Talep kaydedilemedi: " + error.message }
          : {
              tip: "basari",
              mesaj: `✅ Talebin kaydedildi. Arkadaşına söyle: Konuşma Kulübü → ${speakingLevel} → Partner → "Sınıf arkadaşımla eşleş" seçip senin ad soyadını, e-postanı (${currentUser.username}) ya da numaranı (${benimTelefon}) yazsın. Yazdığı anda eşleşirsiniz.`,
            }
      );
      if (!error) setSpeakingGonderildi(true);
      return;
    }
    const arkadas = { phone: speakingArkadasTelefon, email: speakingArkadasEmail, name: speakingArkadasAd };
    const kontrol = await requestFriendLookup(speakingLevel, arkadas, benimTelefon);
    if (!kontrol.ok) {
      setSpeakingArkadasSonuc({ tip: "uyari", ...arkadasSonucMesaji(kontrol) });
      return;
    }
    const { error } = await saveSpeakingRequest(SPEAKING_FRIEND_ROLE, benimTelefon);
    if (error) {
      setSpeakingArkadasSonuc({ tip: "uyari", mesaj: "Talep kaydedilemedi: " + error.message });
      return;
    }
    const sonuc = await requestFriendMatch(speakingLevel, arkadas, benimTelefon);
    if (sonuc.ok) {
      setSpeakingArkadasSonuc({ tip: "basari", mesaj: `🎉 ${sonuc.friendName} ile eşleştiniz! Artık birlikte görev yapabilirsiniz.` });
      setSpeakingReloadKey((k) => k + 1);
    } else {
      setSpeakingArkadasSonuc({ tip: "uyari", ...arkadasSonucMesaji(sonuc) });
    }
  } finally {
    setSpeakingYukleniyor(false);
  }
}

// Arkadaş bekleyen talebi "sistem bulsun" talebine çevirir ve hemen uygun partner arar.
async function arkadasTalebiniSistemeCevir() {
  if (!currentUser) return;
  await supabase
    .from("speaking_requests")
    .update({ rol: "konusan" })
    .eq("user_email", currentUser.username)
    .eq("level", speakingLevel)
    .eq("durum", "bekliyor");
  setSpeakingTalepRol("konusan");
  setSpeakingEslesmeModu("sistem");
  const sonuc = await requestAutoMatch(speakingLevel);
  setSpeakingReloadKey((k) => k + 1);
  if (!sonuc.matched) setSpeakingGonderildi((v) => !v);
}

// Konuşma Kulübünü bu seviyede başlatır (ilerleme kaydı yoksa oluşturur).
async function startSpeakingClub() {
  if (!currentUser) return;
  // Önce var mı kontrol et
  const { data: existing } = await supabase
    .from("speaking_progress")
    .select("*")
    .eq("username", currentUser.username)
    .eq("level", speakingLevel)
    .maybeSingle();

  if (existing) {
    setSpeakingProgress(existing);
    return;
  }

  const { data, error } = await supabase
    .from("speaking_progress")
    .insert({
      username: currentUser.username,
      level: speakingLevel,
      current_tema: 1,
      current_gorev: 1,
      gorev_tarihleri: [],
    })
    .select()
    .single();

  if (data) {
    setSpeakingProgress(data);
  } else {
    alert("Hata: " + error?.message);
  }
}

async function handleSpeakingBildirim() {
  if (!currentUser || !speakingProgress) return;
  setSpeakingGorevBildiriliyor(true);

  const now = new Date().toISOString();
  const bugun = now.slice(0, 10);
  const benimEmail = currentUser.username;
  const partnerEmail = speakingProgress.partner_email || "";
  const currentTema = speakingProgress.current_tema;
  const currentGorev = speakingProgress.current_gorev;

  // Bu tema+görev için mevcut session'ı bul
  const { data: sessions } = await supabase
    .from("speaking_sessions")
    .select("*")
    .eq("tema_no", currentTema)
    .eq("gorev_no", currentGorev)
    .eq("level", speakingLevel)
    .eq("onaylandi", false);

  const session = sessions?.find(s => {
    const emailler = [
      s.kullanici1_email, s.kullanici2_email,
      s.konusan_email, s.dinleyen_email
    ].filter(Boolean);
    return emailler.includes(benimEmail) || emailler.includes(partnerEmail);
  });

  if (session) {
    // Ben zaten bildirdim mi?
    const benBildirdim =
      (session.kullanici1_email === benimEmail && session.kullanici1_bildirdi) ||
      (session.kullanici2_email === benimEmail && session.kullanici2_bildirdi) ||
      (session.konusan_email === benimEmail && session.konusan_bildirdi) ||
      (session.dinleyen_email === benimEmail && session.dinleyen_bildirdi);

    if (benBildirdim) {
      setSpeakingGorevBildiriliyor(false);
      setBildirimUyariModal(true);
      return;
    }

    // Bugün zaten bildirim attım mı?
    if (speakingProgress.son_bildirim_tarihi === bugun) {
      completeSpeakingTask();
      setSpeakingGorevBildiriliyor(false);
      setBildirimUyariModal(true);
      return;
    }

    const benim1mi = session.kullanici1_email === benimEmail || session.konusan_email === benimEmail;
    const updateData: any = benim1mi
      ? { kullanici1_bildirdi: true, konusan_bildirdi: true }
      : { kullanici2_bildirdi: true, dinleyen_bildirdi: true };

    const digerBildirdi =
      (session.kullanici1_email === partnerEmail && session.kullanici1_bildirdi) ||
      (session.kullanici2_email === partnerEmail && session.kullanici2_bildirdi) ||
      (session.konusan_email === partnerEmail && session.konusan_bildirdi) ||
      (session.dinleyen_email === partnerEmail && session.dinleyen_bildirdi);

    if (digerBildirdi) {
      updateData.onaylandi = true;
      updateData.onay_tarihi = now;
    }

    await supabase.from("speaking_sessions").update(updateData).eq("id", session.id);

    if (digerBildirdi) {
      const yeniGorev = currentGorev + 1;
      const temaTamamlandi = yeniGorev > SPEAKING_TASKS_PER_STEP;
      const sonAdim = getSpeakingStepCount(speakingLevel);
      const finalTemaTamamlandi = temaTamamlandi && currentTema >= sonAdim;
      const yeniTema = finalTemaTamamlandi ? sonAdim : temaTamamlandi ? currentTema + 1 : currentTema;
      const sonrakiGorev = finalTemaTamamlandi ? SPEAKING_TASKS_PER_STEP + 1 : temaTamamlandi ? 1 : yeniGorev;

      const progressUpdate: any = {
        son_bildirim_tarihi: bugun,
        gorev_tarihleri: [...(speakingProgress.gorev_tarihleri || []), bugun],
      };

      progressUpdate.current_tema = yeniTema;
      progressUpdate.current_gorev = sonrakiGorev;
      progressUpdate.sinav_bekleniyor = false;

      await supabase.from("speaking_progress")
        .update(progressUpdate)
        .eq("id", speakingProgress.id);

      const { data: partnerProg } = await supabase
        .from("speaking_progress")
        .select("*")
        .eq("username", partnerEmail)
        .eq("level", speakingLevel)
        .maybeSingle();

      if (partnerProg) {
        await supabase.from("speaking_progress")
          .update(progressUpdate)
          .eq("id", partnerProg.id);
      }

      const { data: yeniData } = await supabase
        .from("speaking_progress")
        .select("*")
        .eq("id", speakingProgress.id)
        .single();
      if (yeniData) setSpeakingProgress(yeniData);

      // Teşvik mesajı
      if (finalTemaTamamlandi) {
        setSpeakingTeşvikMesaj({
          icon: "🎓",
          baslik: "Tüm Temalar Tamamlandı!",
          mesaj: "Harika iş çıkardınız! Final sınavı için şimdi sınav hocası talep edebilirsin.",
          renk: "from-yellow-400 to-orange-400",
        });
      } else if (yeniGorev > SPEAKING_TASKS_PER_STEP) {
        setSpeakingTeşvikMesaj({
          icon: "🎊",
          baslik: "Tema Tamamlandı!",
          mesaj: `Bravo! Tema ${getSpeakingStepLabel(speakingLevel, currentTema)} başarıyla bitti. Tema ${getSpeakingStepLabel(speakingLevel, yeniTema)} şimdi açıldı, devam edin!`,
          renk: "from-emerald-500 to-teal-500",
        });
      } else if (yeniGorev === SPEAKING_TASKS_PER_STEP) {
        setSpeakingTeşvikMesaj({
          icon: "🔥",
          baslik: "Son Görev Kaldı!",
          mesaj: `Bu temayı bitirmek için son göreviniz kaldı. Hadi son hamle! İkisi de bildirim atınca tema tamamlanacak.`,
          renk: "from-blue-500 to-indigo-500",
        });
      } else {
        setSpeakingTeşvikMesaj({
          icon: "✅",
          baslik: `${currentGorev}. Görevi Tamamladınız!`,
          mesaj: `Aynı görevi ${SPEAKING_TASKS_PER_STEP - currentGorev} kere daha yapmalısınız. Sıradaki: ${yeniGorev}. görev.`,
          renk: "from-emerald-500 to-blue-500",
        });
      }

    } else {
      // Sadece ben bildirdim — partner bekleniyor
      await supabase.from("speaking_progress")
        .update({ son_bildirim_tarihi: bugun })
        .eq("id", speakingProgress.id);

      setSpeakingTeşvikMesaj({
        icon: "⏳",
        baslik: "Bildirimin Alındı!",
        mesaj: "Partnerinin de bildirim atması bekleniyor. İkisi de atınca görev onaylanacak.",
        renk: "from-slate-500 to-slate-700",
      });
    }

  } else {
    // Bugün zaten bildirim attım mı?
    if (speakingProgress.son_bildirim_tarihi === bugun) {
      completeSpeakingTask();
      setSpeakingGorevBildiriliyor(false);
      setBildirimUyariModal(true);
      return;
    }

    // İlk bildirim — yeni session oluştur
    await supabase.from("speaking_sessions").insert({
      kullanici1_email: benimEmail,
      kullanici2_email: partnerEmail,
      konusan_email: benimEmail,
      dinleyen_email: partnerEmail,
      level: speakingLevel,
      tema_no: currentTema,
      gorev_no: currentGorev,
      kullanici1_bildirdi: true,
      kullanici2_bildirdi: false,
      konusan_bildirdi: true,
      dinleyen_bildirdi: false,
      onaylandi: false,
    });

    await supabase.from("speaking_progress")
      .update({ son_bildirim_tarihi: bugun })
      .eq("id", speakingProgress.id);

    setSpeakingTeşvikMesaj({
      icon: "⏳",
      baslik: "Bildirimin Alındı!",
      mesaj: "Partnerinin de bildirim atması bekleniyor. İkisi de atınca görev onaylanacak.",
      renk: "from-slate-500 to-slate-700",
    });
  }

  setSpeakingGorevBildiriliyor(false);
  setSpeakingBildirimGonderildi(true);
  completeSpeakingTask();
  setTimeout(() => setSpeakingBildirimGonderildi(false), 4000);
}

// ── Öğrencinin seviye bazında paketi (paket seçim ekranı için) ───────────
// Dijital siparişler (starter/practice/master) ve canlı kurs (= Gelişim).
const levelPackages = (() => {
  const result: Partial<Record<Level, "starter" | "practice" | "master">> = {};
  const rank = { starter: 1, practice: 2, master: 3 } as const;
  const username = String(currentUser?.username || "").trim().toLowerCase();

  dbActiveOrders.forEach((order: any) => {
    const slug = String(order.product_slug || order.productSlug || "").toLowerCase();
    if (String(order.username || "").trim().toLowerCase() !== username) return;
    if (!["completed", "active"].includes(order.status)) return;
    if (slug.startsWith("konusma-") || slug.startsWith("ozel-test")) return;

    const tier: "starter" | "practice" | "master" | null = slug.includes("master")
      ? "master"
      : isLiveCourseSlug(slug) || slug.includes("practice")
      ? "practice"
      : slug.includes("starter")
      ? "starter"
      : null;
    if (!tier) return;

    getLevelsFromSlug(slug).forEach((lvl) => {
      const current = result[lvl];
      if (!current || rank[tier] > rank[current]) result[lvl] = tier;
    });
  });

  // Canlı sınıfa atanmış seviyeler de Gelişim sayılır
  userClasses
    .filter((item) => item.classType === "live")
    .forEach((item) => {
      const lvl = item.level as Level;
      if (!result[lvl] || rank[result[lvl]!] < rank.practice) result[lvl] = "practice";
    });

  // Ücretli süresi dolan ama ücretsiz Başlangıç ile açık kalan seviye Başlangıç sayılır
  paidExpiredLevels.forEach((lv) => {
    if (result[lv]) result[lv] = "starter";
  });

  // Süresi dolan seviyenin paketi kapalı
  expiredLevels.forEach((lv) => delete result[lv]);
  return result;
})();
// Fino ile Öğren'de de panelin paket mantığı geçerli (seviye seviye):
// paketi yok → o seviyenin yolu kapalı · Başlangıç → Ünite 1–6 · Gelişim / Zirve / canlı kurs → 1–12
// (Sınıfa atanarak erişim verilen seviyeler de açık sayılır — ders listesindeki gibi.)
const finoClassLevels = (accessibleClassIds
  .map((classId) => classes.find((c) => c.id === classId)?.level)
  .filter(Boolean) as string[]).filter((lv) => !expiredLevels.includes(lv as Level));
const finoHasLevel = (lv: "A1" | "A2" | "B1") => !!levelPackages[lv] || finoClassLevels.includes(lv);
const finoLevelAccess = { A1: finoHasLevel("A1"), A2: finoHasLevel("A2"), B1: finoHasLevel("B1") };
const finoPremium = canAccessLessonPackage(levelPackages[finoLevel] ?? undefined, "practice");
const finoInfo = finoNextStep(finoProgress, finoLevel, finoPremium, finoLevelAccess[finoLevel]);
// Cümle Çalışması: Fino ile aynı paket kuralları (B2 paketi henüz yok)
const cumleLevelAccess: Record<CumleLevel, boolean> = { ...finoLevelAccess, B2: false };
const cumlePremium = cumleLevel !== "B2" && canAccessLessonPackage(levelPackages[cumleLevel as Level] ?? undefined, "practice");
// Gramer çalışma sayfaları (PDF) için seviyedeki paket: sınıfa atanarak erişim verilen seviye Başlangıç sayılır
const worksheetPkg = (lv: string) =>
  lv === "B2" ? undefined : levelPackages[lv as Level] ?? (finoHasLevel(lv as "A1" | "A2" | "B1") ? "starter" : undefined);
// Mobil açılır menüdeki bölümler (eski kaydırmalı menüyle aynı sıra)
const mobileMenuItems: { key: string; label: string; icon: React.ReactNode }[] = [
  { key: "home", label: "Ana Sayfa", icon: "🏠" },
  { key: "fino", label: "Fino ile Öğren", icon: <img src={MASKOT.headImage} alt="" aria-hidden className="inline-block h-5 w-5 max-w-none shrink-0 align-[-4px]" /> },
  { key: "cumle", label: "Cümle Çalışması", icon: "✍️" },
  { key: "lessons", label: "Dersler", icon: "🎬" },
  { key: "materials", label: "Çalışma Sayfaları", icon: "📄" },
  { key: "vocabulary", label: "Ustalık", icon: "📚" },
  { key: "wordgame", label: "Kelime Arenası", icon: "🎮" },
  ...(SPEAKING_CLUB_VISIBLE ? [{ key: "speaking", label: "Konuşma Klübü", icon: "🎙️" }] : []),
  { key: "examprep", label: "Sınav Hazırlık", icon: "🎯" },
  { key: "kamp", label: "Sınav Kampı", icon: "🏕️" },
  ...(CLASS_LEAGUE_ENABLED && hasAnyLiveCourseOrder ? [{ key: "classleague", label: "Sınıf Ligi ⚡", icon: "🏆" }] : []),
  { key: "exams", label: "Deneme Sınavları", icon: "📝" },
  { key: "progress", label: "İlerleme", icon: "📊" },
  { key: "document", label: "Öğrenci Belgesi", icon: "🎓" },
  ...(AO_PARTNER_PUBLIC && AO_PARTNER_MENU ? [{ key: AO_PARTNER_MENU_KEY, label: "Davet Et, Kazan", icon: "🤝" }] : []),
  { key: "settings", label: "Ayarlar", icon: "⚙️" },
];
const activeMenuItem = mobileMenuItems.find((m) => m.key === activeDashboardTab);

// Paketi olmayan seviyede ücretsiz Başlangıç'ı açar (kayıt sayfasındaki
// ücretsiz başlangıçla aynı kayıt: 0 TL, tamamlanmış sipariş → 3 ay erişim).
async function handleFreeStarterStart(level: Level) {
  const username = String(currentUser?.username || "").trim().toLowerCase();
  if (!username) return;

  // Süresi dolan seviyede ücretsiz Başlangıç yeniden açılabilir — canlı kurs ve dijital öğrenci
  // fark etmez (kullanıcı kararı, 9 Aralık 2026). Her yenileme yeni bir Başlangıç siparişi açar;
  // erişim o günden itibaren 3 ay sürer ve öğrenci bu sürede dijital Başlangıç haklarına sahiptir
  // (canlı kurs / Gelişim içeriği açılmaz — bkz. paidExpiredLevels).
  const isRenewal = expiredLevels.includes(level);

  const slug = `${level.toLowerCase()}-starter`;

  // Sunucu, süren bir Başlangıç varsa yenisini açmaz; süresi dolmuşsa yeni 3 aylık dönem başlatır.
  const result = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slug }),
  })
    .then((res) => res.json())
    .catch(() => null);

  if (result?.status !== "success") {
    alert("Başlangıç paketi açılamadı. " + (result?.reason || "Lütfen tekrar dene."));
    return;
  }

  setPackagePicker(null);
  alert(
    isRenewal
      ? `${level} Başlangıç paketin 90 gün daha uzatıldı! 🎉`
      : `${level} Başlangıç paketin açıldı! 🎉`
  );
  window.location.reload();
}

// ── Seviye genel ilerlemesi (İlerleme sekmesi ve Kalan Süre kartı ortak) ──
// Cümle Çalışması + Ustalık + Kelime Arenası (+ açıksa Konuşma Kulübü). Her bölümün payı eşittir;
// video izlemek sayılmaz. %100 yalnızca hepsi tamamen bitince görünür (belge sınavının şartı).
function computeLevelProgress(level: Level) {
  const statsReady = progressStats.loaded && progressStats.level === level && finoLoaded;
  const masteryTotal =
    level === "A1" ? masteryThemes.length : level === "A2" ? a2MasteryThemes.length : 0;
  const wordTotal = WORD_ARENA_THEMES_PER_LEVEL;
  const masteryDone = statsReady ? Math.min(progressStats.masteryDone, masteryTotal) : 0;
  const wordDone = statsReady ? Math.min(progressStats.wordDone, wordTotal) : 0;

  const speakingCounted = SPEAKING_CLUB_VISIBLE && SPEAKING_CLUB_PROGRESS_LEVELS.includes(level);
  const speakingMember = speakingEntitledLevels.includes(level);
  const speakingTotal = speakingCounted ? SPEAKING_CLUB_THEMES_PER_LEVEL : 0;
  const speakingRow = allSpeakingProgress.find((row: any) => row.level === level);
  const speakingDone = !speakingCounted || !speakingMember || !speakingRow
    ? 0
    : isSpeakingLevelCompleted(level)
    ? speakingTotal
    : Math.floor(
        (Math.min(getSpeakingStepCount(level), Math.max(0, Number(speakingRow.current_tema || 1) - 1)) *
          speakingTotal) /
          getSpeakingStepCount(level)
      );

  const cumleSeq = cumleStations(level);
  const cumleTotal = cumleSeq.length;
  const cumleDone = cumleSeq.filter((st) => finoProgress[st.id]).length;

  const parts = [
    [masteryDone, masteryTotal],
    [wordDone, wordTotal],
    [cumleDone, cumleTotal],
    [speakingDone, speakingTotal],
  ].filter(([, total]) => total > 0);
  const overallPercent = parts.every(([done, total]) => done >= total)
    ? 100
    : Math.min(99, Math.round((parts.reduce((sum, [done, total]) => sum + done / total, 0) / parts.length) * 100));

  return {
    statsReady,
    masteryTotal,
    masteryDone,
    wordTotal,
    wordDone,
    cumleTotal,
    cumleDone,
    speakingCounted,
    speakingMember,
    speakingTotal,
    speakingDone,
    overallPercent,
  };
}

if (!currentUser) {
    return (
      <main className="min-h-screen bg-slate-950 p-6 text-white">
        Yükleniyor...
      </main>
    );
  }
  if (!isStudentActive) {
  return (
    <main className="relative min-h-screen bg-slate-100">
      
      <AnnouncementPopup userEmail={currentUser?.username || ""} />
      <A1CampaignPopup userEmail={String(currentUser?.username || "").trim().toLowerCase()} />
      {partnerBildirimleri.length > 0 && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm overflow-hidden rounded-[2rem] bg-white shadow-2xl">
            <div
              className="px-6 pb-6 pt-7 text-center text-white"
              style={{ background: SPEAKING_LEVEL_THEMES[partnerBildirimleri[0].level]?.hero }}
            >
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-3xl">🤝</div>
              <h2 className="text-xl font-black">Konuşma partnerin bulundu!</h2>
              <p className="mt-1 text-sm text-white/80">Hemen iletişime geçip ilk görevinizi planlayın.</p>
            </div>
            <div className="space-y-2 p-6">
              {partnerBildirimleri.map((b) => (
                <div key={b.level} className="rounded-2xl bg-slate-50 px-4 py-3">
                  <p className="text-xs font-black uppercase tracking-wider text-slate-500">{b.level} Konuşma Kulübü</p>
                  <p className="mt-0.5 font-black text-slate-900">{b.partnerName}</p>
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  const ilk = partnerBildirimleri[0];
                  partnerBildiriminiKapat();
                  setActiveDashboardTab("speaking");
                  setSpeakingViewLevel(ilk.level);
                  setSpeakingTab("partner" as any);
                }}
                className="mt-2 w-full rounded-2xl bg-slate-900 px-4 py-4 text-sm font-black text-white hover:bg-slate-800"
              >
                Partnerimi Gör
              </button>
              <button
                type="button"
                onClick={partnerBildiriminiKapat}
                className="w-full rounded-2xl px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-800"
              >
                Sonra
              </button>
            </div>
          </div>
        </div>
      )}
      {hocaAtamaBildirimi.length > 0 && (
        <div className="fixed top-4 right-4 z-50 max-w-sm rounded-2xl bg-yellow-400 p-5 shadow-2xl">
          <p className="font-black text-slate-900">🎓 Sınav Hocası Olarak Atandınız!</p>
          {hocaAtamaBildirimi.map((talep: any) => (
            <div key={talep.id} className="mt-3 rounded-xl bg-white/80 p-3 text-sm text-slate-800">
              <p className="font-bold">👤 Öğrenci: {talep.username}</p>
              <p className="mt-1">📚 {talep.level || "A1"} · Tema {getSpeakingStepLabel(talep.level || "A1", talep.sinav_tema_no)} sınavını yapacaksınız</p>
              <p className="mt-2 text-xs leading-5">Öğrenciyle görüntülü arama başlatın. Türkçe soruları sorun, öğrenci Almancaya çevirsin. Sınav sonunda Konuşma Kulübü → Sınav tabından sonucu bildirin.</p>
            </div>
          ))}
          <button
            type="button"
            onClick={() => { setHocaAtamaBildirimi([]); setActiveDashboardTab("speaking"); }}
            className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-black text-white"
          >
            Sınav Tabına Git
          </button>
        </div>
      )}

      {/* 🔹 ARKA DASHBOARD BLUR */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-100">
  <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[260px_1fr]">
    <aside className="hidden rounded-3xl bg-white p-5 shadow-lg lg:block">
      <div className="mb-8">
        <h2 className="text-xl font-extrabold text-blue-600">
          Almanca Okulum
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Öğrenci Paneli
        </p>
      </div>

      <nav className="space-y-2 text-sm font-semibold">
        {[
          "🏠 Ana Sayfa",
          "🎬 Dersler",
          "🎤 Pratik",
          "📚 Ustalık",
          "🎮 Kelime Arenası",
          "📊 İlerleme",
        ].map((item, index) => (
          <div
            key={index}
            className={`rounded-2xl px-4 py-3 ${
              index === 0
                ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg"
                : "bg-slate-50 text-slate-500"
            }`}
          >
            {item}
          </div>
        ))}
      </nav>
    </aside>

    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 p-6 text-white shadow-xl">
        <h1 className="text-2xl font-bold md:text-3xl">
          Almanca panelin hazır 👋
        </h1>

        <p className="mt-2 text-sm opacity-90">
          Dersler, PDF materyalleri, cümle çalışması ve ilerleme takibi bu panelde.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {["Video Dersler", "PDF Materyaller", "Sınav Denemeleri"].map((item) => (
            <div key={item} className="rounded-2xl bg-white/20 p-4 backdrop-blur">
              <p className="text-xs opacity-80">{item}</p>
              <p className="mt-2 text-2xl font-bold">🔒</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          ["Kaldığın Ders", "İlk dersini aç ve hazırlığa başla"],
          ["Günlük Görevler", "Her gün küçük adımlarla ilerle"],
          ["Cümle Çalışması", "Cümle kurarak konuşmaya alış"],
        ].map(([title, desc]) => (
          <div key={title} className="rounded-3xl bg-white p-5 shadow-lg">
            <p className="text-sm font-semibold text-blue-600">{title}</p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              {desc}
            </h2>
            <div className="mt-5 h-3 rounded-full bg-slate-100">
              <div className="h-3 w-2/3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
            </div>
          </div>
        ))}
      </section>
    </div>
  </div>
</div>

      {/* 🔹 MODAL */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/20 px-4 backdrop-blur-[2px]">
        <div className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-2xl">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 text-3xl">
            🔒
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Devam etmek için erişimi aç
          </h1>

          {hasPendingOrder ? (
  <>
    <p className="mt-3 text-sm leading-6 text-slate-600">
      Siparişiniz oluşturuldu ama ödeme tamamlanmamış görünüyor. Ödemeni
      tamamladığında erişimin otomatik olarak açılır.
    </p>

    <button
      type="button"
      onClick={handleContinuePayment}
      className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-500 px-5 py-3 text-sm font-bold text-white shadow-lg hover:from-blue-700 hover:to-indigo-600"
    >
      💳 Ödeme Sayfasını Tekrar Aç
    </button>

    <a
      href={`https://wa.me/905013434419?text=${encodeURIComponent(
        `Merhaba, ödeme sürecinde bir sorun yaşıyorum. Kullanıcı: ${currentUser.username}`
      )}`}
      target="_blank"
      className="mt-4 block w-full rounded-xl border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-100"
    >
      Ödemede sorun mu var? Bize yaz
    </a>
  </>
) : pendingPaymentSlug ? (
  <>
    <p className="mt-3 text-sm leading-6 text-slate-600">
      Seçtiğiniz paket hazır. Devam etmek için ödeme adımını tamamlayın.
      Ödeme sonrası erişiminiz admin tarafından açılır.
    </p>

    <button
      type="button"
      onClick={handleStartPendingPayment}
      className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-500 px-5 py-3 text-sm font-bold text-white shadow-lg hover:from-blue-700 hover:to-indigo-600"
    >
      💳 Kredi Kartıyla Öde
    </button>
  </>
) : (
  <p className="mt-3 text-sm leading-6 text-slate-600">
    Henüz bir paket seçmediniz. Ana sayfadan paket seçerek devam edin.
  </p>
)}

          <p className="mt-4 text-xs text-slate-500">
            Ödeme yaptıktan sonra erişiminiz kısa sürede aktif edilir.
          </p>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-5 block w-full rounded-xl border px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Çıkış Yap
          </button>
        </div>
      </div>
      {showWhatsAppButton && <WhatsAppLink />}
    </main>
  );
}

  return (
    <main
      className="min-h-screen w-full overflow-x-clip bg-slate-100 text-slate-900"
      style={activeDashboardTab === "speaking" ? { background: SPEAKING_LEVEL_THEMES[speakingViewLevel].pageBg } : undefined}
    >
      {pwaGoster && (
  <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 9999, background: "#0f172a", color: "#fff", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, boxShadow: "0 -4px 24px rgba(0,0,0,0.3)" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <img src="/images/app-icon-192.png" style={{ width: 44, height: 44, borderRadius: 10 }} alt="ikon" />
      <div>
        <div style={{ fontWeight: 900, fontSize: 14 }}>Almanca Okulum</div>
        <div style={{ fontSize: 12, color: "#94a3b8" }}>Ana ekrana ekle, uygulamayı kullan</div>
      </div>
    </div>
    <div style={{ display: "flex", gap: 8 }}>
      <button onClick={pwaYukle}
        style={{ background: "#059669", border: "none", borderRadius: 10, padding: "10px 18px", color: "#fff", fontWeight: 900, cursor: "pointer", fontSize: 13 }}>
        Yükle
      </button>
      <button onClick={() => setPwaGoster(false)}
        style={{ background: "transparent", border: "1px solid #334155", borderRadius: 10, padding: "10px 14px", color: "#94a3b8", cursor: "pointer", fontSize: 13 }}>
        ✕
      </button>
    </div>
  </div>
)}
      {pwaKuruldu && (
  <div role="status" className="fixed inset-x-3 bottom-3 z-[9999] flex items-start gap-3 rounded-2xl bg-slate-900 p-4 text-white shadow-2xl sm:left-auto sm:max-w-sm">
    <img src="/images/app-icon-192.png" alt="" className="h-11 w-11 shrink-0 rounded-xl" />
    <div className="min-w-0 flex-1 text-sm leading-5">
      <p className="font-black">Uygulama yükleniyor 🎉</p>
      <p className="mt-0.5 text-slate-300">
        Birkaç saniye içinde telefonuna eklenir. Ana ekranda göremezsen uygulamalar listesine bak
        (“Almanca Okulum”).
      </p>
    </div>
    <button type="button" onClick={() => setPwaKuruldu(false)} className="shrink-0 rounded-lg px-2 text-slate-400 hover:text-white" aria-label="Kapat">
      ✕
    </button>
  </div>
)}
      {showUpsell && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-sm">
    <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 text-3xl">
          🚀
        </div>

        <p className="mt-5 text-sm font-black uppercase tracking-widest text-yellow-600">
  {upsellBadgeText}
</p>

<h2 className="mt-2 text-3xl font-black text-slate-900">
  {upsellTitle}
</h2>

<p className="mt-3 text-sm leading-6 text-slate-600">
  {upsellDescription}
</p>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-left text-xs font-black uppercase tracking-widest text-slate-500">
          {selectedLevelHasAccess ? "Yükseltince açılanlar" : `${selectedLevel} ${getPackageLabel(upsellPackage)} paketinde neler var?`}
        </p>
        <PackageFeatureList tier={(upsellPackage === "master" ? "master" : "practice")} level={selectedLevel as "A1" | "A2" | "B1"} onlyPlus={selectedLevelHasAccess} />
      </div>

      <button
        type="button"
        onClick={() => handleUpgrade(upsellPackage)}
        className="mt-6 w-full rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-400 px-5 py-4 text-sm font-black text-slate-950 shadow-lg hover:from-yellow-300 hover:to-orange-300"
      >
        {selectedLevelHasAccess
  ? `🚀 ${getPackageLabel(upsellPackage)} Paketine Yükselt`
  : `🚀 ${selectedLevel} Gelişim Paketini Aç`}
      </button>

      <button
        type="button"
        onClick={() => setShowUpsell(false)}
        className="mt-3 w-full rounded-2xl border px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
      >
        Şimdilik devam et
      </button>
    </div>
  </div>
)}
      {hasPendingOrder && !hidePendingOrderNotice && (
  <div className="mx-auto max-w-7xl px-4 pt-6">
    <section className="relative rounded-3xl border border-blue-200 bg-blue-50 p-6 text-slate-900 shadow-lg">
      <button
  onClick={() => {
  localStorage.removeItem("last_payment_attempt");
  setPendingPaymentSlug("");
  setHidePendingOrderNotice(true);
}}
  className="absolute right-4 top-4 text-sm font-bold text-slate-400 hover:text-slate-700"
>
  ✕
</button>
      <p className="text-sm font-black uppercase tracking-widest text-blue-700">
        Ödemen tamamlanmadı ⏳
      </p>

      <h2 className="mt-2 text-xl font-black">
        Seçtiğin paket seni bekliyor
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        Ödemeni tamamladığında erişimin otomatik olarak açılır, admin
        onayı beklemene gerek yok.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleContinuePayment}
          className="rounded-2xl bg-yellow-400 px-5 py-3 text-sm font-black text-slate-950 hover:bg-yellow-300"
        >
          💳 Ödeme Sayfasını Tekrar Aç
        </button>

        <a
          href={`https://wa.me/905013434419?text=${encodeURIComponent(
            `Merhaba, ödeme sürecinde bir sorun yaşıyorum. Kullanıcı: ${currentUser.username}`
          )}`}
          target="_blank"
          className="rounded-2xl border border-blue-200 bg-blue-50 px-5 py-3 text-center text-sm font-black text-blue-700 hover:bg-blue-100"
        >
          Ödemede sorun mu var? Bize yaz
        </a>
      </div>
    </section>
  </div>
)}
      {showLevelUpPopup && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
    <div className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl">
      <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-4xl">
        🎉
      </div>

      <h2 className="text-2xl font-extrabold text-slate-900">
        Level Atladın!
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Artık Level {level} – {levelLabel}
      </p>

      <button
        type="button"
        onClick={() => setShowLevelUpPopup(false)}
        className="mt-6 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-500 px-4 py-3 text-sm font-bold text-white shadow-lg"
      >
        Harika, devam edelim
      </button>
    </div>
  </div>
)}
      <div className="mx-auto grid w-full max-w-7xl min-w-0 gap-6 px-4 py-6 lg:grid-cols-[260px_1fr]">
        <aside className="hidden rounded-3xl bg-white p-5 shadow-lg lg:block">
  <div className="mb-8">
    <h2 className="text-xl font-extrabold text-blue-600">
      Almanca Okulum
    </h2>
    <p className="mt-1 text-xs text-slate-500">
      Öğrenci Paneli
    </p>
  </div>
  <nav className="space-y-2 text-sm font-semibold">
  {[
  { key: "home", label: "Ana Sayfa", icon: "🏠" },
  { key: "fino", label: "Fino ile Öğren", icon: <img src={MASKOT.headImage} alt="" aria-hidden className="inline-block h-5 w-5 max-w-none shrink-0 align-[-4px]" /> },
  { key: "cumle", label: "Cümle Çalışması", icon: "✍️" },
  { key: "lessons", label: "Dersler", icon: "🎬" },
  { key: "materials", label: "Çalışma Sayfaları", icon: "📄" },
  { key: "vocabulary", label: "Ustalık", icon: "📚" },
  { key: "wordgame", label: "Kelime Arenası", icon: "🎮" },
  ...(SPEAKING_CLUB_VISIBLE ? [{ key: "speaking", label: "Konuşma Klübü", icon: "🎙️" }] : []),
  { key: "examprep", label: "Sınav Hazırlık", icon: "🎯" },
  { key: "kamp", label: "Sınav Kampı", icon: "🏕️" },
  ...(CLASS_LEAGUE_ENABLED && hasAnyLiveCourseOrder ? [{ key: "classleague", label: "Sınıf Ligi ⚡", icon: "🏆" }] : []),
  { key: "exams", label: "Deneme Sınavları", icon: "📝" },
  { key: "progress", label: "İlerleme", icon: "📊" },
  { key: "document", label: "Öğrenci Belgesi", icon: "🎓" },
  ...(AO_PARTNER_PUBLIC && AO_PARTNER_MENU ? [{ key: AO_PARTNER_MENU_KEY, label: "Davet Et, Kazan", icon: "🤝" }] : []),
  { key: "settings", label: "Ayarlar", icon: "⚙️" },
].map((item) => (
    <button
      key={item.key}
      type="button"
      onClick={() => {
  setActiveDashboardTab(item.key);
  // "Kelime Arenasında oyna" görevi sekmeye tıklamakla değil, bir tur oynanınca tamamlanır
}}
      className={`flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-left transition-all duration-300 ${
        activeDashboardTab === item.key
  ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg"
  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
      }`}
    >
      <span className="mr-2">{item.icon}</span>
{item.label}
    </button>
  ))}
</nav>

  <div className="mt-10 rounded-3xl bg-slate-50 p-4">
  <div className="flex items-center gap-3">
    <img
  src="/images/icon.png"
  alt="Almanca Okulum"
  className="h-12 w-auto"
/>

    <div>
      <p className="text-sm font-bold text-slate-900">
        Öğrenci
      </p>
      <p className="text-xs text-slate-500">
        {packageStudentLabel}
      </p>
    </div>
  </div>

  <button
    type="button"
    onClick={handleLogout}
    className="mt-4 w-full rounded-2xl border border-red-100 bg-white px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50"
  >
    Çıkış Yap
  </button>
</div>
</aside>
{MOBILE_MENU_STYLE === "slider" && (
<div className="relative mb-4 block w-full max-w-full overflow-hidden lg:hidden">
  <div className="w-full overflow-x-auto rounded-2xl bg-white p-3 shadow">
    <div className="flex max-w-full gap-2 overflow-x-auto pr-20">
      {[
  { key: "home", label: "Ana Sayfa", icon: "🏠" },
  { key: "fino", label: "Fino ile Öğren", icon: <img src={MASKOT.headImage} alt="" aria-hidden className="inline-block h-5 w-5 max-w-none shrink-0 align-[-4px]" /> },
  { key: "cumle", label: "Cümle Çalışması", icon: "✍️" },
  { key: "lessons", label: "Dersler", icon: "🎬" },
   { key: "materials", label: "Çalışma Sayfaları", icon: "📄" },
  { key: "vocabulary", label: "Ustalık", icon: "📚" },
  { key: "wordgame", label: "Kelime Arenası", icon: "🎮" },
  ...(SPEAKING_CLUB_VISIBLE ? [{ key: "speaking", label: "Konuşma Klübü", icon: "🎙️" }] : []),
  { key: "examprep", label: "Sınav Hazırlık", icon: "🎯" },
  { key: "kamp", label: "Sınav Kampı", icon: "🏕️" },
  ...(CLASS_LEAGUE_ENABLED && hasAnyLiveCourseOrder ? [{ key: "classleague", label: "Sınıf Ligi ⚡", icon: "🏆" }] : []),
  { key: "exams", label: "Deneme Sınavları", icon: "📝" },
  { key: "progress", label: "İlerleme", icon: "📊" },
  { key: "document", label: "Öğrenci Belgesi", icon: "🎓" },
  ...(AO_PARTNER_PUBLIC && AO_PARTNER_MENU ? [{ key: AO_PARTNER_MENU_KEY, label: "Davet Et, Kazan", icon: "🤝" }] : []),
  { key: "settings", label: "Ayarlar", icon: "⚙️" },
].map((item) => (
        <button
          key={item.key}
          type="button"
          onClick={() => {
  setActiveDashboardTab(item.key);
  // "Kelime Arenasında oyna" görevi sekmeye tıklamakla değil, bir tur oynanınca tamamlanır
}}
          className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold whitespace-nowrap ${
            activeDashboardTab === item.key
              ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow"
              : "bg-slate-50 text-slate-600"
          }`}
        >
          <span>{item.icon}</span>
          {item.label}
        </button>
      ))}
    </div>
  </div>

<div className="pointer-events-none absolute right-0 top-0 h-full w-20 rounded-r-2xl bg-gradient-to-l from-white via-white/80 to-transparent" />
</div>
)}
{MOBILE_MENU_STYLE === "drawer" && (
  <div className="lg:hidden" data-role="mobile-menu">
    {/* Üst çubuk: ☰ düğmesi + bulunulan bölüm */}
    <div className="flex items-center gap-3 rounded-2xl bg-white px-3 py-2.5 shadow">
      <button
        type="button"
        onClick={() => setMobileMenuOpen((o) => !o)}
        aria-label={mobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
        aria-expanded={mobileMenuOpen}
        aria-controls="panel-mobile-drawer"
        data-role="menu-toggle"
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 active:scale-95"
      >
        <span className="relative block h-4 w-5" aria-hidden>
          <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${mobileMenuOpen ? "top-[7px] rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 top-[7px] h-0.5 w-5 rounded bg-current transition-opacity duration-200 ${mobileMenuOpen ? "opacity-0" : "opacity-100"}`} />
          <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${mobileMenuOpen ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
        </span>
      </button>
      <span className="flex min-w-0 flex-1 items-center gap-2 text-[13px] font-black text-slate-800 sm:text-sm">
        <span aria-hidden className="max-[380px]:hidden">{activeMenuItem?.icon}</span>
        <span className="truncate">{activeMenuItem?.label || "Menü"}</span>
      </span>
      <img src="/images/logo-trim.png" alt="Almanca Okulum" className="ml-auto h-6 w-auto shrink-0 object-contain sm:h-8" data-role="menu-logo" />
    </div>

    {portalReady &&
      createPortal(
        <>
    {/* Arka plan: dokununca kapanır */}
    <div
      aria-hidden
      onClick={() => setMobileMenuOpen(false)}
      className={`fixed inset-0 z-[10000] bg-slate-900/20 lg:hidden transition-opacity duration-300 ${mobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
    />
    {/* Soldan açılan yarı saydam menü */}
    <nav
      id="panel-mobile-drawer"
      aria-label="Panel menüsü"
      aria-hidden={!mobileMenuOpen}
      data-role="mobile-drawer"
      className={`fixed bottom-0 left-0 top-0 z-[10001] flex w-[78vw] max-w-[300px] flex-col border-r border-white/50 bg-white/70 shadow-2xl lg:hidden backdrop-blur-xl transition-transform duration-300 ease-out ${
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center gap-3 px-3 pb-3 pt-4">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Menüyü kapat"
          tabIndex={mobileMenuOpen ? 0 : -1}
          data-role="menu-close"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/80 text-slate-700 shadow-sm transition hover:bg-white active:scale-95"
        >
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M5 5l10 10M15 5L5 15" />
          </svg>
        </button>
        <span className="text-sm font-black text-slate-500">Menü</span>
        <img src="/images/logo-trim.png" alt="Almanca Okulum" className="ml-auto h-8 w-auto shrink-0 object-contain" />
      </div>
      <div className="flex-1 overflow-y-auto px-3 pb-3">
        {mobileMenuItems.map((item) => (
          <button
            key={item.key}
            type="button"
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveDashboardTab(item.key);
              window.scrollTo({ top: 0 });
            }}
            className={`mb-1 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-[15px] font-bold transition ${
              activeDashboardTab === item.key
                ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow"
                : "text-slate-700 hover:bg-white/70"
            }`}
          >
            <span className="w-6 text-center" aria-hidden>
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </div>
      <div className="border-t border-white/60 px-3 pb-5 pt-3">
        <button
          type="button"
          tabIndex={mobileMenuOpen ? 0 : -1}
          onClick={() => {
            setMobileMenuOpen(false);
            handleLogout();
          }}
          data-role="menu-logout"
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-[15px] font-bold text-rose-600 transition hover:bg-rose-50/80"
        >
          <svg viewBox="0 0 20 20" className="h-5 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M8 4H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3M13 14l4-4-4-4M17 10H8" />
          </svg>
          Çıkış Yap
        </button>
      </div>
    </nav>
        </>,
        document.body
      )}
  </div>
)}
<div className="relative w-full min-w-0 overflow-x-clip">
{/* Sağ üstteki "Ana Sayfa" düğmesi kaldırıldı: sekmeler arası geçiş yandan açılan menüden (kullanıcı isteği) */}
{/* Ders açıkken üstteki genel balon gösterilmez; Fino videonun altında çalışma sayfasını gösterir */}
{activeDashboardTab !== "home" && activeDashboardTab !== "fino" && activeDashboardTab !== "cumle" && !(activeDashboardTab === "lessons" && selectedLesson) && SECTION_TIPS[activeDashboardTab] && (
  <MaskotTip
    key={activeDashboardTab}
    className="mb-5"
    greeting={welcomeFirstName ? `Hallo, ${welcomeFirstName}! 👋` : "Hallo! 👋"}
    message={
      activeDashboardTab === "lessons" && !selectedLesson
        ? "Aşağıdaki ders listesinden bir derse dokunarak dersi izleyebilirsin."
        : SECTION_TIPS[activeDashboardTab]
    }
  />
)}
<section
  className={`grid gap-6 ${hideEmptyWatchArea ? "" : "lg:grid-cols-[1.6fr_0.9fr]"} ${
    activeDashboardTab === "lessons" ? "block" : "hidden"
  }`}
>
  {/* Ders seçilmediyse boş "izleme alanı" gösterilmez; doğrudan ders listesi görünür. */}
  <div className={`rounded-3xl bg-white p-6 text-slate-900 shadow-lg transition hover:scale-[1.02] hover:shadow-xl ${hideEmptyWatchArea ? "hidden" : ""}`}>
    <h2 className="mb-4 text-xl font-bold text-slate-900">
      {selectedLevel} Ders İzleme Alanı
    </h2>

            {selectedLesson ? (
  <div id="lesson-watch-area">
    
    <div
  id="lesson-player"
  className="relative aspect-video overflow-hidden rounded-3xl bg-black shadow-2xl ring-1 ring-black/10"
>
  <iframe
    src={getEmbedUrl(selectedLesson.videoUrl)}
    title={selectedLesson.title}
    className="h-full w-full"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
  />
</div>

                <div className="mt-4 flex items-center justify-between gap-3">
  <h3 className="text-xl font-extrabold text-slate-900">
    {selectedLesson.title}
  </h3>
  <button
    type="button"
    onClick={() => window.open(selectedLesson.videoUrl, "_blank")}
    className="shrink-0 rounded-xl bg-red-600 px-3 py-2 text-xs font-black text-white hover:bg-red-700"
  >
    {"▶ YouTube'da İzle"}
  </button>
</div>

                <p className="mt-1 text-sm text-slate-500">
                  {getClassName(selectedLesson.classId)}
                </p>

                <p className="mt-1 text-sm text-emerald-600 font-semibold">
                  Ders Paketi: {getPackageLabel(selectedLesson.packageType)}
                </p>

                {(selectedLesson.pdfUrl ||
                  (selectedLesson.worksheets && selectedLesson.worksheets.length > 0) ||
                  selectedLesson.worksheetUrl) && (
                  <MaskotTip
                    key={`lesson-tip-${selectedLesson.id}`}
                    className="mb-2 mt-5"
                    pointDown
                    message="Dersi izledikten sonra aşağıdaki çalışma sayfasını çöz; konuyu böyle pekiştirirsin."
                  />
                )}

                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {selectedLesson.pdfUrl && (
  <a
    href={selectedLesson.pdfUrl}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => {
      e.preventDefault();

      const openedPdfKey = `opened_pdf_${currentUsername}_${selectedLesson.id}_main`;
      const isTodayLesson = todayLesson?.id === selectedLesson.id;
      const alreadyOpened = localStorage.getItem(openedPdfKey);

      window.open(selectedLesson.pdfUrl, "_blank", "noopener,noreferrer");

      if (!alreadyOpened && isTodayLesson) {
  localStorage.setItem(openedPdfKey, "true");
}
    }}
    className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm font-semibold text-blue-700 hover:bg-blue-100"
  >
    <p className="font-bold">
      📄 {selectedLesson.pdfTitle || "PDF Materyali"}
    </p>
    <p className="mt-1 text-xs text-blue-600">
      Bu materyal paketinizde açık.
    </p>
  </a>
)}

  {(selectedLesson.worksheets && selectedLesson.worksheets.length > 0
    ? selectedLesson.worksheets
    : selectedLesson.worksheetUrl
      ? [
          {
            id: "legacy-worksheet",
            title: selectedLesson.worksheetTitle || "Ek çalışma sayfası",
            url: selectedLesson.worksheetUrl,
            packageType:
              selectedLesson.worksheetPackageType || "practice",
          },
        ]
      : []
  ).map((worksheet) => {
    const canAccessWorksheet = canAccessLessonPackage(
      effectivePackageType,
      worksheet.packageType
    );

    return (
      <button
        key={worksheet.id}
        type="button"
        onClick={() => {
          if (!canAccessWorksheet) {
            setUpsellPackage(worksheet.packageType);
            setShowUpsell(true);
            return;
          }

         const openedPdfKey = `opened_pdf_${currentUsername}_${worksheet.id}`;
         const isTodayLesson = todayLesson?.id === selectedLesson.id;
const alreadyOpened = localStorage.getItem(openedPdfKey);

if (!alreadyOpened && isTodayLesson) {
  localStorage.setItem(openedPdfKey, "true");
}

window.open(worksheet.url, "_blank");
        }}
        className={`rounded-2xl border p-4 text-left text-sm font-semibold transition ${
          canAccessWorksheet
            ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
            : "border-slate-200 bg-slate-50 text-slate-500 hover:border-yellow-300 hover:bg-yellow-50"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="font-bold">📝 {worksheet.title}</p>

          {!canAccessWorksheet && (
            <span className="shrink-0 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
              🔒 Kilitli
            </span>
          )}
        </div>

        <p className="mt-1 text-xs">
          {canAccessWorksheet
            ? "Bu materyal paketinizde açık."
            : `${getPackageLabel(worksheet.packageType)} paketinde açılır.`}
        </p>
      </button>
    );
  })}
</div>

                {selectedLesson.homework && (
  <div className="mt-5 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-sm">
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-2xl">
        ✍️
      </div>

      <div>
        <p className="text-xs font-black uppercase tracking-widest text-amber-700">
          Öğretmen Görevi
        </p>

        <h4 className="text-lg font-black text-slate-900">
          Ders Sonrası Çalışma
        </h4>
      </div>
    </div>

    <div className="mt-4 rounded-2xl bg-white/80 p-4">
      <p className="text-sm leading-7 text-slate-700">
        {selectedLesson.homework}
      </p>
    </div>

    <div className="mt-4 rounded-2xl border border-amber-100 bg-white px-4 py-3">
      <p className="text-xs font-semibold leading-6 text-slate-500">
        Görevi tamamladıktan sonra konuşma kaydı veya yazılı çalışmanı
        öğretmenine gönderebilirsin.
      </p>
    </div>
  </div>
)}
              </div>
            ) : lessonsForList.length > 0 ? (
            <div
  className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-purple-50 p-8 shadow-sm"
>
  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-200/30 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-purple-200/30 blur-3xl" />

  <div className="relative flex min-h-[340px] flex-col items-center justify-center text-center">
    <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-lg shadow-blue-100 ring-1 ring-blue-100">
      <span className="text-5xl">▶️</span>
    </div>

    <p className="text-xs font-black uppercase tracking-[0.28em] text-blue-600">
      Ders izleme alanı
    </p>

    <h3 className="mt-3 max-w-xl text-2xl font-black tracking-tight text-slate-900">
      Ders içeriklerini izlemeye hazır mısın?
    </h3>

    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
      Ders listesinden bir ders seçerek videoyu burada izleyebilir, notlarını alabilir
      ve TELC hazırlık sürecinde ilerlemeye devam edebilirsin.
    </p>

    <div className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-purple-100 bg-white/80 px-5 py-3 text-sm font-bold text-purple-700 shadow-sm">
      <span>💡</span>
      <span>Düzenli çalış, istikrarlı ilerle, hedeflerine ulaş!</span>
    </div>
  </div>
</div>
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
  <p className="text-xs font-black uppercase tracking-widest text-blue-700">
    Ders alanı hazırlanıyor
  </p>

  <h3 className="mt-2 text-xl font-black text-slate-900">
    Bu seviyedeki içerikler yakında burada görünecek
  </h3>

  <p className="mt-3 text-sm leading-7 text-slate-600">
    Ders kayıtları ve materyaller öğretmeniniz tarafından sisteme eklendikçe
    bu alanda otomatik olarak yayınlanır.
  </p>
</div>
            )}
          </div>

          <aside
  id="lesson-list"
  className="rounded-3xl bg-white p-6 text-slate-900 shadow-lg"
>
  <h2 className="mb-4 text-xl font-bold text-slate-900">
    {selectedLevel} Ders Kayıtları
  </h2>
  <div className="mb-6 flex flex-wrap gap-2">
  {(["A1", "A2", "B1"] as const).map((levelItem) => {
    const hasAccess = activeAccessLevels.includes(levelItem);

    return (
      <button
        key={levelItem}
        onClick={() => {
  const hasAccess = activeAccessLevels.includes(levelItem);

  if (!hasAccess) {
  setSelectedLevel(levelItem);
  setSelectedLesson(null);
  setShowUpsell(false);
  return;
}

  setSelectedLevel(levelItem);
  setSelectedLesson(null);
}}
        className={`rounded-full px-4 py-2 text-sm font-bold transition ${
          hasAccess
            ? selectedLevel === levelItem
              ? "bg-emerald-600 text-white shadow-lg"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            : "cursor-not-allowed bg-slate-100 text-slate-400"
        }`}
      >
        {hasAccess ? "✓" : "🔒"} {levelItem}
      </button>
    );
  })}
</div>
{!activeAccessLevels.includes(selectedLevel) && (
  <div className="mb-6 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-sm">
    <div className="flex items-start gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-xl text-white shadow-md">
        🔒
      </div>

      <div>
        <p className="text-xs font-black uppercase tracking-widest text-amber-700">
          Premium seviye kilitli
        </p>

        <h3 className="mt-1 text-lg font-black text-slate-900">
          {selectedLevel} ders kayıtları seni bekliyor
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Bu seviyedeki canlı ders kayıtları ve offline premium arşiv şu anda
          hesabında açık değil. Paketi yükselterek ya da {selectedLevel} canlı
          kursuna katılarak bu alandaki derslere erişebilirsin.
        </p>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
  type="button"
  onClick={() => {
    setPackagePicker({ mode: "digital", level: selectedLevel });

  }}
  className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-black text-white hover:bg-slate-800"
>
  🚀 Paketi Yükselt
</button>

          <button
  type="button"
  onClick={() => setPackagePicker({ mode: "live", level: selectedLevel })}
  className="rounded-xl border border-amber-300 bg-white px-4 py-3 text-sm font-black text-amber-700 hover:bg-amber-50"
>
  🎓 {selectedLevel} Canlı Kursunu İncele
</button>
        </div>
      </div>
    </div>
  </div>
)}

  {selectedLevelClasses.length === 0 && (
    <p className="mb-4 text-sm text-slate-400">
      Bu seviye için henüz sınıf oluşturulmamış.
    </p>
  )}

  {isFutureLiveCourseLevel && (
  <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
    <p className="text-xs font-black uppercase tracking-widest text-blue-700">
      Kurs sürecinde açılacak
    </p>

    <h3 className="mt-2 text-lg font-black text-slate-900">
      {selectedLevel} ders kayıtları daha sonra yayınlanacak
    </h3>

    <p className="mt-2 text-sm leading-6 text-slate-600">
      Bu seviyedeki ders kayıtları kurs sürecinde burada yayınlanacaktır.
    </p>
  </div>
)}
  {activeAccessLevels.includes(selectedLevel) && !isFutureLiveCourseLevel && (
  <div className="grid gap-4">

    {(["starter", "practice", "master"] as PackageType[])
  .filter((packageGroup) => {
  const currentValue = getPackageValue(effectivePackageType);

  // Canlı kurs öğrencisi:
  // Başlangıç açık, Gelişim kilitli teaser olarak görünsün.
  // Zirve şimdilik görünmesin.
  if (hasAnyLiveCourseOrder) {
    return packageGroup === "starter" || packageGroup === "practice";
  }

  // Dijital Başlangıç:
  // Başlangıç açık, Gelişim kilitli teaser olarak görünsün.
  if (currentValue <= 1) {
    return packageGroup === "starter" || packageGroup === "practice";
  }

  // Dijital Gelişim:
  // Başlangıç + Gelişim açık, Zirve kilitli teaser olarak görünsün.
  if (currentValue === 2) {
    return (
      packageGroup === "starter" ||
      packageGroup === "practice" ||
      packageGroup === "master"
    );
  }

  return true;
})
  .map((packageGroup) => {
    
    const groupLessons = selectedLevelLessons.filter((lesson) => {
  const isDigitalPackage = lesson.contentType === "digitalPackage";
  const isLiveClassLesson = lesson.contentType === "liveClass";

  const hasClassAccess = lesson.classId
    ? lessonClassIds.includes(lesson.classId)
    : false;

  if (packageGroup === "starter") {
  const lessonNumber = Number(
    String(lesson.title)
      .trim()
      .match(/^(\d+)/)?.[1] || 999
  );

  const isStarterLesson =
    (lesson.packageType || "starter") === "starter";

  if (!isStarterLesson) return false;

  // Canlı kurs öğrencisi:
  // 1) Ortak dijital başlangıç havuzundaki tüm resmi dersleri görür.
  // 2) Varsa kendi canlı sınıfına yüklenen başlangıç kayıtlarını da görür.
  // 3) Başka bir öğretmenin sınıfına taşınsa bile varsayılan satış
  //    sınıfındaki asıl başlangıç derslerini görmeye devam eder.
  if (hasAnyLiveCourseOrder) {
    if (isDigitalPackage) return true;

    if (isLiveClassLesson && hasClassAccess) return true;

    if (isDefaultLiveStarterLesson(lesson)) return true;

    return false;
  }

  // Dijital Başlangıç öğrencisi:
  // Sadece ilk 18 resmi başlangıç dersini görür.
  if (effectivePackageType === "starter") {
    return isDigitalPackage && lessonNumber <= 18;
  }

  // Dijital Gelişim / Zirve öğrencisi:
  // Başlangıç havuzundaki tüm resmi dersleri görür.
  return isDigitalPackage;
}
if (packageGroup === "practice") {
  if (hasAnyLiveCourseOrder) {
    return (
      isLiveClassLesson &&
      hasClassAccess &&
      (lesson.packageType || "starter") === "practice"
    );
  }

  return (
    isDigitalPackage &&
    (lesson.packageType || "starter") === "practice"
  );
}

  if (packageGroup === "master") {
    return (
      isDigitalPackage &&
      (lesson.packageType || "starter") === "master"
    );
  }

  return false;
});

    if (groupLessons.length === 0) return null;

const sortedGroupLessons = [...groupLessons].sort((a, b) => {
  const aNum = Number(String(a.title).trim().match(/^\s*(?:ders\s*)?(\d+)/i)?.[1] || 999);
  const bNum = Number(String(b.title).trim().match(/^\s*(?:ders\s*)?(\d+)/i)?.[1] || 999);

  return aNum - bNum;
});

const packageIsOpen =
  hasAnyLiveCourseOrder && packageGroup === "starter"
    ? true
    : canAccessLessonPackage(effectivePackageType, packageGroup);

    return (
      <div
        key={packageGroup}
        className="flex h-[420px] flex-col rounded-3xl border border-slate-200 bg-slate-50 p-4"
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-black text-slate-900">
              {getPackageLabel(packageGroup)} İçerikleri
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              {groupLessons.length} ders içerir
            </p>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              packageIsOpen
                ? "bg-emerald-100 text-emerald-700"
                : "bg-indigo-50 text-indigo-700"
            }`}
          >
            {packageIsOpen ? "Açık" : "Premium"}
          </span>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto pr-2">
          {sortedGroupLessons.map((lesson, index) => {
            const hasPackageAccess =
  hasAnyLiveCourseOrder && packageGroup === "starter"
    ? true
    : canAccessLessonPackage(
        effectivePackageType,
        lesson.packageType || "starter"
      );

const isOpen =
  !!effectivePackageType && hasPackageAccess && !accessExpired;

            return (
              <button
                key={`${lesson.title}-${index}`}
                type="button"
                onClick={() => {
                  if (!isOpen) {
                    setUpsellPackage(packageGroup);
                    setShowUpsell(true);
                    return;
                  }

                  handleLessonClick(lesson);
                }}
                className={`relative w-full overflow-hidden rounded-2xl border p-4 text-left transition ${
                  isOpen
                    ? "border-emerald-200 bg-white hover:bg-emerald-50"
                    : "border-slate-200 bg-white hover:border-yellow-300 hover:bg-yellow-50"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    {lesson.title}
                  </h3>

                  <span
                    className={`rounded-full px-2 py-1 text-xs font-bold ${
                      isOpen
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {isOpen ? (
  "Açık"
) : (
  <span className="flex items-center gap-1">
    <Lock className="h-3.5 w-3.5" />
    Kilitli
  </span>
)}
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  {getClassName(lesson.classId)}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Paket: {getPackageLabel(lesson.packageType)}
                </p>
              </button>
            );
          })}
        </div>

        {activeAccessLevels.includes(selectedLevel) && !packageIsOpen && (
          <button
            type="button"
            onClick={() => {
              setUpsellPackage(packageGroup);
              setShowUpsell(true);
            }}
            className="mt-3 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-400 px-4 py-3 text-sm font-black text-slate-950 shadow hover:from-yellow-300 hover:to-orange-300"
          >
            {getPackageLabel(packageGroup)} avantajlarını aç
          </button>
        )}
      </div>
    );
  })}

{selectedLevelLessons.length === 0 && (
  <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-400">
    Bu seviye için henüz ders eklenmemiş.
  </p>
)}
</div>
)}
</aside>
</section>

{activeDashboardTab === "home" && a1Status?.plan && (
  <A1CourseCard status={a1Status} username={String(currentUser?.username || "").trim().toLowerCase()} />
)}

{activeDashboardTab === "home" && (
  <>
    <style>{`
      @keyframes welcome-fox-wave {
        0% { transform: rotate(0deg) translateY(0); }
        15% { transform: rotate(-8deg) translateY(-6px); }
        30% { transform: rotate(7deg) translateY(-3px); }
        45% { transform: rotate(-6deg) translateY(-5px); }
        60% { transform: rotate(4deg) translateY(-1px); }
        100% { transform: rotate(0deg) translateY(0); }
      }
      .welcome-fox { animation: welcome-fox-wave 1.4s ease-in-out 0.2s 1 both; transform-origin: 50% 90%; }
      @media (prefers-reduced-motion: reduce) { .welcome-fox { animation: none; } }
    `}</style>
    <section className="mb-5 max-w-full overflow-hidden rounded-3xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 p-4 text-white shadow-xl sm:p-6">
  <div className="grid min-w-0 gap-5 lg:grid-cols-[1fr_340px] lg:items-start">

    {/* SOL: maskot karşılaması */}
    <div className="min-w-0">
      <div className="flex items-end gap-3 sm:gap-4">
        <img
          src={MASKOT.foxImage}
          alt={MASKOT.foxAlt}
          draggable={false}
          className={`welcome-fox h-24 w-auto shrink-0 select-none drop-shadow-lg transition-opacity sm:h-32 ${showFinoTour ? "opacity-0" : ""}`}
        />
        <div className="relative mb-4 min-w-0 flex-1 rounded-3xl bg-white p-4 text-slate-800 shadow-lg">
          <span aria-hidden className="absolute -left-2 bottom-5 h-4 w-4 rotate-45 bg-white" />
          <div className="flex items-start gap-2">
            <p className="flex-1 text-[15px] font-bold leading-snug sm:text-lg" aria-live="polite">
              {welcomeMessage}
            </p>
            {MASKOT.greetingAudio && (
              <button
                type="button"
                onClick={playWelcomeAudio}
                aria-label="Selamı dinle"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-base text-blue-700 hover:bg-blue-100"
              >
                🔈
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={scrollToDailyTasks}
            className="mt-3 inline-flex min-h-11 items-center rounded-2xl bg-blue-600 px-4 py-2.5 text-sm font-black text-white hover:bg-blue-700 active:scale-95"
          >
            Görevlerime git ↓
          </button>
          <button
            type="button"
            onClick={() => setShowFinoTour(true)}
            className="ml-2 mt-3 inline-flex min-h-11 items-center rounded-2xl border-2 border-orange-200 bg-orange-50 px-4 py-2 text-sm font-black text-orange-700 hover:bg-orange-100 active:scale-95"
          >
            Paneli tanı 🔊
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-black">
        <span className="rounded-full bg-white/20 px-3 py-1.5 backdrop-blur" title="Günlük seri">
          🔥 {streak} gün seri
        </span>
        <span className="rounded-full bg-white/20 px-3 py-1.5 backdrop-blur">{packageStudentLabel}</span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 ${
            effectivePackageType === "master"
              ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
              : effectivePackageType === "practice"
              ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white"
              : "bg-white text-slate-900"
          }`}
        >
          {effectivePackageType === "master" ? (
            <>
              <Crown className="h-3.5 w-3.5" /> Zirve Paket
            </>
          ) : effectivePackageType === "practice" ? (
            <>
              <Rocket className="h-3.5 w-3.5" /> Gelişim Paket
            </>
          ) : (
            <>
              <Target className="h-3.5 w-3.5" /> Başlangıç Paket
            </>
          )}
        </span>
      </div>
    </div>

    {/* SAĞ */}
<div className="self-start rounded-3xl bg-white/20 p-5 backdrop-blur">
      <p className="text-sm opacity-80">⏱ Kalan Süre</p>

      <p className="mt-2 text-3xl font-extrabold">
        {accessExpired ? "Süre doldu" : activeAccessEndDate ? `${remainingDays} gün` : "…"}
      </p>

      <div className="mt-4 h-2 rounded-full bg-white/20">
        <div
          className="h-2 rounded-full bg-white transition-all duration-700"
          style={{ width: `${dailyProgressPercent}%` }}
        />
      </div>

      <p className="mt-2 text-xs opacity-80">
        Günlük ilerleme: %{dailyProgressPercent}
      </p>
      {(() => {
        const homeLevel: Level = progressLevel || selectedLevel;
        const homeProgress = computeLevelProgress(homeLevel);
        return (
          <>
            <div className="mt-4 h-2 rounded-full bg-white/20">
              <div
                className="h-2 rounded-full bg-emerald-300 transition-all duration-700"
                style={{ width: `${homeProgress.statsReady ? homeProgress.overallPercent : 0}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => setActiveDashboardTab("progress")}
              className="mt-2 text-left text-xs opacity-90 hover:underline"
            >
              {homeLevel} genel ilerleme: {homeProgress.statsReady ? `%${homeProgress.overallPercent}` : "…"}
            </button>
          </>
        );
      })()}
      <div className="mt-4 flex flex-wrap gap-2">
  {(["A1", "A2", "B1"] as const).map((levelItem) => {
    const hasLevelAccess = activeAccessLevels.includes(levelItem);

    return (
      <button
        key={levelItem}
        type="button"
        disabled={!hasLevelAccess}
        onClick={() => {
          setSelectedLevel(levelItem);
          setSelectedLesson(null);
        }}
        className={`rounded-full px-4 py-2 text-xs font-black transition ${
          selectedLevel === levelItem
            ? "bg-white text-blue-700 shadow-lg"
            : hasLevelAccess
            ? "bg-white/20 text-white hover:bg-white/30"
            : "cursor-not-allowed bg-white/10 text-white/50"
        }`}
      >
        {hasLevelAccess ? "✓" : "🔒"} {levelItem}
      </button>
    );
  })}
</div>

      <button
        type="button"
        onClick={() => setActiveDashboardTab("lessons")}
        className="mt-5 w-full rounded-2xl bg-white px-4 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100"
      >
        ▶ Derse Devam Et
      </button>
    </div>

  </div>
</section>
    <section id="bugunku-gorevler" className="mb-5 scroll-mt-4 rounded-3xl border border-blue-100 bg-white p-5 shadow-sm">
  <div className="flex items-center justify-between gap-3">
    <div>
      <p className="text-xs font-black uppercase tracking-widest text-blue-700">
        Almanca Okulum
      </p>
      <h2 className="mt-1 text-xl font-black text-slate-900">
        {visibleDoneCount === 0
          ? "Bugün seni bekleyen görevler var 👇"
          : visibleDoneCount === visibleDailyTasks.length
          ? "Bugün tüm görevleri tamamladın 🎉"
          : `${visibleDoneCount}/${visibleDailyTasks.length} görev tamamlandı`}
      </h2>
    </div>
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white font-black text-sm">
      {visibleDoneCount === visibleDailyTasks.length ? "🏆" : `${visibleDoneCount}/${visibleDailyTasks.length}`}
    </div>
  </div>

  <div className="mt-4 grid gap-2 md:grid-cols-3">
    {[
      {
        icon: "✍️",
        title: "Cümle Çalışması",
        desc: "Cümle kur, sesli söyle",
        color: "bg-blue-50 border-blue-200",
        iconBg: "bg-blue-100",
        action: () => {
          setCumleLevel(selectedLevel);
          setActiveDashboardTab("cumle");
        },
        badge: completedTasks.cumle ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700",
        badgeText: completedTasks.cumle ? "✓ Yapıldı" : "Başla",
      },
      {
        icon: "🏆",
        title: "Ustalık Testi Çöz",
        desc: completedMasteryThemes.length > 0
          ? `${completedMasteryThemes.length}/${selectedMasteryLevel === "A2" ? a2MasteryThemes.length : masteryThemes.length} tema bitti`
          : "Henüz başlanmadı",
        color: "bg-yellow-50 border-yellow-200",
        iconBg: "bg-yellow-100",
        action: () => setActiveDashboardTab("vocabulary"),
        badge: completedMasteryThemes.length > 0 ? "bg-yellow-100 text-yellow-700" : "bg-slate-100 text-slate-500",
        badgeText: completedMasteryThemes.length > 0 ? `${completedMasteryThemes.length} tema` : "Başla",
      },
      {
        icon: "🎮",
        title: "Kelime Arenası",
        desc: "Kelime bilgini test et",
        color: "bg-purple-50 border-purple-200",
        iconBg: "bg-purple-100",
        action: () => setActiveDashboardTab("wordgame"),
        badge: "bg-purple-100 text-purple-700",
        badgeText: "Oyna",
      },
      ...(SPEAKING_CLUB_VISIBLE && hasAnyLiveCourseOrder
        ? [
            {
              icon: "🎙️",
              title: "Konuşma Kulübü",
              desc: speakingProgress
                ? `Tema ${getSpeakingStepLabel(speakingProgress.level || "A1", speakingProgress.current_tema)} — Görev ${speakingProgress.current_gorev}`
                : speakingMasteryCompletedCount >= 3 ? "Başlat" : `${speakingMasteryCompletedCount}/3 tema gerek`,
              color: "bg-emerald-50 border-emerald-200",
              iconBg: "bg-emerald-100",
              action: () => setActiveDashboardTab("speaking"),
              badge: speakingProgress ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500",
              badgeText: speakingProgress ? "Aktif" : "Kilitli",
            },
          ]
        : []),
    ].map((item) => (
      <button
        key={item.title}
        type="button"
        onClick={item.action}
        className={`rounded-2xl border p-3 text-left transition hover:scale-[1.02] hover:shadow-md ${item.color}`}
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg ${item.iconBg}`}>
            {item.icon}
          </div>
          <span className={`rounded-full px-2 py-0.5 text-xs font-black ${item.badge}`}>
            {item.badgeText}
          </span>
        </div>
        <p className="text-xs font-black text-slate-800">{item.title}</p>
        <p className="mt-0.5 text-xs text-slate-500">{item.desc}</p>
      </button>
    ))}
  </div>
</section>
<section className="mb-5 overflow-hidden rounded-3xl bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 p-4 text-white shadow-lg sm:p-5">
  <div className="flex items-center gap-3 sm:gap-4">
    <img src={MASKOT.foxImage} alt="" className="h-16 w-16 shrink-0 drop-shadow sm:h-20 sm:w-20" />
    <div className="min-w-0 flex-1">
      <p className="text-[11px] font-black uppercase tracking-widest text-white/80"><img src={MASKOT.headImage} alt="" aria-hidden className="mr-1 inline-block h-4 w-4 max-w-none align-[-3px]" />Fino ile Öğren · {finoInfo.unit.level}</p>
      <p className="text-lg font-black leading-tight sm:text-xl">
        {finoInfo.next
          ? finoInfo.doneCount === 0
            ? "Benimle adım adım Almanca öğren!"
            : `Sıradaki durağın: ${finoInfo.title}`
          : finoInfo.reason === "level"
          ? `${finoInfo.unit.level} paketini seçince birlikte başlarız! 🎁`
          : finoInfo.blocked
          ? "Devamı Gelişim paketinde 💎"
          : `${finoInfo.unit.level} yolunu tamamladın! 🏆`}
      </p>
      <div className="mt-2 flex items-center gap-2">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/30">
          <div className="h-full rounded-full bg-white" style={{ width: `${(finoInfo.doneCount / finoInfo.total) * 100}%` }} />
        </div>
        <span className="text-xs font-black">
          {finoInfo.doneCount}/{finoInfo.total} durak
        </span>
      </div>
    </div>
  </div>
  <div className="mt-3 flex flex-wrap gap-2">
    <button
      type="button"
      onClick={() => setActiveDashboardTab("fino")}
      className="inline-flex min-h-11 items-center rounded-2xl bg-white px-4 py-2.5 text-sm font-black text-orange-600 shadow-sm hover:bg-orange-50 active:scale-95"
    >
      {finoInfo.next ? (finoInfo.doneCount === 0 ? "▶ Başla" : "▶ Devam et") : "Yolu gör"}
    </button>
    <button
      type="button"
      onClick={() => setActiveDashboardTab("lessons")}
      className="inline-flex min-h-11 items-center rounded-2xl bg-white/20 px-4 py-2.5 text-sm font-black text-white hover:bg-white/30"
    >
      🎬 Video derslerle öğren
    </button>
  </div>
</section>
    <section className="mb-8 grid min-w-0 gap-6 lg:grid-cols-3">
      <div className="rounded-3xl bg-white p-5 text-slate-900 shadow-lg transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl">
        <p className="text-sm font-semibold text-blue-600">Bugünkü Önerilen Ders</p>

        <h2 className="mt-2 text-xl font-bold">
          {todayLesson?.title ||
  (activeLiveOrder
    ? "Canlı ders kayıtların burada görünecek"
    : "Bugün için ders hazırlanıyor")}
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {todayLesson
  ? getClassName(todayLesson.classId)
  : activeLiveOrder
  ? "Canlı dersler işlendikçe kayıtlarınız bu alana eklenecektir."
  : "Ders listen hazırlanıyor."}
        </p>

        <button
          type="button"
          disabled={!todayLesson}
          onClick={() => {
            if (!todayLesson) return;
setSelectedLesson(todayLesson);
setShowUpsell(false);
setActiveDashboardTab("lessons");

localStorage.setItem("last_selected_lesson", JSON.stringify(todayLesson));
          }}
          className="mt-5 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-500 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all hover:from-blue-700 hover:to-indigo-600 hover:shadow-xl disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          ▶ Devam Et
        </button>
      </div>

      
      <div className="rounded-3xl bg-white p-5 text-slate-900 shadow-lg transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-semibold text-emerald-600">
            {isDigitalStarterStudent ? "🔒 Günlük Koçluk Görevleri" : "Günlük Görevler"}
          </p>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {isDigitalStarterStudent ? "Premium" : `${visibleDoneCount}/${visibleDailyTasks.length}`}
          </span>
        </div>

        {isDigitalStarterStudent ? (
  <div className="space-y-3">
    {[
  "Ders videolarının tamamına erişim",
  "PDF ve çalışma materyallerinin tamamına erişim",
  "TELC ve Goethe ile uyumlu orijinal sınavlar",
  "İlerleme takibi ve görev sistemi",
].map((item) => (
      <div
        key={item}
        className="flex items-center rounded-2xl bg-slate-50 p-3"
      >
        <span className="text-sm font-medium text-slate-600">
          {item}
        </span>
      </div>
    ))}

    <button
      type="button"
      onClick={() => setPackagePicker({ mode: "digital", level: selectedLevel })}
      className="mt-2 w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-black text-white hover:bg-slate-800"
    >
      🚀 Gelişim Paketini İncele
    </button>
  </div>
) : (
  <div className="space-y-3">
    {visibleDailyTasks.map((task) => (
      <div
        key={task.key}
        className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 transition hover:bg-slate-100"
      >
        <span className="text-sm font-medium text-slate-700">
          {task.title}
        </span>

        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
            completedTasks[task.key]
              ? "bg-emerald-500 text-white"
              : "bg-slate-200 text-slate-400"
          }`}
        >
          {completedTasks[task.key] ? "✓" : "○"}
        </span>
      </div>
    ))}
  </div>
)}
      </div>

      <div className="rounded-3xl bg-gradient-to-br from-purple-50 to-blue-50 p-5 text-slate-900 shadow-lg transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl">
        {isDigitalStarterStudent ? (
  <>
    <div className="mb-4 flex items-center justify-between">
      <p className="text-sm font-semibold text-purple-600">
        🔒 Öğretmenle Canlı Hazırlan
      </p>
      <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700">
        Canlı Ders
      </span>
    </div>

    <div className="space-y-3">
      {[
        "Canlı Zoom dersleri",
        "Öğretmen geri bildirimi",
        "Cümle Çalışması ile konuşma pratiği",
        "Ödev takibi ve sınav hazırlığı",
      ].map((item) => (
        <div
          key={item}
          className="flex items-center rounded-2xl bg-white/80 p-3"
        >
          <span className="text-sm font-medium text-slate-600">
            {item}
          </span>
        </div>
      ))}
    </div>

    {!hasAnyLiveCourseOrder && (
    <button
      type="button"
      onClick={() => setPackagePicker({ mode: "live", level: selectedLevel })}
      className="mt-5 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 text-sm font-black text-white hover:from-purple-700 hover:to-blue-700"
    >
      🎓 {selectedLevel} Canlı Programını Keşfet
    </button>
    )}
  </>
) : (
  <>
    
    <p className="text-sm font-semibold text-purple-600">
      Öğretmene Soru Sor
    </p>

    <h2 className="mt-2 text-xl font-bold">
      Aklında takılan bir konu mu var?
    </h2>

    

    <p className="mt-3 text-sm leading-6 text-slate-600">
      Gramer soruların, kelime merakların veya sınava dair aklındaki her şeyi öğretmenine iletebilirsin.
    </p>

    <button
      type="button"
      onClick={() => {
        const message = `Merhaba, bir sorum var. Kullanıcı: ${
          JSON.parse(localStorage.getItem("mock_logged_user") || "{}")?.username ||
          "Öğrenci"
        }`;
        window.open(
          `https://wa.me/${teacherWhatsapp}?text=${encodeURIComponent(message)}`,
          "_blank"
        );
      }}
      className="mt-5 w-full rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-3 text-sm font-bold text-white hover:from-purple-600 hover:to-blue-600"
    >
      💬 Öğretmene Sor
    </button>
  </>
)}
      </div>
    </section>

    <a
      href="/yorumlar"
      data-role="write-review"
      className="mb-6 flex items-center justify-between gap-3 rounded-3xl border border-amber-200 bg-amber-50 p-5 text-slate-900 hover:bg-amber-100"
    >
      <span>
        <b className="block">Almanca Okulum&apos;u nasıl buluyorsun?</b>
        <span className="text-sm text-slate-600">Yıldız ver, deneyimini yaz.</span>
      </span>
      <span className="shrink-0 text-sm font-black text-blue-700">⭐ Yorum yaz</span>
    </a>

    {/* Mobil: ana sayfanın en altında çıkış (masaüstünde sol menüde var) */}
    <div className="mb-6 lg:hidden">
      <button
        type="button"
        onClick={handleLogout}
        className="w-full rounded-2xl border border-red-100 bg-white px-4 py-3 text-sm font-bold text-red-600 shadow-sm hover:bg-red-50"
      >
        Çıkış Yap
      </button>
    </div>
  </>
)}
{activeDashboardTab === "document" && (
  <StudentDocumentTab level={selectedLevel} username={String(currentUser?.username || "").trim().toLowerCase()}>
    <StudentDocumentCard
      username={String(currentUser?.username || "").trim().toLowerCase()}
      onUpgrade={() => setPackagePicker({ mode: "choose", level: selectedLevel })}
    />
  </StudentDocumentTab>
)}

{activeDashboardTab === "settings" && (
  <section className="mb-8 grid gap-6 lg:grid-cols-2">
    {/* PROFİL */}
    <div className="rounded-3xl bg-white p-6 shadow-lg">
      <p className="text-sm font-semibold text-slate-500">
        Profil Bilgileri
      </p>

      <h2 className="mt-2 text-2xl font-bold text-slate-900">
        {currentUser.username}
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Level {level} – {levelLabel}
      </p>

      <div className="mt-6 space-y-3">
  <input
    value={profileName}
    onChange={(e) => setProfileName(e.target.value)}
    placeholder="Ad Soyad"
    className="w-full rounded-2xl bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 outline-none ring-1 ring-slate-200 focus:ring-blue-300"
  />

  <input
    value={profileEmail}
    onChange={(e) => setProfileEmail(e.target.value)}
    placeholder="Email"
    className="w-full rounded-2xl bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 outline-none ring-1 ring-slate-200 focus:ring-blue-300"
  />

  <input
    type="password"
    value={profilePassword}
    onChange={(e) => setProfilePassword(e.target.value)}
    placeholder="Yeni şifre boş bırakılırsa değişmez"
    className="w-full rounded-2xl bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 outline-none ring-1 ring-slate-200 focus:ring-blue-300"
  />

  <button
    type="button"
    onClick={handleUpdateProfile}
    className="w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-black text-white shadow-lg hover:bg-blue-700"
  >
    Profil Bilgilerini Güncelle
  </button>

  <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
    Aktif paket: {getPackageLabel(effectivePackageType)}
  </div>
</div>
    </div>

    {/* AKSİYONLAR */}
    <div className="rounded-3xl bg-gradient-to-br from-red-50 to-orange-50 p-6 shadow-lg">
      <p className="text-sm font-semibold text-red-500">
        Hesap İşlemleri
      </p>

      <h2 className="mt-2 text-2xl font-bold text-slate-900">
        Kontrol Paneli
      </h2>

      <div className="mt-6 space-y-3">
        <button
  onClick={handleBackupStudyData}
  className="w-full rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg hover:bg-emerald-700"
>
  Çalışma Verilerimi Yedekle
</button>

<label className="flex w-full cursor-pointer items-center justify-center rounded-2xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg hover:bg-blue-700">
  Yedekten Geri Yükle

  <input
    type="file"
    accept=".json"
    onChange={handleRestoreStudyData}
    className="hidden"
  />
</label>

        <button
          onClick={handleLogout}
          className="w-full rounded-2xl bg-red-500 px-4 py-3 text-sm font-bold text-white shadow-lg hover:bg-red-600"
        >
          Çıkış Yap
        </button>

        <button
  onClick={() => setShowResetConfirm(true)}
  className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:bg-black hover:shadow-xl active:scale-[0.98]"
>
  Çalışma Verilerimi Sıfırla
</button>
      </div>
    </div>
    {showResetConfirm && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
    <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
        <span className="text-3xl">⚠️</span>
      </div>

      <h2 className="mt-4 text-center text-2xl font-black text-slate-900">
        Çalışma Verileri Silinsin mi?
      </h2>

      <p className="mt-3 text-center text-sm leading-6 text-slate-500">
        Günlük görevleriniz, ders ilerlemeniz ve çalışma kayıtlarınız sıfırlanacaktır.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          onClick={() => setShowResetConfirm(false)}
          className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
        >
          Vazgeç
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("last_selected_lesson");
            localStorage.removeItem(`opened_lesson_count_${currentUsername}`);
            localStorage.removeItem(`last_seen_level_${currentUsername}`);
            localStorage.removeItem(taskStorageKey);
            localStorage.removeItem("user_streak");
            localStorage.removeItem("last_active_date");
            localStorage.removeItem(`lesson_progress_${currentUsername}`);
            localStorage.removeItem(`today_lesson_${currentUsername}_${todayKey}`);

            Object.keys(localStorage).forEach((key) => {
              if (
                key.startsWith(`opened_pdf_${currentUsername}_`) ||
                key.startsWith(`opened_lesson_${currentUsername}_`)
              ) {
                localStorage.removeItem(key);
              }
            });

            setLastLesson(null);
            setSelectedLesson(null);

            setCompletedTasks({
              watch: false,
              cumle: false,
              lesson: false,
              pdf: false,
              speaking: false,
            });

            setStreak(0);
            setLastActiveDate(null);

            setShowResetConfirm(false);
          }}
          className="rounded-2xl bg-red-500 px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-red-600 hover:shadow-xl active:scale-[0.98]"
        >
          Evet, Sıfırla
        </button>
      </div>
    </div>
  </div>
)}
  </section>
)}
{SPEAKING_CLUB_VISIBLE && activeDashboardTab === "speaking" && (
  <section className="mb-8" style={speakingTheme.vars as React.CSSProperties}>
  {bildirimUyariModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm">
    <div className="w-full max-w-sm rounded-[2rem] bg-white p-8 shadow-2xl text-center">
      <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 text-4xl">
        ⏳
      </div>
      <h2 className="text-xl font-black text-slate-900">Partnerini Bekliyorsun</h2>
      <p className="mt-3 text-sm leading-7 text-slate-500">
        Bu görev için bildirimi zaten gönderdin.<br />
        Partnerinin de bildirim atması bekleniyor.<br />
        İkisi de atınca görev otomatik onaylanacak.
      </p>
      <div className="mt-4 rounded-2xl bg-slate-50 px-5 py-3 text-sm font-bold text-slate-600">
        💡 Partnerini WhatsApp'tan haberdar et
      </div>
      <button
        type="button"
        onClick={() => setBildirimUyariModal(false)}
        className="mt-6 w-full rounded-2xl bg-gradient-to-r from-emerald-600 to-blue-600 px-4 py-4 text-sm font-black text-white hover:opacity-90"
      >
        Anladım
      </button>
    </div>
  </div>
)}
{speakingTeşvikMesaj && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm">
    <div className="w-full max-w-sm rounded-[2rem] bg-white p-8 shadow-2xl text-center">
      <div className={`mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${speakingTeşvikMesaj.renk} text-4xl`}>
        {speakingTeşvikMesaj.icon}
      </div>
      <h2 className="text-xl font-black text-slate-900">{speakingTeşvikMesaj.baslik}</h2>
      <p className="mt-3 text-sm leading-7 text-slate-500">{speakingTeşvikMesaj.mesaj}</p>
      <button
        type="button"
        onClick={() => setSpeakingTeşvikMesaj(null)}
        className={`mt-6 w-full rounded-2xl bg-gradient-to-r ${speakingTeşvikMesaj.renk} px-4 py-4 text-sm font-black text-white hover:opacity-90`}
      >
        Harika! 💪
      </button>
    </div>
  </div>
)}
    {/* Konuşma Kulübü seviye sekmeleri */}
    <div className="mb-4 flex flex-wrap gap-2">
      {SPEAKING_LEVEL_ORDER.map((lvl) => {
        const active = speakingViewLevel === lvl;
        const hasAccess = speakingEntitledLevels.includes(lvl);
        const hasContent = SPEAKING_CLUB_CONTENT_LEVELS.includes(lvl);
        const done = isSpeakingLevelCompleted(lvl);
        return (
          <button
            key={lvl}
            type="button"
            onClick={() => setSpeakingViewLevel(lvl)}
            className={`flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-black transition ${
              active
                ? "bg-emerald-600 text-white shadow"
                : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300"
            }`}
          >
            <span>{lvl}</span>
            {!hasContent ? (
              <span className={`rounded-full px-2 py-0.5 text-[10px] ${active ? "bg-white/20" : "bg-slate-100 text-slate-500"}`}>Yakında</span>
            ) : done ? (
              <span aria-label="Tamamlandı">✅</span>
            ) : !hasAccess ? (
              <span aria-label="Kilitli">🔒</span>
            ) : null}
          </button>
        );
      })}
    </div>

    {/* Konuşma Kulübü seviye erişim kilidi */}
    {speakingAccessStatus !== "open" ? (
      <SpeakingClubAccessCard
        status={speakingAccessStatus}
        level={speakingViewLevel}
        blockingLevel={speakingBlockingLevel}
        onSelectPackage={handleSpeakingPackageSelect}
        onGoToLevel={(lvl) => setSpeakingViewLevel(lvl)}
      />
    ) : (
      <div className="rounded-[2rem] bg-gradient-to-br from-emerald-50 via-teal-50 to-white">

        {/* BAŞLIK — seviyeye özel bant */}
        <div
          className="relative mb-5 overflow-hidden rounded-t-[2rem] px-6 pb-7 pt-7 text-white sm:px-8"
          style={{ background: speakingTheme.hero }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full blur-3xl"
            style={{ background: speakingTheme.glow }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full blur-3xl"
            style={{ background: speakingTheme.glow, opacity: 0.6 }}
          />
          <div className="relative flex items-center gap-4">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border bg-white/10 text-2xl font-black tracking-tight backdrop-blur-sm"
              style={{ borderColor: speakingTheme.accent, color: speakingTheme.accent }}
            >
              {speakingLevel}
            </div>
            <div className="min-w-0">
              <p
                className="text-[11px] font-black uppercase tracking-[0.2em]"
                style={{ color: speakingTheme.accent }}
              >
                {speakingLevel} Konuşma Kulübü · {speakingTheme.label}
              </p>
              <h2 className="mt-1 text-2xl font-black leading-tight sm:text-3xl">{speakingTheme.title}</h2>
            </div>
          </div>
          <div className="relative mt-5 flex flex-wrap gap-2 text-xs font-black">
            {[
              speakingIsSplit
                ? `${stepThemeNo(speakingStepTotal)} tema · ${speakingStepTotal} adım`
                : `${speakingStepTotal} tema`,
              `${speakingSentenceTotal} cümle kalıbı`,
              "Kişisel konuşma partneri",
              "Final sınavı ve rozet",
            ].map((chip) => (
              <span key={chip} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-white/90 backdrop-blur-sm">
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* ŞİMDİ NE YAPMALISIN — öğrencinin o anki tek net adımı */}
        {(() => {
          const p = speakingProgress;
          const bugun = new Date().toISOString().slice(0, 10);
          const T = SPEAKING_TASKS_PER_STEP;
          type Adim = {
            ikon: string;
            baslik: string;
            aciklama: string;
            buton?: { etiket: string; onClick: () => void };
            ikinciButon?: { etiket: string; href?: string; onClick?: () => void };
            ton?: "aksiyon" | "bekle" | "tamam";
          };
          let adim: Adim;
          const whatsappLinki = partnerTelefon
            ? "https://wa.me/" + partnerTelefon + "?text=" + encodeURIComponent(
                "Merhaba! Ben " + (currentUser?.name || currentUser?.username) + ". " + speakingLevel +
                  " Konuşma Kulübü'nde Tema " + stepLabel(p?.current_tema || 1) + ", Görev " + (p?.current_gorev || 1) +
                  " için bugün ne zaman konuşalım? 😊"
              )
            : undefined;

          if (speakingProgressLoading) return null;
          if (!p) {
            if (speakingNeedsMastery && speakingMasteryCompletedCount < 3) {
              adim = {
                ikon: "📚",
                baslik: `Önce Ustalık Testi'nde ${3 - speakingMasteryCompletedCount} tema daha bitir`,
                aciklama: `${speakingLevel} Ustalık Testi'nin ilk 3 temasını bitirince Konuşma Kulübü Tema 1 açılır. Şu an ${speakingMasteryCompletedCount}/3.`,
                buton: {
                  etiket: "Ustalık Testine Git",
                  onClick: () => {
                    setSelectedMasteryLevel(speakingLevel);
                    setActiveDashboardTab("vocabulary");
                  },
                },
              };
            } else {
              adim = {
                ikon: "🚀",
                baslik: "Konuşma Kulübünü başlat",
                aciklama: "Tek tıkla başlat, sonra partner talep et. Uygun bir öğrenci varsa sistem seni hemen eşleştirir.",
                buton: {
                  etiket: "Başlat ve Partner Talep Et",
                  onClick: async () => {
                    await startSpeakingClub();
                    setSpeakingTab("partner" as any);
                  },
                },
              };
            }
          } else if (isSpeakingProgressFinished(p)) {
            const sinavGecildi = p.current_tema > speakingStepTotal;
            adim = sinavGecildi
              ? {
                  ikon: "🏆",
                  baslik: `${speakingLevel} Konuşma Kulübünü bitirdin!`,
                  aciklama: "Tebrikler! Final sınavını da geçtin. Bir sonraki seviyeye geçebilirsin.",
                  ton: "tamam",
                  buton:
                    SPEAKING_LEVEL_ORDER.indexOf(speakingLevel) < SPEAKING_LEVEL_ORDER.length - 1
                      ? {
                          etiket: `${SPEAKING_LEVEL_ORDER[SPEAKING_LEVEL_ORDER.indexOf(speakingLevel) + 1]} Konuşma Kulübüne Geç`,
                          onClick: () =>
                            setSpeakingViewLevel(SPEAKING_LEVEL_ORDER[SPEAKING_LEVEL_ORDER.indexOf(speakingLevel) + 1]),
                        }
                      : undefined,
                }
              : {
                  ikon: "🎓",
                  baslik: "Tüm temaları bitirdin, sıra final sınavında",
                  aciklama: "Final Sınavı sekmesinden sınav hocası talep et. Hoca seninle görüntülü görüşmede sınavı yapar.",
                  buton: { etiket: "Final Sınavına Git", onClick: () => setSpeakingTab("sinav" as any) },
                };
          } else if (!p.partner_email) {
            adim = speakingTalepBekliyor && speakingTalepRol === SPEAKING_FRIEND_ROLE
              ? {
                  ikon: "👥",
                  baslik: "Arkadaşının katılması bekleniyor",
                  aciklama: `Arkadaşın Konuşma Kulübü → ${speakingLevel} → Partner → "Sınıf arkadaşımla eşleş" seçip senin numaranı yazdığı anda eşleşeceksiniz.`,
                  ton: "bekle",
                  ikinciButon: { etiket: "Bunun yerine sistem bana partner bulsun", onClick: () => arkadasTalebiniSistemeCevir() },
                }
              : speakingTalepBekliyor
              ? {
                  ikon: "🔎",
                  baslik: "Sana uygun bir partner aranıyor",
                  aciklama: `Talebin alındı. Aynı seviye ve temada (Tema ${stepLabel(p.current_tema)}) bir öğrenci talep gönderdiği anda otomatik eşleşeceksin ve panele girdiğinde bildirim alacaksın.`,
                  ton: "bekle",
                }
              : {
                  ikon: "🤝",
                  baslik: "Partner talep et",
                  aciklama: "Müsait saatini ve WhatsApp numaranı yaz. Sistem seni aynı temadaki uygun bir öğrenciyle otomatik eşleştirir.",
                  buton: { etiket: "Partner Talep Et", onClick: () => setSpeakingTab("partner" as any) },
                };
          } else if (speakingSessionDurum.ben && !speakingSessionDurum.partner) {
            adim = {
              ikon: "⏳",
              baslik: "Partnerinin bildirimi bekleniyor",
              aciklama: `Sen Görev ${p.current_gorev} bildirimini gönderdin. Partnerin de gönderince görev onaylanır. Ona WhatsApp'tan hatırlatabilirsin.`,
              ton: "bekle",
              ikinciButon: whatsappLinki ? { etiket: "📲 Partnerine Hatırlat", href: whatsappLinki } : undefined,
            };
          } else if (p.son_bildirim_tarihi === bugun) {
            adim = {
              ikon: "🎉",
              baslik: "Bugünkü görevin tamam",
              aciklama: `Yarın Tema ${stepLabel(p.current_tema)} · Görev ${Math.min(p.current_gorev, T)}/${T} seni bekliyor. Her gün bir görev yapılabilir.`,
              ton: "tamam",
            };
          } else {
            adim = {
              ikon: "📞",
              baslik: `Bugün: Tema ${stepLabel(p.current_tema)} · Görev ${p.current_gorev}/${T}`,
              aciklama: `Partnerini ara, ${stepCumulative(p.current_tema)} cümleyi karşılıklı çalışın (biri Türkçesini söyler, diğeri Almancasını). Bitince ikiniz de "Görevi Tamamladım" deyin. ${T} görev bitince Tema ${stepLabel(Math.min(p.current_tema + 1, speakingStepTotal))} açılır.`,
              buton: { etiket: "✅ Görevi Tamamladım", onClick: () => handleSpeakingBildirim() },
              ikinciButon: whatsappLinki
                ? { etiket: "📲 Partnerimi Ara (WhatsApp)", href: whatsappLinki }
                : { etiket: "Cümleleri Gör", onClick: () => setSpeakingTab("gorev" as any) },
            };
          }

          const tonSinif =
            adim.ton === "tamam"
              ? "border-emerald-200 bg-white"
              : adim.ton === "bekle"
              ? "border-slate-200 bg-white"
              : "border-emerald-300 bg-white ring-4 ring-emerald-100";
          return (
            <div className={`mx-6 mb-4 rounded-2xl border p-5 shadow-sm ${tonSinif}`}>
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-emerald-700">Şimdi ne yapmalısın?</p>
              <div className="mt-2 flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">{adim.ikon}</div>
                <div className="min-w-0">
                  <h3 className="text-lg font-black leading-snug text-slate-900">{adim.baslik}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{adim.aciklama}</p>
                </div>
              </div>
              {(adim.buton || adim.ikinciButon) && (
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  {adim.buton && (
                    <button
                      type="button"
                      disabled={speakingGorevBildiriliyor}
                      onClick={adim.buton.onClick}
                      className="rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-black text-white shadow hover:bg-emerald-700 disabled:opacity-50"
                    >
                      {speakingGorevBildiriliyor ? "Kaydediliyor..." : adim.buton.etiket}
                    </button>
                  )}
                  {adim.ikinciButon &&
                    (adim.ikinciButon.href ? (
                      <a
                        href={adim.ikinciButon.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-center text-sm font-black text-emerald-700 hover:bg-emerald-100"
                      >
                        {adim.ikinciButon.etiket}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={adim.ikinciButon.onClick}
                        className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-black text-emerald-700 hover:bg-emerald-100"
                      >
                        {adim.ikinciButon.etiket}
                      </button>
                    ))}
                </div>
              )}
              {p && !isSpeakingProgressFinished(p) && (
                <div className="mt-4 flex items-center gap-2 text-[11px] font-bold text-slate-500">
                  <span className="shrink-0">Tema {stepLabel(p.current_tema)}</span>
                  <div className="flex flex-1 gap-1">
                    {Array.from({ length: T }, (_, i) => (
                      <div
                        key={i}
                        className={`h-2 flex-1 rounded-full ${i < p.current_gorev - 1 ? "bg-emerald-500" : "bg-slate-200"}`}
                      />
                    ))}
                  </div>
                  <span className="shrink-0">
                    {Math.min(p.current_gorev - 1, T)}/{T} görev
                  </span>
                </div>
              )}
            </div>
          );
        })()}

        {speakingRecommendedLevel && (
          <div className="mx-6 mb-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 shadow-sm">
            <p className="text-sm font-black text-amber-800">
              💡 Tavsiye: Önce {speakingRecommendedLevel} Konuşma Kulübünü tamamla
            </p>
            <p className="mt-1 text-sm leading-6 text-amber-900/80">
              Konuşma Kulübü kümülatif ilerler: her seviye, bir önceki seviyede kazandığın cümle kalıplarının
              üzerine kurulur. Bu yüzden {speakingRecommendedLevel} Konuşma Kulübünü bitirip {speakingViewLevel}
              {speakingViewLevel === "B1" ? "'e" : "'ye"} geçmeni öneririz. İstersen doğrudan {speakingViewLevel} ile de başlayabilirsin.
            </p>
            <button
              type="button"
              onClick={() => setSpeakingViewLevel(speakingRecommendedLevel)}
              className="mt-3 rounded-xl bg-amber-500 px-4 py-2 text-xs font-black text-white hover:bg-amber-600"
            >
              {speakingRecommendedLevel} Konuşma Kulübüne Git
            </button>
          </div>
        )}

        {/* NASIL ÇALIŞIR — kutu */}
        <details className="group mx-6 mb-4 rounded-2xl border border-emerald-100 bg-white/80 p-4 shadow-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-black uppercase tracking-wider text-emerald-700">
            <span>ℹ️ Sistem nasıl çalışıyor?</span>
            <span className="transition group-open:rotate-180">▾</span>
          </summary>
          <div className="mt-3">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-xs text-slate-700">
            {[
              speakingNeedsMastery
                ? ["🔓", "Ustalık Testi 3. temayı bitir", "Konuşma Kulübü Tema 1 açılır"]
                : ["🚀", "Hemen başla", "Ustalık şartı yok, Tema 1 açık"],
              ["📅", "Her gün ara, bildirim gönder", `${SPEAKING_TASKS_PER_STEP} görev = 1 tema · 3 gün boş kalırsan tema düşer`],
              ["🔁", "Kümülatif tekrar sistemi", "Tema 2'de önceki temalar da sorulur"],
              ["🤝", "Sabit partner", "Memnun olmazsan değiştirirsin"],
            ].map(([icon, title, desc]) => (
              <div key={title} className="rounded-xl bg-slate-50 p-3">
                <div className="text-lg mb-1">{icon}</div>
                <p className="font-black text-slate-800">{title}</p>
                <p className="text-slate-500 mt-0.5">{desc}</p>
              </div>
            ))}
          </div>
        </div>
        </details>

        {/* TAB MENÜ */}
        <div className="px-6 pb-4 flex flex-wrap gap-2">
          {([
            ["durum", "📊 Durumum"],
            ["gorev", "🎯 Görev ve Cümleler"],
            ["partner", "🤝 Partner"],
            ["sinav", "🎓 Final Sınavı"],
          ] as const).filter(([key]) => key !== "sinav" || isSpeakingProgressFinished(speakingProgress)).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSpeakingTab(key as any)}
              className={`rounded-full px-4 py-2 text-sm font-black transition ${
                (speakingTab as string) === key
                  ? "bg-emerald-600 text-white shadow"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-emerald-300"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="px-6 pb-6">

          {/* ── DURUM TABI ─────────────────────────────────────── */}
          {(speakingTab as string) === "durum" && (
            <div className="grid gap-4 lg:grid-cols-2">

              {/* Sol: İlerleme durumu */}
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                {speakingProgressLoading ? (
                  <p className="text-sm text-slate-500">Yükleniyor...</p>
                ) : !speakingProgress ? (
                  <div className="text-center py-4">
                    <div className="text-4xl mb-3">🚀</div>
                    <h3 className="font-black text-slate-900">Konuşma Kulübüne Başla</h3>
                    <p className="text-sm text-slate-500 mt-2 leading-6">
                      {speakingNeedsMastery ? (
                        <>
                          Ustalık Testi'nde <strong>3. temayı</strong> tamamladıktan sonra
                          Konuşma Kulübü Tema 1 senin için açılır.
                        </>
                      ) : (
                        <>
                          {speakingLevel} Konuşma Kulübü için ön şart yok. Hemen başlayıp partner talep edebilirsin.
                        </>
                      )}
                    </p>
                    {/* Ustalık testi ilerleme göster */}
                    {speakingNeedsMastery && (
                    <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-left">
                      <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Ustalık Testi İlerlemen</p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 rounded-full bg-slate-200">
                          <div
                            className="h-2 rounded-full bg-emerald-500 transition-all"
                            style={{ width: `${Math.min(100, (speakingMasteryCompletedCount / 3) * 100)}%` }}
                          />
                        </div>
                        <span className="text-sm font-black text-slate-700">{speakingMasteryCompletedCount}/3</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-2">
                        {speakingMasteryCompletedCount >= 3
                          ? "✅ Konuşma Kulübü açılabilir! Partner talep et."
                          : `${3 - speakingMasteryCompletedCount} tema daha tamamla`}
                      </p>
                    </div>
                    )}
                    {speakingMasteryCompletedCount >= 3 && (
                      <button
                        type="button"
                        onClick={startSpeakingClub}
                        className="mt-4 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-black text-white hover:bg-emerald-700"
                      >
                        🎙️ Konuşma Kulübünü Başlat
                      </button>
                    )}
                  </div>
                ) : (
                  <div>
                    <p className="text-xs font-black text-emerald-700 uppercase tracking-wider mb-4">Mevcut Durumun</p>

                    {/* Tema / Görev */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="rounded-2xl bg-emerald-50 p-4 text-center">
                        <p className="text-3xl font-black text-emerald-700">{stepLabel(Math.min(speakingProgress.current_tema, speakingStepTotal))}</p>
                        <p className="text-xs font-bold text-slate-500 mt-1">Aktif Tema</p>
                      </div>
                      <div className="rounded-2xl bg-blue-50 p-4 text-center">
                        <p className="text-3xl font-black text-blue-700">{Math.min(speakingProgress.current_gorev, SPEAKING_TASKS_PER_STEP)}/{SPEAKING_TASKS_PER_STEP}</p>
                        <p className="text-xs font-bold text-slate-500 mt-1">{speakingProgress.current_gorev > SPEAKING_TASKS_PER_STEP ? "Tema Tamamlandı" : "Bugünkü Görev"}</p>
                      </div>
                    </div>

                    {/* Bu görevdeki toplam soru sayısı */}
                    <div className="rounded-2xl bg-slate-50 p-4 mb-4">
                      <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-1">Bu Görevde Sorulacak</p>
                      <p className="text-2xl font-black text-slate-900">
                        {stepCumulative(speakingProgress.current_tema)} soru
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {speakingProgress.current_tema > 1 && (
                          <span>
                            {stepCumulative(speakingProgress.current_tema - 1)} eski +{" "}
                            {stepCount(speakingProgress.current_tema)} yeni (Tema {stepLabel(speakingProgress.current_tema)})
                          </span>
                        )}
                        {speakingProgress.current_tema === 1 && `Tema ${stepLabel(1)} soruları`}
                      </p>
                    </div>

                    {/* Küme düşme uyarısı */}
                    {speakingProgress.son_bildirim_tarihi && (() => {
                      const son = new Date(speakingProgress.son_bildirim_tarihi);
                      const bugun = new Date();
                      const fark = Math.floor((bugun.getTime() - son.getTime()) / (1000 * 60 * 60 * 24));
                      return fark >= 1 ? (
                        <div className={`rounded-2xl p-4 mb-4 border ${fark >= 3 ? "bg-red-50 border-red-200" : "bg-amber-50 border-amber-200"}`}>
                          <p className={`text-sm font-black ${fark >= 3 ? "text-red-700" : "text-amber-700"}`}>
                            {fark >= 3
                              ? `⚠️ ${fark} gündür bildirim yok! Küme düşme riski!`
                              : fark === 2
                              ? "⏰ 2 gündür bildirim yok. Bugün mutlaka ara!"
                              : `⏰ ${fark} gün oldu. Bugün ara!`}
                          </p>
                          <p className="text-xs text-slate-600 mt-1">
                            {fark >= 3
                              ? "Son bildiriminden 3 gün geçince bir tema geri düşersin."
                              : fark === 2
                              ? "Yarına kadar bildirim gönderilmezse sen ve partnerin bir tema geri düşersiniz."
                              : "Her gün konuşman seviyeni korumanı sağlar."}
                          </p>
                        </div>
                      ) : null;
                    })()}

                    {/* Tema ilerleme çubuğu */}
                    <div className="mb-4">
                      <div className="flex justify-between text-xs font-bold text-slate-500 mb-1">
                        <span>Tema {stepLabel(speakingProgress.current_tema)} İlerlemesi</span>
                        <span>{Math.min(speakingProgress.current_gorev - 1, SPEAKING_TASKS_PER_STEP)}/{SPEAKING_TASKS_PER_STEP} görev tamamlandı{speakingProgress.current_gorev <= SPEAKING_TASKS_PER_STEP ? ` · ${speakingProgress.current_gorev}. görev devam ediyor` : ""}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-200">
                        <div
                          className="h-2 rounded-full bg-emerald-500 transition-all"
                          style={{ width: `${Math.min(100, ((speakingProgress.current_gorev - 1) / SPEAKING_TASKS_PER_STEP) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* Partner */}
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-1">Partnerim</p>
                      {speakingProgress.partner_email ? (
                        <p className="text-sm font-bold text-slate-900">{speakingProgress.partner_email}</p>
                      ) : (
                        <p className="text-sm text-slate-500">Henüz eşleşme yok. Partner talebi gönderince sistem otomatik eşleştirir.</p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Sağ: Tema haritası */}
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-4">Tema Haritası</p>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                  {Array.from({ length: speakingStepTotal }, (_, i) => i + 1).map((temaNo) => {
                    const speakingUnlocked = speakingNeedsMastery
                      ? getSpeakingUnlockedThemeCount(speakingMasteryCompletedCount)
                      : speakingStepTotal;
                    const isStarterTheme = stepThemeNo(temaNo) <= 6;
                    const hasDevelopmentAccess =
                      effectivePackageType === "practice" ||
                      effectivePackageType === "master" ||
                      hasAnyLiveCourseOrder;
                    const hasPackageAccess = isStarterTheme || hasDevelopmentAccess;
                    const isUnlocked = temaNo <= speakingUnlocked && hasPackageAccess;
                    const isCurrent = speakingProgress?.current_tema === temaNo;
                    const isCompleted = speakingProgress && speakingProgress.current_tema > temaNo;

                    return (
                      <div
                        key={temaNo}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 ${
                          isCurrent
                            ? "bg-emerald-100 border border-emerald-300"
                            : isCompleted
                            ? "bg-slate-50 border border-slate-200"
                            : "bg-slate-50 border border-slate-100 opacity-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-black ${
                            isCompleted ? "bg-emerald-500 text-white" :
                            isCurrent ? "bg-emerald-200 text-emerald-800" :
                            "bg-slate-200 text-slate-500"
                          }`}>
                            {isCompleted ? "✓" : stepLabel(temaNo)}
                          </div>
                          <div>
                            <p className="text-sm font-black text-slate-900">
                              {speakingThemeTitles[temaNo] || `Tema ${stepLabel(temaNo)}`}
                              {speakingIsSplit && (
                                <span className="ml-1.5 text-xs font-bold text-slate-400">
                                  {temaNo % 2 === 1 ? "· 1. bölüm" : "· 2. bölüm"}
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-slate-500">{stepCount(temaNo)} yeni · toplam {stepCumulative(temaNo)} soru</p>
                          </div>
                        </div>
                        <span className={`rounded-full px-2 py-1 text-xs font-black ${
                          isCompleted ? "bg-emerald-100 text-emerald-700" :
                          isCurrent ? "bg-blue-100 text-blue-700" :
                          !hasPackageAccess ? "bg-amber-100 text-amber-700" :
                          "bg-slate-200 text-slate-500"
                        }`}>
                          {isCompleted ? "Bitti" :
                           isCurrent ? "Aktif" :
                           !hasPackageAccess ? "Gelişim" :
                           !isUnlocked ? "Kilitli" : "Açık"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ── GÖREV TABI ─────────────────────────────────────── */}
          {(speakingTab as string) === "gorev" && (
            <div className="grid gap-4 lg:grid-cols-2">

              {/* Sol: Aktif görev */}
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                {!speakingProgress ? (
                  <div className="text-center py-8">
                    <p className="text-slate-500 text-sm">Önce Konuşma Kulübünü başlat.</p>
                    <button type="button" onClick={() => setSpeakingTab("durum" as any)}
                      className="mt-4 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-black text-white">
                      Duruma Git
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div>
                        <p className="text-xs font-black text-emerald-700 uppercase tracking-wider">Aktif Görev</p>
                        <h3 className="mt-1 text-xl font-black text-slate-900">
                          Tema {stepLabel(speakingProgress.current_tema)} — Görev {speakingProgress.current_gorev}
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">
                          Toplam {stepCumulative(speakingProgress.current_tema)} soru sorulacak
                        </p>
                      </div>
                      <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-center">
                        <p className="text-2xl font-black text-emerald-700">{stepCumulative(speakingProgress.current_tema)}</p>
                        <p className="text-xs font-bold text-slate-500">Soru</p>
                      </div>
                    </div>

                    {/* Soru dağılımı */}
                    <div className="rounded-2xl bg-slate-50 p-4 mb-5">
                      <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3">Görev İçeriği</p>
                      <div className="space-y-2">
                        {Array.from({ length: speakingProgress.current_tema }, (_, i) => i + 1).map((t) => (
                          <div key={t} className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-700">
                              Tema {stepLabel(t)} — {speakingThemeTitles[t]}
                            </span>
                            <span className={`text-xs font-black px-2 py-0.5 rounded-full ${
                              t < speakingProgress.current_tema
                                ? "bg-slate-200 text-slate-600"
                                : "bg-emerald-100 text-emerald-700"
                            }`}>
                              {t < speakingProgress.current_tema ? `${stepCount(t)} hızlı` : `${stepCount(t)} yeni`}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 mb-5">
  <p className="text-xs font-black uppercase tracking-wider mb-2 text-emerald-700">
    🎤 Bu Görevde İkili Çalışma
  </p>
  <p className="text-sm font-bold text-slate-800 mb-3">
    İkisi de hem konuşucu hem dinleyici rolünü yapacak
  </p>
  <div className="space-y-2 text-sm text-slate-600">
    <p>1. Partnerini ara</p>
    <p>2. Önce sen Türkçesini söyle, partner Almancasını söylesin</p>
    <p>3. Sonra roller değişsin, partner Türkçesini söylesin sen Almancaya çevir</p>
    <p>4. Görev bitince ikiniz de buradan bildirim atmalısınız</p>
  </div>
</div>

                    {/* Bildirim butonu */}
                    {speakingProgress.partner_email ? (
                      <div>
                        <button
                          type="button"
                          disabled={speakingGorevBildiriliyor}
                          onClick={handleSpeakingBildirim}
                          className="w-full rounded-2xl bg-emerald-600 px-4 py-4 text-sm font-black text-white shadow-lg hover:bg-emerald-700 disabled:opacity-50"
                        >
                          {speakingGorevBildiriliyor ? "Kaydediliyor..." : "✅ Görevi Tamamladım — Bildirim Gönder"}
                        </button>
                        {speakingBildirimGonderildi && (
                          <div className="mt-3 rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-sm font-bold text-emerald-700 text-center">
                            ✅ Bildirimin alındı! Partner de gönderince görev onaylanır.
                          </div>
                        )}
                        <p className="text-xs text-slate-500 mt-2 text-center">
                          İkisi de bildirim atınca görev otomatik onaylanır.
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800 text-center">
                        <p className="font-black">Partner bekleniyor</p>
                        <p className="mt-1 text-xs">Partner sekmesinden talep gönder; eşleşince buradan bildirim gönderebilirsin.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Sağ: Konuşma kalıpları */}
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-black text-slate-900 mb-1">
                  Tema {stepLabel(speakingProgress?.current_tema || 1)} Konuşma Kalıpları
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Dinleyici Türkçe söyler → Sen Almancasını söylersin
                  {speakingLevel === "B1" && (
                    <span className="mt-1 block font-bold text-emerald-700">
                      💡 Bir cümleye dokun: fiilin anlamı, hâl ekleri ve kelime sırası açıklansın.
                    </span>
                  )}
                </p>
                <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                  {Array.from({ length: speakingProgress?.current_tema || 1 }, (_, i) => i + 1).map((temaNo) => {
                    const pattern = speakingPatternsForLevel.find(t => t.temaId === temaNo);
                    if (!pattern) return null;
                    return (
                      <div key={temaNo}>
                        <div className={`rounded-xl px-3 py-2 mb-2 ${temaNo === (speakingProgress?.current_tema || 1) ? "bg-emerald-100" : "bg-slate-100"}`}>
                          <p className={`text-xs font-black uppercase tracking-wider ${temaNo === (speakingProgress?.current_tema || 1) ? "text-emerald-700" : "text-slate-500"}`}>
                            {temaNo === (speakingProgress?.current_tema || 1) ? `🆕 Tema ${stepLabel(temaNo)} — Yeni Sorular` : `🔁 Tema ${stepLabel(temaNo)} — Tekrar`}
                          </p>
                        </div>
                        {pattern.cumleler.map((c, i) => {
                          const aciklama = getSpeakingExplanation(speakingLevel, c.de);
                          if (!aciklama) {
                            return (
                              <div key={i} className="rounded-2xl bg-slate-50 p-3 mb-2">
                                <div className="text-xs font-bold text-slate-500">👂 {c.tr}</div>
                                <div className="text-sm font-black text-emerald-700 mt-1">🎤 {c.de}</div>
                              </div>
                            );
                          }
                          const anahtar = `${temaNo}-${i}`;
                          const acik = acikAciklama === anahtar;
                          return (
                            <div
                              key={i}
                              className={`mb-2 rounded-2xl border transition ${
                                acik ? "border-emerald-300 bg-white shadow-sm" : "border-transparent bg-slate-50 hover:border-emerald-200"
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => setAcikAciklama(acik ? null : anahtar)}
                                aria-expanded={acik}
                                className="flex w-full items-start justify-between gap-3 p-3 text-left"
                              >
                                <span className="min-w-0">
                                  <span className="block text-xs font-bold text-slate-500">👂 {c.tr}</span>
                                  <span className="mt-1 block text-sm font-black text-emerald-700">🎤 {c.de}</span>
                                </span>
                                <span
                                  className={`mt-0.5 shrink-0 rounded-full px-2 py-1 text-[10px] font-black ${
                                    acik ? "bg-emerald-600 text-white" : "bg-emerald-100 text-emerald-700"
                                  }`}
                                >
                                  {acik ? "Kapat ▲" : "💡 Açıkla"}
                                </span>
                              </button>
                              {acik && (
                                <ul className="mx-3 mb-3 space-y-1.5 border-t border-emerald-100 pt-3 text-xs leading-5 text-slate-700">
                                  {aciklama.map((madde, k) => (
                                    <li key={k} className="flex gap-2">
                                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                                      <span>{madde}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ── PARTNER TABI ────────────────────────────────────── */}
          {(speakingTab as string) === "partner" && (
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="text-xs font-black text-emerald-700 uppercase tracking-wider mb-4">Partnerim</p>
                {speakingProgress?.partner_email ? (
                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl font-black text-emerald-700">
                        {speakingProgress.partner_email[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-black text-slate-900">{speakingProgress.partner_email}</p>
                        <p className="text-xs text-slate-500 mt-1">Sabit partnerim</p>
                        {partnerTelefon ? (
                          <a
                            href={"https://wa.me/" + partnerTelefon + "?text=" + encodeURIComponent(
  "Merhaba! Ben " + (currentUser?.name || currentUser?.username) + ". Almanca Okulum Konuşma Kulübü'nde eşleştik 🎙️\n\n" +
  speakingLevel + " · Tema " + stepLabel(speakingProgress?.current_tema || 1) + ", Görev " + (speakingProgress?.current_gorev || 1) + " üzerindeyiz.\n\n" +
  "Bu görevde toplam " + stepCumulative(speakingProgress?.current_tema || 1) + " soru var.\n\n" +
  "Bu görevde ikimiz de hem konuşucu hem dinleyici rolünü yapacağız." +
  "\n\nUygun bir zaman ayarlayalım mı? 😊"
)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-green-50 border border-green-200 px-4 py-3 text-sm font-black text-green-700 hover:bg-green-100"
                          >
                            {"📞 WhatsApp: " + partnerTelefon}
                          </a>
                        ) : (
                          <p className="text-xs text-slate-400 mt-2">Telefon bilgisi yükleniyor...</p>
                        )}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4 mb-4 text-sm text-slate-700 space-y-2">
                      <p>{"✅ Partnerinle her gün arayıp görevi tamamla"}</p>
                      <p>{"✅ Görev sonrası ikisi de buradan bildirim gönder"}</p>
                      <p>{"✅ Bildirimler eşleşince seviye ilerler"}</p>
                    </div>
                    <div className="rounded-2xl bg-amber-50 border border-amber-100 p-4">
                      <p className="text-xs font-black text-amber-700 mb-2">Partner Değişikliği</p>
                      <p className="text-sm text-slate-600 mb-3">
                        Partnerinden memnun değilsen yeni partner talebinde bulunabilirsin.
                        Admin onayıyla değiştirilebilir.
                      </p>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!currentUser) return;
                          await supabase.from("speaking_partner_requests").insert({
                            username: currentUser.username,
                            level: speakingLevel,
                            mevcut_partner: speakingProgress.partner_email,
                            sebep: "diger",
                            durum: "bekliyor",
                          });
                          alert("Yeni partner talebiniz alındı. Admin en kısa sürede değerlendirecek.");
                        }}
                        className="w-full rounded-2xl border border-amber-300 bg-white px-4 py-3 text-sm font-black text-amber-700 hover:bg-amber-50"
                      >
                        {"🔄 Yeni Partner Talep Et"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <div className="text-4xl mb-3">🤝</div>
                    <h3 className="font-black text-slate-900">Henüz eşleşme yok</h3>
                    <p className="text-sm text-slate-500 mt-2 leading-6 max-w-xs mx-auto">
                      Partner talebi gönderdiğinde sistem aynı seviye ve temadaki uygun bir
                      öğrenciyle seni otomatik eşleştirir. Eşleşince burada görünür.
                    </p>
                    {!speakingProgress && (
                      <p className="text-xs text-slate-400 mt-3">
                        Önce Konuşma Kulübünü başlatman gerekiyor.
                      </p>
                    )}
                    {speakingProgress && !speakingProgress.partner_email && (
                      <div className="mt-5 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-left">
                        <p className="text-xs font-black text-emerald-700 uppercase tracking-wider mb-3">Partner Talep Et</p>
                        <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {([
                            ["sistem", "🎲 Sistem bana partner bulsun", "Aynı temadaki uygun bir öğrenciyle otomatik eşleşirsin."],
                            ["arkadas", "👥 Sınıf arkadaşımla eşleş", "Tanıdığın bir arkadaşının WhatsApp numarasını yazarsın."],
                          ] as const).map(([val, label, desc]) => (
                            <button
                              key={val}
                              type="button"
                              onClick={() => {
                                setSpeakingEslesmeModu(val);
                                setSpeakingArkadasSonuc(null);
                              }}
                              className={
                                "rounded-2xl border p-3 text-left transition " +
                                (speakingEslesmeModu === val
                                  ? "border-emerald-500 bg-white shadow-sm ring-2 ring-emerald-200"
                                  : "border-slate-200 bg-white/60 hover:border-emerald-300")
                              }
                            >
                              <p className="text-sm font-black text-slate-900">{label}</p>
                              <p className="mt-0.5 text-xs leading-5 text-slate-500">{desc}</p>
                            </button>
                          ))}
                        </div>
                        {speakingEslesmeModu === "arkadas" && (
                          <div className="mb-4 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-slate-700">
                            <p className="mb-1 font-black text-blue-800">Arkadaşınla nasıl eşleşirsin?</p>
                            <p>
                              Sadece <strong>sistemde kayıtlı bir öğrenciyle</strong> eşleşebilirsin. Arkadaşın da{" "}
                              <strong>{speakingLevel} Konuşma Kulübü</strong>'ne başlamış olmalı ve ikiniz{" "}
                              <strong>aynı temada</strong> olmalısınız.
                            </p>
                            <p className="mt-1">
                              Arkadaşının <strong>ad soyadını</strong>, panele giriş yaptığı <strong>e-posta adresini</strong> ve{" "}
                              <strong>WhatsApp numarasını</strong> yaz. Bunlardan biri sistemdeki bilgileriyle eşleşirse ikiniz hemen
                              eşleşirsiniz. Arkadaşın henüz başlamadıysa önce sen talebini kaydet; o da "Sınıf arkadaşımla eşleş"te
                              <strong> senin bilgilerini</strong> yazınca eşleşirsiniz.
                            </p>
                          </div>
                        )}
                        <div className="space-y-3">
                          <div>
                            <p className="text-xs font-bold text-slate-500 mb-1">
                              Müsait Olduğun Saat{speakingEslesmeModu === "arkadas" ? " (isteğe bağlı)" : ""}
                            </p>
                            <input
                              value={speakingMusait}
                              onChange={e => setSpeakingMusait(e.target.value)}
                              placeholder="Örn: 20:00-22:00 arası"
                              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 outline-none"
                            />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-500 mb-1">
                              {speakingEslesmeModu === "arkadas" ? "Senin WhatsApp Numaran" : "WhatsApp Numaranız"}{" "}
                              <span className="font-semibold text-emerald-700">
                                (başında 90, boşluksuz yazın: <span className="font-black tracking-wide">905321234567</span>)
                              </span>
                            </p>
                            <input
                              value={speakingTelefon}
                              onChange={e => setSpeakingTelefon(e.target.value)}
                              inputMode="tel"
                              autoComplete="tel"
                              placeholder="905321234567"
                              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 outline-none"
                            />
                            {speakingTelefon && (() => {
                              const duzgun = normalizeWhatsappNumber(speakingTelefon);
                              return duzgun ? (
                                <p className="mt-1 text-xs font-bold text-emerald-700">✓ Kaydedilecek numara: {duzgun}</p>
                              ) : (
                                <p className="mt-1 text-xs font-bold text-amber-700">
                                  Numara eksik ya da hatalı görünüyor. Örnek: 905321234567
                                </p>
                              );
                            })()}
                          </div>
                          {speakingEslesmeModu === "arkadas" ? (
                          <div>
                            <p className="text-xs font-bold text-slate-500 mb-1">Arkadaşının Adı Soyadı</p>
                            <input
                              value={speakingArkadasAd}
                              onChange={(e) => {
                                setSpeakingArkadasAd(e.target.value);
                                setSpeakingArkadasSonuc(null);
                              }}
                              autoComplete="off"
                              placeholder="Örn: Ayşe Yılmaz"
                              className="mb-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 outline-none"
                            />
                            <p className="text-xs font-bold text-slate-500 mb-1">
                              Arkadaşının E-posta Adresi{" "}
                              <span className="font-semibold text-emerald-700">(panele giriş yaptığı adres)</span>
                            </p>
                            <input
                              value={speakingArkadasEmail}
                              onChange={(e) => {
                                setSpeakingArkadasEmail(e.target.value);
                                setSpeakingArkadasSonuc(null);
                              }}
                              type="email"
                              inputMode="email"
                              autoComplete="off"
                              placeholder="ornek@mail.com"
                              className="mb-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 outline-none"
                            />
                            <p className="text-xs font-bold text-slate-500 mb-1">
                              Arkadaşının WhatsApp Numarası{" "}
                              <span className="font-semibold text-emerald-700">
                                (başında 90, boşluksuz: <span className="font-black tracking-wide">905321234567</span>)
                              </span>
                            </p>
                            <input
                              value={speakingArkadasTelefon}
                              onChange={(e) => {
                                setSpeakingArkadasTelefon(e.target.value);
                                setSpeakingArkadasSonuc(null);
                              }}
                              inputMode="tel"
                              placeholder="905321234567"
                              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 outline-none"
                            />
                            {speakingArkadasTelefon && !normalizeWhatsappNumber(speakingArkadasTelefon) && (
                              <p className="mt-1 text-xs font-bold text-amber-700">Numara eksik ya da hatalı görünüyor. Örnek: 905321234567</p>
                            )}
                            <button
                              type="button"
                              disabled={
                                speakingYukleniyor ||
                                !normalizeWhatsappNumber(speakingTelefon) ||
                                speakingArkadasAd.trim().split(/\s+/).length < 2 ||
                                !(
                                  normalizeWhatsappNumber(speakingArkadasTelefon) ||
                                  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(speakingArkadasEmail.trim())
                                )
                              }
                              onClick={() => handleArkadasEslesme(false)}
                              className="mt-3 w-full rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-black text-white hover:bg-emerald-700 disabled:opacity-50"
                            >
                              {speakingYukleniyor ? "Kontrol ediliyor..." : "👥 Arkadaşımla Eşleş"}
                            </button>
                            {speakingArkadasSonuc && (
                              <div
                                className={
                                  "mt-3 rounded-2xl border p-3 text-sm font-bold leading-6 " +
                                  (speakingArkadasSonuc.tip === "basari"
                                    ? "border-emerald-200 bg-white text-emerald-700"
                                    : "border-amber-200 bg-amber-50 text-amber-800")
                                }
                              >
                                {speakingArkadasSonuc.mesaj}
                                {speakingArkadasSonuc.kaydetSecenegi && (
                                  <button
                                    type="button"
                                    disabled={speakingYukleniyor}
                                    onClick={() => handleArkadasEslesme(true)}
                                    className="mt-3 block w-full rounded-xl border border-amber-300 bg-white px-4 py-2 text-xs font-black text-amber-800 hover:bg-amber-100 disabled:opacity-50"
                                  >
                                    Talebimi kaydet, arkadaşım benim numaramı girince eşleşelim
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                          ) : (
                          <>
                          <div>
                            <p className="text-xs font-bold text-slate-500 mb-1">Cinsiyetin</p>
                            <div className="grid grid-cols-2 gap-2">
                              {[["kadin", "Kadın"], ["erkek", "Erkek"]].map(([val, label]) => (
                                <button
                                  key={val}
                                  type="button"
                                  onClick={() => setSpeakingKendiCinsiyet(val)}
                                  className={"rounded-2xl border py-2 text-xs font-black transition " + (speakingKendiCinsiyet === val ? "border-emerald-400 bg-emerald-100 text-emerald-700" : "border-slate-200 bg-white text-slate-600")}
                                >
                                  {label}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-500 mb-1">Partner Tercihi</p>
                            <div className="grid grid-cols-3 gap-2">
                              {[["fark_etmez", "Fark Etmez"], ["kadin", "Kadın"], ["erkek", "Erkek"]].map(([val, label]) => (
                                <button
                                  key={val}
                                  type="button"
                                  onClick={() => setSpeakingCinsiyet(val)}
                                  className={"rounded-2xl border py-2 text-xs font-black transition " + (speakingCinsiyet === val ? "border-emerald-400 bg-emerald-100 text-emerald-700" : "border-slate-200 bg-white text-slate-600")}
                                >
                                  {label}
                                </button>
                              ))}
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={speakingYukleniyor || !speakingMusait || !normalizeWhatsappNumber(speakingTelefon) || !speakingKendiCinsiyet}
                            onClick={async () => {
                              const telefonDuzgun = normalizeWhatsappNumber(speakingTelefon);
                              if (!currentUser || !speakingMusait || !telefonDuzgun || !speakingKendiCinsiyet) return;
                              setSpeakingYukleniyor(true);
                              const { error: talepHata } = await saveSpeakingRequest("konusan", telefonDuzgun);
                              if (talepHata) {
                                setSpeakingYukleniyor(false);
                                alert("Talep gönderilemedi: " + talepHata.message);
                                return;
                              }
                              const sonuc = await requestAutoMatch(speakingLevel);
                              setSpeakingYukleniyor(false);
                              setSpeakingGonderildi(true);
                              if (sonuc.matched) setSpeakingReloadKey((k) => k + 1);
                            }}
                            className="w-full rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-black text-white hover:bg-emerald-700 disabled:opacity-50"
                          >
                            {speakingYukleniyor ? "Gönderiliyor..." : "🎙️ Partner Talep Et"}
                          </button>
                          {speakingGonderildi && speakingEslesmeModu === "sistem" && (
                            <div className="rounded-2xl bg-white border border-emerald-200 p-3 text-sm font-bold text-emerald-700 text-center">
                              {"✅ Talebin alındı! Şu an uygun partner yok; aynı seviye ve temada biri talep gönderdiği anda otomatik eşleşeceksin ve panele girdiğinde bildirim alacaksın."}
                            </div>
                          )}
                          </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
                    {/* ── SINAV TABI ──────────────────────────────────────── */}
          {(speakingTab as string) === "sinav" && (
            <div className="grid gap-4 lg:grid-cols-2">

              {/* Sol: Sınav bilgisi */}
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                {!speakingProgress ? (
                  <p className="text-sm text-slate-500">Önce Konuşma Kulübünü başlat.</p>
                ) : !isSpeakingProgressFinished(speakingProgress) ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-3">{"📚"}</div>
                    <h3 className="font-black text-slate-900">Sınav henüz yok</h3>
                    <p className="text-sm text-slate-500 mt-2 leading-6">
                      {"Ara temalarda sınav yok. Şu an Tema " + stepLabel(speakingProgress.current_tema) + " üzerindesin."}
                    </p>
                    <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-left space-y-2 text-sm text-slate-600">
                      <p>{"🥉 Tema 3 → Bronz Konuşmacı"}</p>
                      <p>{"🥈 Tema 6 → Gümüş Konuşmacı"}</p>
                      <p>{"🥇 Tema 9 → Altın Konuşmacı"}</p>
                      <p>{"🏆 Tema 12 → Konuşma Şampiyonu"}</p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-400 p-5 mb-5 text-center">
                      <p className="text-2xl font-black text-slate-900">{"🎓 SINAV ZAMANI!"}</p>
                      <p className="text-sm font-bold text-slate-800 mt-1">
                        {speakingLevel + " Genel Sınavı (Tema 1–" + stepThemeNo(speakingStepTotal) + ")"}
                      </p>
                    </div>

                    <div className="space-y-3 mb-5">
                      <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
                        <span className="text-sm font-bold text-slate-600">Toplam Soru</span>
                        <span className="text-sm font-black text-slate-900">{speakingSentenceTotal + " soru"}</span>
                      </div>
                      <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
                        <span className="text-sm font-bold text-slate-600">Süre</span>
                        <span className="text-sm font-black text-slate-900">{getSinavSuresiLabel(speakingSentenceTotal)}</span>
                      </div>
                      <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
                        <span className="text-sm font-bold text-slate-600">Kazanılacak Rozet</span>
                        <span className="text-sm font-black text-slate-900">
                          {stepThemeNo(speakingProgress.current_tema) >= 12
                            ? "🏆 Konuşma Şampiyonu"
                            : stepThemeNo(speakingProgress.current_tema) >= 9
                            ? "🥇 Altın Konuşmacı"
                            : stepThemeNo(speakingProgress.current_tema) >= 6
                            ? "🥈 Gümüş Konuşmacı"
                            : "🥉 Bronz Konuşmacı"}
                        </span>
                      </div>
                      <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
                        <span className="text-sm font-bold text-slate-600">Format</span>
                        <span className="text-sm font-black text-slate-900">Görüntülü arama</span>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4 mb-5">
                      <p className="text-xs font-black text-blue-700 uppercase tracking-wider mb-2">Sınav Kuralları</p>
                      <div className="space-y-1 text-sm text-slate-700">
                        <p>{"1. Partnerinle görüntülü arama başlat"}</p>
                        <p>{"2. Dinleyici Türkçe soruları sırayla sorar"}</p>
                        <p>{"3. Sen kameraya bakarak Almancasını söylersin"}</p>
                        <p>{"4. Süre dolmadan " + speakingSentenceTotal + " soruyu bitirirsen geçersin"}</p>
                        <p>{"5. Sınav sonrası dinleyici buradan sonucu bildirir"}</p>
                      </div>
                    </div>

                    </div>
                )}
                {speakingProgress && isSpeakingProgressFinished(speakingProgress) && (
                  <SinavHocasiPanel
                    currentUser={currentUser}
                    speakingProgress={speakingProgress}
                    setSpeakingTeşvikMesaj={setSpeakingTeşvikMesaj}
                  />
                )}
              </div>

              {/* Sağ: Rozet ve Liderlik */}
              <div className="space-y-4">

                <div className="rounded-2xl bg-white p-6 shadow-sm text-center">
                  <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3">Mevcut Rozetim</p>
                  <div className="text-5xl mb-3">
                    {speakingProgress?.rozet?.startsWith("🏆")
                      ? "🏆"
                      : speakingProgress?.rozet?.startsWith("🥇")
                      ? "🥇"
                      : speakingProgress?.rozet?.startsWith("🥈")
                      ? "🥈"
                      : speakingProgress?.rozet?.startsWith("🥉")
                      ? "🥉"
                      : "🎤"}
                  </div>
                  <p className="text-lg font-black text-slate-900">
                    {speakingProgress?.rozet || "🎤 Aday"}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {"Tema " + stepLabel(Math.min(speakingProgress?.current_tema || 1, speakingStepTotal)) + " üzerinde"}
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-4">Rozet Yolu</p>
                  <div className="space-y-3">
                    {[
                      { tema: 3, rozet: "🥉 Bronz Konuşmacı" },
                      { tema: 6, rozet: "🥈 Gümüş Konuşmacı" },
                      { tema: 9, rozet: "🥇 Altın Konuşmacı" },
                      { tema: 12, rozet: "🏆 Konuşma Şampiyonu" },
                    ].map((item) => {
                      const kazanildi = stepThemeNo(speakingProgress?.son_sinav_tema || 0) >= item.tema;
                      const aktif = stepThemeNo(speakingProgress?.current_tema || 0) === item.tema && speakingProgress?.sinav_bekleniyor;
                      return (
                        <div
                          key={item.tema}
                          className={
                            "flex items-center justify-between rounded-2xl px-4 py-3 " +
                            (kazanildi
                              ? "bg-emerald-50 border border-emerald-200"
                              : aktif
                              ? "bg-yellow-50 border border-yellow-300"
                              : "bg-slate-50 border border-slate-100 opacity-50")
                          }
                        >
                          <div>
                            <p className="text-sm font-black text-slate-900">{item.rozet}</p>
                            <p className="text-xs text-slate-500">{"Tema " + item.tema + " sınavını geç"}</p>
                          </div>
                          <span className={"text-lg " + (kazanildi || aktif ? "" : "grayscale")}>
                            {kazanildi ? "✅" : aktif ? "🎯" : "🔒"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                

              </div>
            </div>
          )}

          


        </div>
      </div>
    )}
  </section>
)}
{CLASS_LEAGUE_ENABLED && activeDashboardTab === "classleague" && (
  <ClassLeagueTab
    currentUsername={currentUser?.username || ""}
    currentUserName={currentUser?.name || ""}
    mainClassId={studentAccess?.mainClassId || ""}
    classes={classes}
    hasAnyLiveCourseOrder={!!hasAnyLiveCourseOrder}
  />
)}
{activeDashboardTab === "fino" && (
  <FinoTab
    progress={finoProgress}
    onComplete={(id, stars, score) => completeFino(id, stars, score)}
    onOpenLesson={openFinoLesson}
    autoStart={finoAutoStart}
    onAutoStartHandled={() => setFinoAutoStart(false)}
    level={finoLevel}
    onLevelChange={setFinoLevel}
    premium={finoPremium}
    greeting={welcomeFirstName ? `Hallo, ${welcomeFirstName}! 👋` : "Hallo! 👋"}
    levelAccess={finoLevelAccess}
    onLevelLocked={(lv) => setPackagePicker({ mode: "choose", level: lv })}
    onUpsell={() => {
      setUpsellPackage("practice");
      setShowUpsell(true);
    }}
  />
)}
{activeDashboardTab === AO_PARTNER_MENU_KEY && AO_PARTNER_PUBLIC && AO_PARTNER_MENU && (
  <section className="mb-8">
    <PartnerClient embedded />
  </section>
)}
{activeDashboardTab === "cumle" && (
  <CumleTab
    progress={finoProgress}
    onComplete={(id, stars, score) => {
      completeFino(id, stars, score);
      completeDailyTask("cumle");
    }}
    level={cumleLevel}
    onLevelChange={setCumleLevel}
    premium={cumlePremium}
    levelAccess={cumleLevelAccess}
    worksheetPkg={worksheetPkg(cumleLevel)}
    onLevelLocked={(lv) => lv !== "B2" && setPackagePicker({ mode: "choose", level: lv })}
    onUpsell={() => {
      setUpsellPackage("practice");
      setShowUpsell(true);
    }}
  />
)}
{activeDashboardTab === "wordgame" && (
  <section className="mb-8">
    <KelimeOyunu
  effectivePackageType={effectivePackageType}
  hasAnyLiveCourseOrder={hasAnyLiveCourseOrder}
  currentUserEmail={currentUser?.username || currentUsername || ""}
  currentUserName={currentUser?.name || ""}
  activeAccessLevels={activeAccessLevels}
  onUpsell={() => { setUpsellPackage("practice"); setShowUpsell(true); }}
  onB1Live={() => setPackagePicker({ mode: "live", level: "B1" })}
  onRoundComplete={() => completeDailyTask("pdf")}
  onLevelLocked={(level) =>
    setPackagePicker({ mode: "choose", level })
  }
/>
  </section>
)}
{activeDashboardTab === "vocabulary" && (
  <section className="mb-8">
    <div className="rounded-[2rem] bg-gradient-to-br from-emerald-50 via-blue-50 to-indigo-50 px-3 py-6 sm:px-6">
      <div>
        <h2 className="text-3xl font-black text-slate-900">
  🏆 {selectedMasteryLevel} Ustalık Yolculuğu
</h2>

        <div className="mt-5 flex flex-wrap gap-2">
  {(["A1", "A2", "B1"] as const).map((levelItem) => {
    const hasAccess = activeAccessLevels.includes(levelItem);
    const isActive = selectedMasteryLevel === levelItem;

    return (
      <button
        key={levelItem}
        type="button"
        onClick={() => {
          setSelectedMasteryLevel(levelItem);

          if (!hasAccess) {
            // Kilitli seviye: önce "Dijital paketle aç / Canlı kursu incele" sorulur
            setPackagePicker({ mode: "choose", level: levelItem });
            return;
          }

          setSelectedMasteryThemeId(1);
          resetMasteryTest(1);
        }}
        className={`rounded-full px-4 py-2 text-sm font-black transition ${
          hasAccess
            ? isActive
              ? "bg-emerald-600 text-white shadow-lg"
              : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
            : isActive
            ? "bg-amber-100 text-amber-700 ring-1 ring-amber-200"
            : "bg-slate-100 text-slate-400"
        }`}
      >
        {hasAccess ? "✓" : "🔒"} {levelItem}
      </button>
    );
  })}
</div>
{!activeAccessLevels.includes(selectedMasteryLevel) && (
  <div className="mt-5 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-sm">
    <p className="text-xs font-black uppercase tracking-widest text-amber-700">
      Premium seviye kilitli
    </p>

    <h3 className="mt-2 text-xl font-black text-slate-900">
      {selectedMasteryLevel} Ustalık Testleri seni bekliyor
    </h3>

    <p className="mt-2 text-sm leading-6 text-slate-600">
  Bu seviyedeki Ustalık Testleri şu anda hesabında açık değil.
  {selectedMasteryLevel} dijital paketine geçerek bu seviyedeki tema
  testlerini ve öğrenme yolculuğunu başlatabilirsin.
</p>

<div className="mt-4 flex flex-col gap-2 sm:flex-row">
  <button
    type="button"
    onClick={() => {
      setPackagePicker({ mode: "digital", level: selectedMasteryLevel });

    }}
    className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-black text-white hover:bg-slate-800"
  >
    🚀 Paketi Yükselt
  </button>

  <button
    type="button"
    onClick={() => setPackagePicker({ mode: "live", level: selectedMasteryLevel })}
    className="rounded-xl border border-amber-300 bg-white px-4 py-3 text-sm font-black text-amber-700 hover:bg-amber-50"
  >
    🎓 {selectedMasteryLevel} Canlı Kursunu İncele
  </button>
</div>
  </div>
)}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
 {activeAccessLevels.includes(selectedMasteryLevel) &&
  selectedMasteryLevel === "A1" && (
  <>
    <button
      type="button"
      onClick={() => {
        resetMasteryTest(firstIncompleteThemeId);
        setTimeout(() => {
          document
            .getElementById("mastery-test-area")
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }}
      className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-black text-white shadow-lg shadow-slate-200 hover:bg-slate-800"
    >
      🏆 Hemen Ustalık Testine Başla
    </button>

    <button
      type="button"
      onClick={() => {
        document
          .getElementById("mastery-theme-cards")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className="rounded-2xl border border-emerald-200 bg-white px-6 py-3 text-sm font-black text-emerald-700 hover:bg-emerald-50"
    >
      📚 Temaları İncele
    </button>
  </>
)}
{activeAccessLevels.includes(selectedMasteryLevel) &&
  selectedMasteryLevel === "A2" && (
  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
    <button
      type="button"
      onClick={async () => {
  setSelectedMasteryLevel("A2");
  const { data } = await supabase
    .from("mastery_progress")
    .select("theme_id")
    .eq("student_key", studentKey)
    .eq("level", "A2")
    .eq("status", "completed");
  const completedA2 = (data || []).map((item: any) => item.theme_id);
  setCompletedMasteryThemes(completedA2);
  const startTheme = a2MasteryThemes.find((theme) => !completedA2.includes(theme.id))?.id || 1;
  const questions = getRandomA2MasteryQuestions(startTheme);
  setActiveMasteryQuestions(questions);
  setSelectedMasteryThemeId(startTheme);
  setMasteryIndex(0);
  setMasteryLives(3);
  setMasteryAnswers([]);
  setMasteryFinished(false);
  setMasteryFeedback(null);
  setTimeout(() => {
    document
      .getElementById("mastery-test-area")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 100);
}}
      className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-black text-white shadow-lg shadow-slate-200 hover:bg-slate-800"
    >
      🏆 Hemen A2 Ustalık Testine Başla
    </button>
    <button
      type="button"
      onClick={() => {
        document
          .getElementById("mastery-theme-cards")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className="rounded-2xl border border-emerald-200 bg-white px-6 py-3 text-sm font-black text-emerald-700 hover:bg-emerald-50"
    >
      📚 Temaları İncele
    </button>
  </div>
)}
</div>
      </div>
{activeAccessLevels.includes(selectedMasteryLevel) &&
  selectedMasteryLevel === "B1" && (
    <div className="mt-6 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 shadow-sm">
      <p className="text-xs font-black uppercase tracking-widest text-blue-700">
        Yakında aktif olacak
      </p>

      <h3 className="mt-2 text-2xl font-black text-slate-900">
        {selectedMasteryLevel} Ustalık Testleri hazırlanıyor
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        Bu seviyenin Ustalık Testleri şu anda içerik hazırlık aşamasında.
        Şimdilik ders kayıtları ve PDF materyalleriyle çalışmaya devam
        edebilirsin.
      </p>
    </div>
  )}
      {activeAccessLevels.includes(selectedMasteryLevel) &&
  (selectedMasteryLevel === "A1" || selectedMasteryLevel === "A2") && (
      <>
  {isTelcChampion && (
  <div className="mt-6 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-yellow-50 p-6 shadow-lg">
    <div className="text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl">
        🏆
      </div>

      <h2 className="mt-4 text-3xl font-black text-slate-900">
        TELC Şampiyonu!
      </h2>

      <p className="mt-3 text-sm font-bold leading-6 text-slate-600">
        Tebrikler! 12 temayı ve 36 dersi başarıyla tamamladın.
        Artık A1 temel hazırlık sürecini bitirdin.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-2xl font-black text-emerald-600">12</p>
          <p className="text-xs font-bold text-slate-500">Tema Tamamlandı</p>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-2xl font-black text-blue-600">36</p>
          <p className="text-xs font-bold text-slate-500">Ders Bitirildi</p>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-2xl font-black text-yellow-600">A1</p>
          <p className="text-xs font-bold text-slate-500">Hazırlık Tamam</p>
        </div>
      </div>

      <p className="mt-5 rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-black text-white shadow-lg">
        🎓 Almanca Okulum A1 Ustalık Yolculuğu Tamamlandı
      </p>
    </div>
  </div>
)}
  <div className="mt-6 rounded-3xl border border-yellow-200 bg-gradient-to-br from-yellow-50 via-white to-emerald-50 p-5 shadow-sm">
    <p className="text-xs font-black uppercase tracking-widest text-yellow-700">
      🎖 Mevcut Ünvan
    </p>

    <h3 className="mt-2 text-2xl font-black text-slate-900">
      {masteryBadgeTitle}
    </h3>

    <p className="mt-2 text-sm font-bold text-slate-600">
      {completedThemeCount >= 12
        ? "Tebrikler! En yüksek ünvanı kazandın."
        : `Bir sonraki ünvana ${remainingThemesForBadge} tema kaldı.`}
    </p>
  </div>

  <div
    id="mastery-theme-cards"
    className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
  >
    {(selectedMasteryLevel === "A2" ? a2MasteryThemes : masteryThemes).map((theme) => {
      const isActive = theme.id === selectedMasteryThemeId;
      const isStarterTheme = theme.id <= 6;
const isDevelopmentTheme = theme.id >= 7 && theme.id <= 12;

const hasDevelopmentAccess =
  effectivePackageType === "practice" ||
  effectivePackageType === "master" ||
  hasAnyLiveCourseOrder;

const hasPackageAccess =
  isStarterTheme || (isDevelopmentTheme && hasDevelopmentAccess);

const isPreviousThemeCompleted =
  theme.id === 1 || completedMasteryThemes.includes(theme.id - 1);

const isUnlocked = hasPackageAccess && isPreviousThemeCompleted;
      const isCompleted = completedMasteryThemes.includes(theme.id);
      const progressPercent = getThemeProgressPercent(theme.id);

      return (
        <button
          key={theme.id}
          type="button"
          onClick={() => {
  if (!hasPackageAccess) {
  setMasteryLockModal({
    type: "premium",
    themeId: theme.id,
  });
  return;
}

if (!isPreviousThemeCompleted) {
  setMasteryLockModal({
    type: "sequence",
    themeId: theme.id,
  });
  return;
}

  resetMasteryTest(theme.id);
  setTimeout(() => {
    document
      .getElementById("mastery-test-area")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 100);
}}
          className={`rounded-3xl border p-5 text-left shadow-sm transition ${
            isActive
              ? "border-emerald-300 bg-white ring-4 ring-emerald-100"
              : "border-white/70 bg-white/70 hover:bg-white"
          } ${!isUnlocked ? "cursor-not-allowed opacity-60 grayscale" : ""}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">
                Tema {theme.id}
              </p>

              <h3 className="mt-2 text-lg font-black text-slate-900">
                {theme.title}
              </h3>

              <p className="mt-1 text-xs font-bold text-slate-500">
                {theme.germanTitle}
              </p>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-black ${
                isUnlocked
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {isCompleted
  ? "Tamamlandı"
  : !hasPackageAccess
  ? "Gelişim Paketi"
  : !isPreviousThemeCompleted
  ? "Kilitli"
  : isStarterTheme
  ? "Başlangıç Paketi"
  : "Gelişim Paketi"}
            </span>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs font-black text-slate-500">
              <span>İlerleme</span>
              <span>{progressPercent}%</span>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {theme.lessons.map((lesson) => (
              <div
                key={lesson.number}
                className="rounded-2xl bg-slate-50 px-3 py-2 text-xs font-bold text-slate-600"
              >
                Ders {lesson.number}: {lesson.title}
              </div>
            ))}
          </div>
        </button>
      );
    })}
  </div>
  {masteryLockModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm">
    <div className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-2xl">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-100 to-yellow-200 text-4xl shadow-inner">
        {masteryLockModal.type === "premium" ? "🚀" : "🔒"}
      </div>

      <h2 className="mt-5 text-center text-2xl font-black text-slate-900">
        {masteryLockModal.type === "premium"
          ? "Gelişim Paketi ile Devam Et"
          : "Sıradaki Tema Henüz Kilitli"}
      </h2>

      <p className="mt-3 text-center text-sm font-semibold leading-6 text-slate-600">
        {masteryLockModal.type === "premium"
          ? "Başlangıç Paketi ilk 6 temayı kapsar. Tema 7’den itibaren premium ustalık yolculuğu Gelişim Paketi ile açılır."
          : `Tema ${masteryLockModal.themeId} için önce Tema ${
              masteryLockModal.themeId - 1
            } başarıyla tamamlanmalıdır.`}
      </p>

      <div className="mt-5 rounded-2xl bg-slate-50 p-4">
        {masteryLockModal.type === "premium" ? (
          <div className="space-y-2 text-sm font-bold text-slate-700">
            <p>✓ Tema 7-12 arası premium ustalık testleri</p>
            <p>✓ TELC A1 final tekrar havuzu</p>
            <p>✓ Sağlık, Tatil ve Schreiben temaları</p>
            <p>✓ Şampiyonluk rozetine giden yol</p>
          </div>
        ) : (
          <div className="space-y-2 text-sm font-bold text-slate-700">
            <p>✓ Ustalık yolu sırayla ilerler</p>
            <p>✓ Her tema bir öncekinin üzerine kurulur</p>
            <p>✓ Bu sistem bilgiyi kalıcı hale getirir</p>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-3">
        {masteryLockModal.type === "premium" && (
          <button
            type="button"
            onClick={() => {
              setActiveDashboardTab("packages");
              setMasteryLockModal(null);
            }}
            className="rounded-2xl bg-gradient-to-r from-emerald-600 to-blue-600 px-4 py-3 text-sm font-black text-white shadow-lg transition hover:scale-[1.02] active:scale-[0.98]"
          >
            Gelişim Paketlerini İncele
          </button>
        )}

        <button
          type="button"
          onClick={() => setMasteryLockModal(null)}
          className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-50"
        >
          Tamam, Anladım
        </button>
      </div>
    </div>
  </div>
)}
</>
)}
      {activeAccessLevels.includes(selectedMasteryLevel) &&
  (selectedMasteryLevel === "A1" || selectedMasteryLevel === "A2") &&
  selectedMasteryTheme && (
  <div
  id="mastery-test-area"
  className="-mx-1 mt-8 scroll-mt-6 rounded-[2rem] bg-white px-2 py-6 shadow-sm sm:mx-0 sm:px-6"
>
          {!masteryFinished ? (
            <>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-purple-600">
                    🏆 Ustalık Testi
                  </p>

                  <h3 className="mt-2 text-2xl font-black text-slate-900">
                    Tema {selectedMasteryTheme.id}: {selectedMasteryTheme.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    15 soru · 3 ders · Her dersten en az 3 doğru
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 px-5 py-4 text-center">
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400">
                    Can
                  </p>
                  <p className="mt-1 text-2xl">
                    {"❤️".repeat(masteryLives)}
                    {"🤍".repeat(3 - masteryLives)}
                  </p>
                </div>
              </div>

              {currentMasteryQuestion ? (
                <div className="mt-6">
                  <div className="rounded-3xl border border-slate-100 bg-slate-50 p-2 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-black uppercase tracking-widest text-blue-600">
                        Soru {masteryIndex + 1} / {selectedMasteryQuestions.length}
                      </p>

                      <p className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-600">
                        Ders {currentMasteryQuestion.lessonNumber}
                      </p>
                    </div>

                    <div className="mt-5 h-3 overflow-hidden rounded-full bg-white">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 transition-all"
                        style={{
                          width: `${((masteryIndex + 1) / selectedMasteryQuestions.length) * 100}%`,
                        }}
                      />
                    </div>

                    <div className="mt-5 rounded-3xl bg-white p-4 text-center shadow-sm sm:mt-8 sm:p-6">
                      <p className="text-xs font-black uppercase tracking-widest text-slate-400">
                        Türkçe
                      </p>

                      <h3 className="mt-3 text-lg font-black leading-tight text-slate-900 sm:text-2xl">
  {currentMasteryQuestion.tr}
</h3>

                      <p className="mt-3 text-sm font-bold text-slate-500">
                        {currentMasteryQuestion.lessonTitle}
                      </p>
                    </div>

                    <div className="mt-5 grid gap-3">
                      {currentMasteryQuestion.options.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleMasteryAnswer(option)}
                          disabled={!!masteryFeedback}
                          className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-black text-slate-800 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-80 sm:py-4"
                        >
                          {option}
                        </button>
                      ))}
                    </div>

                    {masteryFeedback === "correct" && (
                      <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-black text-emerald-700">
                        ✅ Harika! Doğru cevap.
                      </div>
                    )}

                    {masteryFeedback === "wrong" && (
                      <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-black text-red-700">
                        ❌ Bu konu Ders {currentMasteryQuestion.lessonNumber} ile ilgili.
                        Dersi tekrar izleyip yeniden denemeni öneriyoruz.
                      </div>
                    )}
                    <button
  type="button"
  onClick={() => resetMasteryTest(selectedMasteryTheme.id)}
  className="mt-5 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black text-slate-700 hover:bg-slate-50"
>
  🔄 Testi Sıfırla
</button>
                  </div>

                  
                </div>
              ) : (
                <div className="mt-6 rounded-3xl bg-slate-50 p-8 text-center">
                  <p className="text-lg font-black text-slate-900">
                    Bu tema için sorular hazırlanıyor.
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-3xl bg-white p-8 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50 text-5xl">
                {isThemePassed ? "🎉" : "🔍"}
              </div>

              <h3 className="mt-5 text-3xl font-black text-slate-900">
                {isThemePassed ? "Ustalık Testi Başarılı!" : "Tekrar Çalışma Zamanı"}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {isThemePassed
                  ? `Tema ${selectedMasteryTheme.id} başarıyla tamamlandı. Bir sonraki temaya geçebilirsin.`
                  : "Bazı derslerde eksiklerin görünüyor. En az 3/5 başarı gereken dersleri tekrar izlemeni öneriyoruz."}
              </p>

              <div className="mx-auto mt-6 grid max-w-3xl gap-3 md:grid-cols-3">
                {selectedMasteryTheme.lessons.map((lesson) => {
                  const score = getLessonScore(lesson.number);
                  const passed = score >= 3;

                  return (
                    <div
                      key={lesson.number}
                      className={`rounded-2xl p-4 ${
                        passed ? "bg-emerald-50" : "bg-red-50"
                      }`}
                    >
                      <p
                        className={`text-xs font-black uppercase tracking-widest ${
                          passed ? "text-emerald-700" : "text-red-700"
                        }`}
                      >
                        Ders {lesson.number}
                      </p>

                      <p className="mt-1 text-2xl font-black text-slate-900">
                        {score}/5
                      </p>

                      <p className="mt-1 text-xs font-bold text-slate-500">
                        {lesson.title}
                      </p>

                      {!passed && (
                        <button
                          type="button"
                          onClick={() => setActiveDashboardTab("lessons")}
                          className="mt-4 w-full rounded-xl bg-white px-3 py-2 text-xs font-black text-red-700 shadow-sm hover:bg-red-100"
                        >
                          📺 Dersi Tekrar İzle
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {isThemePassed && selectedMasteryTheme.id === 6 && !hasAnyLiveCourseOrder && effectivePackageType !== "practice" && effectivePackageType !== "master" && (
  <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-6 text-left shadow-sm">
    <p className="text-xs font-black uppercase tracking-widest text-amber-700">
      🎉 Başlangıç Paketi Tamamlandı
    </p>

    <h3 className="mt-3 text-2xl font-black text-slate-900">
      Almanca yolculuğuna Gelişim Paketi ile devam et
    </h3>

    <p className="mt-3 text-sm leading-6 text-slate-600">
      İlk 6 temayı başarıyla tamamladın. Tema 7’den itibaren Ev & Yaşam,
      Boş Zaman, Ulaşım, Sağlık, Tatil ve TELC hazırlık konuları seni bekliyor.
    </p>

    <button
      type="button"
      onClick={() => {
        setUpsellPackage("practice");
        setShowUpsell(true);
      }}
      className="mt-5 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-black text-white hover:bg-slate-800"
    >
      🚀 Gelişim Paketine Geç
    </button>
  </div>
)}
              {isThemePassed && selectedMasteryTheme.id < masteryThemes.length && (
  <button
    type="button"
    onClick={() => {
      const nextThemeId = selectedMasteryTheme.id + 1;
      setSelectedMasteryThemeId(nextThemeId);
      resetMasteryTest(nextThemeId);

      setTimeout(() => {
        document
          .getElementById("mastery-test-area")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }}
    className="mt-8 mr-3 rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-black text-white hover:bg-emerald-700"
  >
    Sonraki Temaya Geç
  </button>
)}
              <button
                type="button"
                onClick={() => resetMasteryTest(selectedMasteryTheme.id)}
                className="mt-8 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-black text-white hover:bg-slate-800"
              >
                Yeniden Dene
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  </section>
)}
{activeDashboardTab === "materials" && (
  <section className="mb-8 rounded-3xl bg-white p-6 shadow-lg">
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="text-2xl font-black text-slate-900">
          {selectedLevel} çalışma materyalleri
        </h2>
        
      </div>

      <div className="flex flex-wrap gap-2">
        {(["A1", "A2", "B1"] as const).map((levelItem) => {
          const hasAccess = activeAccessLevels.includes(levelItem);

          return (
            <button
              key={levelItem}
              type="button"
              onClick={() => {
                setSelectedLevel(levelItem);
                setSelectedLesson(null);
              }}
              className={`rounded-full px-4 py-2 text-sm font-black transition ${
                selectedLevel === levelItem
                  ? "bg-blue-600 text-white shadow-lg"
                  : hasAccess
                  ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              {hasAccess ? "✓" : "🔒"} {levelItem}
            </button>
          );
        })}
      </div>
    </div>

    <div className="mt-5 flex gap-1 rounded-2xl bg-slate-100 p-1" role="tablist" aria-label="Materyal türü" data-role="materials-switch">
      {([
        ["lessons", "📝 Alıştırmalar"],
        ["grammar", "📘 Konu anlatımları"],
      ] as const).map(([key, label]) => (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={materialsView === key}
          data-role={`materials-view-${key}`}
          onClick={() => setMaterialsView(key)}
          className={`flex-1 rounded-xl px-3 py-2.5 text-sm font-black transition ${
            materialsView === key ? "bg-white text-slate-900 shadow" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          {label}
        </button>
      ))}
    </div>

    {materialsView === "grammar" && (
      <GrammarWorksheets
        level={selectedLevel as "A1" | "A2" | "B1"}
        pkg={worksheetPkg(selectedLevel)}
        levelAccess={activeAccessLevels.includes(selectedLevel)}
        accessExpired={accessExpired}
        onUpsell={(tier) => {
          setUpsellPackage(tier);
          setShowUpsell(true);
        }}
      />
    )}

    {materialsView === "lessons" && isFutureLiveCourseLevel && (
      <div className="mt-6 rounded-3xl border border-blue-200 bg-blue-50 p-5">
        <p className="text-xs font-black uppercase tracking-widest text-blue-700">
          Kurs sürecinde açılacak
        </p>

        <h3 className="mt-2 text-lg font-black text-slate-900">
          {selectedLevel} materyalleri daha sonra yayınlanacak
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Bu seviyedeki PDF materyalleri kurs sürecinde burada yayınlanacaktır.
        </p>
      </div>
    )}

    {!activeAccessLevels.includes(selectedLevel) && (
  <div className="mt-6 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-sm">
    <div className="flex items-start gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-xl text-white shadow-md">
        🔒
      </div>

      <div>
        <p className="text-xs font-black uppercase tracking-widest text-amber-700">
          Premium seviye kilitli
        </p>

        <h3 className="mt-1 text-lg font-black text-slate-900">
          {selectedLevel} PDF materyalleri seni bekliyor
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Bu seviyedeki PDF materyalleri ve çalışma sayfaları şu anda hesabında
          açık değil. Paketi yükselterek ya da {selectedLevel} canlı kursuna
          katılarak bu alandaki materyallere erişebilirsin.
        </p>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              setPackagePicker({ mode: "digital", level: selectedLevel });

            }}
            className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-black text-white hover:bg-slate-800"
          >
            🚀 Paketi Yükselt
          </button>

          <button
  type="button"
  onClick={() => setPackagePicker({ mode: "live", level: selectedLevel })}
  className="mt-5 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 text-sm font-bold text-white hover:from-purple-700 hover:to-blue-700"
>
  🎓 {selectedLevel} Canlı Programını Keşfet
</button>
        </div>
      </div>
    </div>
  </div>
)}
    {materialsView === "lessons" && activeAccessLevels.includes(selectedLevel) &&
  !isFutureLiveCourseLevel &&
  pdfMaterials.length === 0 && (
      <div className="mt-6 rounded-3xl bg-slate-50 p-6 text-sm text-slate-500">
        Bu seviye için henüz PDF materyali eklenmemiş.
      </div>
    )}

    {materialsView === "lessons" && activeAccessLevels.includes(selectedLevel) &&
  !isFutureLiveCourseLevel &&
  pdfMaterials.length > 0 && (
  <div className="mt-6 grid gap-4 lg:grid-cols-2">
    {(["starter", "practice", "master"] as PackageType[])
      .filter((packageGroup) => {
  if (effectivePackageType === "starter") {
    return packageGroup !== "master";
  }

  if (effectivePackageType === "practice") {
    return true;
  }

  if (effectivePackageType === "master") {
    return true;
  }

  return packageGroup === "starter";
})
      .map((packageGroup) => {
        const groupMaterials = pdfMaterials.filter(
          (material) => material.packageType === packageGroup
        );
        const sortedGroupMaterials = [...groupMaterials].sort((a, b) => {
  const aNum = Number(
    String(a.lessonTitle || a.title)
      .trim()
      .match(/^\s*(?:ders\s*)?(\d+)/i)?.[1] || 999
  );

  const bNum = Number(
    String(b.lessonTitle || b.title)
      .trim()
      .match(/^\s*(?:ders\s*)?(\d+)/i)?.[1] || 999
  );

  return aNum - bNum;
});

        if (groupMaterials.length === 0) return null;

        const packageIsOpen =
  hasAnyLiveCourseOrder && packageGroup === "starter"
    ? true
    : canAccessLessonPackage(effectivePackageType, packageGroup);

        return (
          <div
            key={packageGroup}
            className="flex h-[420px] flex-col rounded-3xl border border-slate-200 bg-slate-50 p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-black text-slate-900">
                  {getPackageLabel(packageGroup)} PDF Materyalleri
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  {groupMaterials.length} materyal içerir
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  packageIsOpen
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-indigo-50 text-indigo-700"
                }`}
              >
                {packageIsOpen ? "Açık" : "Premium"}
              </span>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto pr-2">
            {sortedGroupMaterials.map((material) => {
                const canOpen =
  activeAccessLevels.includes(selectedLevel) &&
  canAccessLessonPackage(
                    effectivePackageType,
                    material.packageType
                  ) &&
                  !accessExpired;

                return (
                  <button
                    key={material.id}
                    type="button"
                    onClick={() => {
                      if (!canOpen) {
                        setUpsellPackage(material.packageType);
                        setShowUpsell(true);
                        return;
                      }

                      window.open(material.url, "_blank");
                    }}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      canOpen
                        ? "border-emerald-200 bg-white hover:bg-emerald-50"
                        : "border-slate-200 bg-white hover:border-yellow-300 hover:bg-yellow-50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="line-clamp-1 text-sm font-black text-slate-900">
                        {material.type === "pdf" ? "📄" : "📝"} {material.title}
                      </h4>

                      <span
                        className={`shrink-0 rounded-full px-2 py-1 text-xs font-bold ${
                          canOpen
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-200 text-slate-500"
                        }`}
                      >
                        {canOpen ? "Açık" : "Kilitli"}
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-1 text-xs text-slate-500">
                      Ders: {material.lessonTitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {!packageIsOpen && (
              <button
                type="button"
                onClick={() => {
                  setUpsellPackage(packageGroup);
                  setShowUpsell(true);
                }}
                className="mt-3 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-400 px-4 py-3 text-sm font-black text-slate-950 shadow hover:from-yellow-300 hover:to-orange-300"
              >
                {getPackageLabel(packageGroup)} paketini incele
              </button>
            )}
          </div>
        );
      })}
  </div>
)}
  </section>
)}
{activeDashboardTab === "kamp" && (
  <section className="mb-8 mx-auto max-w-3xl" data-role="kamp-tab">
    <div className="mb-4 flex flex-wrap items-center gap-2" data-role="kamp-levels">
      {(["A1", "A2", "B1"] as const).map((lv) => {
        const ready = CAMP_READY_LEVELS.includes(lv);
        return (
          <button
            key={lv}
            type="button"
            disabled={!ready}
            onClick={() => setCampLevel(lv)}
            aria-pressed={campLevel === lv}
            className={`rounded-full px-4 py-2 text-sm font-black transition ${
              !ready ? "bg-slate-100 text-slate-400" : campLevel === lv ? "bg-emerald-600 text-white shadow" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            {lv}
            {!ready && " · yakında"}
          </button>
        );
      })}
    </div>
    {finoHasLevel(campLevel) ? (
      <ExamCamp
        key={campLevel}
        level={campLevel}
        storageKey={`ao_exam_camp_${campLevel}_${String(currentUser?.username || currentUsername || "guest").toLowerCase()}`}
        sync={!!currentUser?.username}
        doorLimit={canAccessLessonPackage(levelPackages[campLevel] ?? undefined, "practice") ? undefined : 3}
        onOpenTarget={openCampTask}
        onUpsell={() => {
          setUpsellPackage("practice");
          setShowUpsell(true);
        }}
      />
    ) : (
      <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
        <p className="text-4xl" aria-hidden>🏕️</p>
        <h2 className="mt-2 text-2xl font-black text-slate-900">{campLevel} Sınav Kampı</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          20, 30, 40 veya 50 günde {campLevel} sınavına (telc, Goethe, ÖSD) adım adım hazırlan: her gün bir kapı, görevler ve kısa bir kapı sınavı. Kamp {campLevel} paketiyle açılır.
        </p>
        <button
          type="button"
          onClick={() => setPackagePicker({ mode: "choose", level: campLevel })}
          className="mt-4 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-black text-white"
        >
          {campLevel} paketlerine bak
        </button>
      </div>
    )}
  </section>
)}

{activeDashboardTab === "examprep" && (
  <ExamPrepTab
    level={selectedLevel}
    onLevelChange={(lvl) => {
      setSelectedLevel(lvl);
      setSelectedLesson(null);
    }}
    accessLevels={activeAccessLevels}
    accessExpired={accessExpired}
    username={currentUser?.username}
    initial={examPrepInitial}
  />
)}

{activeDashboardTab === "exams" && (
  <section className="mb-8 rounded-3xl bg-white p-6 shadow-lg">
    <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
      Deneme Sınavları
    </h2>

    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {[
  {
    title: "Gelişim Denemeleri",
    count: "2 deneme",
    tier: "practice" as PackageType,
    desc: "Goethe ve TELC formatında resmi örnek sınavlar. Gelişim, Zirve ve Canlı Akademi öğrencilerine açık.",
    href: `/exams/${selectedLevel.toLowerCase()}/list?tier=starter`,
  },
  {
    title: "Zirve Denemeleri",
    count: "+8 deneme (Zirve'de toplam 10)",
    tier: "master" as PackageType,
    desc: "Gerçek sınav formatıyla birebir aynı ileri seviye denemeler. Sadece Zirve paketinde.",
    href: `/exams/${selectedLevel.toLowerCase()}/list?tier=premium`,
  },
].map((examGroup) => {
  // Deneme erişimi seçili seviyedeki pakete göre belirlenir:
  // Başlangıç → yok, Gelişim / Canlı Akademi → 2 deneme, Zirve → 10 deneme.
  const isOpen =
    selectedLevelHasAccess &&
    canAccessLessonPackage(levelPackages[selectedLevel] ?? undefined, examGroup.tier) &&
    !!levelPackages[selectedLevel] &&
    !accessExpired;

  return (
    <div
      key={examGroup.title}
      className={`rounded-3xl border p-5 shadow-sm ${
        isOpen ? "border-emerald-200 bg-emerald-50" : "border-slate-200 bg-slate-50"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-slate-500">
            {selectedLevel} TELC
          </p>
          <h3 className="mt-2 text-xl font-black text-slate-900">{examGroup.title}</h3>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-black ${
          isOpen ? "bg-emerald-600 text-white" : "bg-slate-900 text-white"
        }`}>
          {isOpen ? "Açık" : "🔒 Kilitli"}
        </span>
      </div>
      <p className="mt-3 text-sm font-bold text-slate-700">{examGroup.count}</p>
      <p className="mt-2 text-sm leading-6 text-slate-500">{examGroup.desc}</p>
      <button
        type="button"
        onClick={() => {
  if (isOpen) {
    router.push(examGroup.href);
  } else if (
    examGroup.tier === "master" &&
    levelPackages[selectedLevel] === "practice" &&
    !accessExpired
  ) {
    setShowUpgradeModal(true);
  } else {
    setPackagePicker({ mode: "digital", level: selectedLevel });
  }
}}
        className={`mt-5 w-full rounded-2xl px-4 py-3 text-sm font-black ${
          isOpen
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-gradient-to-r from-yellow-400 to-orange-400 text-slate-950"
        }`}
      >
        {isOpen ? "Denemeleri Gör" : "Paketi İncele"}
      </button>
    </div>
  );
})}
  </div>

    <div className="mt-6 rounded-3xl border border-blue-100 bg-blue-50 p-5">
      <h3 className="text-lg font-black text-slate-900">
        Hangi pakette kaç deneme var?
      </h3>

      <ul className="mt-2 space-y-1 text-sm leading-6 text-slate-600">
        <li>• <strong>Dijital Başlangıç:</strong> deneme sınavı içermez.</li>
        <li>• <strong>Gelişim ve Canlı Akademi:</strong> 2 deneme sınavı.</li>
        <li>• <strong>Zirve:</strong> 10 deneme sınavı.</li>
      </ul>
    </div>

    {showExamNotice && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
        <div className="w-full max-w-xl rounded-[32px] bg-white p-8 shadow-2xl">
          <div className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
            TELC Deneme Merkezi
          </div>

          <h3 className="mt-5 text-3xl font-black text-slate-900">
            Deneme sınavların kurs sürecinde açılacak
          </h3>

          <p className="mt-4 text-base leading-7 text-slate-600">
            TELC formatına uygun dijital deneme sınavları, eğitim sürecinizin
            uygun aşamasında hesabınıza tanımlanacaktır.
          </p>

          <button
            type="button"
            onClick={() => setShowExamNotice(false)}
            className="mt-8 w-full rounded-2xl bg-blue-600 px-5 py-4 text-lg font-black text-white hover:bg-blue-700"
          >
            Tamam
          </button>
        </div>
      </div>
    )}
    {showUpgradeModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
    <div className="w-full max-w-xl rounded-[32px] bg-white p-8 shadow-2xl">
      <div className="inline-flex rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-purple-700">
        {selectedLevel} Zirve Paketi
      </div>
      <h3 className="mt-5 text-3xl font-black text-slate-900">
        Gerçek sınav deneyimi için hazır mısın?
      </h3>
      <p className="mt-4 text-base leading-7 text-slate-600">
        Gelişim'deki her şey devam eder; üstüne 10 tam sınav denemesi, Zirve'ye özel materyaller ve 12 ay erişim gelir.
      </p>
      <div className="mt-4 max-h-[45vh] overflow-y-auto">
        <PackageFeatureList tier="master" level={selectedLevel as "A1" | "A2" | "B1"} onlyPlus tone="purple" />
      </div>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={() => setShowUpgradeModal(false)}
          className="flex-1 rounded-2xl border-2 border-slate-200 py-4 text-sm font-black text-slate-600 hover:bg-slate-50"
        >
          Vazgeç
        </button>
        <button
          type="button"
          onClick={() => {
            setShowUpgradeModal(false);
            openPaytrCheckout(`${selectedLevel.toLowerCase()}-master`);
          }}
          className="flex-1 rounded-2xl bg-purple-600 py-4 text-center text-sm font-black text-white hover:bg-purple-700"
        >
          Zirve'ye Geç →
        </button>
      </div>
    </div>
  </div>
)}
  </section>
)}
{activeDashboardTab === "progress" && (() => {
  const progressLevels = (["A1", "A2", "B1"] as Level[]).filter((level) =>
    activeAccessLevels.includes(level)
  );
  const shownLevel: Level = progressLevel || selectedLevel;
  const {
    statsReady,
    masteryTotal,
    masteryDone,
    wordTotal,
    wordDone,
    cumleTotal,
    cumleDone,
    speakingCounted,
    speakingMember,
    speakingTotal,
    speakingDone,
    overallPercent,
  } = computeLevelProgress(shownLevel);
  const otherStepsDone =
    statsReady && masteryDone === masteryTotal && wordDone === wordTotal && cumleDone === cumleTotal;
  const showSpeakingNudge =
    speakingCounted && !speakingMember && otherStepsDone;
  const maxMinutes = Math.max(30, ...progressStats.activityDays.map((day) => day.minutes));
  const weekTotalMinutes = progressStats.activityDays.reduce((sum, day) => sum + day.minutes, 0);
  const todayTasksDone = visibleDoneCount;

  return (
  <>
  {/* GENEL İLERLEME */}
  <section className="mb-8 rounded-3xl bg-white p-6 shadow-lg">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-xl font-bold text-slate-900">
        {shownLevel} Genel İlerleme
      </h2>

      {progressLevels.length > 1 && (
        <div className="flex gap-2" role="tablist" aria-label="Seviye seç">
          {progressLevels.map((level) => (
            <button
              key={level}
              type="button"
              role="tab"
              aria-selected={shownLevel === level}
              onClick={() => setProgressLevel(level)}
              className={`rounded-full px-4 py-2 text-sm font-black transition ${
                shownLevel === level
                  ? "bg-blue-600 text-white shadow"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      )}
    </div>

    <div className="mt-5 flex items-baseline gap-2">
      <p className="text-4xl font-extrabold text-slate-900">
        {statsReady ? `%${overallPercent}` : "…"}
      </p>
      <p className="text-sm text-slate-500">tamamlandı</p>
    </div>

    <div className="mt-3 h-4 w-full rounded-full bg-slate-200">
      <div
        className="h-4 rounded-full bg-blue-500 transition-all duration-700"
        style={{ width: `${statsReady ? overallPercent : 0}%` }}
      />
    </div>


    {speakingCounted && !speakingMember && !showSpeakingNudge && (
      <p className="mt-2 text-xs text-slate-500">
        Konuşma Kulübü üyeliğin olmadığı için konuşma bölümü henüz ilerlemene eklenmiyor.
      </p>
    )}

    {showSpeakingNudge && (
      <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-black text-amber-900">
            🎙️ Harika! Cümle Çalışması'nı, Ustalık testlerini ve Kelime Arenası'nı tamamladın.
          </p>
          <p className="mt-1 text-sm text-amber-800">
            %100'e ulaşmak ve belge sınavına girebilmek için son adım konuşma.
            Konuşma Kulübü'ne katıl, bir partnerle pratik yaparak konuşma becerini tamamla.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActiveDashboardTab("speaking")}
          className="shrink-0 rounded-xl bg-amber-500 px-5 py-3 text-sm font-black text-slate-950 hover:bg-amber-400"
        >
          Konuşma Kulübü'ne Göz At
        </button>
      </div>
    )}

    {statsReady && (
      <CertificateExamCard
        level={shownLevel}
        percent={overallPercent}
        username={String(currentUser?.username || "").trim().toLowerCase()}
        onUpgrade={() => setPackagePicker({ mode: "choose", level: shownLevel as Level })}
        onOpenDocuments={() => {
          setActiveDashboardTab("document");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    )}

  </section>

  {/* AYRINTILAR */}
  <section className={`mb-8 grid gap-4 sm:grid-cols-2 ${speakingCounted ? "lg:grid-cols-3" : "lg:grid-cols-5"}`}>
    <div className="rounded-3xl bg-white p-6 shadow-lg">
      <p className="text-sm text-slate-500">Cümle Çalışması</p>
      <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
        {cumleTotal > 0 ? `${cumleDone}/${cumleTotal}` : "—"}
      </h2>
      <p className="mt-1 text-xs text-slate-400">{shownLevel} geçilen durak</p>
    </div>

    <div className="rounded-3xl bg-white p-6 shadow-lg">
      <p className="text-sm text-slate-500">Geçilen Ustalık Testi</p>
      <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
        {masteryTotal > 0 ? `${masteryDone}/${masteryTotal}` : "—"}
      </h2>
      <p className="mt-1 text-xs text-slate-400">{shownLevel} temaları</p>
    </div>

    <div className="rounded-3xl bg-white p-6 shadow-lg">
      <p className="text-sm text-slate-500">Kelime Arenası Teması</p>
      <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
        {wordDone}/{wordTotal}
      </h2>
      <p className="mt-1 text-xs text-slate-400">{shownLevel} tamamlanan tema</p>
    </div>

    {speakingCounted && (
      <div className="rounded-3xl bg-white p-6 shadow-lg">
        <p className="text-sm text-slate-500">Konuşma Kulübü Teması</p>
        <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
          {speakingMember ? `${speakingDone}/${speakingTotal}` : "—"}
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          {speakingMember ? `${shownLevel} tamamlanan tema` : "Üyelik gerekli"}
        </p>
      </div>
    )}

    <div className="rounded-3xl bg-white p-6 shadow-lg">
      <p className="text-sm text-slate-500">Bugünkü Görevler</p>
      <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
        {todayTasksDone}/{visibleDailyTasks.length}
      </h2>
      <p className="mt-1 text-xs text-slate-400">Her gün yenilenir</p>
    </div>

    <div className="rounded-3xl bg-white p-6 shadow-lg">
      <p className="text-sm text-slate-500">Günlük Seri</p>
      <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
        {progressStats.activityStreak} 🔥
      </h2>
      <p className="mt-1 text-xs text-slate-400">Üst üste aktif gün</p>
    </div>
  </section>

  {/* HAFTALIK AKTİVİTE */}
  <section className="mb-8 rounded-3xl bg-white p-6 shadow-lg">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h2 className="text-xl font-bold text-slate-900">
        Son 7 Gün · Panelde Aktif Süre
      </h2>
      <p className="text-sm text-slate-500">
        Toplam {weekTotalMinutes} dk
      </p>
    </div>

    {!progressStats.loaded ? (
      <p className="mt-6 text-sm text-slate-400">Yükleniyor...</p>
    ) : (
      <div className="mt-6 flex h-44 items-end gap-3 border-b border-slate-200">
        {progressStats.activityDays.map((day) => {
          const heightPercent = day.minutes > 0 ? Math.max(4, (day.minutes / maxMinutes) * 100) : 0;
          const isToday = day.label === "Bugün";

          return (
            <div key={day.key} className="group relative flex h-full flex-1 flex-col items-center justify-end">
              <div className="pointer-events-none absolute -top-2 left-1/2 z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-xs font-semibold text-white opacity-0 shadow transition group-hover:opacity-100">
                {day.minutes} dk
              </div>
              {isToday && day.minutes > 0 && (
                <p className="mb-1 text-xs font-bold text-slate-700">{day.minutes} dk</p>
              )}
              <div
                className="w-full max-w-[44px] rounded-t-[4px] bg-blue-500 transition-all duration-500"
                style={{ height: `${heightPercent}%` }}
              />
            </div>
          );
        })}
      </div>
    )}

    {progressStats.loaded && (
      <div className="mt-2 flex gap-3">
        {progressStats.activityDays.map((day) => (
          <p
            key={day.key}
            className={`flex-1 text-center text-xs ${
              day.label === "Bugün" ? "font-bold text-slate-700" : "text-slate-400"
            }`}
          >
            {day.label}
          </p>
        ))}
      </div>
    )}
  </section>
</>
  );
})()}

    </div>

    <div className="hidden">
      <div>
        <p className="text-2xl font-bold">{streak}</p>
        <p className="text-xs opacity-80">Günlük Seri 🔥</p>
        <div className="mt-4">
  <p className="text-sm opacity-80">Seviye</p>
  <p className="text-xl font-bold">
    Level {level} – {levelLabel}
  </p>
<header className="mb-6 rounded-3xl bg-gradient-to-r from-blue-500 to-indigo-400 p-6 text-white shadow-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold">
  Guten Morgen, {currentUser.name || currentUser.label || currentUser.username} 👋
</h1>

<p className="mt-1 text-sm opacity-90">
  Almanca öğrenme yolculuğuna devam edelim.
</p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 sm:inline-flex"
            >
              Çıkış Yap
            </button>
          </div>
        </header>
        <div className="mb-4 flex justify-end sm:hidden">
  <button
    type="button"
    onClick={handleLogout}
    className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
  >
    Çıkış Yap
  </button>
</div>
        <div className="mb-6 rounded-3xl bg-gradient-to-r from-emerald-500 to-blue-600 p-6 text-white shadow-xl">
  <p className="text-sm font-bold uppercase tracking-widest text-white/80">
  {activeLiveOrder ? "CANLI PROGRAM AKTİF" : "DİJİTAL PAKET AKTİF"}
</p>

<h2 className="mt-2 text-2xl font-black">
  {activeLiveOrder
    ? `${selectedLevel} Canlı Programın Devam Ediyor`
    : `${selectedLevel} ${getPackageLabel(
        effectivePackageType
      )} Paketin Aktif`}
</h2>

<p className="mt-2 text-sm text-white/90">
  {activeLiveOrder
    ? "Canlı dersler, öğretmen destekli görevler ve premium çalışma sistemiyle TELC sürecine devam ediyorsun."
    : "PDF materyaller, TELC denemeleri ve dijital çalışma sistemiyle Almanca gelişimini sürdürebilirsin."}
</p>

  <div className="mt-4 flex gap-3">
    <button className="rounded-xl bg-white px-4 py-2 text-sm font-black text-slate-900">
      ▶ Devam Et
    </button>

    <button className="rounded-xl border border-white/40 px-4 py-2 text-sm font-black">
      📊 İlerlememi Gör
    </button>
  </div>
  <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-5">
  <p className="text-sm font-bold text-slate-500">
    Genel İlerleme
  </p>

  <div className="mt-3 h-3 w-full rounded-full bg-slate-800">
    <div className="h-3 w-[45%] rounded-full bg-emerald-500"></div>
  </div>

  <p className="mt-2 text-xs text-slate-400">
    %45 tamamlandı
  </p>
</div>
</div>

        <section className="mb-6 grid gap-3 md:grid-cols-3">
          {LEVELS.map((level) => {
            const hasClass = userClasses.some((item) => item.level === level);
            const isSelected = selectedLevel === level;

            return (
              <button
                key={level}
                type="button"
                onClick={() => {
                  setSelectedLevel(level);
                  setSelectedLesson(null);
                  setShowUpsell(false);
                }}
                className={`rounded-2xl border p-5 text-left transition ${
                  isSelected
                    ? "border-emerald-400 bg-emerald-500/20"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-black">{level}</h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-black ${
                      hasClass
                        ? "bg-emerald-500/20 text-emerald-200"
                        : "bg-slate-700 text-slate-500"
                    }`}
                  >
                    {hasClass ? "Açık" : "Kilitli"}
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-500">
                  {hasClass
                    ? "Bu seviyedeki sınıf derslerinize erişebilirsiniz."
                    : "Bu seviye için henüz erişiminiz yok."}
                </p>
              </button>
            );
          })}
        </section>

        {isWaitingPaymentOrActivation && (
  <section className="mb-6 rounded-3xl border border-blue-400/30 bg-blue-400/10 p-6 text-blue-50 shadow-xl">
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      
      <div>
        <p className="text-sm font-black uppercase tracking-widest text-blue-200">
          Ödemen tamamlanmadı
        </p>

        <h2 className="mt-2 text-xl font-black">
          Seçtiğin paket seni bekliyor ⏳
        </h2>

        <p className="mt-2 text-sm text-blue-100">
          Ödemeni tamamladığında erişimin otomatik olarak açılır, admin
          onayı beklemene gerek yok.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <button
          type="button"
          onClick={handleContinuePayment}
          className="rounded-2xl bg-yellow-400 px-5 py-3 text-sm font-black text-slate-950 shadow-lg hover:bg-yellow-300"
        >
          💳 Ödemeyi Tekrar Aç
        </button>

        <a
          href={`https://wa.me/905013434419?text=${encodeURIComponent(
            `Merhaba, ödeme sürecinde bir sorun yaşıyorum. Kullanıcı: ${currentUser.username}`
          )}`}
          target="_blank"
          className="rounded-2xl border border-blue-300/40 bg-white/10 px-5 py-3 text-center text-sm font-black text-white shadow-lg hover:bg-white/20"
        >
          Ödemede sorun mu var? Bize yaz
        </a>
      </div>
    </div>
  </section>
)}

        {!studentAccess && !isWaitingPaymentOrActivation && (
          <section className="mb-6 rounded-3xl border border-yellow-400/30 bg-yellow-400/10 p-5 text-yellow-50">
            <h2 className="text-lg font-black">
              Henüz bir sınıfa atanmadınız
            </h2>

            <p className="mt-2 text-sm text-yellow-100">
              Satın alma sonrası erişiminiz admin tarafından aktif edilince ders
              kayıtlarınız burada görünecektir.
            </p>
          </section>
        )}
        <section className="mb-8 rounded-3xl border bg-white p-5 shadow-sm">
  <div className="mb-5">
    <h2 className="text-xl font-bold text-slate-900">
      Ders Paneli
    </h2>
  </div>

  <div className="mb-6 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 p-4 text-white shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm opacity-90">Günlük Devam Serin</p>
        <p className="text-2xl font-bold">{streak} gün 🔥</p>
      </div>

      <div className="text-right text-sm">
        {streak === 1 && "Başlangıç yaptın"}
        {streak >= 2 && streak < 5 && "Devam et"}
        {streak >= 5 && "Harika gidiyorsun"}
      </div>
    </div>
  </div>

  {inactiveDays >= 2 && (
    <div className="mb-6 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 p-4 text-white shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-90">Dikkat!</p>
          <p className="text-lg font-bold">
            {inactiveDays} gündür çalışmadın
          </p>
        </div>
      </div>
    </div>
  )}
  </section>
  <div className="mb-6 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 p-4 text-white shadow-lg">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm opacity-90">
          {inactiveDays} gündür çalışmadın
        </p>
        <p className="text-lg font-bold">
          TELC hedefinden uzaklaşıyorsun ⚠️
        </p>
      </div>

      <button
        onClick={() => {
  localStorage.removeItem("last_selected_lesson");
  localStorage.removeItem(`opened_lesson_count_${currentUsername}`);

  localStorage.removeItem(taskStorageKey);

  localStorage.removeItem("user_streak");
  localStorage.removeItem("last_active_date");

  setLastLesson(null);
  setSelectedLesson(null);
  setCompletedTasks({
    watch: false,
    cumle: false,
    lesson: false,
    pdf: false,
    speaking: false,
  });
  setStreak(0);
  setLastActiveDate(null);

}}
        className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-red-600"
      >
        Tekrar Başla
      </button>
    </div>
  </div>


        {effectivePackageType &&
          upgradeOffers.length > 0 &&
          !isWaitingPaymentOrActivation && (
            <section
              id="upgrade-box"
              className="mb-6 rounded-3xl border border-yellow-400/30 bg-yellow-400/10 p-5 text-yellow-50 shadow-xl"
            >
              <p className="text-sm font-black uppercase tracking-widest text-yellow-200">
                Daha fazla içerik aç
              </p>

              <h2 className="mt-2 text-xl font-black">
                🚀 {selectedLevel} paketini yükselt
              </h2>

              <p className="mt-2 text-sm text-yellow-100">
                Şu anda {getPackageLabel(effectivePackageType)} paketindesiniz.
                Daha fazla TELC denemesi, offline ders ve çalışma materyali
                için paketinizi yükseltebilirsiniz.
              </p>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {upgradeOffers.map((offer) => (
                  <div
                    key={offer.type}
                    className="rounded-2xl border border-white/10 bg-slate-950/40 p-5"
                  >
                    <h3 className="text-lg font-black text-white">
                      {offer.title}
                    </h3>

                    <p className="mt-2 text-sm text-yellow-100">
                      {offer.text}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleUpgrade(offer.type)}
                      className="mt-4 w-full rounded-xl bg-yellow-400 px-4 py-3 text-sm font-black text-slate-950 shadow-lg shadow-yellow-400/30 hover:bg-yellow-300"
                    >
                      {offer.title}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

        {showUpsell && (
  <section
    id="upgrade-box"
    className="mb-6 rounded-3xl border border-yellow-300 bg-yellow-50 p-6 text-slate-900 shadow-xl"
  >
    <p className="text-sm font-black uppercase tracking-widest text-yellow-600">
      🔒 Bu içerik {getPackageLabel(upsellPackage)} paketinde
    </p>

    <h2 className="mt-2 text-2xl font-black">
      {getPackageLabel(upsellPackage)} paketine geçerek daha fazla içeriği aç
    </h2>

    <div className="mt-4">
      <PackageFeatureList tier={(upsellPackage === "master" ? "master" : "practice")} level={selectedLevel as "A1" | "A2" | "B1"} onlyPlus={selectedLevelHasAccess} />
    </div>

    <button
      type="button"
      onClick={() => handleUpgrade(upsellPackage)}
      className="mt-6 w-full rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-400 px-5 py-4 text-sm font-black text-slate-950 shadow-lg hover:from-yellow-300 hover:to-orange-300"
    >
      {selectedLevelHasAccess
  ? `🚀 ${getPackageLabel(upsellPackage)} Paketine Yükselt`
  : `🚀 ${selectedLevel} Gelişim Paketini Aç`}
    </button>
  </section>
)}
</div>
</div>
</div>
</div>
{/* Duyurular aktif öğrencilere de gösterilsin (önceden sadece süresi dolanlara çıkıyordu) */}
<AnnouncementPopup userEmail={currentUser?.username || ""} />
{/* Gelişim %50 penceresi 17 Aralık 2026'da kampanyayla birlikte kaldırıldı; yerine A1 canlı kurs duyurusu
    (canlı kurs öğrencisi olmayanlara, oturum başına bir kez). */}
{ordersReady && !hasA1CourseOrder && !hasAnyLiveCourseOrder && (
  <A1CampaignPopup
    userEmail={String(currentUser?.username || "").trim().toLowerCase()}
  />
)}
<PaytrCheckoutModal
  open={!!paytrCheckoutSlug}
  slug={paytrCheckoutSlug}
  username={currentUser?.username || ""}
  onClose={() => setPaytrCheckoutSlug(null)}
  onSuccess={() => {
    setPaytrCheckoutSlug(null);
    window.location.reload();
  }}
/>
{packagePicker && (
  <PackagePickerModal
    mode={packagePicker.mode}
    defaultLevel={packagePicker.level}
    levelPackages={levelPackages}
    freeStartRenewLevels={expiredLevels}
    onFreeStart={handleFreeStarterStart}
    onClose={() => setPackagePicker(null)}
    onSelect={(slug) => {
      setPackagePicker(null);
      openPaytrCheckout(slug);
    }}
  />
)}
<FinoTour
  open={showFinoTour}
  name={welcomeFirstName}
  variant={hasAnyLiveCourseOrder ? "live" : isDigitalStarterStudent ? "starter" : "paid"}
  onClose={closeFinoTour}
  onGoTab={(tab) => {
    setActiveDashboardTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }}
/>
{showWhatsAppButton && <WhatsAppLink />}
</main>
  );
}
function SinavHocasiPanel({ currentUser, speakingProgress, setSpeakingTeşvikMesaj }: any) {
  const [talepGonderildi, setTalepGonderildi] = React.useState(false);
  const [atananHoca, setAtananHoca] = React.useState<string | null>(null);
  const [hocaTelefon, setHocaTelefon] = React.useState<string>("");
  const [sinavSonucu, setSinavSonucu] = React.useState<string>("");
  const [yukleniyor, setYukleniyor] = React.useState(false);
  const [hocaOlarakAtananlar, setHocaOlarakAtananlar] = React.useState<any[]>([]);

  React.useEffect(() => {
    if (!currentUser) return;

    // Kendi sınav talebini kontrol et
    supabase
      .from("speaking_sinav_talepleri")
      .select("*")
      .eq("username", currentUser.username)
      .eq("sinav_tema_no", speakingProgress.current_tema)
      .eq("level", speakingProgress.level || "A1")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setTalepGonderildi(true);
          if (data.atanan_hoca) setAtananHoca(data.atanan_hoca);
          if (data.hoca_telefon) setHocaTelefon(data.hoca_telefon);
          if (data.sonuc === "gecti") setSinavSonucu("gecti");
          if (data.sonuc === "kaldi") setSinavSonucu("kaldi");
        }
      });

    // Hoca olarak atandığın talepleri kontrol et
    supabase
      .from("speaking_sinav_talepleri")
      .select("*")
      .eq("atanan_hoca", currentUser.username)
      .eq("durum", "bekliyor")
      .then(({ data }) => {
        if (data && data.length > 0) setHocaOlarakAtananlar(data);
      });
  }, []);

  return (
    <div className="space-y-4">

      {/* Hoca olarak atandığın sınavlar */}
      {hocaOlarakAtananlar.length > 0 && (
        <div className="rounded-2xl bg-yellow-50 border border-yellow-200 p-5">
          <p className="text-xs font-black text-yellow-700 uppercase tracking-wider mb-3">
            🎓 Sınav Yapacağın Öğrenciler
          </p>
          {hocaOlarakAtananlar.map((talep) => (
            <div key={talep.id} className="rounded-2xl bg-white border border-yellow-100 p-4 mb-3">
              <p className="font-black text-slate-900 mb-1">👤 {talep.username}</p>
              <p className="text-xs text-slate-500 mb-2">{talep.level || "A1"} · Tema {getSpeakingStepLabel(talep.level || "A1", talep.sinav_tema_no)} sınavı</p>
              {talep.ogrenci_telefon && (
                <button
                  type="button"
                  onClick={() => window.open("https://wa.me/" + talep.ogrenci_telefon.replace(/\D/g, ""), "_blank")}
                  className="mb-3 w-full rounded-xl bg-green-500 px-4 py-2 text-sm font-black text-white"
                >
                  📲 Öğrenciyle WhatsApp&apos;tan İletişime Geç
                </button>
              )}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={async () => {
                    const ogrenci = talep.username;
                    const sinavTemaNo = getSpeakingThemeNumber(talep.level || "A1", talep.sinav_tema_no);
                    const rozet =
                      sinavTemaNo >= 12 ? "🏆 Konuşma Şampiyonu"
                      : sinavTemaNo >= 9 ? "🥇 Altın Konuşmacı"
                      : sinavTemaNo >= 6 ? "🥈 Gümüş Konuşmacı"
                      : "🥉 Bronz Konuşmacı";

                    const { data: ogrenciProg } = await supabase
                      .from("speaking_progress")
                      .select("*")
                      .eq("username", ogrenci)
                      .eq("level", talep.level || "A1")
                      .maybeSingle();

                    if (ogrenciProg) {
                      await supabase.from("speaking_progress")
                        .update({
                          current_tema: talep.sinav_tema_no + 1,
                          current_gorev: 1,
                          sinav_bekleniyor: false,
                          son_sinav_tema: talep.sinav_tema_no,
                          rozet,
                        })
                        .eq("id", ogrenciProg.id);
                    }

                    await supabase.from("speaking_sinav_talepleri")
                      .update({ durum: "tamamlandi", sonuc: "gecti" })
                      .eq("id", talep.id);

                    await supabase.from("speaking_exams").insert({
                      username: ogrenci,
                      level: talep.level || "A1",
                      sinav_tema_no: talep.sinav_tema_no,
                      gecti: true,
                    });

                    setHocaOlarakAtananlar(prev => prev.filter(t => t.id !== talep.id));
                    setSpeakingTeşvikMesaj({
                      icon: "🎉",
                      baslik: "Sınav Kaydedildi!",
                      mesaj: `${ogrenci} geçti olarak işaretlendi. Rozet: ${rozet}`,
                      renk: "from-emerald-500 to-teal-500",
                    });
                  }}
                  className="rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-black text-white hover:bg-emerald-700"
                >
                  ✅ Geçti
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const ogrenci = talep.username;

                    await supabase.from("speaking_sinav_talepleri")
                      .update({ durum: "tamamlandi", sonuc: "kaldi" })
                      .eq("id", talep.id);

                    await supabase.from("speaking_exams").insert({
                      username: ogrenci,
                      level: talep.level || "A1",
                      sinav_tema_no: talep.sinav_tema_no,
                      gecti: false,
                    });

                    setHocaOlarakAtananlar(prev => prev.filter(t => t.id !== talep.id));
                    setSpeakingTeşvikMesaj({
                      icon: "📚",
                      baslik: "Sınav Kaydedildi",
                      mesaj: `${ogrenci} kaldı olarak işaretlendi.`,
                      renk: "from-red-500 to-orange-500",
                    });
                  }}
                  className="rounded-2xl bg-red-500 px-4 py-3 text-sm font-black text-white hover:bg-red-600"
                >
                  ❌ Kaldı
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sınav sonucu bildirimi */}
      {sinavSonucu === "gecti" && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center">
          <div className="text-4xl mb-2">🎉</div>
          <p className="font-black text-emerald-800 text-lg">Sınavı Geçtin!</p>
          <p className="text-sm text-slate-600 mt-2">Tebrikler! Bir sonraki temaya geçebilirsin.</p>
        </div>
      )}
      {sinavSonucu === "kaldi" && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-5 text-center">
          <div className="text-4xl mb-2">💪</div>
          <p className="font-black text-red-800 text-lg">Bu Sefer Olmadı</p>
          <p className="text-sm text-slate-600 mt-2">Tekrar çalışıp yeni bir sınav hocası talep edebilirsin.</p>
        </div>
      )}

      {/* Kendi sınav talebi */}
      {atananHoca ? (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center">
          <div className="text-3xl mb-3">🎓</div>
          <p className="font-black text-emerald-800">Sınav Hocan Atandı!</p>
          <p className="text-sm text-slate-600 mt-2">{atananHoca}</p>
          <p className="text-xs text-slate-500 mt-2">Sınav hocan seninle iletişime geçecek.</p>
          {hocaTelefon && (
            <button
              type="button"
              onClick={() => window.open("https://wa.me/" + hocaTelefon.replace(/\D/g, ""), "_blank")}
              className="mt-3 w-full rounded-xl bg-green-500 px-4 py-2 text-sm font-black text-white"
            >
              📲 Hocana WhatsApp&apos;tan Yaz
            </button>
          )}
        </div>
      ) : talepGonderildi ? (
        <div className="rounded-2xl bg-blue-50 border border-blue-200 p-5 text-center">
          <div className="text-3xl mb-3">⏳</div>
          <p className="font-black text-blue-800">Sınav Hocası Bekleniyor</p>
          <p className="text-sm text-slate-500 mt-2">Talebini aldık. Admin en kısa sürede bir sınav hocası atayacak.</p>
        </div>
      ) : (
        <button
          type="button"
          disabled={yukleniyor}
          onClick={async () => {
            if (!currentUser) return;
            setYukleniyor(true);
            // Öğrencinin telefonunu speaking_requests'ten çek
const { data: reqData } = await supabase
  .from("speaking_requests")
  .select("telefon")
  .eq("user_email", currentUser.username)
  .order("created_at", { ascending: false })
  .limit(1)
  .maybeSingle();

const { error } = await supabase.from("speaking_sinav_talepleri").insert({
  username: currentUser.username,
  level: speakingProgress.level || "A1",
  sinav_tema_no: speakingProgress.current_tema,
  durum: "bekliyor",
  ogrenci_telefon: reqData?.telefon || "",
});
            if (error) {
              alert("Hata: " + error.message);
              setYukleniyor(false);
              return;
            }
            setYukleniyor(false);
            setTalepGonderildi(true);
          }}
          className="w-full rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-400 px-4 py-4 text-sm font-black text-slate-900 hover:opacity-90 disabled:opacity-50"
        >
          {yukleniyor ? "Gönderiliyor..." : "🎓 Sınav Hocası Talep Et"}
        </button>
      )}
    </div>
  );
}