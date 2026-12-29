import { SPEAKING_CLUB_VISIBLE } from "./lib/site-flags"

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // Öğrenci belgesi PDF'i için font/imza dosyaları sunucu paketine dahil edilsin.
  outputFileTracingIncludes: {
    "/api/belge/*": ["./lib/documents/assets/**/*"],
    "/api/admin/belge": ["./lib/documents/assets/**/*"],
  },
  // Konuşma Kulübü kapalıyken eski bağlantılar boş sayfa açmasın (geçici yönlendirme).
  async redirects() {
    if (SPEAKING_CLUB_VISIBLE) return []
    return [
      { source: "/konusma-kulubu", destination: "/", permanent: false },
      { source: "/admin/speaking-matches", destination: "/admin", permanent: false },
      { source: "/admin/sinav-talepleri", destination: "/admin", permanent: false },
    ]
  },
  // AO Partner demo sayfası (yalnızca yönetici, henüz aktif değil) arama motorlarında indekslenmesin.
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]
    return [
      { source: "/ao-partner", headers: noindex },
      { source: "/ao-partner-preview", headers: noindex },
      { source: "/ao-partner-preview/:path*", headers: noindex },
      { source: "/api/ao-partner-preview", headers: noindex },
      { source: "/sinav-kampi-onizleme", headers: noindex },
    ]
  },
}

export default nextConfig
