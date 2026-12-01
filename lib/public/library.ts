// Herkese açık sayfalar için: panelde yüklü dijital paket içeriğinin (video dersler ve
// çalışma sayfaları) seviye bazında özeti. Öğretmen panelinden "Dijital paket içeriği"
// olarak eklenen dersler sayılır. Sunucuda çalışır, 1 saat önbelleğe alınır.

export type LevelLibrary = {
  videoCount: number;
  worksheetCount: number;
  videoTitles: string[];
  worksheetTitles: string[];
};

type Row = {
  title: string | null;
  video_url: string | null;
  pdf_url: string | null;
  pdf_title: string | null;
  worksheets: { title?: string; url?: string }[] | null;
};

export async function getLevelLibrary(level: string): Promise<LevelLibrary | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || url.includes("example.supabase.co")) return null;
  try {
    const q =
      `${url}/rest/v1/teacher_lessons?select=title,video_url,pdf_url,pdf_title,worksheets` +
      `&content_type=eq.digitalPackage&level=eq.${encodeURIComponent(level)}` +
      `&order=lesson_order.asc.nullslast,created_at.asc&limit=1000`;
    const res = await fetch(q, { headers: { apikey: key, Authorization: `Bearer ${key}` }, next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const rows = (await res.json()) as Row[];
    const videos = rows.filter((r) => r.video_url);
    const worksheetTitles: string[] = [];
    for (const r of rows) {
      if (r.pdf_url) worksheetTitles.push(r.pdf_title || r.title || "Çalışma sayfası");
      for (const w of r.worksheets || []) if (w?.url) worksheetTitles.push(w.title || "Çalışma sayfası");
    }
    return {
      videoCount: videos.length,
      worksheetCount: worksheetTitles.length,
      videoTitles: videos.map((v) => (v.title || "").trim()).filter(Boolean),
      worksheetTitles,
    };
  } catch {
    return null;
  }
}
