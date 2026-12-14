// @ts-nocheck
// Sınav Hazırlık bölümleri için cevapsız çalışma sayfası HTML'leri üretir.
// Çalıştırma (repo kökünden): /home/claude/tools/node_modules/.bin/tsx /home/claude/tools/build-exam-pdfs.ts <çıktı klasörü>
import fs from "node:fs";
import path from "node:path";
import QRCode from "qrcode";
import { EXAMS_BY_LEVEL, teilSlug, type Level, type Teil, type ExamConfig } from "@/components/exam-prep/exams-config";

const outDir = process.argv[2] || "/home/claude/ws/sinav";
fs.mkdirSync(outDir, { recursive: true });

const esc = (s: string) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const box = `<span class="cb"></span>`;

const CSS = `
@page { size: A4; margin: 14mm 13mm 16mm; }
* { box-sizing: border-box; }
body { font-family: "DejaVu Sans", Arial, sans-serif; font-size: 10pt; color: #0f172a; line-height: 1.45; margin: 0; }
.band { display:flex; justify-content:space-between; align-items:center; background:#1e3a8a; color:#fff; padding:6px 12px; border-radius:8px; font-size:8.5pt; font-weight:700; }
h1 { font-size: 17pt; margin: 10px 0 2px; color:#1e3a8a; }
.sub { color:#475569; font-size:9pt; margin:0 0 8px; }
.name { display:flex; gap:24px; font-size:9pt; color:#334155; margin:6px 0 10px; }
.name span { flex:1; border-bottom:1px solid #94a3b8; padding-bottom:2px; }
.set { break-before: page; }
.set:first-of-type { break-before: auto; }
.sethead { display:flex; justify-content:space-between; align-items:baseline; border-bottom:2px solid #1e3a8a; margin: 4px 0 8px; padding-bottom:3px; }
.sethead b { font-size:12pt; color:#1e3a8a; }
.sethead span { font-size:8.5pt; color:#64748b; }
.instr { background:#eff6ff; border-left:4px solid #2563eb; padding:6px 10px; border-radius:4px; font-weight:600; margin-bottom:8px; }
.text { border:1px solid #cbd5e1; border-radius:8px; padding:9px 12px; margin:6px 0 10px; font-family: "DejaVu Serif", Georgia, serif; font-size:10pt; break-inside: avoid; }
.text h3 { margin:0 0 4px; font-family:"DejaVu Sans", Arial, sans-serif; font-size:11pt; }
.text .src { font-size:8pt; color:#64748b; font-style:italic; }
.task { margin: 5px 0 8px; break-inside: avoid; }
.task .q { font-weight:700; }
.num { display:inline-block; min-width:22px; background:#1e293b; color:#fff; border-radius:4px; text-align:center; font-size:8.5pt; font-weight:800; margin-right:6px; padding:0 3px; }
.ex { border:1px dashed #94a3b8; background:#f8fafc; border-radius:6px; padding:5px 8px; margin:5px 0 9px; }
.ex .tag { font-size:7.5pt; font-weight:800; color:#64748b; letter-spacing:1px; }
.opts { margin: 2px 0 0 28px; }
.opts div { margin: 1px 0; }
.cb { display:inline-block; width:10px; height:10px; border:1.3px solid #334155; border-radius:2px; margin-right:6px; vertical-align:-1px; }
.ansbox { display:inline-block; width:34px; height:18px; border:1.3px solid #334155; border-radius:4px; vertical-align:middle; margin-left:6px; }
table { border-collapse: collapse; width:100%; margin:4px 0 10px; font-size:9.5pt; }
td, th { border:1px solid #cbd5e1; padding:4px 7px; vertical-align:top; text-align:left; }
th { background:#f1f5f9; }
.ads { display:grid; grid-template-columns: 1fr 1fr; gap:7px; margin:6px 0 10px; }
.ad { border:1px solid #cbd5e1; border-radius:6px; padding:6px 8px; font-size:9pt; break-inside: avoid; }
.ad b.k { display:inline-block; background:#1e3a8a; color:#fff; border-radius:4px; padding:0 6px; margin-right:5px; }
.bank { display:grid; grid-template-columns: repeat(5, 1fr); gap:3px 8px; border:1.5px solid #2563eb; border-radius:6px; padding:6px 10px; margin:6px 0 10px; font-weight:700; font-size:9.5pt; }
.gap { font-weight:800; }
.grid10 td { text-align:center; height:24px; }
.end { break-before: page; text-align:center; padding-top:40px; }
.end h2 { color:#1e3a8a; font-size:18pt; margin:0 0 8px; }
.end p { font-size:11pt; color:#334155; max-width:440px; margin:8px auto; }
.end .qr { margin:18px auto 6px; width:170px; }
.end .url { font-weight:800; color:#2563eb; font-size:11pt; }
.foot { position: fixed; bottom: -10mm; left:0; right:0; text-align:center; font-size:7.5pt; color:#94a3b8; }
`;

function key(k: string, upper?: boolean) {
  return upper ? k.toUpperCase() : k;
}

function abcTask(id: number | string, label: string, options: { key: string; text: string }[], upper?: boolean, example?: string) {
  const opts = options
    .map((o) => `<div>${example === o.key ? "☒" : box} <b>${key(o.key, upper)})</b> ${esc(o.text)}</div>`)
    .join("");
  const inner = `<div class="q"><span class="num">${esc(String(id))}</span>${esc(label)}</div><div class="opts">${opts}</div>`;
  return example ? `<div class="ex"><span class="tag">BEISPIEL</span>${inner}</div>` : `<div class="task">${inner}</div>`;
}

function mcText(t: any) {
  const x = t.text;
  let h = `<div class="text">`;
  if (x.headline) h += `<h3>${esc(x.headline)}</h3>`;
  if (x.subline) h += `<p><i>${esc(x.subline)}</i></p>`;
  if (x.greeting) h += `<p>${esc(x.greeting)}</p>`;
  h += (x.paragraphs || []).map((p: string) => `<p>${esc(p)}</p>`).join("");
  if (x.closing) h += `<p>${x.closing.map(esc).join("<br>")}</p>`;
  return h + `</div>`;
}

function renderSet(teil: Teil, set: any): string {
  const up = teil.upperKeys;
  switch (teil.kind) {
    case "board": {
      const rows = set.board.floors.map((f: any) => `<tr><th style="width:22%">${esc(f.label)}</th><td>${esc(f.items)}</td></tr>`).join("");
      let h = `<table><tr><th colspan="2">${esc(set.board.title)}</th></tr>${rows}</table>`;
      h += abcTask(0, set.example.situation, set.example.options, up, set.example.answer);
      h += set.tasks.map((t: any) => abcTask(t.id, t.situation, t.options, up)).join("");
      return h;
    }
    case "rf": {
      let h = `<div class="text"><h3>${esc(set.article.headline)}</h3>${set.article.paragraphs.map((p: string) => `<p>${esc(p)}</p>`).join("")}${set.article.source ? `<p class="src">${esc(set.article.source)}</p>` : ""}</div>`;
      const row = (t: any, ex = false) =>
        `<tr${ex ? ' style="background:#f8fafc"' : ""}><td style="width:28px"><b>${ex ? "0" : t.id}</b></td><td>${esc(t.statement)}</td><td style="width:70px;white-space:nowrap">${ex && t.answer === "richtig" ? "☒" : box} richtig</td><td style="width:62px;white-space:nowrap">${ex && t.answer === "falsch" ? "☒" : box} falsch</td></tr>`;
      h += `<table>${set.example ? row(set.example, true) : ""}${set.tasks.map((t: any) => row(t)).join("")}</table>`;
      return h;
    }
    case "match": {
      const none = teil.noneLabel || "X";
      let h = `<div class="ads">${set.ads.map((a: any) => `<div class="ad"><b class="k">${esc(key(a.key, up))}</b><b>${esc(a.title)}</b><br>${a.lines.map(esc).join("<br>")}</div>`).join("")}</div>`;
      const row = (t: any, ex = false) =>
        `<tr${ex ? ' style="background:#f8fafc"' : ""}><td style="width:28px"><b>${ex ? "0" : t.id}</b></td><td>${esc(t.situation)}</td><td style="width:60px;text-align:center">${ex ? `<b>${esc(key(t.answer, up))}</b>` : ""}</td></tr>`;
      h += `<p style="font-size:8.5pt;color:#475569">Wenn keine Anzeige passt: <b>${esc(none)}</b></p>`;
      h += `<table><tr><th>Nr.</th><th>Situation</th><th>Anzeige</th></tr>${set.example ? row(set.example, true) : ""}${set.tasks.map((t: any) => row(t)).join("")}</table>`;
      return h;
    }
    case "mc": {
      let h = mcText(set);
      if (set.example) h += abcTask(0, set.example.stem, set.example.options, up, set.example.answer);
      h += set.tasks.map((t: any) => abcTask(t.id, t.stem, t.options, up)).join("");
      return h;
    }
    case "double": {
      return set.parts
        .map((part: any, i: number) => {
          const ids = part.tasks.map((t: any) => t.id);
          let h = `<p><b>Text ${i + 1} · Aufgaben ${ids[0]}–${ids[ids.length - 1]}</b></p>` + mcText(part);
          if (part.example) h += abcTask(0, part.example.stem, part.example.options, up, part.example.answer);
          h += part.tasks.map((t: any) => abcTask(t.id, t.stem, t.options, up)).join("");
          return h;
        })
        .join("");
    }
    case "headlines": {
      let h = `<table><tr><th style="width:36px"></th><th>Überschriften</th></tr>${set.headlines.map((x: any) => `<tr><td><b>${esc(key(x.key, up))}</b></td><td>${esc(x.text)}</td></tr>`).join("")}</table>`;
      h += set.tasks
        .map((t: any) => `<div class="text"><p><span class="num">${t.id}</span>${esc(t.text)}</p>${t.source ? `<p class="src">${esc(t.source)}</p>` : ""}<p style="font-family:'DejaVu Sans',Arial;font-size:9pt;margin:2px 0 0">Überschrift: <span class="ansbox"></span></p></div>`)
        .join("");
      return h;
    }
    case "clozeMc": {
      const txt = set.paragraphs.map((p: string) => `<p>${esc(p).replace(/\[\[(\d+)\]\]/g, '<span class="gap">($1) ________</span>')}</p>`).join("");
      let h = `<div class="text">${txt}</div>`;
      h += `<table><tr><th style="width:40px">Nr.</th><th>${up ? "A" : "a"}</th><th>${up ? "B" : "b"}</th><th>${up ? "C" : "c"}</th></tr>${set.gaps
        .map((g: any) => `<tr><td><b>${g.id}</b></td>${g.options.map((o: any) => `<td>${box}${esc(o.text)}</td>`).join("")}</tr>`)
        .join("")}</table>`;
      return h;
    }
    case "clozeBank": {
      let h = "";
      if (set.inserat) h += `<div class="ad" style="margin-bottom:8px"><b>${esc(set.inserat.title)}</b><br>${set.inserat.lines.map(esc).join("<br>")}</div>`;
      h += `<div class="bank">${set.words.map((w: any) => `<span>${esc(key(w.key, up))} ${esc(w.text)}</span>`).join("")}</div>`;
      h += `<div class="text">${set.paragraphs.map((p: string) => `<p>${esc(p).replace(/\[\[(\d+)\]\]/g, '<span class="gap">($1) ________</span>')}</p>`).join("")}</div>`;
      const ids = set.gaps.map((g: any) => g.id);
      h += `<table class="grid10"><tr>${ids.map((i: number) => `<th>${i}</th>`).join("")}</tr><tr>${ids.map(() => "<td></td>").join("")}</tr></table>`;
      return h;
    }
    case "a1items": {
      const card = (c: any) => {
        if (!c) return "";
        if (c.type === "letter") return `<div class="text">${c.label ? `<p style="font-family:'DejaVu Sans';font-size:8pt;color:#64748b;margin:0 0 3px">${esc(c.label)}</p>` : ""}${c.greeting ? `<p>${esc(c.greeting)}</p>` : ""}${c.paragraphs.map((p: string) => `<p>${esc(p)}</p>`).join("")}${c.closing ? `<p>${c.closing.map(esc).join("<br>")}</p>` : ""}</div>`;
        if (c.type === "sign") return `${c.place ? `<p style="font-size:8.5pt;color:#64748b;margin:6px 0 2px"><b>${esc(c.place)}</b></p>` : ""}<div class="ad" style="text-align:center;border:3px double #334155;background:#fffbeb">${c.title ? `<b>${esc(c.title)}</b><br>` : ""}${c.lines.map(esc).join("<br>")}</div>`;
        if (c.type === "web") return `<div class="ad"><span style="font-size:8pt;color:#64748b">${esc(c.url)}</span><br><b>${esc(c.title)}</b><br>${c.lines.map(esc).join("<br>")}</div>`;
        if (c.type === "ad") return `<div class="ad"><b>${esc(c.title)}</b><br>${c.lines.map(esc).join("<br>")}</div>`;
        if (c.type === "picture") return `<div class="ad" style="text-align:center;font-size:20pt">${esc(c.emoji)}</div>`;
        return "";
      };
      let h = "";
      if (set.shared) h += `<p><b>${esc(set.shared.title)}</b></p><div class="ads">${set.shared.cards.map((c: any) => `<div><b class="k" style="background:#1e3a8a;color:#fff;border-radius:4px;padding:0 6px">${esc(c.key)}</b>${card(c)}</div>`).join("")}</div>`;
      const task = (t: any, ex = false) => {
        let opts = "";
        if (t.mode === "rf") opts = `${ex && t.answer === "richtig" ? "☒" : box} Richtig &nbsp;&nbsp; ${ex && t.answer === "falsch" ? "☒" : box} Falsch`;
        else if (t.mode === "jn") opts = `${ex && t.answer === "ja" ? "☒" : box} JA &nbsp;&nbsp; ${ex && t.answer === "nein" ? "☒" : box} NEIN`;
        else if (t.mode === "pick") opts = `Nr.: ${ex ? `<b>${esc(t.answer)}</b>` : '<span class="ansbox"></span>'}`;
        else if (t.options.some((o: any) => o.card)) opts = `<div class="ads">${t.options.map((o: any) => `<div>${ex && o.key === t.answer ? "☒" : box} <b>${esc(o.key)}</b>${card(o.card)}</div>`).join("")}</div>`;
        else opts = t.options.map((o: any) => `<div>${ex && o.key === t.answer ? "☒" : box} <b>${esc(o.key)})</b> ${esc(o.text)}</div>`).join("");
        const inner = `<div class="q"><span class="num">${esc(String(t.id))}</span>${esc(t.prompt)}</div><div class="opts">${opts}</div>`;
        return card(t.card) + (ex ? `<div class="ex"><span class="tag">BEISPIEL</span>${inner}</div>` : `<div class="task">${inner}</div>`);
      };
      if (set.example) h += task(set.example, true);
      h += set.tasks.map((t: any) => task(t)).join("");
      return h;
    }
    case "form": {
      let h = `<div class="text" style="font-family:'DejaVu Sans'">${set.situation.map((p: string) => `<p>${esc(p)}</p>`).join("")}</div>`;
      h += `<table><tr><th colspan="2">${esc(set.formTitle)}</th></tr>${set.fields
        .map((f: any) =>
          f.kind === "given"
            ? `<tr><td style="width:38%">${esc(f.label)}</td><td><i>${esc(f.value)}</i></td></tr>`
            : `<tr><td style="width:38%"><span class="num">${f.id}</span>${esc(f.label)}</td><td style="height:26px">${f.choices ? f.choices.map((c: string) => `${box}${esc(c)}`).join(" &nbsp; ") : ""}</td></tr>`
        )
        .join("")}</table>`;
      return h;
    }
    case "write": {
      let h = `<div class="instr" style="background:#f8fafc;border-color:#64748b">${esc(set.situation)}</div>`;
      if (set.incoming) h += `<div class="text"><p style="font-size:8pt;color:#64748b">Von: ${esc(set.incoming.from)} · Betreff: ${esc(set.incoming.subject)}</p><p>${esc(set.incoming.greeting)}</p>${set.incoming.paragraphs.map((p: string) => `<p>${esc(p)}</p>`).join("")}<p>${set.incoming.closing.map(esc).join("<br>")}</p></div>`;
      h += `<ul>${set.points.map((p: string) => `<li><b>${esc(p)}</b></li>`).join("")}</ul>`;
      h += `<div style="border:1px solid #94a3b8;border-radius:8px;height:230px;margin-top:8px;background:repeating-linear-gradient(#fff,#fff 27px,#e2e8f0 28px)"></div>`;
      return h;
    }
    case "yesno": {
      let h = `<div class="instr" style="background:#f8fafc;border-color:#64748b">${esc(set.context)}<br><b>${esc(set.question)}</b></div>`;
      const card = (t: any, ex = false) =>
        `<div class="${ex ? "ex" : "task"}">${ex ? '<span class="tag">BEISPIEL</span>' : ""}<div class="q"><span class="num">${ex ? "0" : t.id}</span>${esc(t.name)}</div><div class="text" style="margin:3px 0">${esc(t.text)}</div><div class="opts">${ex && t.answer === "ja" ? "☒" : box} Ja &nbsp;&nbsp; ${ex && t.answer === "nein" ? "☒" : box} Nein</div></div>`;
      h += card(set.example, true) + set.tasks.map((t: any) => card(t)).join("");
      return h;
    }
  }
  return "";
}

async function build() {
  const manifest: { file: string; level: string; exam: string; teil: string; sets: number }[] = [];
  const levels = (process.argv[3] ? process.argv[3].split(",") : ["A1", "A2", "B1"]) as Level[];
  for (const level of levels) {
    for (const exam of EXAMS_BY_LEVEL[level].filter((e: ExamConfig) => e.ready)) {
      for (const teil of exam.teile) {
        const slug = teilSlug(teil);
        const pageUrl = `https://www.almancaokulum.com/sinav-hazirlik/${level.toLowerCase()}/${exam.key}/${slug}`;
        const qr = await QRCode.toString(pageUrl, { type: "svg", margin: 0, color: { dark: "#0f172a", light: "#ffffff" } });
        const allSets = teil.sets as any[];
        // Herkese açık PDF'te yalnızca 1. alıştırma; tamamı dijital panelde.
        const sets = allSets.slice(0, 1);
        const body = sets
          .map(
            (set, i) => `<section class="set">
  <div class="sethead"><b>Übung ${i + 1} · ${esc(set.title)}</b><span>${esc(exam.full)} · ${esc(teil.title)} · almancaokulum.com</span></div>
  <div class="instr">${teil.instructions.de.map(esc).join("<br>")}</div>
  ${renderSet(teil, set)}
</section>`
          )
          .join("\n");
        const title = `${exam.full} · ${teil.title} – Übungen (ohne Lösungen)`;
        const html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS}</style></head><body>
<div class="band"><span>Almanca Okulum · Sınav Hazırlık</span><span>${level} · ${esc(exam.name)} · ${esc(teil.title)}</span></div>
<h1>${esc(exam.full)} · ${esc(teil.title)}</h1>
<p class="sub">Ücretsiz örnek çalışma sayfası · gerçek sınav formatında${teil.points ? ` · Sınavda: ${esc(teil.points)}` : ""}</p>
<div class="name"><span>Ad Soyad:</span><span>Tarih:</span></div>
${body}
<section class="end">
  <h2>Daha fazla ${esc(teil.title)} alıştırması ister misin?</h2>
  <p>Dijital panelimizde <b>${allSets.length} adet ${esc(teil.title)}</b> alıştırması ve ${esc(exam.full)} sınavının bütün bölümleri seni bekliyor.</p>
  <p>Her alıştırmada <b>cevap anahtarı</b>, her soru için <b>Türkçe açıklama</b> ve anında puan var. Bu sayfanın cevaplarını da panelde bulabilirsin.</p>
  <p>Ücretsiz üye ol: ${level} video dersleri, çalışma sayfaları ve Kelime Arenası da hediye. Kredi kartı gerekmez.</p>
  <div class="qr">${qr}</div>
  <p class="url">almancaokulum.com · Ücretsiz kaydol</p>
</section>
</body></html>`;
        const file = `${level.toLowerCase()}-${exam.key}-${slug}`;
        fs.writeFileSync(path.join(outDir, `${file}.html`), html);
        manifest.push({ file, level, exam: exam.key, teil: slug, sets: allSets.length });
      }
    }
  }
  fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 1));
  console.log(manifest.length, "files");
}
build();
