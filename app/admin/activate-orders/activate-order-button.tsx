"use client";

import { useState } from "react";
import { adminPost } from "@/lib/admin/api";
import type { BillingOrder } from "@/lib/billing/orders";

const DONE: Record<string, string> = {
  live: "kullanıcısına canlı kurs sınıf erişimi ve Başlangıç dijital paketi açıldı.",
  speaking: "kullanıcısının Konuşma Kulübü erişimi açıldı.",
  premium: "kullanıcısının premium paket erişimi açıldı.",
  starter: "kullanıcısına erişim açıldı.",
};

// Onay sunucuda yapılır: hesap aktif olur, sipariş tamamlanır, gerekiyorsa sınıf atanır.
export default function ActivateOrderButton({ order }: { order: BillingOrder }) {
  const [saving, setSaving] = useState(false);

  async function handleActivateOrder() {
    if (saving) return;
    setSaving(true);
    const result = await adminPost("/api/admin/orders", { action: "activate", id: order.id });
    setSaving(false);
    if (result.status !== "success") {
      alert("Sipariş aktif edilemedi: " + result.reason);
      return;
    }
    alert(`${order.username} ${DONE[result.kind] || DONE.starter}`);
    window.location.reload();
  }

  return (
    <button
      type="button"
      onClick={handleActivateOrder}
      disabled={saving}
      className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
    >
      {saving ? "Açılıyor…" : "Aktif Et"}
    </button>
  );
}
