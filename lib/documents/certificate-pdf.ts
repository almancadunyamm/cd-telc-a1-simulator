// Kurs tamamlama sertifikası (Zertifikat / Sertifika) — kullanıcının gönderdiği tasarımın vektör hâli.
// Örnek sertifikalar (public/belge/ornek-sertifika-*.pdf) ve sınavı geçen öğrencinin gerçek sertifikası
// (lib/certificate/server.ts → renderCertificateRow) bu şablondan üretilir.

import fs from "fs/promises";
import path from "path";
import { PDFDocument, rgb, degrees, type PDFFont, type PDFPage, type RGB } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import QRCode from "qrcode";

export type CertificateLanguage = "de" | "tr";

export type CertificateData = {
  language: CertificateLanguage;
  level: string;
  lastName: string;
  firstName: string;
  birthDate: string; // 15.03.1995
  birthPlace: string;
  written: { total: number; parts: [number, number, number, number] }; // Lesen, Sprachbausteine, Hören, Schreiben
  oral: { total: number; parts: [number, number, number] }; // Präsentation, Diskussion, Problemlösung
  sum: number;
  grade: string;
  examDate: string;
  participantNo: string;
  issueDate: string;
  verifyUrl: string;
  sample?: boolean;
  revoked?: boolean;
};

const ASSETS = path.join(process.cwd(), "lib", "documents", "assets");
const NAVY = rgb(0.067, 0.153, 0.294); // #11274B
const NAVY2 = rgb(0.18, 0.33, 0.52); // #2E5485
const GOLD = rgb(0.80, 0.64, 0.36); // #CCA35C
const BEIGE = rgb(0.937, 0.914, 0.867); // #EFE9DD
const BEIGE_D = rgb(0.86, 0.80, 0.69);
const BLUEGRAY = rgb(0.89, 0.91, 0.94);
const TEXT = rgb(0.13, 0.16, 0.22);
const MUTED = rgb(0.38, 0.42, 0.48);
const LINE = rgb(0.78, 0.8, 0.84);

const T = {
  de: {
    brandSub: "ONLINE SPRACHKURSE",
    tagline: ["DEUTSCH", "LERNEN", "WEITER", "KOMMEN"],
    title: "Zertifikat",
    course: (lv: string) => `Deutsch ${lv}`,
    desc: (lv: string) => ["Bescheinigung über den erfolgreichen Abschluss", `des Deutschkurses auf dem Niveau ${lv}`],
    lastName: "Name",
    firstName: "Vorname",
    birthDate: "Geburtsdatum",
    birthPlace: "Geburtsort",
    written: "Schriftliche Prüfung",
    writtenParts: ["Leseverstehen", "Sprachbausteine", "Hörverstehen", "Schriftlicher Ausdruck"],
    oral: "Mündliche Prüfung",
    oralParts: ["Präsentation", "Diskussion", "Problemlösung"],
    sum: "Summe",
    points: "Punkte",
    grade: "Prädikat",
    examDate: "Datum der Prüfung",
    participantNo: "Teilnehmernummer",
    issueDate: "Datum der Ausstellung",
    signRole: ["Geschäftsführung", "Almanca Okulum"],
    qr: ["Scannen Sie den Code,", "um die Echtheit dieses", "Zertifikats zu überprüfen."],
    seal: ["ALMANCA OKULUM", "ONLINE SPRACHKURSE"],
    stamp: "MUSTER",
    footer: "Kein Sprachzertifikat einer Prüfungsinstitution (z. B. telc, Goethe).",
  },
  tr: {
    brandSub: "ÇEVRİM İÇİ DİL KURSLARI",
    tagline: ["ALMANCA", "ÖĞREN", "İLERİ", "GİT"],
    title: "Sertifika",
    course: (lv: string) => `Almanca ${lv}`,
    desc: (lv: string) => [`${lv} seviyesindeki Almanca kursunun`, "başarıyla tamamlandığını gösteren belge"],
    lastName: "Soyadı",
    firstName: "Adı",
    birthDate: "Doğum Tarihi",
    birthPlace: "Doğum Yeri",
    written: "Yazılı Sınav",
    writtenParts: ["Okuduğunu Anlama", "Dil Yapıları", "Dinlediğini Anlama", "Yazılı Anlatım"],
    oral: "Sözlü Sınav",
    oralParts: ["Sunum", "Tartışma", "Problem Çözme"],
    sum: "Toplam",
    points: "Puan",
    grade: "Derece",
    examDate: "Sınav Tarihi",
    participantNo: "Katılımcı No",
    issueDate: "Düzenlenme Tarihi",
    signRole: ["Kurum Müdürü", "Almanca Okulum"],
    qr: ["Bu sertifikanın gerçekliğini", "kontrol etmek için", "karekodu okutun."],
    seal: ["ALMANCA OKULUM", "ÇEVRİM İÇİ DİL KURSLARI"],
    stamp: "ÖRNEK",
    footer: "Bu sertifika telc, Goethe gibi sınav kurumlarının dil sertifikası değildir.",
  },
};

type Fonts = { reg: PDFFont; semi: PDFFont; bold: PDFFont };

async function loadFonts(doc: PDFDocument): Promise<Fonts> {
  doc.registerFontkit(fontkit);
  const read = (f: string) => fs.readFile(path.join(ASSETS, f));
  const [a, b, c] = await Promise.all([read("NotoSans_400Regular.ttf"), read("NotoSans_600SemiBold.ttf"), read("NotoSans_700Bold.ttf")]);
  const opt = { subset: false };
  return { reg: await doc.embedFont(a, opt), semi: await doc.embedFont(b, opt), bold: await doc.embedFont(c, opt) };
}

const H = 841.89;
const W = 595.28;
// Tasarımdaki gibi üstten ölçülen y → pdf koordinatı
const Y = (top: number) => H - top;

function text(page: PDFPage, s: string, x: number, top: number, font: PDFFont, size: number, color: RGB = TEXT) {
  page.drawText(s, { x, y: Y(top), size, font, color });
}
function textRight(page: PDFPage, s: string, right: number, top: number, font: PDFFont, size: number, color: RGB = TEXT) {
  page.drawText(s, { x: right - font.widthOfTextAtSize(s, size), y: Y(top), size, font, color });
}
function textCenter(page: PDFPage, s: string, cx: number, top: number, font: PDFFont, size: number, color: RGB = TEXT) {
  page.drawText(s, { x: cx - font.widthOfTextAtSize(s, size) / 2, y: Y(top), size, font, color });
}
function spaced(page: PDFPage, s: string, x: number, top: number, font: PDFFont, size: number, gap: number, color: RGB) {
  let cx = x;
  for (const ch of s) {
    page.drawText(ch, { x: cx, y: Y(top), size, font, color });
    cx += font.widthOfTextAtSize(ch, size) + gap;
  }
  return cx - gap;
}
function spacedWidth(s: string, font: PDFFont, size: number, gap: number) {
  return [...s].reduce((w, ch) => w + font.widthOfTextAtSize(ch, size) + gap, 0) - gap;
}

// Açık kitap: lacivert kapak + altın sayfalar (logo ve mühürde)
function drawBook(page: PDFPage, x: number, top: number, w: number) {
  const s = w / 100;
  const o = { x, y: Y(top) };
  // kapak
  page.drawSvgPath(
    `M0 ${14 * s} L${10 * s} ${14 * s} L${10 * s} ${58 * s} C${24 * s} ${55 * s} ${38 * s} ${57 * s} ${50 * s} ${64 * s} C${62 * s} ${57 * s} ${76 * s} ${55 * s} ${90 * s} ${58 * s} L${90 * s} ${14 * s} L${100 * s} ${14 * s} L${100 * s} ${70 * s} L${58 * s} ${70 * s} C${55 * s} ${74 * s} ${45 * s} ${74 * s} ${42 * s} ${70 * s} L0 ${70 * s} Z`,
    { ...o, color: NAVY },
  );
  // sol sayfa (altın) + sağ sayfa (lacivert)
  page.drawSvgPath(`M${15 * s} ${4 * s} C${28 * s} ${2 * s} ${40 * s} ${6 * s} ${47 * s} ${14 * s} L${47 * s} ${58 * s} C${38 * s} ${52 * s} ${27 * s} ${50 * s} ${15 * s} ${52 * s} Z`, {
    ...o,
    color: GOLD,
  });
  page.drawSvgPath(`M${85 * s} ${4 * s} C${72 * s} ${2 * s} ${60 * s} ${6 * s} ${53 * s} ${14 * s} L${53 * s} ${58 * s} C${62 * s} ${52 * s} ${73 * s} ${50 * s} ${85 * s} ${52 * s} Z`, {
    ...o,
    color: NAVY,
  });
}

function star(page: PDFPage, cx: number, cyTop: number, r: number, color: RGB) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    pts.push(`${(Math.cos(a) * rr).toFixed(2)} ${(Math.sin(a) * rr).toFixed(2)}`);
  }
  page.drawSvgPath(`M${pts.join(" L")} Z`, { x: cx, y: Y(cyTop), color });
}

// Tablo satırı simgeleri (ince çizgi)
function icon(page: PDFPage, kind: number, cx: number, cyTop: number) {
  const o = { x: cx - 7, y: Y(cyTop - 6), borderColor: NAVY, borderWidth: 0.8 };
  const paths = [
    "M1 2 C4 1 6 2 7 3 C8 2 10 1 13 2 L13 11 C10 10 8 11 7 12 C6 11 4 10 1 11 Z M7 3 L7 12", // kitap
    "M2 1 L12 1 L12 12 L2 12 Z M4 4 L10 4 M4 6.5 L10 6.5 M4 9 L8 9", // liste
    "M2 9 C2 1 12 1 12 9 M1 8 L3.5 8 L3.5 12 L1 12 Z M10.5 8 L13 8 L13 12 L10.5 12 Z", // kulaklık
    "M2 12 L3 9 L10 2 L12 4 L5 11 Z M9 3 L11 5", // kalem
    "M1 2 L13 2 L13 9 L6 9 L3 12 L3 9 L1 9 Z", // konuşma
    "M5 6 C2.5 6 2.5 2 5 2 C7.5 2 7.5 6 5 6 Z M1 12 C1 8 9 8 9 12 M10 6 C12 6 12 3 10 3 M10 8 C12 8 13.5 9.5 13.5 12", // kişiler
    "M7 1 C3 1 2 5 4 7.5 C5 8.5 5 9.5 5 10 L9 10 C9 9.5 9 8.5 10 7.5 C12 5 11 1 7 1 Z M5.5 12 L8.5 12", // ampul
  ];
  page.drawSvgPath(paths[kind], o);
}

function drawQr(page: PDFPage, value: string, x: number, top: number, size: number) {
  const qr = QRCode.create(value, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  const cell = size / n;
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      if (qr.modules.get(r, c))
        page.drawRectangle({ x: x + c * cell, y: Y(top + (r + 1) * cell), width: cell + 0.05, height: cell + 0.05, color: rgb(0.05, 0.08, 0.15) });
}

// Daire üzerine yazı (mühür)
function arcText(page: PDFPage, s: string, cx: number, cyTop: number, r: number, font: PDFFont, size: number, bottom: boolean) {
  const chars = [...s];
  const widths = chars.map((ch) => font.widthOfTextAtSize(ch, size) + size * 0.18);
  const total = widths.reduce((a, b) => a + b, 0);
  const span = total / r; // radyan
  let acc = 0;
  chars.forEach((ch, i) => {
    const mid = (acc + widths[i] / 2) / r;
    acc += widths[i];
    const w = font.widthOfTextAtSize(ch, size);
    if (!bottom) {
      const th = -span / 2 + mid; // tepeden saat yönünde
      const px = cx + r * Math.sin(th) - (w / 2) * Math.cos(th);
      const py = Y(cyTop) + r * Math.cos(th) + (w / 2) * Math.sin(th);
      page.drawText(ch, { x: px, y: py, size, font, color: NAVY, rotate: degrees((-th * 180) / Math.PI) });
    } else {
      const th = Math.PI + span / 2 - mid; // alt yayda soldan sağa
      const rot = Math.PI - th;
      const px = cx + r * Math.sin(th) - (w / 2) * Math.cos(rot);
      const py = Y(cyTop) + r * Math.cos(th) - (w / 2) * Math.sin(rot);
      page.drawText(ch, { x: px, y: py, size, font, color: NAVY, rotate: degrees((rot * 180) / Math.PI) });
    }
  });
}

const fmt = (n: number) => n.toFixed(1).replace(".", ",");

export async function renderCertificatePdf(d: CertificateData): Promise<Uint8Array> {
  const t = T[d.language];
  const doc = await PDFDocument.create();
  doc.setTitle(`${t.title} ${t.course(d.level)}`);
  doc.setAuthor("Almanca Okulum");
  doc.setCreator("almancaokulum.com");
  doc.setProducer("almancaokulum.com");
  const f = await loadFonts(doc);
  const page = doc.addPage([W, H]);

  // ── Zemin ve sol süsleme
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: rgb(0.985, 0.983, 0.975) });
  page.drawSvgPath("M0 0 L28 0 L28 842 L0 842 Z", { x: 0, y: H, color: NAVY });
  page.drawSvgPath("M0 360 C14 335 24 322 28 316 L28 842 L0 842 Z", { x: 0, y: H, color: NAVY2 });
  page.drawSvgPath("M28 0 L36 0 L36 842 L28 842 Z", { x: 0, y: H, color: GOLD });
  page.drawSvgPath("M0 610 C55 600 98 690 106 842 L0 842 Z", { x: 0, y: H, color: BEIGE_D, opacity: 0.55 });
  page.drawSvgPath("M0 735 C40 735 70 790 76 842 L0 842 Z", { x: 0, y: H, color: BEIGE, opacity: 0.9 });
  page.drawSvgPath("M36 560 C70 600 95 680 102 842", { x: 0, y: H, borderColor: GOLD, borderWidth: 0.6, borderOpacity: 0.7 });

  // ── Logo
  drawBook(page, 64, 30, 66);
  text(page, "Almanca Okulum", 144, 60, f.semi, 25.5, NAVY);
  spaced(page, t.brandSub, 145, 76, f.reg, 10.5, d.language === "tr" ? 2.4 : 3.6, NAVY);

  // ── Sağ üst slogan
  page.drawLine({ start: { x: 503, y: Y(32) }, end: { x: 503, y: Y(74) }, thickness: 1, color: GOLD });
  t.tagline.forEach((ln, i) => spaced(page, ln, 516, 40 + i * 11.4, f.reg, 7.6, 1.8, MUTED));

  // ── Başlık
  textCenter(page, t.title, W / 2 + 8, 180, f.reg, 84, NAVY);
  textCenter(page, t.course(d.level), W / 2 + 8, 220, f.bold, 26, NAVY);
  t.desc(d.level).forEach((ln, i) => textCenter(page, ln, W / 2 + 8, 237 + i * 15, f.reg, 11.5, MUTED));

  // ── Kişi bilgileri
  const field = (val: string, label: string, x: number, w: number, top: number, bold = false) => {
    text(page, val, x, top, bold ? f.semi : f.reg, 11.5, TEXT);
    page.drawLine({ start: { x, y: Y(top + 6) }, end: { x: x + w, y: Y(top + 6) }, thickness: 0.6, color: LINE });
    text(page, label, x, top + 16, f.reg, 8.4, MUTED);
  };
  field(d.lastName, t.lastName, 114, 190, 293, true);
  field(d.firstName, t.firstName, 361, 180, 293, true);
  field(d.birthDate, t.birthDate, 114, 190, 333);
  field(d.birthPlace, t.birthPlace, 361, 180, 333);

  // ── Puan tablosu
  const L = 114.5;
  const R = 535;
  const scoreR = 411;
  const slashX = 425;
  const maxX = 434;
  const band = (top: number, h: number, color: RGB) => page.drawRectangle({ x: L, y: Y(top + h), width: R - L, height: h, color });
  const headRow = (label: string, val: number, max: number, top: number) => {
    band(top, 24, BEIGE);
    text(page, label, 125, top + 16, f.semi, 11, NAVY);
    textRight(page, fmt(val), scoreR, top + 16, f.bold, 11, NAVY);
    text(page, "/", slashX, top + 16, f.reg, 10, NAVY);
    text(page, `${max} ${t.points}`, maxX, top + 16, f.reg, 9.6, MUTED);
  };
  const subRow = (k: number, label: string, val: number, max: number, top: number, last: boolean) => {
    icon(page, k, 137, top - 4);
    text(page, label, 161, top, f.reg, 10, TEXT);
    textRight(page, fmt(val), scoreR, top, f.reg, 10, TEXT);
    text(page, "/", slashX + 2, top, f.reg, 9.6, MUTED);
    text(page, `${max} ${t.points}`, maxX + 4, top, f.reg, 9.6, MUTED);
    if (!last) page.drawLine({ start: { x: 125, y: Y(top + 7.5) }, end: { x: R - 10, y: Y(top + 7.5) }, thickness: 0.4, color: rgb(0.88, 0.89, 0.91) });
  };
  headRow(t.written, d.written.total, 225, 369);
  const wMax = [75, 30, 75, 45];
  t.writtenParts.forEach((p, i) => subRow(i, p, d.written.parts[i], wMax[i], 409 + i * 20.5, i === 3));
  page.drawLine({ start: { x: L, y: Y(480) }, end: { x: R, y: Y(480) }, thickness: 0.4, color: LINE });
  headRow(t.oral, d.oral.total, 75, 483);
  t.oralParts.forEach((p, i) => subRow(4 + i, p, d.oral.parts[i], 25, 523 + i * 20.5, i === 2));
  page.drawLine({ start: { x: L, y: Y(576) }, end: { x: R, y: Y(576) }, thickness: 0.4, color: LINE });
  headRow(t.sum, d.sum, 300, 579);
  band(613, 24, BLUEGRAY);
  text(page, t.grade, 125, 629, f.semi, 11, NAVY);
  textCenter(page, d.grade, 447, 629, f.bold, 12, NAVY);

  // ── Tarih / numara
  const info: [string, string][] = [
    [t.examDate, d.examDate],
    [t.participantNo, d.participantNo],
    [t.issueDate, d.issueDate],
  ];
  info.forEach(([k, v], i) => {
    text(page, k, 115, 665 + i * 18, f.reg, 9, TEXT);
    text(page, v, 236, 665 + i * 18, f.reg, 9.2, TEXT);
  });

  // ── İmza alanı (örnekte imza yok)
  if (!d.sample) {
    try {
      const bytes = await fs.readFile(path.join(ASSETS, "imza.png"));
      const img = await doc.embedPng(bytes);
      const sc = Math.min(120 / img.width, 44 / img.height);
      page.drawImage(img, { x: 120, y: Y(781), width: img.width * sc, height: img.height * sc });
    } catch {
      /* imza dosyası yoksa boş */
    }
  }
  page.drawLine({ start: { x: 115, y: Y(783) }, end: { x: 246, y: Y(783) }, thickness: 0.7, color: NAVY });
  text(page, t.signRole[0], 115, 796, f.reg, 9.2, TEXT);
  text(page, t.signRole[1], 115, 808, f.reg, 9.2, TEXT);

  // ── Mühür
  const scx = 348;
  const scy = 740;
  page.drawCircle({ x: scx, y: Y(scy), size: 58, borderColor: NAVY, borderWidth: 1.6, color: rgb(1, 1, 1) });
  page.drawCircle({ x: scx, y: Y(scy), size: 53, borderColor: GOLD, borderWidth: 0.7 });
  page.drawCircle({ x: scx, y: Y(scy), size: 37, borderColor: NAVY, borderWidth: 0.7 });
  arcText(page, t.seal[0], scx, scy, 42, f.bold, 8.2, false);
  arcText(page, t.seal[1], scx, scy, 47.5, f.bold, d.language === "tr" ? 6.4 : 7.4, true);
  star(page, scx - 45.5, scy + 2, 3.2, NAVY);
  star(page, scx + 45.5, scy + 2, 3.2, NAVY);
  drawBook(page, scx - 24, scy - 18, 48);

  // ── Karekod kutusu
  page.drawRectangle({ x: 429, y: Y(808), width: 110, height: 145, borderColor: LINE, borderWidth: 0.8, color: rgb(1, 1, 1) });
  drawQr(page, d.verifyUrl, 452, 674, 64);
  t.qr.forEach((ln, i) => textCenter(page, ln, 484, 754 + i * 10, f.reg, 7.2, TEXT));
  textCenter(page, d.verifyUrl.replace(/^https?:\/\//, ""), 484, 797, f.reg, 6.4, MUTED);

  // ── Alt not
  textCenter(page, t.footer, W / 2 + 18, 830, f.reg, 7, MUTED);

  if (d.revoked) {
    page.drawText(d.language === "de" ? "UNGÜLTIG" : "İPTAL EDİLDİ", {
      x: 110,
      y: 300,
      size: 64,
      font: f.bold,
      color: rgb(0.85, 0.1, 0.1),
      opacity: 0.25,
      rotate: degrees(35),
    });
  }

  if (d.sample) {
    const size = 120;
    const w = f.bold.widthOfTextAtSize(t.stamp, size);
    const a = (35 * Math.PI) / 180;
    page.drawText(t.stamp, {
      x: W / 2 + 10 - (w / 2) * Math.cos(a),
      y: H / 2 - (w / 2) * Math.sin(a) - 40,
      size,
      font: f.bold,
      color: rgb(0.85, 0.1, 0.1),
      opacity: 0.16,
      rotate: degrees(35),
    });
  }

  return doc.save();
}
