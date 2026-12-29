import {
  MessageCircle,
  ShieldCheck,
  GraduationCap,
  BarChart3,
} from "lucide-react";

const footerColumns: { title: string; links: [string, string][] }[] = [
  {
    title: "Almanca kursları",
    links: [
      ["Online Almanca kursu", "/online-almanca-kursu"],
      ["A1 canlı online kurs", "/a1-canli-kurs"],
      ["Aile birleşimi A1 kursu", "/aile-birlesimi-a1-almanca-kursu"],
      ["Dijital kurs", "/digital-simulation"],
      ["Fiyatlar", "/fiyatlar"],
    ],
  },
  {
    title: "Sınav hazırlığı",
    links: [
      ["Ücretsiz sınav alıştırmaları", "/sinav-hazirlik"],
      ["Goethe A1 sınavına hazırlık", "/goethe-a1-sinavi-hazirlik"],
      ["telc sınavına hazırlık", "/telc-sinavi-hazirlik"],
      ["Seviye tespit sınavı", "/almanca-seviye-tespit-sinavi"],
    ],
  },
  {
    title: "Öğrenci",
    links: [
      ["Öğrenci girişi", "/login"],
      ["Ücretsiz kayıt", "/register"],
      ["Belge doğrulama", "/belge-dogrula"],
      ["Kaynaklar", "/kaynaklar"],
    ],
  },
  {
    title: "Kurumsal",
    links: [
      ["Hakkımızda", "/hakkimizda"],
      ["Almanca Okulum nedir?", "/almanca-okulum"],
      ["Çalışma yaklaşımımız", "/basari-hikayeleri"],
      ["İletişim", "/iletisim"],
      ["Öğrenci yorumları", "/yorumlar"],
      ["Destek", "/destek"],
    ],
  },
];

const legalLinks = [
  {
    label: "Gizlilik Politikası",
    href: "/gizlilik",
  },
  {
    label: "KVKK",
    href: "/kvkk",
  },
  {
    label: "Mesafeli Satış Sözleşmesi",
    href: "/mesafeli-satis",
  },
  {
    label: "Kullanım Şartları",
    href: "/kullanim-sartlari",
  },
  {
    label: "Çerez Politikası",
    href: "/cerez-politikasi",
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        {/* ÜST PREMIUM MARKA ALANI */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl sm:p-6">
          <div className="grid gap-8 lg:grid-cols-1 lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <img src="/images/icon.png" alt="Almanca Okulum" className="h-28 w-auto object-contain" />
              </div>

              <h2 className="mt-6 max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl">
                Almancayı dinleyerek değil, söyleyerek ve yazarak öğren.
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Canlı dersler, video dersler ve seni konuşturan çalışma sistemi
                bir arada. Goethe, ÖSD ve telc sınavlarına hazırlan.
              </p>

              <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2">
                  <ShieldCheck className="h-4 w-4 text-blue-400" />
                  Güvenli öğrenme sistemi
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2">
                  <GraduationCap className="h-4 w-4 text-blue-400" />
                  Sınava uygun eğitim
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2">
                  <BarChart3 className="h-4 w-4 text-blue-400" />
                  Performans takibi
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-400">
              Almanca öğrenme ve sınav hazırlığında dijital, canlı ve ölçülebilir
              premium eğitim deneyimi.
            </p>

            <div className="flex items-center gap-3">
              <a href="https://www.instagram.com/almancaokulum/" target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Instagram">
                <span className="text-sm font-bold">IG</span>
              </a>
              <a href="https://www.youtube.com/@almancaokulum" target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="YouTube">
                <span className="text-sm font-bold">YT</span>
              </a>
              <a
                href="https://wa.me/905013434419"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* ALT SEO VE NAVİGASYON ALANI */}
        <div className="grid gap-8 border-b border-white/10 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-300">
                {column.title}
              </h3>

              <ul className="mt-4 space-y-3">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="text-sm text-slate-300 transition hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* İLETİŞİM BİLGİLERİ */}
        <div className="border-b border-white/10 py-6 text-sm text-slate-400">
          <p className="font-bold text-slate-200">Almanca Okulum</p>
          <p className="mt-1">
            Alaaddin Topuz Caddesi No: 13, Sultangazi / İstanbul ·{" "}
            <a href="tel:+905426954419" className="hover:text-white">
              0542 695 44 19
            </a>{" "}
            ·{" "}
            <a
              href="mailto:almancaokulum.info@gmail.com"
              className="hover:text-white"
            >
              almancaokulum.info@gmail.com
            </a>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Eğitimlerimiz tamamen online sunulmaktadır; bu adreste yüz yüze
            eğitim verilmemektedir.
          </p>
        </div>

        {/* YASAL ALAN */}
        <div className="flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Almanca Okulum. Tüm hakları saklıdır.
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
  <a
    key={link.label}
    href={link.href}
    className="text-sm text-slate-500 transition hover:text-white"
  >
    {link.label}
  </a>
))}
          </div>
        </div>
      </div>
    </footer>
  );
}