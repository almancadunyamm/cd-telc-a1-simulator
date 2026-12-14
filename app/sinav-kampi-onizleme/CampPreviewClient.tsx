"use client";

import ExamCamp from "@/components/exam-camp/ExamCamp";

export default function CampPreviewClient() {
  return (
    <main className="ao-light min-h-screen bg-gradient-to-b from-emerald-50 to-sky-50 px-4 pb-16 pt-6">
      <div className="mx-auto max-w-2xl">
        <p className="mb-4 rounded-2xl bg-yellow-100 px-4 py-3 text-xs font-bold leading-5 text-yellow-900">
          🧪 Önizleme · A2 · Gelişim öğrencisi gibi gösteriliyor. Sadece 1. kapının içeriği hazır. „Aç ▶“ panelde ilgili bölümü açacak; burada ne açacağı yazılır. İlerleme bu tarayıcıda tutulur.
        </p>
        <ExamCamp level="A2" storageKey="exam_camp_preview_a2" preview />
      </div>
    </main>
  );
}
