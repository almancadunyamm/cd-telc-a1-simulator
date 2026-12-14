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
