import AdminShell from "./AdminShell";

// Bütün admin sayfaları: üst çubuk + soldan açılan menü
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
