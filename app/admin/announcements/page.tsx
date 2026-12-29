"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminPost } from "@/lib/admin/api";
import { supabase } from "@/lib/supabase";

type Announcement = {
  id?: number;
  title: string;
  description: string;
  type: string;
  show_frequency: string;
  button_text: string;
  button_url: string;
  show_countdown: boolean;
  is_active: boolean;
  starts_at: string;
  ends_at: string;
};

/** datetime-local alanı için yerel saat (yyyy-MM-ddTHH:mm). toISOString UTC verdiği için saat kayıyordu. */
function toLocalInput(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

const emptyForm: Announcement = {
  title: "",
  description: "",
  type: "info",
  show_frequency: "once",
  button_text: "",
  button_url: "",
  show_countdown: false,
  is_active: true,
  starts_at: "",
  ends_at: "",
};

export default function AnnouncementsAdminPage() {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [form, setForm] = useState<Announcement>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("mock_logged_user");
    const user = raw ? JSON.parse(raw) : null;
    if (!user || user.role !== "admin") {
      router.replace("/login");
      return;
    }
    setAllowed(true);
    loadAnnouncements();
  }, []);

  async function loadAnnouncements() {
    const { data, error } = await supabase
      .from("announcements")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) alert(`Duyurular yüklenemedi: ${error.message}`);
    setAnnouncements(data || []);
  }

  async function handleSave() {
    if (!form.title.trim()) { alert("Başlık zorunludur."); return; }
    setSaving(true);
    const payload = {
      title: form.title,
      description: form.description,
      type: form.type,
      show_frequency: form.show_frequency,
      button_text: form.button_text,
      button_url: form.button_url,
      show_countdown: form.show_countdown,
      is_active: form.is_active,
      starts_at: form.starts_at ? new Date(form.starts_at).toISOString() : new Date().toISOString(),
      ends_at: form.ends_at ? new Date(form.ends_at).toISOString() : null,
    };
    const result = await adminPost("/api/admin/content", { action: "announcement-save", id: editingId ?? undefined, ...payload });
    setSaving(false);
    if (result.status !== "success") {
      alert(`Duyuru kaydedilemedi: ${result.reason}`);
      return;
    }
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    loadAnnouncements();
  }

  async function handleDelete(id: number) {
    if (!confirm("Bu duyuruyu silmek istiyor musunuz?")) return;
    const result = await adminPost("/api/admin/content", { action: "announcement-delete", id });
    if (result.status !== "success") alert(`Duyuru silinemedi: ${result.reason}`);
    loadAnnouncements();
  }

  async function toggleActive(ann: Announcement) {
    const result = await adminPost("/api/admin/content", { action: "announcement-active", id: ann.id, is_active: !ann.is_active });
    if (result.status !== "success") alert(`Durum değiştirilemedi: ${result.reason}`);
    loadAnnouncements();
  }

  function startEdit(ann: Announcement) {
    setForm({
      ...ann,
      starts_at: ann.starts_at ? toLocalInput(new Date(ann.starts_at)) : "",
      ends_at: ann.ends_at ? toLocalInput(new Date(ann.ends_at)) : "",
    });
    setEditingId(ann.id!);
    setShowForm(true);
  }

  const typeLabels: Record<string, string> = {
    info: "📢 Bilgilendirme",
    campaign: "🎯 Kampanya",
    warning: "⚠️ Uyarı",
    new_course: "🆕 Yeni Kurs",
    system: "🔧 Sistem Duyurusu",
  };

  if (!allowed) return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
    </main>
  );

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <a
          href="/admin"
          className="mb-4 inline-flex items-center text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          ← Admin Paneline Dön
        </a>
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-blue-700">Admin Panel</p>
            <h1 className="mt-1 text-3xl font-black text-slate-900">Duyuru Yönetimi</h1>
            <p className="mt-1 text-sm text-slate-500">Tüm kullanıcılara gösterilecek duyuruları yönetin</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => router.push("/admin")}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-black text-slate-700 hover:bg-slate-50">
              ← Geri
            </button>
            <button onClick={() => { setForm({ ...emptyForm, starts_at: toLocalInput(new Date()) }); setEditingId(null); setShowForm(true); }}
              className="rounded-2xl bg-yellow-400 px-4 py-2 text-sm font-black text-slate-900 hover:bg-yellow-300">
              + Yeni Duyuru
            </button>
          </div>
        </div>

        {showForm && (
          <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-black text-slate-900">{editingId ? "Duyuruyu Düzenle" : "Yeni Duyuru Oluştur"}</h2>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-black text-slate-500">BAŞLIK *</label>
                <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-yellow-400"
                  placeholder="Duyuru başlığı" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-black text-slate-500">AÇIKLAMA</label>
                <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                  rows={4} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-yellow-400"
                  placeholder="Duyuru içeriği..." />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-black text-slate-500">DUYURU TÜRÜ</label>
                  <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-yellow-400">
                    <option value="info">📢 Bilgilendirme</option>
                    <option value="campaign">🎯 Kampanya</option>
                    <option value="warning">⚠️ Uyarı</option>
                    <option value="new_course">🆕 Yeni Kurs</option>
                    <option value="system">🔧 Sistem Duyurusu</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-black text-slate-500">GÖSTERİM SIKLIĞI</label>
                  <select value={form.show_frequency} onChange={e => setForm(p => ({ ...p, show_frequency: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-yellow-400">
                    <option value="once">Yalnızca bir kez göster</option>
                    <option value="every_login">Her girişte göster</option>
                    <option value="until_closed">Kapatana kadar her girişte göster</option>
                  </select>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-black text-slate-500">BUTON METNİ (opsiyonel)</label>
                  <input value={form.button_text} onChange={e => setForm(p => ({ ...p, button_text: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="Eski Fiyatlardan Kayıt Ol" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-black text-slate-500">BUTON BAĞLANTISI (opsiyonel)</label>
                  <input value={form.button_url} onChange={e => setForm(p => ({ ...p, button_url: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="https://..." />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-black text-slate-500">BAŞLANGIÇ TARİHİ</label>
                  <input type="datetime-local" value={form.starts_at} onChange={e => setForm(p => ({ ...p, starts_at: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-black text-slate-500">BİTİŞ TARİHİ</label>
                  <input type="datetime-local" value={form.ends_at} onChange={e => setForm(p => ({ ...p, ends_at: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
              </div>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.show_countdown} onChange={e => setForm(p => ({ ...p, show_countdown: e.target.checked }))}
                    className="h-4 w-4 rounded" />
                  <span className="text-sm font-bold text-slate-700">Geri sayım sayacı göster</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.is_active} onChange={e => setForm(p => ({ ...p, is_active: e.target.checked }))}
                    className="h-4 w-4 rounded" />
                  <span className="text-sm font-bold text-slate-700">Aktif</span>
                </label>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={handleSave} disabled={saving}
                  className="rounded-2xl bg-yellow-400 px-6 py-3 text-sm font-black text-slate-900 hover:bg-yellow-300 disabled:opacity-50">
                  {saving ? "Kaydediliyor..." : editingId ? "Güncelle" : "Oluştur"}
                </button>
                <button onClick={() => { setShowForm(false); setForm(emptyForm); setEditingId(null); }}
                  className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-black text-slate-700 hover:bg-slate-50">
                  İptal
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {announcements.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <p className="text-slate-500">Henüz duyuru oluşturulmamış.</p>
            </div>
          ) : announcements.map((ann: any) => (
            <div key={ann.id} className={`rounded-2xl border p-5 shadow-sm ${ann.is_active ? "border-yellow-300 bg-yellow-50" : "border-slate-200 bg-white opacity-70"}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-black text-yellow-600">{typeLabels[ann.type] || ann.type}</span>
                    {ann.is_active ? <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-black text-emerald-700">Aktif</span>
                      : <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-black text-slate-500">Pasif</span>}
                    {ann.show_countdown && <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-black text-blue-700">⏱ Geri sayım</span>}
                  </div>
                  <p className="font-black text-slate-900">{ann.title}</p>
                  {ann.description && <p className="mt-1 text-sm text-slate-500 line-clamp-2">{ann.description}</p>}
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                    {ann.ends_at && <span>Bitiş: {new Date(ann.ends_at).toLocaleString("tr-TR")}</span>}
                    <span>Sıklık: {ann.show_frequency === "once" ? "Bir kez" : ann.show_frequency === "every_login" ? "Her girişte" : "Kapatana kadar"}</span>
                    {ann.button_text && <span>Buton: {ann.button_text}</span>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toggleActive(ann)}
                    className={`rounded-xl px-3 py-2 text-xs font-black ${ann.is_active ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50" : "bg-emerald-600 text-white hover:bg-emerald-500"}`}>
                    {ann.is_active ? "Pasif Yap" : "Aktif Yap"}
                  </button>
                  <button onClick={() => startEdit(ann)}
                    className="rounded-xl bg-blue-600 px-3 py-2 text-xs font-black text-white hover:bg-blue-500">Düzenle</button>
                  <button onClick={() => handleDelete(ann.id)}
                    className="rounded-xl bg-red-600 px-3 py-2 text-xs font-black text-white hover:bg-red-500">Sil</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}