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
  // AO Partner ön izleme sayfası arama motorlarında indekslenmesin.
  async headers() {
    return [
      {
        source: "/partner-preview/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/partner-preview",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ]
  },
}

export default nextConfig
