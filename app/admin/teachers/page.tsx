"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
type TeacherItem = {
  teacherType?: "teacher" | "expertTeacher";
  id: string;
  name: string;
  email: string;
  teacherId: string;
  password: string;
  whatsapp?: string;
};

const TEACHERS_KEY = "admin_teachers";

export default function AdminTeachersPage() {
    const router = useRouter();
  const [allowed, setAllowed] = useState(false);
  const [teachers, setTeachers] = useState<TeacherItem[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [teacherType, setTeacherType] = useState<
  "teacher" | "expertTeacher"
>("teacher");
  const [teacherId, setTeacherId] = useState("");
  const [password, setPassword] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);

  useEffect(() => {
  async function loadTeachers() {
    const { data, error } = await supabase
      .from("users")
      .select("id, name, email, teacher_type, whatsapp, created_at")
      .eq("role", "teacher")
      .order("created_at", { ascending: false });

    if (error) {
      alert("Öğretmenler yüklenemedi: " + error.message);
      return;
    }

    setTeachers(
      (data || []).map((item: any) => ({
        id: item.id,
        name: item.name,
        email: item.email,
        teacherId: item.email,
        password: "",
        teacherType: item.teacher_type || "teacher",
        whatsapp: item.whatsapp || "",
      }))
    );
  }

  loadTeachers();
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
  async function saveTeacher(id?: string) {
    return fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "save-teacher", id, name, email, password, teacherType, whatsapp }),
    })
      .then((res) => res.json())
      .catch(() => null);
  }

  async function handleAddTeacher() {
    if (!name || !email || !teacherId || (!password && !editingTeacherId) || !whatsapp) {
  alert("Tüm alanları doldurun.");
  return;
}

    if (password && password.trim().length < 6) {
      alert("Şifre en az 6 karakter olmalı.");
      return;
    }

    const alreadyExists = teachers.some(
  (teacher) =>
    teacher.id !== editingTeacherId &&
    (
      teacher.email.trim().toLowerCase() ===
        email.trim().toLowerCase() ||
      teacher.teacherId.trim().toLowerCase() ===
        teacherId.trim().toLowerCase()
    )
);

    if (alreadyExists) {
      alert("Bu email veya öğretmen ID zaten kayıtlı.");
      return;
    }

    if (editingTeacherId) {
  const result = await saveTeacher(editingTeacherId);
  if (result?.status !== "success") {
    alert("Öğretmen güncellenemedi: " + (result?.reason || "Bağlantı hatası."));
    return;
  }

  setTeachers(
    teachers.map((teacher) =>
      teacher.id === editingTeacherId
        ? {
            ...teacher,
            name: name.trim(),
            email: email.trim().toLowerCase(),
            teacherType,
            teacherId: email.trim().toLowerCase(),
            password: "",
            whatsapp: whatsapp.trim(),
          }
        : teacher
    )
  );

  setEditingTeacherId(null);
  setName("");
  setEmail("");
  setTeacherId("");
  setPassword("");
  setWhatsapp("");
  setTeacherType("teacher");

  alert("Öğretmen güncellendi.");
  return;
}
    const newTeacher: TeacherItem = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      teacherType,
      teacherId: teacherId.trim().toLowerCase(),
password: "",
whatsapp: whatsapp.trim(),
    };

    const result = await saveTeacher();
    if (result?.status !== "success") {
      alert("Öğretmen kaydedilemedi: " + (result?.reason || "Bağlantı hatası."));
      return;
    }
    if (result.user?.id) newTeacher.id = result.user.id;

setTeachers([newTeacher, ...teachers]);

    setName("");
    setEmail("");
    setTeacherId("");
    setPassword("");
    setWhatsapp("");

    alert("Öğretmen eklendi.");
  }

  function handleEditTeacher(teacher: TeacherItem) {
  setEditingTeacherId(teacher.id);

  setName(teacher.name);
  setEmail(teacher.email);
  setTeacherType(teacher.teacherType || "teacher");
  setTeacherId(teacher.teacherId);
  setPassword("");
  setWhatsapp(teacher.whatsapp || "");
}
  function handleDeleteTeacher(id: string) {
    const updatedTeachers = teachers.filter((teacher) => teacher.id !== id);

    setTeachers(updatedTeachers);
    localStorage.setItem(TEACHERS_KEY, JSON.stringify(updatedTeachers));
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <a
          href="/admin"
          className="text-sm font-bold text-slate-500 hover:text-slate-900"
        >
          ← Admin merkeze dön
        </a>

        <header className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-black uppercase tracking-widest text-blue-700">
            Öğretmen Yönetimi
          </p>

          <h1 className="mt-3 text-3xl font-black text-slate-900 md:text-5xl">
            Öğretmen Hesapları
          </h1>

          <p className="mt-4 max-w-3xl text-slate-600">
            Öğretmenleri burada tanımlayın. Buradaki öğretmen ID ile sınıf
            oluştururken yazılan öğretmen ID aynı olmalıdır.
          </p>
        </header>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900">Yeni Öğretmen Ekle</h2>

            <div className="mt-6 grid gap-4">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ad Soyad örn: Ahmet Hoca"
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-yellow-400"
              />

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email örn: ahmet@test.com"
                type="email"
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-yellow-400"
              />
              <select
  value={teacherType}
  onChange={(e) =>
    setTeacherType(e.target.value as "teacher" | "expertTeacher")
  }
  className="rounded-2xl border border-slate-300 px-4 py-3 text-sm text-slate-900"
>
  <option value="teacher">
    Normal Öğretmen
  </option>

  <option value="expertTeacher">
    Uzman Öğretmen
  </option>
</select>

              <input
                value={teacherId}
                onChange={(e) => setTeacherId(e.target.value)}
                placeholder="Öğretmen ID örn: ahmet-hoca"
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-yellow-400"
              />

              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={editingTeacherId ? "Yeni şifre (değişmeyecekse boş bırak)" : "Şifre en az 6 karakter"}
                type="password"
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-yellow-400"
              />
              <input
  value={whatsapp}
  onChange={(e) => setWhatsapp(e.target.value)}
  placeholder="WhatsApp numarası örn: 905013434419"
  className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-yellow-400"
/>

              <button
                type="button"
                onClick={handleAddTeacher}
                className="rounded-xl bg-yellow-400 px-4 py-3 text-sm font-black text-slate-900 shadow-lg shadow-yellow-400/30 hover:bg-yellow-300"
              >
                {editingTeacherId ? "Öğretmeni Güncelle" : "Öğretmen Ekle"}
              </button>
            </div>

            <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700">
              Önemli: Sınıf oluştururken yazdığınız öğretmen ID ile buradaki
              öğretmen ID aynı olmalı.
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900">Kayıtlı Öğretmenler</h2>

            {teachers.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500">
                Henüz öğretmen eklenmedi.
              </p>
            ) : (
              <div className="mt-6 grid gap-4">
                {teachers.map((teacher) => (
                  <div
                    key={teacher.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="text-lg font-black text-slate-900">{teacher.name}</h3>

                        <p className="mt-1 text-sm text-slate-600">
                          Email: {teacher.email}
                        </p>
                        <span className="mt-2 inline-flex rounded-full bg-slate-200 px-3 py-1 text-xs font-bold text-slate-700">
  {teacher.teacherType === "expertTeacher"
    ? "Uzman Öğretmen"
    : "Normal Öğretmen"}
</span>

                        <p className="mt-1 text-sm text-slate-600">
                          Öğretmen ID: {teacher.teacherId}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          Şifre: •••••• (gizli; "Düzenle" ile yenisi verilebilir)
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
  WhatsApp: {teacher.whatsapp || "Eklenmedi"}
</p>
                      </div>

                      <button
  type="button"
  onClick={() => handleEditTeacher(teacher)}
  className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 hover:bg-blue-100"
>
  Düzenle
</button>
                      <div className="flex gap-2">
  <button
    type="button"
    onClick={() => handleEditTeacher(teacher)}
    className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 hover:bg-blue-100"
  >
    Düzenle
  </button>

  <button
    type="button"
    onClick={() => handleDeleteTeacher(teacher.id)}
    className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-100"
  >
    Sil
  </button>
</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}