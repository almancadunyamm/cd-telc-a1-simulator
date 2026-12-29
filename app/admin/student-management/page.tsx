"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { ACCESS_LEVELS, B1_PROTECTED_CLASS_NAME, computeLevelAccessEnds, daysLeft, levelsOfSlug } from "@/lib/access/level-access";

type Level = "A1" | "A2" | "B1";
type Pkg = "starter" | "practice" | "master";
const PKG_VALUE: Record<Pkg, number> = { starter: 1, practice: 2, master: 3 };
const PKG_LABEL: Record<Pkg, string> = { starter: "Başlangıç", practice: "Gelişim", master: "Zirve" };
const ADMIN_SECRET_KEY = "admin_document_secret";

function levelsFromSlug(slug: string): Level[] {
  const v = slug.toLowerCase();
  if (v.includes("a1-a2-b1") || v.includes("a1a2b1")) return ["A1", "A2", "B1"];
  if (v.includes("a1-a2") || v.includes("a1a2")) return ["A1", "A2"];
  if (v.includes("a2-b1") || v.includes("a2b1")) return ["A2", "B1"];
  const out: Level[] = [];
  if (v.includes("a1")) out.push("A1");
  if (v.includes("a2")) out.push("A2");
  if (v.includes("b1")) out.push("B1");
  return out;
}

function pkgFromSlug(slug: string): Pkg | null {
  const v = slug.toLowerCase();
  if (v.includes("master") || v.includes("zirve")) return "master";
  if (v.includes("practice") || v.includes("gelisim")) return "practice";
  if (v.includes("starter") || v.includes("baslangic")) return "starter";
  return null;
}

function lessonNumber(title: unknown) {
  return Number(String(title || "").match(/^\s*(?:ders\s*)?(\d+)/i)?.[1] || 999);
}

type LevelAccess = { level: Level; label: string; lessonCount: number };
type AccessSummary = {
  classes: { id: string; name: string; level: string; type: string }[];
  levels: LevelAccess[];
  extras: string[];
  pending: string[];
};

type User = {
  id?: string;
  username?: string;
  email?: string;
  name?: string;
  full_name?: string;
  role?: string;
  is_active?: boolean;
  created_at?: string;
};

export default function StudentManagementPage() {
  const [students, setStudents] = useState<User[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
const [studentFilter, setStudentFilter] = useState<
  "all" | "live" | "digital" | "passive"
>("all");
const [newStudentName, setNewStudentName] = useState("");
const [newStudentEmail, setNewStudentEmail] = useState("");
const [classes, setClasses] = useState<any[]>([]);
const [selectedClassId, setSelectedClassId] = useState("");
const [newStudentLevels, setNewStudentLevels] = useState<("A1" | "A2" | "B1")[]>(["A1"]);
const [lessons, setLessons] = useState<any[]>([]);
const [classAccess, setClassAccess] = useState<any[]>([]);
const [deletingId, setDeletingId] = useState<string | null>(null);
const [cashEmail, setCashEmail] = useState("");
const [cashPkg, setCashPkg] = useState<"practice" | "master">("master");
const [cashLevels, setCashLevels] = useState<Level[]>([]);
const [cashAmount, setCashAmount] = useState("");
const [cashSaving, setCashSaving] = useState(false);

  useEffect(() => {
  async function loadData() {
    const { data, error } = await supabase
      .from("users")
      .select("id, name, email, role, is_active, created_at")
      .eq("role", "student")
      .order("created_at", { ascending: false });

    if (error) {
      console.log(error);
      alert("Öğrenciler yüklenemedi.");
      return;
    }

    setStudents(data || []);

    const { data: orderData } = await supabase
      .from("orders")
      .select("*");

    setOrders(orderData || []);

    const { data: classData } = await supabase
      .from("classes")
      .select("*")
      .order("level");

    setClasses(classData || []);

    const { data: lessonData } = await supabase
      .from("teacher_lessons")
      .select("id, title, level, content_type, package_type, class_id");
    setLessons(lessonData || []);

    const { data: accessData } = await supabase
      .from("student_class_access")
      .select("username, main_class_id, extra_class_access");
    setClassAccess(accessData || []);
  }

  loadData();
}, []);

  const getStudentOrders = (student: User) => {
  const email = String(student.email || student.username || "")
    .trim()
    .toLowerCase();

  return orders.filter(
    (order) =>
      String(order.username || "")
        .trim()
        .toLowerCase() === email
  );
};

const getStudentType = (student: User) => {
  const studentOrders = getStudentOrders(student);

  if (studentOrders.some((order) => String(order.product_slug || "").startsWith("live-"))) {
    return "Canlı";
  }

  if (studentOrders.length > 0) {
    return "Dijital";
  }

  return "Belirsiz";
};

// Kalan erişim günü (öğrenci panelindeki "Kalan Süre" ile aynı hesap: lib/access/level-access.ts)
function getRemainingAccess(student: User) {
  const email = String(student.email || student.username || "").trim().toLowerCase();
  const rows = classAccess.filter((a) => String(a.username || "").trim().toLowerCase() === email);
  const classIds = new Set<string>();
  rows.forEach((a) => {
    if (a.main_class_id) classIds.add(a.main_class_id);
    (Array.isArray(a.extra_class_access) ? a.extra_class_access : []).forEach((id: string) => id && classIds.add(id));
  });
  const myClasses = classes.filter((c) => classIds.has(c.id));
  const studentOrders = getStudentOrders(student);
  const ends = computeLevelAccessEnds({
    username: email,
    orders: studentOrders,
    registeredAt: student.created_at,
    hasLiveClass: myClasses.some((c) => (c.class_type || "live") === "live"),
    inB1Class: myClasses.some((c) => c.name === B1_PROTECTED_CLASS_NAME),
  });
  // Öğrencinin sahip olduğu seviyeler: siparişler + sınıflar (hiçbiri yoksa A1)
  const owned = new Set<string>();
  studentOrders
    .filter((o) => ["completed", "active"].includes(o.status) && !String(o.product_slug || "").startsWith("konusma-"))
    .forEach((o) => levelsOfSlug(String(o.product_slug || "")).forEach((lv) => owned.add(lv)));
  myClasses.forEach((c) => c.level && owned.add(c.level));
  if (owned.size === 0) owned.add("A1");
  return ACCESS_LEVELS.filter((lv) => owned.has(lv)).map((lv) => ({ level: lv, end: ends[lv], days: daysLeft(ends[lv]) }));
}

function RemainingAccess({ student }: { student: User }) {
  const list = getRemainingAccess(student);
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs" data-role="remaining-access">
      <span className="font-black text-slate-500">Kalan erişim:</span>
      {list.map((r) => (
        <span
          key={r.level}
          className={`rounded-full px-2.5 py-1 font-black ${
            r.days === null
              ? "bg-slate-100 text-slate-500"
              : r.days === 0
              ? "bg-red-50 text-red-700"
              : r.days <= 14
              ? "bg-amber-50 text-amber-700"
              : "bg-emerald-50 text-emerald-700"
          }`}
        >
          {r.level} · {r.days === null ? "?" : r.days === 0 ? "Süre doldu" : `${r.days} gün`}
          {r.end ? ` · ${new Date(r.end).toLocaleDateString("tr-TR")}` : ""}
        </span>
      ))}
    </div>
  );
}

// Öğrencinin panelde neleri gördüğünü özetler (öğrenci panelindeki ders
// erişim kurallarının sadeleştirilmiş hâli): sınıfları, seviye başına paket
// ve açık ders sayısı.
const getAccessSummary = (student: User): AccessSummary => {
  const email = String(student.email || student.username || "").trim().toLowerCase();
  const studentOrders = getStudentOrders(student);
  const completed = studentOrders.filter((o) => o.status === "completed");
  const pending = studentOrders
    .filter((o) => ["pending_payment", "paid_waiting_activation"].includes(String(o.status)))
    .map((o) => {
      const slug = String(o.product_slug || "");
      const pkg = pkgFromSlug(slug);
      const lv = levelsFromSlug(slug).join("+");
      const what = pkg ? `${lv} ${PKG_LABEL[pkg]}` : slug;
      return `${what} (${o.status === "pending_payment" ? "ödeme bekliyor" : "onay bekliyor"})`;
    });

  const classIds = new Set<string>();
  classAccess
    .filter((a) => String(a.username || "").trim().toLowerCase() === email)
    .forEach((a) => {
      if (a.main_class_id) classIds.add(a.main_class_id);
      (Array.isArray(a.extra_class_access) ? a.extra_class_access : []).forEach((id: string) => id && classIds.add(id));
    });
  const myClasses = classes
    .filter((c) => classIds.has(c.id))
    .map((c) => ({ id: c.id, name: c.name, level: c.level, type: c.class_type || "live" }));

  const trialIds = new Set(classes.filter((c) => c.class_type === "trial").map((c) => c.id));
  const defaultLiveIds = new Set(
    classes.filter((c) => c.is_default_sales_class && (c.class_type || "live") === "live").map((c) => c.id)
  );

  const liveLevels = new Set<Level>();
  myClasses.filter((c) => c.type === "live").forEach((c) => liveLevels.add(c.level as Level));
  completed
    .filter((o) => String(o.product_slug || "").startsWith("live-"))
    .forEach((o) => levelsFromSlug(String(o.product_slug)).forEach((l) => liveLevels.add(l)));

  // Öğrenci panelindeki kuralın aynısı: ücretsiz Başlangıç sayılmadan süresi dolan seviyede
  // canlı kurs / Gelişim / Zirve geçmez; seviye yalnızca Başlangıç ile açıksa Başlangıç sayılır.
  const paidEnds = computeLevelAccessEnds({
    username: email,
    orders: studentOrders.filter((o) => !String(o.product_slug || "").toLowerCase().includes("starter")),
    registeredAt: student.created_at,
    hasLiveClass: myClasses.some((c) => c.type === "live"),
    inB1Class: myClasses.some((c) => c.name === B1_PROTECTED_CLASS_NAME),
  });
  const paidExpired = new Set<Level>(
    (["A1", "A2", "B1"] as Level[]).filter((l) => {
      const end = paidEnds[l];
      return !!end && new Date(end).getTime() <= Date.now();
    })
  );
  const hasStarterOrder = (l: Level) =>
    completed.some((o) => {
      const slug = String(o.product_slug || "").toLowerCase();
      return slug.includes("starter") && levelsFromSlug(slug).includes(l);
    });

  const digitalPkg: Partial<Record<Level, Pkg>> = {};
  const extras: string[] = [];
  completed.forEach((o) => {
    const slug = String(o.product_slug || "").toLowerCase();
    if (slug.startsWith("live-")) return;
    if (slug.startsWith("konusma-")) {
      extras.push(`Konuşma Kulübü ${levelsFromSlug(slug).join("+")}`);
      return;
    }
    if (slug.startsWith("ozel-test")) {
      extras.push("Özel test");
      return;
    }
    const pkg = pkgFromSlug(slug);
    if (!pkg) return;
    levelsFromSlug(slug).forEach((l) => {
      const cur = digitalPkg[l];
      if (!cur || PKG_VALUE[pkg] > PKG_VALUE[cur]) digitalPkg[l] = pkg;
    });
  });
  myClasses
    .filter((c) => c.type === "digital")
    .forEach((c) => {
      const l = c.level as Level;
      if (!digitalPkg[l] && !liveLevels.has(l)) digitalPkg[l] = "starter";
    });

  // Ücretli süresi dolup yalnızca ücretsiz Başlangıç ile açık kalan seviye
  paidExpired.forEach((l) => {
    if (hasStarterOrder(l)) {
      liveLevels.delete(l);
      digitalPkg[l] = "starter";
    }
  });

  const levels: LevelAccess[] = (["A1", "A2", "B1"] as Level[])
    .filter((l) => liveLevels.has(l) || digitalPkg[l])
    .map((l) => {
      const pool = lessons.filter((x) => x.level === l && !trialIds.has(x.class_id));
      const isDigital = (x: any) => x.content_type === "digitalPackage";
      const pkgOf = (x: any) => (x.package_type || "starter") as Pkg;
      let open: any[];
      let label: string;
      if (liveLevels.has(l)) {
        label = "Canlı kurs";
        const norm = (t: unknown) => String(t || "").trim().toLowerCase().replace(/\s+/g, " ");
        const liveTitles = new Set(
          pool
            .filter(
              (x) =>
                x.content_type === "liveClass" &&
                (classIds.has(x.class_id) || ((x.package_type || "starter") === "starter" && defaultLiveIds.has(x.class_id)))
            )
            .map((x) => norm(x.title))
        );
        open = pool.filter(
          (x) =>
            (isDigital(x) && pkgOf(x) === "starter" && !liveTitles.has(norm(x.title))) ||
            (x.content_type === "liveClass" && classIds.has(x.class_id) && pkgOf(x) !== "master") ||
            (x.content_type === "liveClass" && pkgOf(x) === "starter" && defaultLiveIds.has(x.class_id))
        );
      } else {
        const pkg = digitalPkg[l] as Pkg;
        label = `Dijital ${PKG_LABEL[pkg]}`;
        open = pool.filter((x) => {
          if (!isDigital(x)) return false;
          if (pkg === "starter") return pkgOf(x) === "starter" && lessonNumber(x.title) <= 18;
          return PKG_VALUE[pkgOf(x)] <= PKG_VALUE[pkg];
        });
      }
      return { level: l, label, lessonCount: new Set(open.map((x) => x.id)).size };
    });

  return { classes: myClasses, levels, extras, pending };
};

function AccessInfo({ student }: { student: User }) {
  const a = getAccessSummary(student);
  return (
    <div className="space-y-1.5 text-xs">
      <p className="text-slate-700">
        <span className="font-black text-slate-500">Sınıf: </span>
        {a.classes.length > 0
          ? a.classes.map((c) => `${c.name}${c.type === "digital" ? " (dijital)" : ""}`).join(", ")
          : <span className="text-slate-400">Sınıf ataması yok</span>}
      </p>
      {a.levels.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {a.levels.map((lv) => (
            <span
              key={lv.level}
              className={`rounded-full px-2.5 py-1 font-black ${
                lv.label === "Canlı kurs" ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"
              }`}
            >
              {lv.level} · {lv.label} · {lv.lessonCount} ders açık
            </span>
          ))}
        </div>
      ) : (
        <p className="font-bold text-slate-400">Aktif paket yok, ders erişimi yok</p>
      )}
      {a.extras.length > 0 && (
        <p className="text-slate-600">
          <span className="font-black text-slate-500">Ek: </span>
          {a.extras.join(", ")}
        </p>
      )}
      {a.pending.length > 0 && (
        <p className="font-bold text-amber-700">⏳ {a.pending.join(", ")}</p>
      )}
    </div>
  );
}

const filteredStudents = students.filter((student) => {
  if (studentFilter === "all") return true;
  if (studentFilter === "passive") return !student.is_active;

  const type = getStudentType(student);

  if (studentFilter === "live") return type === "Canlı";
  if (studentFilter === "digital") return type === "Dijital";

  return true;
});
async function deleteStudent(student: User) {
  const studentEmail = String(student.email || "")
    .trim()
    .toLowerCase();

  if (!student.id) {
    alert("Bu öğrencinin ID bilgisi yok. Silinemiyor.");
    return;
  }

  const confirmed = window.confirm(
    `${studentEmail || student.name} hesabını kalıcı olarak silmek istediğinizden emin misiniz?\n\nHesap, siparişleri ve sınıf erişimi silinir. Bu işlem geri alınamaz.`
  );
  if (!confirmed) return;

  // Silme sunucuda yapılır; admin şifresi (Belgeler sayfasındakiyle aynı) gerekir.
  let secret = "";
  try {
    secret = sessionStorage.getItem(ADMIN_SECRET_KEY) || "";
  } catch {}
  if (!secret) {
    secret = window.prompt("Silmek için admin şifresini girin (Belgeler sayfasındaki şifre):") || "";
    if (!secret) return;
  }

  setDeletingId(student.id);
  try {
    const res = await fetch("/api/admin/students/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminSecret: secret, id: student.id }),
    });
    const data = await res.json().catch(() => ({}));

    if (res.status === 401) {
      try {
        sessionStorage.removeItem(ADMIN_SECRET_KEY);
      } catch {}
      alert("Admin şifresi hatalı. Tekrar deneyin.");
      return;
    }
    if (data.status !== "success") {
      alert("Silinemedi: " + (data.reason || "Bilinmeyen hata"));
      return;
    }

    try {
      sessionStorage.setItem(ADMIN_SECRET_KEY, secret);
    } catch {}

    setStudents((prev) => prev.filter((item) => item.id !== student.id));
    setOrders((prev) =>
      prev.filter((order) => String(order.username || "").trim().toLowerCase() !== studentEmail)
    );
    setClassAccess((prev) =>
      prev.filter((item) => String(item.username || "").trim().toLowerCase() !== studentEmail)
    );
  } catch {
    alert("Bağlantı hatası. Öğrenci silinemedi.");
  } finally {
    setDeletingId(null);
  }
}

// users tablosuna yazma sunucuda, yönetici oturumu doğrulanarak yapılır. Hata varsa mesajını döner.
async function saveUser(payload: Record<string, unknown>): Promise<string | null> {
  try {
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    return data?.status === "success" ? null : data?.reason || "İşlem yapılamadı.";
  } catch {
    return "Bağlantı hatası.";
  }
}

// Elden alınan ödeme: hesabı olan öğrenciye dijital paket (Gelişim / Zirve) tanımlar.
// Her seviye için tamamlanmış ayrı bir sipariş açılır; "ELDEN-" kayıt numarası ödemenin elden alındığını gösterir.
async function handleCashPackage() {
  if (cashSaving) return;
  const email = cashEmail.trim().toLowerCase();
  if (!email) {
    alert("Öğrencinin e-posta adresini yaz.");
    return;
  }
  const levels = (["A1", "A2", "B1"] as Level[]).filter((l) => cashLevels.includes(l));
  if (levels.length === 0) {
    alert("En az bir seviye seçmelisin.");
    return;
  }
  // Yalnızca tam TL kabul edilir: "7.470" ile "7470" aynı, belirsiz yazımlar reddedilir.
  const rawAmount = cashAmount.trim();
  if (rawAmount && !/^(\d+|\d{1,3}(\.\d{3})+)$/.test(rawAmount)) {
    alert("Tutarı tam TL olarak yaz (örn. 7470) ya da boş bırak.");
    return;
  }
  const totalKurus = rawAmount ? Number(rawAmount.replace(/\./g, "")) * 100 : null;

  const student = students.find((s) => String(s.email || "").trim().toLowerCase() === email);
  if (!student) {
    alert(`${email} adresiyle kayıtlı öğrenci yok. Öğrenci önce siteye ücretsiz kaydolmalı.`);
    return;
  }

  const already = levels.filter((l) =>
    getStudentOrders(student).some((o) => {
      const slug = String(o.product_slug || "").toLowerCase();
      const pkg = pkgFromSlug(slug);
      return (
        o.status === "completed" &&
        !slug.startsWith("live-") &&
        !!pkg &&
        PKG_VALUE[pkg] >= PKG_VALUE[cashPkg] &&
        levelsFromSlug(slug).includes(l)
      );
    })
  );
  const confirmed = window.confirm(
    `Öğrenci: ${student.name || student.full_name || "-"} (${email})\n` +
      `Paket: ${PKG_LABEL[cashPkg]} · ${levels.join(", ")}\n` +
      `Süre: bugünden itibaren ${cashPkg === "master" ? 12 : 6} ay\n` +
      `Alınan toplam tutar: ${totalKurus === null ? "belirtilmedi" : `${(totalKurus / 100).toLocaleString("tr-TR")} TL`}\n` +
      (already.length > 0 ? `\n⚠️ Bu öğrenciye ${already.join(", ")} için aynı ya da daha üst paket daha önce tanımlanmış.\n` : "") +
      "\nPaket tanımlansın mı?"
  );
  if (!confirmed) return;

  setCashSaving(true);
  try {
    const stamp = Date.now();
    const share = totalKurus === null ? 0 : Math.floor(totalKurus / levels.length);
    // Tek insert: seviyelerin ya hepsi kaydedilir ya hiçbiri.
    const { data, error } = await supabase
      .from("orders")
      .insert(
        levels.map((level, i) => ({
          username: email,
          product_slug: `${level.toLowerCase()}-${cashPkg}`,
          level,
          status: "completed",
          is_activated: true,
          merchant_oid: `ELDEN-${stamp}-${level}`,
          amount: totalKurus === null ? null : i === 0 ? totalKurus - share * (levels.length - 1) : share,
          currency: "TL",
        }))
      )
      .select("*");
    if (error) {
      alert("Paket tanımlanamadı: " + error.message);
      return;
    }
    setOrders((prev) => [...prev, ...(data || [])]);

    let activationError = "";
    if (!student.is_active && student.id) {
      const failed = await saveUser({ action: "activate", email });
      if (failed) activationError = failed;
      else setStudents((prev) => prev.map((s) => (s.id === student.id ? { ...s, is_active: true } : s)));
    }

    setCashEmail("");
    setCashLevels([]);
    setCashAmount("");
    alert(
      activationError
        ? "Paket tanımlandı ama hesap aktif edilemedi: " + activationError
        : "Paket tanımlandı. Öğrenci çıkış yapıp yeniden girince görür."
    );
  } catch {
    alert("Bağlantı hatası. Tekrar denemeden önce sayfayı yenileyip paketin tanımlanıp tanımlanmadığını kontrol et.");
  } finally {
    setCashSaving(false);
  }
}

async function handleAddLiveStudent() {
  const email = newStudentEmail.trim().toLowerCase();
  const name = newStudentName.trim();
if (!selectedClassId) {
  alert("Bir sınıf seçmelisin.");
  return;
}
  if (!email || !name) {
    alert("Ad soyad ve email zorunlu.");
    return;
  }

  if (newStudentLevels.length === 0) {
    alert("En az bir seviye seçmelisin.");
    return;
  }

  const selectedClass = classes.find((cls: any) => cls.id === selectedClassId);

  if (!selectedClass) {
    alert("Seçilen sınıf bulunamadı.");
    return;
  }

  if (!newStudentLevels.includes(selectedClass.level)) {
    alert(
      `Seçilen sınıf ${selectedClass.level} seviyesinde. Seviye olarak ${selectedClass.level} de işaretli olmalı.`
    );
    return;
  }

  const saveError = await saveUser({ action: "save-student", email, name });
  if (saveError) {
    alert("Öğrenci oluşturulamadı: " + saveError);
    return;
  }

  for (const level of newStudentLevels) {
    const slug = `live-${level.toLowerCase()}`;

    const { data: existingOrders } = await supabase
      .from("orders")
      .select("*")
      .eq("username", email)
      .eq("product_slug", slug)
      .limit(1);

    if (!existingOrders || existingOrders.length === 0) {
      const { error: orderError } = await supabase.from("orders").insert({
        username: email,
        product_slug: slug,
        level,
        status: "completed",
        is_activated: true,
      });

      if (orderError) {
        alert(`${level} siparişi oluşturulamadı.`);
        console.log(orderError);
        return;
      }
    }
  }
  // Öğrenci paneli sınıf erişimini "student_class_access" tablosundan okur.
  // Aynı seviyedeki eski sınıf ataması (varsa) yenisiyle değiştirilir;
  // diğer seviyelerin atamaları korunur.
  const { data: existingAccess } = await supabase
    .from("student_class_access")
    .select("*")
    .eq("username", email);

  const sameLevelAccessIds = (existingAccess || [])
    .filter((item: any) => {
      const relatedClass = classes.find((cls: any) => cls.id === item.main_class_id);
      return relatedClass?.level === selectedClass.level;
    })
    .map((item: any) => item.id);

  if (sameLevelAccessIds.length > 0) {
    await supabase
      .from("student_class_access")
      .delete()
      .in("id", sameLevelAccessIds);
  }

  const { error: accessError } = await supabase
    .from("student_class_access")
    .insert({
      username: email,
      main_class_id: selectedClassId,
      extra_class_access: [],
    });

  if (accessError) {
    alert(
      "Öğrenci ve sipariş oluşturuldu ancak sınıfa atanamadı: " +
        accessError.message +
        " — Öğrenciler sayfasından sınıfa atayabilirsin."
    );
    return;
  }

  alert("Canlı öğrenci başarıyla eklendi ve sınıfa atandı.");
  window.location.reload();
}
return (
    <main className="min-h-screen overflow-x-hidden bg-slate-100 p-4 sm:p-6">
      <div className="mx-auto max-w-7xl">

        <a
          href="/admin"
          className="mb-4 inline-flex items-center text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          ← Admin Paneline Dön
        </a>

        <h1 className="mb-6 text-3xl font-black text-slate-900">
  🎓 Öğrenci Yönetimi
</h1>

<div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
  <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
    <p className="text-sm font-black text-slate-500">Toplam Öğrenci</p>
    <p className="mt-2 text-3xl font-black text-slate-900">{students.length}</p>
  </div>

  <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
    <p className="text-sm font-black text-emerald-700">Canlı Öğrenci</p>
    <p className="mt-2 text-3xl font-black text-emerald-700">
      {students.filter((student) => getStudentType(student) === "Canlı").length}
    </p>
  </div>

  <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
    <p className="text-sm font-black text-blue-700">Dijital Öğrenci</p>
    <p className="mt-2 text-3xl font-black text-blue-700">
      {students.filter((student) => getStudentType(student) === "Dijital").length}
    </p>
  </div>

  <div className="rounded-3xl border border-red-200 bg-red-50 p-5">
    <p className="text-sm font-black text-red-700">Pasif Öğrenci</p>
    <p className="mt-2 text-3xl font-black text-red-700">
      {students.filter((student) => !student.is_active).length}
    </p>
  </div>
</div>
        <div className="mb-6 rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
  <h2 className="text-xl font-black text-slate-900">
    ➕ Canlı Öğrenci Ekle
  </h2>

  <div className="mt-4 grid gap-3 md:grid-cols-4">
    <input
      value={newStudentName}
      onChange={(e) => setNewStudentName(e.target.value)}
      placeholder="Ad Soyad"
      className="min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900"
    />

    <input
  value={newStudentEmail}
  onChange={(e) => setNewStudentEmail(e.target.value)}
  placeholder="Email"
  className="min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900"
/>

<select
  value={selectedClassId}
  onChange={(e) => setSelectedClassId(e.target.value)}
  className="min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900"
>
  <option value="">Sınıf Seç</option>

  {classes.filter((cls) => cls.class_type !== "trial").map((cls) => (
    <option key={cls.id} value={cls.id}>
      {cls.name} ({cls.level}{(cls.class_type || "live") === "digital" ? " · dijital" : ""})
    </option>
  ))}
</select>

    <button
      type="button"
      onClick={handleAddLiveStudent}
      className="rounded-xl bg-emerald-500 px-4 py-3 text-sm font-black text-white hover:bg-emerald-600"
    >
      Öğrenciyi Ekle
    </button>
  </div>

  <div className="mt-4 flex flex-wrap gap-3">
    {(["A1", "A2", "B1"] as const).map((level) => (
      <button
        key={level}
        type="button"
        onClick={() => {
          setNewStudentLevels((prev) =>
            prev.includes(level)
              ? prev.filter((item) => item !== level)
              : [...prev, level]
          );
        }}
        className={`rounded-full px-5 py-2 text-sm font-black transition ${
          newStudentLevels.includes(level)
            ? "bg-yellow-400 text-slate-900"
            : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
        }`}
      >
        {newStudentLevels.includes(level) ? "✓" : "＋"} {level}
      </button>
    ))}
  </div>

  <p className="mt-3 text-xs text-emerald-700">
    Geçici şifre: <span className="font-black">123456</span>
  </p>
</div>
        <div className="mb-6 rounded-3xl border border-blue-200 bg-blue-50 p-5">
          <h2 className="text-xl font-black text-slate-900">💵 Elden Ödeme: Dijital Paket Tanımla</h2>
          <p className="mt-1 text-sm text-slate-600">Ödemeyi elden aldığın, sitede hesabı olan öğrenciye paket aç.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            <input
              value={cashEmail}
              onChange={(e) => setCashEmail(e.target.value)}
              type="email"
              list="cash-student-emails"
              aria-label="Öğrencinin e-postası"
              placeholder="Öğrencinin e-postası"
              className="min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900"
            />
            <datalist id="cash-student-emails">
              {students.filter((s) => s.email).map((s) => (
                <option key={s.id || s.email} value={s.email}>{s.name || s.full_name || ""}</option>
              ))}
            </datalist>
            <select
              value={cashPkg}
              onChange={(e) => setCashPkg(e.target.value as "practice" | "master")}
              aria-label="Paket"
              className="min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900"
            >
              <option value="master">Zirve (12 ay)</option>
              <option value="practice">Gelişim (6 ay)</option>
            </select>
            <input
              value={cashAmount}
              onChange={(e) => setCashAmount(e.target.value)}
              inputMode="numeric"
              aria-label="Alınan toplam tutar"
              placeholder="Toplam tutar, TL (isteğe bağlı)"
              className="min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900"
            />
            <button
              type="button"
              onClick={handleCashPackage}
              disabled={cashSaving}
              className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-black text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {cashSaving ? "Kaydediliyor…" : "Paketi Tanımla"}
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {(["A1", "A2", "B1"] as const).map((level) => (
              <button
                key={level}
                type="button"
                aria-pressed={cashLevels.includes(level)}
                onClick={() =>
                  setCashLevels((prev) => (prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]))
                }
                className={`rounded-full px-5 py-2 text-sm font-black transition ${
                  cashLevels.includes(level)
                    ? "bg-yellow-400 text-slate-900"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {cashLevels.includes(level) ? "✓" : "＋"} {level}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-5 flex flex-wrap gap-2 sm:gap-3">
  {[
    { key: "all", label: "Tüm Öğrenciler" },
    { key: "live", label: "Canlı Öğrenciler" },
    { key: "digital", label: "Dijital Öğrenciler" },
    { key: "passive", label: "Pasifler" },
  ].map((item) => (
    <button
      key={item.key}
      type="button"
      onClick={() => setStudentFilter(item.key as any)}
      className={`rounded-full px-5 py-2 text-sm font-black transition ${
        studentFilter === item.key
          ? "bg-yellow-400 text-slate-900"
          : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
      }`}
    >
      {item.label}
    </button>
  ))}
</div>
        {/* Mobil: kart listesi (tablo yatay kaymasın) */}
        <ul className="space-y-3 md:hidden">
          {filteredStudents.map((student) => (
            <li key={student.id || student.email || student.username} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="break-all font-bold text-slate-900">{student.email || student.username || "-"}</p>
              <p className="mt-0.5 text-sm text-slate-600">{student.name || student.full_name || "-"}</p>
              <div className="mt-3 rounded-xl bg-slate-50 p-3">
                <AccessInfo student={student} />
                <div className="mt-1.5"><RemainingAccess student={student} /></div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-black">
                <span className={student.is_active ? "rounded-full bg-emerald-50 px-3 py-1 text-emerald-700" : "rounded-full bg-red-50 px-3 py-1 text-red-700"}>
                  {student.is_active ? "Aktif" : "Pasif"}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{getStudentType(student)}</span>
                {student.created_at && (
                  <span className="text-slate-400">{new Date(student.created_at).toLocaleDateString("tr-TR")}</span>
                )}
                <button
                  type="button"
                  onClick={() => deleteStudent(student)}
                  disabled={deletingId === student.id}
                  className="ml-auto rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-black text-red-700 hover:bg-red-100 disabled:opacity-50"
                >
                  {deletingId === student.id ? "Siliniyor…" : "Sil"}
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Masaüstü: tablo */}
        <div className="hidden overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm md:block">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-4 text-left text-slate-900">Kullanıcı</th>
                <th className="p-4 text-left text-slate-900">Ad Soyad</th>
                <th className="p-4 text-left text-slate-900">Durum</th>
                <th className="p-4 text-left text-slate-900">Tip</th>
                <th className="p-4 text-left text-slate-900">Sınıf ve erişim</th>
                <th className="p-4 text-left text-slate-900">Kayıt</th>
                <th className="p-4 text-left text-slate-900">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id || student.email || student.username} className="border-t border-slate-200">
                  <td className="break-all p-4 text-slate-900">{student.email || student.username || "-"}</td>
                  <td className="p-4 text-slate-900">{student.name || student.full_name || "-"}</td>
                  <td className="p-4">
                    {student.is_active ? <span className="text-emerald-600">Aktif</span> : <span className="text-red-600">Pasif</span>}
                  </td>
                  <td className="p-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600">{getStudentType(student)}</span>
                  </td>
                  <td className="min-w-[260px] p-4">
                    <AccessInfo student={student} />
                    <div className="mt-1.5"><RemainingAccess student={student} /></div>
                  </td>
                  <td className="whitespace-nowrap p-4 text-sm text-slate-500">
                    {student.created_at ? new Date(student.created_at).toLocaleDateString("tr-TR") : "-"}
                  </td>
                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => deleteStudent(student)}
                      disabled={deletingId === student.id}
                      className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-black text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      {deletingId === student.id ? "Siliniyor…" : "Sil"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}