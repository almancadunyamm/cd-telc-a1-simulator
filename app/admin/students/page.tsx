"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminPost } from "@/lib/admin/api";
import { supabase } from "@/lib/supabase";

type ClassItem = {
  id: string;
  name: string;
  level: "A1" | "A2" | "B1";
  teacherId: string;
  teacherName: string;
  classType: "live" | "digital";
};

type StudentAccess = {
  username: string;
  mainClassId: string;
  extraClassAccess: string[];
};

export default function AdminStudentsPage() {
    const router = useRouter();
  const [allowed, setAllowed] = useState(false);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [username, setUsername] = useState("ogrenci");
  const [mainClassId, setMainClassId] = useState("");
  const [studentAccessList, setStudentAccessList] = useState<StudentAccess[]>([]);

  useEffect(() => {
  async function loadData() {
    const { data: classesFromDb, error } = await supabase
      .from("classes")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      alert("Sınıflar yüklenemedi: " + error.message);
      return;
    }

    const mappedClasses = (classesFromDb || [])
      // Deneme Sınıfı'na öğrenci atanmaz.
      .filter((item: any) => item.class_type !== "trial")
      .map((item: any) => ({
      id: item.id,
      name: item.name,
      level: item.level,
      teacherId: item.teacher_id,
      teacherName: item.teacher_name,
      classType: item.class_type || "live",
    }));

    setClasses(mappedClasses);

    if (mappedClasses.length > 0) {
      setMainClassId(mappedClasses[0].id);
    }

    const { data: accessFromDb } = await supabase
  .from("student_class_access")
  .select("*");

setStudentAccessList(
  (accessFromDb || []).map((item: any) => ({
    username: item.username,
    mainClassId: item.main_class_id,
    extraClassAccess: item.extra_class_access || [],
  }))
);
  }

  loadData();
}, []);
    useEffect(() => {
    const raw = localStorage.getItem("mock_logged_user");
    const user = raw ? JSON.parse(raw) : null;

    if (!user || user.role !== "admin") {
      router.replace("/login");
      return;
    }

    setAllowed(true);
  }, [router]);

  if (!allowed) {
    return (
      <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
        Yetki kontrol ediliyor...
      </main>
    );
  }

  async function handleSaveAccess(startLevelPeriod = false) {
    if (!username || !mainClassId) {
  alert("Öğrenci kullanıcı adı ve sınıf seçimi zorunlu.");
  return;
}

const normalizedUsername = username.trim().toLowerCase();

const selectedClass = classes.find(
  (item) => item.id === mainClassId
);

if (!selectedClass) {
  alert("Sınıf bulunamadı.");
  return;
}

const selectedLevel = selectedClass.level;

if (startLevelPeriod) {
  if (selectedClass.classType !== "live") {
    alert("Seviye süresi yalnızca canlı sınıf atamasında başlatılabilir.");
    return;
  }

  const confirmed = window.confirm(
    `${normalizedUsername} için ${selectedLevel} canlı kurs süresi BUGÜNDEN itibaren 6 ay olarak başlatılacak ve öğrenci "${selectedClass.name}" sınıfına atanacak. Devam edilsin mi?`
  );
  if (!confirmed) return;
}

const result = await adminPost("/api/admin/orders", {
  action: "assign-class",
  email: normalizedUsername,
  classId: mainClassId,
  startPeriod: startLevelPeriod,
});
if (result.status !== "success") {
  alert("Öğrenci sınıfa atanamadı: " + result.reason);
  return;
}

const { data: refreshedAccess } = await supabase
  .from("student_class_access")
  .select("*");

setStudentAccessList(
  (refreshedAccess || []).map((item: any) => ({
    username: item.username,
    mainClassId: item.main_class_id,
    extraClassAccess: item.extra_class_access || [],
  }))
);

alert(
  startLevelPeriod
    ? `Öğrenci sınıfa atandı ve ${selectedLevel} süresi bugünden itibaren 6 ay olarak başlatıldı.`
    : "Öğrenci sınıfa atandı."
);
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold text-blue-700">Admin Paneli</p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Öğrenci Sınıf Atama
          </h1>

          <p className="mt-3 text-slate-600">
            Öğrenciyi hangi sınıfa atarsan, öğrenci panelinde sadece o sınıfın
            dersleri açık görünür.
          </p>

          {classes.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
              Önce <strong>/admin/classes</strong> sayfasından sınıf oluşturmalısın.
            </div>
          ) : (
            <div className="mt-8 grid gap-4">
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Öğrenci kullanıcı adı örn: ogrenci"
                className="rounded-xl border border-slate-300 px-4 py-3 text-sm"
              />

              <select
                value={mainClassId}
                onChange={(e) => setMainClassId(e.target.value)}
                className="rounded-xl border border-slate-300 px-4 py-3 text-sm"
              >
                {classes.map((classItem) => (
                  <option key={classItem.id} value={classItem.id}>
                    {classItem.name} — {classItem.teacherName}
                  </option>
                ))}
              </select>

              <button
                onClick={() => handleSaveAccess(false)}
                className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Öğrenciyi Sınıfa Ata
              </button>

              <button
                onClick={() => handleSaveAccess(true)}
                disabled={
                  classes.find((item) => item.id === mainClassId)?.classType !== "live"
                }
                className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                🚀 Sınıfa Ata ve Seviye Süresini Başlat (6 ay)
              </button>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-5 text-slate-600">
                <p>
                  <strong>Öğrenciyi Sınıfa Ata:</strong> Aynı seviyede öğretmen/sınıf
                  değişikliği için. Erişim süresini değiştirmez.
                </p>
                <p className="mt-1">
                  <strong>Sınıfa Ata ve Seviye Süresini Başlat:</strong> Öğrenci yeni bir
                  canlı seviyeye (örn. A1 bitti, A2 başlıyor) geçtiğinde kullan. Seçilen
                  sınıfın seviyesi için 6 aylık erişim bugünden başlar; diğer seviyelerin
                  süresi etkilenmez.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Atanan Öğrenciler
          </h2>

          {studentAccessList.length === 0 ? (
            <p className="mt-4 text-slate-600">Henüz öğrenci atanmadı.</p>
          ) : (
            <div className="mt-6 grid gap-4">
              {studentAccessList.map((item) => {
                const classInfo = classes.find(
                  (classItem) => classItem.id === item.mainClassId
                );

                return (
                  <div
                    key={item.username}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <p className="font-bold text-slate-900">
                      Kullanıcı: {item.username}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Sınıf: {classInfo?.name ?? item.mainClassId}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}