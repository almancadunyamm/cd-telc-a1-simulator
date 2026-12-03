"use client";

// Belge sınavı + kurs tamamlama sertifikası: durum, sınav ekranı, bilgi formu ve indirme.
// Sunucu: /api/sertifika/* (puanlama ve kayıt sunucuda; cevap anahtarı tarayıcıya gelmez).

import { useCallback, useEffect, useState } from "react";
import { MASKOT } from "@/lib/maskot";
import { GRADE_LABEL, ORAL_MAX, ORAL_PART_TR, WRITTEN_MAX, WRITTEN_PART_TR, type CertGrade, type PublicCertQuestion } from "@/lib/certificate/config";

export type CertSummary = {
  id: string;
  level: string;
  status: "awaiting_info" | "issued" | "revoked";
  total: number;
  grade: CertGrade;
  gradeTr: string;
  examDate: string;
  issuedAt: string | null;
  hasInfo: boolean;
};
export type CertStatus = {
  examReady: Record<string, boolean>;
  packageOk: Record<string, boolean>;
  nextAttemptAt: Record<string, string | null>;
  certificates: CertSummary[];
};

export function useCertStatus(username: string) {
  const [status, setStatus] = useState<CertStatus | null>(null);
  const reload = useCallback(() => {
    if (!username) return;
    fetch("/api/sertifika/durum", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username }) })
      .then((r) => r.json())
      .then((d) => (d?.status === "success" ? setStatus(d) : setStatus(null)))
      .catch(() => setStatus(null));
  }, [username]);
  useEffect(() => reload(), [reload]);
  return { status, reload };
}

async function post(url: string, body: object) {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const ct = r.headers.get("content-type") || "";
  if (ct.includes("application/pdf")) return { ok: r.ok, blob: await r.blob(), name: /filename="([^"]+)"/.exec(r.headers.get("content-disposition") || "")?.[1] };
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok && j?.status === "success", data: j };
}

const fmt = (n: number) => n.toFixed(1).replace(".", ",");
const inputCls = "mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-500";

function PasswordField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <label className="block text-left text-sm font-bold text-slate-700">
      Hesap şifren
      <input type="password" autoComplete="current-password" value={value} onChange={(e) => onChange(e.target.value)} className={inputCls} />
      <span className="mt-1 block text-xs font-semibold text-slate-500">Güvenliğin için şifreni sunucuda doğruluyoruz.</span>
    </label>
  );
}

// ── Sertifika bilgi formu + indirme ───────────────────────────────────────
export function CertificateActions({
  cert,
  username,
  password,
  setPassword,
  onChanged,
}: {
  cert: CertSummary;
  username: string;
  password: string;
  setPassword: (v: string) => void;
  onChanged: () => void;
}) {
  const [form, setForm] = useState({ firstName: "", lastName: "", birthDate: "", birthPlace: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const saveInfo = async () => {
    setBusy(true);
    setError("");
    const r = await post("/api/sertifika/bilgi", { username, password, id: cert.id, ...form });
    setBusy(false);
    if (!r.ok) return setError(r.data?.reason || "Kaydedilemedi.");
    onChanged();
  };
  const download = async (language: "tr" | "de") => {
    setBusy(true);
    setError("");
    const r = await post("/api/sertifika/indir", { username, password, id: cert.id, language });
    setBusy(false);
    if (!("blob" in r) || !r.blob) return setError((r as any).data?.reason || "İndirilemedi.");
    const url = URL.createObjectURL(r.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = r.name || `Sertifika-${cert.level}.pdf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  return (
    <div className="space-y-3">
      {cert.status === "awaiting_info" ? (
        <>
          <p className="text-sm font-semibold text-slate-700">Sertifikanda yazacak bilgileri bir kez gir (sonradan değiştirilemez):</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-bold text-slate-700">
              Adı
              <input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className={inputCls} autoComplete="given-name" />
            </label>
            <label className="text-sm font-bold text-slate-700">
              Soyadı
              <input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className={inputCls} autoComplete="family-name" />
            </label>
            <label className="text-sm font-bold text-slate-700">
              Doğum tarihi
              <input type="date" value={form.birthDate} onChange={(e) => setForm({ ...form, birthDate: e.target.value })} className={inputCls} />
            </label>
            <label className="text-sm font-bold text-slate-700">
              Doğum yeri
              <input value={form.birthPlace} onChange={(e) => setForm({ ...form, birthPlace: e.target.value })} className={inputCls} placeholder="İstanbul / TR" />
            </label>
          </div>
          <PasswordField value={password} onChange={setPassword} />
          <button
            type="button"
            disabled={busy}
            onClick={saveInfo}
            className="w-full rounded-2xl bg-emerald-600 py-3 text-sm font-black text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            {busy ? "Kaydediliyor…" : "Sertifikamı oluştur"}
          </button>
        </>
      ) : (
        <>
          <PasswordField value={password} onChange={setPassword} />
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={busy}
              data-role="cert-download"
              onClick={() => download("tr")}
              className="rounded-2xl bg-emerald-600 py-3 text-sm font-black text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              ⬇ Türkçe indir
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => download("de")}
              className="rounded-2xl bg-slate-900 py-3 text-sm font-black text-white hover:bg-slate-800 disabled:opacity-60"
            >
              ⬇ Almanca indir
            </button>
          </div>
        </>
      )}
      {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}

// ── Sınav ekranı ─────────────────────────────────────────────────────────
type Result = { passed: boolean; written: number[]; oral: number[]; writtenTotal: number; oralTotal: number; total: number; grade: CertGrade; certificate: CertSummary | null };

export function CertificateExamModal({ level, username, onClose, onDone }: { level: string; username: string; onClose: () => void; onDone: () => void }) {
  const [stage, setStage] = useState<"auth" | "exam" | "result">("auth");
  const [password, setPassword] = useState("");
  const [questions, setQuestions] = useState<PublicCertQuestion[]>([]);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [cert, setCert] = useState<CertSummary | null>(null);

  const start = async () => {
    setBusy(true);
    setError("");
    const r = await post("/api/sertifika/sinav/basla", { username, password, level });
    setBusy(false);
    if (!r.ok) return setError(r.data?.reason || "Sınav açılamadı.");
    setQuestions(r.data.questions || []);
    setStage("exam");
  };
  const submit = async () => {
    setBusy(true);
    setError("");
    const r = await post("/api/sertifika/sinav/teslim", { username, password, level, answers });
    setBusy(false);
    if (!r.ok) return setError(r.data?.reason || "Sınav değerlendirilemedi.");
    setResult(r.data);
    setCert(r.data.certificate);
    setStage("result");
    onDone();
  };

  const q = questions[i];
  const partTitle = (p: string) => (p.startsWith("w") ? `Yazılı · ${WRITTEN_PART_TR[Number(p[1])]}` : `Sözlü · ${ORAL_PART_TR[Number(p[1])]}`);
  const answered = q ? answers[q.id] !== undefined : false;

  return (
    <div className="fixed inset-0 z-[130] flex items-end justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:items-center" role="dialog" aria-modal="true" aria-label={`${level} Belge Sınavı`}>
      <div className="max-h-[94vh] w-full max-w-xl overflow-y-auto rounded-[28px] bg-white p-5 shadow-2xl sm:p-7">
        <div className="flex items-center justify-between">
          <p className="text-xs font-black uppercase tracking-widest text-emerald-700">{level} Belge Sınavı</p>
          <button type="button" onClick={onClose} aria-label="Kapat" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 font-black text-slate-600">
            ✕
          </button>
        </div>

        {stage === "auth" && (
          <div className="mt-3 space-y-4">
            <div className="flex items-end gap-3">
              <img src={MASKOT.foxImage} alt="" aria-hidden className="h-16 w-auto shrink-0" />
              <p className="rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm font-bold text-slate-800">
                Hazırsan başlayalım! Sınav yazılı ve sözlü bölümlerden oluşuyor. Geçersen {level} sertifikan hemen hazır olur. Başarılar!
              </p>
            </div>
            <ul className="space-y-1 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
              <li>📝 Yazılı: okuma, dil yapıları, dinleme, yazılı anlatım (225 puan)</li>
              <li>🎙️ Sözlü: sunum, tartışma, problem çözme (75 puan)</li>
              <li>✅ Geçmek için yazılı ve sözlüde ayrı ayrı en az %60</li>
              <li>⏳ Geçemezsen 24 saat sonra tekrar girebilirsin</li>
            </ul>
            <PasswordField value={password} onChange={setPassword} />
            <button type="button" disabled={busy || !password} onClick={start} className="w-full rounded-2xl bg-emerald-600 py-3 text-sm font-black text-white hover:bg-emerald-700 disabled:opacity-60">
              {busy ? "Açılıyor…" : "Sınava başla"}
            </button>
          </div>
        )}

        {stage === "exam" && q && (
          <div className="mt-3">
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${((i + 1) / questions.length) * 100}%` }} />
            </div>
            <p className="mt-3 text-xs font-black text-slate-500">
              {partTitle(q.part)} · Soru {i + 1} / {questions.length}
            </p>
            {q.text && <p className="mt-2 whitespace-pre-line rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-800">{q.text}</p>}
            {q.audioText && (
              <button
                type="button"
                onClick={() => {
                  try {
                    const u = new SpeechSynthesisUtterance(q.audioText!);
                    u.lang = "de-DE";
                    speechSynthesis.cancel();
                    speechSynthesis.speak(u);
                  } catch {}
                }}
                className="mt-2 rounded-xl bg-orange-500 px-4 py-2 text-sm font-black text-white"
              >
                🔊 Dinle
              </button>
            )}
            <p className="mt-3 text-base font-black text-slate-900">{q.prompt}</p>
            <div className="mt-3 space-y-2">
              {q.options.map((o, k) => (
                <button
                  key={k}
                  type="button"
                  data-role="cert-option"
                  aria-pressed={answers[q.id] === k}
                  onClick={() => setAnswers({ ...answers, [q.id]: k })}
                  className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold transition ${
                    answers[q.id] === k ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-slate-200 bg-white text-slate-800 hover:border-emerald-300"
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              {i > 0 && (
                <button type="button" onClick={() => setI(i - 1)} className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-black text-slate-600">
                  ← Geri
                </button>
              )}
              {i < questions.length - 1 ? (
                <button type="button" disabled={!answered} onClick={() => setI(i + 1)} className="flex-1 rounded-2xl bg-emerald-600 py-3 text-sm font-black text-white disabled:opacity-50">
                  İleri →
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!answered || busy || Object.keys(answers).length < questions.length}
                  onClick={submit}
                  className="flex-1 rounded-2xl bg-emerald-600 py-3 text-sm font-black text-white disabled:opacity-50"
                >
                  {busy ? "Değerlendiriliyor…" : "Sınavı bitir"}
                </button>
              )}
            </div>
          </div>
        )}

        {stage === "result" && result && (
          <div className="mt-3 space-y-4">
            <div className={`rounded-3xl p-5 text-center ${result.passed ? "bg-emerald-50" : "bg-amber-50"}`}>
              <div className="text-5xl">{result.passed ? "🏅" : "💪"}</div>
              <h3 className={`mt-2 text-xl font-black ${result.passed ? "text-emerald-900" : "text-amber-900"}`}>
                {result.passed ? `Tebrikler! ${level} belge sınavını geçtin.` : "Bu sefer olmadı, ama çok yaklaştın!"}
              </h3>
              <p className="mt-1 text-sm font-bold text-slate-700">
                Toplam {fmt(result.total)} / 300 {result.passed ? `· Derece: ${GRADE_LABEL[result.grade].tr}` : ""}
              </p>
            </div>
            <table className="w-full text-sm">
              <tbody>
                <tr className="bg-slate-50 font-black">
                  <td className="px-3 py-2">Yazılı</td>
                  <td className="px-3 py-2 text-right">{fmt(result.writtenTotal)} / 225</td>
                </tr>
                {WRITTEN_PART_TR.map((p, k) => (
                  <tr key={p} className="border-b border-slate-100">
                    <td className="px-3 py-1.5 pl-6 text-slate-600">{p}</td>
                    <td className="px-3 py-1.5 text-right">
                      {fmt(result.written[k])} / {WRITTEN_MAX[k]}
                    </td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-black">
                  <td className="px-3 py-2">Sözlü</td>
                  <td className="px-3 py-2 text-right">{fmt(result.oralTotal)} / 75</td>
                </tr>
                {ORAL_PART_TR.map((p, k) => (
                  <tr key={p} className="border-b border-slate-100">
                    <td className="px-3 py-1.5 pl-6 text-slate-600">{p}</td>
                    <td className="px-3 py-1.5 text-right">
                      {fmt(result.oral[k])} / {ORAL_MAX[k]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {result.passed && cert ? (
              <CertificateActions
                cert={cert}
                username={username}
                password={password}
                setPassword={setPassword}
                onChanged={() => {
                  setCert({ ...cert, status: "issued", hasInfo: true });
                  onDone();
                }}
              />
            ) : (
              <p className="text-center text-sm text-slate-600">Eksik kalan bölümleri tekrar et; 24 saat sonra yeniden girebilirsin.</p>
            )}
          </div>
        )}

        {error && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</p>}
      </div>
    </div>
  );
}

// ── İlerleme sekmesindeki belge sınavı kartı ──────────────────────────────
export function CertificateExamCard({
  level,
  percent,
  username,
  onUpgrade,
  onOpenDocuments,
}: {
  level: string;
  percent: number;
  username: string;
  onUpgrade: () => void;
  onOpenDocuments: () => void;
}) {
  const { status, reload } = useCertStatus(username);
  const [open, setOpen] = useState(false);
  const eligible = percent >= 100;
  const cert = status?.certificates.find((c) => c.level === level);
  const packageOk = !!status?.packageOk[level];
  const ready = !!status?.examReady[level];
  const next = status?.nextAttemptAt[level];

  let body: React.ReactNode;
  if (cert) {
    body = (
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-black text-emerald-800">
          🏅 {level} sertifikan {cert.status === "issued" ? "hazır" : "seni bekliyor"}! Derece: {cert.gradeTr} ({fmt(cert.total)} / 300)
        </p>
        <button type="button" onClick={onOpenDocuments} className="shrink-0 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-black text-white hover:bg-emerald-700">
          {cert.status === "issued" ? "Sertifikamı indir" : "Bilgilerimi gir"}
        </button>
      </div>
    );
  } else if (!eligible) {
    body = (
      <p className="text-sm text-slate-600">
        🎓 İlerlemen <strong>%100</strong> olduğunda <strong>{level} Belge Sınavı</strong>'na girmeye hak kazanırsın. Sınavı geçersen {level}{" "}
        sertifikanı indirebilirsin.
      </p>
    );
  } else if (status && !packageOk) {
    body = (
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-bold text-slate-700">🎓 {level} seviyesini %100 tamamladın! Belge sınavı ve sertifika Gelişim ve Zirve paketlerinde.</p>
        <button type="button" onClick={onUpgrade} className="shrink-0 rounded-xl bg-violet-600 px-5 py-3 text-sm font-black text-white hover:bg-violet-700">
          Paketleri incele
        </button>
      </div>
    );
  } else {
    body = (
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-black text-emerald-800">🎓 Tebrikler! {level} Belge Sınavı'na girmeye hak kazandın.</p>
          <p className="mt-1 text-sm text-emerald-700">
            {!ready
              ? "Belge sınavı çok yakında burada açılacak."
              : next
              ? `Bir sonraki denemen: ${new Date(next).toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" })}`
              : `Sınavı geçersen ${level} sertifikanı hemen indirebilirsin.`}
          </p>
        </div>
        <button
          type="button"
          disabled={!ready || !!next}
          onClick={() => setOpen(true)}
          className="shrink-0 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-black text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {ready ? "Belge Sınavına Gir" : "Yakında"}
        </button>
      </div>
    );
  }

  return (
    <>
      <div className={`mt-5 rounded-2xl border p-5 ${cert || (eligible && packageOk) ? "border-emerald-200 bg-emerald-50" : "border-slate-200 bg-slate-50"}`}>{body}</div>
      {open && <CertificateExamModal level={level} username={username} onClose={() => setOpen(false)} onDone={reload} />}
    </>
  );
}

// ── Öğrenci Belgesi sayfasında "Sertifikalarım" ───────────────────────────
export function MyCertificates({ username }: { username: string }) {
  const { status, reload } = useCertStatus(username);
  const [password, setPassword] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = status?.certificates || [];
  if (!list.length) return null;
  return (
    <div className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-emerald-200">
      <p className="text-sm font-black text-slate-900">Sertifikalarım</p>
      <ul className="mt-2 space-y-3">
        {list.map((c) => (
          <li key={c.id} className="rounded-2xl border border-slate-200 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-black text-slate-900">
                🏅 Almanca {c.level} · {c.gradeTr} · {fmt(c.total)} / 300
              </p>
              <button
                type="button"
                data-role="my-cert"
                onClick={() => setOpenId(openId === c.id ? null : c.id)}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-black text-white"
              >
                {c.status === "issued" ? "İndir" : "Bilgilerimi gir"}
              </button>
            </div>
            {openId === c.id && (
              <div className="mt-3">
                <CertificateActions cert={c} username={username} password={password} setPassword={setPassword} onChanged={reload} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
