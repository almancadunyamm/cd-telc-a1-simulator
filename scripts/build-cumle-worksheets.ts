// @ts-nocheck
// Cümle Çalışması durak başı çalışma sayfalarını (PDF) üretir.
// Çalıştırma (repo kökünden): /home/claude/tools/node_modules/.bin/tsx scripts/build-cumle-worksheets.ts
// Çıktı: public/calisma-sayfalari/cumle/<durak-id>.pdf
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { CUMLE_LESSONS } from "@/lib/cumle/lessons";
import { CUMLE_THEMES } from "@/lib/cumle";

const require = createRequire(__filename);
const { chromium } = require(path.join(process.env.PW_ROOT || "/home/claude/.npm-global/lib/node_modules", "playwright"));

const outDir = path.join(process.cwd(), "public/calisma-sayfalari/cumle");
fs.mkdirSync(outDir, { recursive: true });

const esc = (s: string) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const rich = (s: string) => esc(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
const fino = "data:image/svg+xml;base64," + fs.readFileSync("public/maskot/fino.svg").toString("base64");

const CSS = `
@page { size: A4; margin: 13mm 13mm 15mm; }
* { box-sizing: border-box; }
body { font-family: "DejaVu Sans", Arial, sans-serif; font-size: 9.8pt; color: #0f172a; line-height: 1.45; margin: 0; }
.band { display:flex; justify-content:space-between; align-items:center; background:#3730a3; color:#fff; padding:6px 12px; border-radius:8px; font-size:8.5pt; font-weight:700; }
.hero { display:flex; gap:12px; align-items:center; margin:10px 0 4px; }
.hero img { width:58px; height:auto; }
h1 { font-size: 18pt; margin: 0; color:#3730a3; }
.sub { color:#475569; font-size:9pt; margin:1px 0 0; }
.name { display:flex; gap:24px; font-size:9pt; color:#334155; margin:8px 0 10px; }
.name span { flex:1; border-bottom:1px solid #94a3b8; padding-bottom:2px; }
.intro { background:#eef2ff; border-radius:8px; padding:8px 12px; margin:0 0 8px; }
.goals { border:1.5px solid #c7d2fe; border-radius:8px; padding:7px 12px; margin: 0 0 10px; }
.goals h3 { margin:0 0 3px; font-size:8.5pt; letter-spacing:1px; color:#4f46e5; }
.goals li { margin: 1px 0; }
ul { margin:0; padding-left:18px; }
h2 { font-size:12.5pt; color:#1e1b4b; margin: 14px 0 6px; border-bottom:2px solid #c7d2fe; padding-bottom:2px; break-after: avoid; }
p { margin: 0 0 6px; }
.tip, .warn { border-radius:6px; padding:6px 10px; margin: 6px 0 8px; break-inside: avoid; }
.tip { background:#fffbeb; border-left:4px solid #f59e0b; }
.warn { background:#fff1f2; border-left:4px solid #e11d48; }
.warn .lbl { font-size:7.5pt; font-weight:800; color:#be123c; letter-spacing:1px; display:block; }
.cap { font-size:7.8pt; font-weight:800; letter-spacing:1px; color:#64748b; margin: 6px 0 2px; text-transform: uppercase; }
table { border-collapse: collapse; width:100%; margin:2px 0 8px; font-size:9.2pt; break-inside: avoid; }
td, th { border:1px solid #cbd5e1; padding:3.5px 7px; vertical-align:top; text-align:left; }
th { background:#eef2ff; color:#3730a3; }
td:first-child { font-weight:600; }
.cmp td:first-child { width:50%; font-weight:400; }
.keep { break-inside: avoid; }
.note { display:inline-block; background:#eef2ff; color:#4338ca; border-radius:9px; padding:0 6px; font-size:7.8pt; font-weight:700; margin-left:4px; }
.exm { margin: 2px 0 8px; break-inside: avoid; }
.exm div { padding:3px 0 3px 10px; border-left:3px solid #a5b4fc; margin:3px 0; }
.exm .de { font-weight:700; }
.exm .tr { color:#64748b; }
.exm .nt { color:#4f46e5; font-size:8.3pt; }
.ex { break-before: page; }
.ex h2 { margin-top: 0; }
.grp { margin: 10px 0 6px; break-inside: avoid; }
.grp h3 { margin: 0; font-size:11pt; color:#4338ca; }
.grp .hint { color:#64748b; font-size:8.5pt; margin: 0 0 4px; }
.it { margin: 6px 0; display:flex; gap:6px; break-inside: avoid; }
.num { flex: none; min-width:20px; height:17px; background:#1e293b; color:#fff; border-radius:4px; text-align:center; font-size:8.3pt; font-weight:800; }
.blank { display:inline-block; min-width:95px; border-bottom:1.3px solid #334155; }
.opts span { display:inline-block; margin-right:16px; }
.cb { display:inline-block; width:10px; height:10px; border:1.3px solid #334155; border-radius:2px; margin-right:5px; vertical-align:-1px; }
.words span { display:inline-block; border:1.2px solid #94a3b8; border-radius:5px; padding:0 6px; margin: 2px 4px 2px 0; font-weight:700; }
.line { border-bottom:1px solid #94a3b8; height:22px; }
.key { break-before: page; }
.key h2 { color:#047857; border-color:#a7f3d0; }
.key .k { margin: 2px 0; }
.key .k b { color:#047857; }
.key .ex2 { color:#475569; font-size:8.5pt; }
.next { margin-top:14px; background:#ecfdf5; border-radius:8px; padding:9px 12px; }
`;

function block(b) {
  switch (b.kind) {
    case "text":
      return `<p>${rich(b.body)}</p>`;
    case "tip":
      return `<div class="tip">💡 ${rich(b.body)}</div>`;
    case "warn":
      return `<div class="warn"><span class="lbl">SIK YAPILAN HATA</span>${rich(b.body)}</div>`;
    case "table":
      return `<div class="keep">${b.caption ? `<div class="cap">${esc(b.caption)}</div>` : ""}<table><tr>${b.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${b.rows
        .map((r) => `<tr>${r.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`)
        .join("")}</table></div>`;
    case "compare":
      return `<div class="keep">${b.caption ? `<div class="cap">${esc(b.caption)}</div>` : ""}<table class="cmp"><tr><th>Türkçe</th><th>Almanca</th></tr>${b.rows
        .map((r) => `<tr><td>${rich(r.tr)}</td><td>${rich(r.de)}${r.note ? `<span class="note">${esc(r.note)}</span>` : ""}</td></tr>`)
        .join("")}</table></div>`;
    case "examples":
      return `${b.caption ? `<div class="cap">${esc(b.caption)}</div>` : ""}<div class="exm">${b.items
        .map((e) => `<div><span class="de">${rich(e.de)}</span><br><span class="tr">${esc(e.tr)}</span>${e.note ? ` <span class="nt">· ${esc(e.note)}</span>` : ""}</div>`)
        .join("")}</div>`;
  }
  return "";
}

function exercise(ex, n) {
  const num = `<span class="num">${n}</span>`;
  if (ex.kind === "fill") return `<div class="it">${num}<div>${esc(ex.q).replace("___", '<span class="blank">&nbsp;</span>')}</div></div>`;
  if (ex.kind === "choice")
    return `<div class="it">${num}<div><div>${esc(ex.q)}</div><div class="opts">${ex.options.map((o) => `<span><span class="cb"></span>${esc(o)}</span>`).join("")}</div></div></div>`;
  if (ex.kind === "order") {
    // sabit karışım
    const idx = ex.words.map((_, i) => i);
    let seed = ex.tr.length * 7 + ex.words.length;
    for (let i = idx.length - 1; i > 0; i--) {
      seed = (seed * 9301 + 49297) % 233280;
      const j = Math.floor((seed / 233280) * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    if (idx.every((v, i) => v === i) && idx.length > 1) idx.reverse();
    return `<div class="it">${num}<div style="flex:1"><div>${esc(ex.tr)}</div><div class="words">${idx.map((i) => `<span>${esc(ex.words[i])}</span>`).join("")}</div><div class="line"></div></div></div>`;
  }
  return `<div class="it">${num}<div style="flex:1"><div>${esc(ex.tr)}</div><div class="line"></div><div class="line"></div></div></div>`;
}

function answer(ex) {
  if (ex.kind === "fill") return ex.answers.join(" / ");
  if (ex.kind === "choice") return ex.options[ex.answer];
  if (ex.kind === "order") return ex.words.join(" ");
  return ex.answers.slice(0, 2).join("<br>veya: ");
}

function stationInfo(id) {
  for (const lv of Object.keys(CUMLE_THEMES)) for (const t of CUMLE_THEMES[lv]) for (const s of t.stations) if (s.id === id) return { lv, t, s };
  return null;
}

function html(lesson) {
  const info = stationInfo(lesson.stationId);
  const where = info ? `${info.lv} · Tema ${info.t.no}: ${info.t.title} · Durak ${info.s.no ?? lesson.stationId.split("-s").pop()}` : lesson.stationId;
  let n = 0;
  const exHtml = lesson.exercises
    .map((g) => `<div class="grp"><h3>${esc(g.heading)}</h3>${g.hint ? `<p class="hint">${esc(g.hint)}</p>` : ""}${g.items.map((ex) => exercise(ex, ++n)).join("")}</div>`)
    .join("");
  n = 0;
  const keyHtml = lesson.exercises
    .map((g) => `<h3>${esc(g.heading)}</h3>${g.items.map((ex) => `<div class="k">${++n}. <b>${answer(ex)}</b> <span class="ex2">– ${esc(ex.explain)}</span></div>`).join("")}`)
    .join("");
  return `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>${esc(lesson.title)} – Çalışma sayfası</title><style>${CSS}</style></head><body>
<div class="band"><span>Almanca Okulum · Cümle Çalışması</span><span>${esc(where)}</span></div>
<div class="hero"><img src="${fino}" alt=""><div><h1>${esc(lesson.title)}</h1><p class="sub">Çalışma sayfası · konu anlatımı, alıştırmalar ve cevap anahtarı</p></div></div>
<div class="name"><span>Ad Soyad:</span><span>Tarih:</span></div>
<div class="intro">${rich(lesson.intro)}</div>
<div class="goals"><h3>BU DURAKTA ÖĞRENECEKLERİN</h3><ul>${lesson.goals.map((g) => `<li>${rich(g)}</li>`).join("")}</ul></div>
${lesson.sections.map((s) => `<h2>${esc(s.heading)}</h2>${s.blocks.map(block).join("")}`).join("")}
<section class="ex"><h2>✏️ Alıştırmalar</h2>${exHtml}</section>
<section class="key"><h2>✅ Cevap anahtarı</h2><p class="hint">Çeviri sorularında başka doğru söyleyişler de olabilir.${lesson.stationId.startsWith("b1") ? " Präteritum yerine Perfekt de doğrudur." : ""}</p>${keyHtml}
<div class="next"><b>Hazırsın!</b> Şimdi panelde bu durağın kartlarına geç: Türkçe cümleyi gör, Almancasını söyle.</div></section>
</body></html>`;
}

async function main() {
const browser = await chromium.launch();
const page = await browser.newPage();
const only = process.argv[2];
for (const lesson of CUMLE_LESSONS) {
  if (only && !lesson.stationId.startsWith(only)) continue;
  await page.setContent(html(lesson), { waitUntil: "load" });
  const file = path.join(outDir, `${lesson.stationId}.pdf`);
  await page.pdf({
    path: file,
    format: "A4",
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="width:100%;font-size:7px;color:#94a3b8;text-align:center;font-family:DejaVu Sans">almancaokulum.com · ${esc(lesson.title)} · <span class="pageNumber"></span>/<span class="totalPages"></span></div>`,
    margin: { top: "13mm", bottom: "15mm", left: "13mm", right: "13mm" },
  });
  console.log("✓", path.relative(process.cwd(), file), Math.round(fs.statSync(file).size / 1024) + " KB");
}
await browser.close();
}
main();
