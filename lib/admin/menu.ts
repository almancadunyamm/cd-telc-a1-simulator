import { SPEAKING_CLUB_VISIBLE } from "@/lib/site-flags";

// Admin paneli menüsü (soldan açılan çekmece). Yeni bir admin sayfası eklenince buraya da eklenir.
export type AdminMenuItem = { title: string; href: string; icon: string; description?: string; tag?: string };
export type AdminMenuGroup = { label: string; items: AdminMenuItem[] };

export const ADMIN_HOME: AdminMenuItem = { title: "Genel Bakış", href: "/admin", icon: "🏠" };

export const ADMIN_MENU: AdminMenuGroup[] = [
  {
    label: "Satış",
    items: [
      { title: "Sipariş Aktivasyonu", href: "/admin/activate-orders", icon: "✅", description: "Askıda kalan siparişleri elle aktif et." },
      { title: "Davet Et, Kazan", href: "/admin/ao-partner", icon: "🤝", description: "Ortaklar, komisyonlar ve ödeme talepleri.", tag: "Yeni" },
    ],
  },
  {
    label: "Öğrenciler",
    items: [
      { title: "Öğrenci Yönetimi", href: "/admin/student-management", icon: "🎓", description: "Tüm öğrenciler ve erişim süreleri." },
      { title: "Öğrenci Sınıf Atama", href: "/admin/students", icon: "👤", description: "Canlı kurs veya dijital sınıfa ata." },
      { title: "Öğrenci Belgeleri", href: "/admin/belgeler", icon: "📄", description: "Belge oluştur, indir veya iptal et." },
      { title: "Deneme Başvuruları", href: "/admin/deneme-basvurulari", icon: "📞", description: "Ücretsiz deneme dersi başvuruları." },
      ...(SPEAKING_CLUB_VISIBLE
        ? [
            { title: "Sınav Talepleri", href: "/admin/sinav-talepleri", icon: "📋", description: "Konuşma sınavı talepleri." },
            { title: "Konuşma Kulübü", href: "/admin/speaking-matches", icon: "🎙️", description: "Partner eşleştirmeleri." },
          ]
        : []),
    ],
  },
  {
    label: "Eğitim",
    items: [
      { title: "Sınıf Yönetimi", href: "/admin/classes", icon: "🏫", description: "Sınıf oluştur, öğretmen ata." },
      { title: "Öğretmen Yönetimi", href: "/admin/teachers", icon: "👨‍🏫", description: "Öğretmen hesapları." },
      { title: "Öğretmen Paneli", href: "/teacher", icon: "🎥", description: "Ders ve içerik ekleme." },
    ],
  },
  {
    label: "İçerik",
    items: [
      { title: "Öğrenci Yorumları", href: "/admin/yorumlar", icon: "⭐", description: "Yorumları onayla veya reddet.", tag: "Yeni" },
      { title: "Duyurular", href: "/admin/announcements", icon: "📢", description: "Öğrenci paneli duyuruları." },
      { title: "SSS Yönetimi", href: "/admin/faqs", icon: "❓", description: "Sıkça sorulan sorular." },
      { title: "Footer SEO", href: "/admin/footer", icon: "🧠", description: "Alt bilgi ve SEO metinleri." },
    ],
  },
  {
    label: "Hesap",
    items: [{ title: "Şifremi Değiştir", href: "/admin/sifre", icon: "🔑", description: "Yönetici giriş şifresi." }],
  },
];

export const ALL_ADMIN_ITEMS: AdminMenuItem[] = [ADMIN_HOME, ...ADMIN_MENU.flatMap((g) => g.items)];

/** Geçerli adrese en uygun menü öğesi (en uzun eşleşen yol). */
export function activeAdminItem(pathname: string): AdminMenuItem {
  let best = ADMIN_HOME;
  for (const it of ALL_ADMIN_ITEMS) {
    if (it.href === "/admin") continue;
    if ((pathname === it.href || pathname.startsWith(it.href + "/")) && it.href.length > best.href.length) best = it;
  }
  return best;
}
