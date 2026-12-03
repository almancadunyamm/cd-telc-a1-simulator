"use client";

// "Fino'yla 30 saniye dene": kayıtsız deneme durağını açar (paneldeki durak oynatıcının aynısı).
// Ana sayfada birden fazla yerde kullanılır; oynatıcı yalnızca düğmeye basılınca yüklenir.

import { useState } from "react";
import dynamic from "next/dynamic";
import { FINO_DEMO_STATION } from "@/lib/fino/demo";
import { registerHref } from "./samples";

const FinoRunner = dynamic(() => import("@/components/fino/FinoRunner"), { ssr: false });

export default function FinoDemoButton({ className, label = "▶ Fino’yla 30 saniye dene" }: { className: string; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" data-role="fino-demo" onClick={() => setOpen(true)} className={className}>
        {label}
      </button>
      {open && (
        <FinoRunner
          station={FINO_DEMO_STATION}
          onClose={() => setOpen(false)}
          onFinish={() => {}}
          finishCta={{ label: "Devamı panelde: ücretsiz başla →", href: registerHref("A1") }}
        />
      )}
    </>
  );
}
