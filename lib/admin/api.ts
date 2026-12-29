// Yönetici panelinin sunucu uçlarına yazma isteği. Başarısızsa `reason` dolu döner.
export type AdminResult = { status: "success" | "error"; reason?: string; [key: string]: any };

export async function adminPost(path: "/api/admin/orders" | "/api/admin/users" | "/api/admin/content" | "/api/admin/yorumlar", payload: Record<string, unknown>): Promise<AdminResult> {
  try {
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    return data?.status ? data : { status: "error", reason: "İşlem yapılamadı." };
  } catch {
    return { status: "error", reason: "Bağlantı hatası." };
  }
}
