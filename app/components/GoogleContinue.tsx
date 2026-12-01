"use client";

// "Google ile devam et" butonu + tarayıcıdaki Google hesabını gösteren tek dokunuş penceresi (One Tap).
// İstemci kimliği: lib/auth/google-config.ts.

import { useEffect, useRef, useState } from "react";
import { GOOGLE_CLIENT_ID } from "@/lib/auth/google-config";

declare global {
  interface Window {
    google?: any;
  }
}

const CLIENT_ID = GOOGLE_CLIENT_ID;

type Props = {
  onCredential: (credential: string) => void;
  text?: "signup_with" | "continue_with" | "signin_with";
  oneTap?: boolean;
};

function loadScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) return resolve();
    const existing = document.getElementById("gsi-client") as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject());
      return;
    }
    const s = document.createElement("script");
    s.id = "gsi-client";
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject();
    document.head.appendChild(s);
  });
}

export const GOOGLE_LOGIN_ENABLED = Boolean(CLIENT_ID);

export default function GoogleContinue({ onCredential, text = "continue_with", oneTap = true }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const cb = useRef(onCredential);
  cb.current = onCredential;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!CLIENT_ID) return;
    let cancelled = false;
    loadScript()
      .then(() => {
        if (cancelled || !window.google?.accounts?.id) return;
        window.google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: (resp: { credential?: string }) => resp.credential && cb.current(resp.credential),
          auto_select: false,
          cancel_on_tap_outside: true,
          use_fedcm_for_prompt: true,
          context: text === "signin_with" ? "signin" : "signup",
          itp_support: true,
        });
        if (box.current) {
          window.google.accounts.id.renderButton(box.current, {
            type: "standard",
            theme: "outline",
            size: "large",
            shape: "pill",
            text,
            locale: "tr",
            width: Math.min(box.current.offsetWidth || 320, 400),
          });
        }
        if (oneTap) window.google.accounts.id.prompt();
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      try {
        window.google?.accounts?.id?.cancel();
      } catch {
        /* yok say */
      }
    };
  }, [text, oneTap]);

  if (!CLIENT_ID || failed) return null;

  return (
    <div className="w-full">
      <div ref={box} className="flex min-h-[44px] w-full justify-center" />
      <div className="my-4 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        veya e-postayla
        <span className="h-px flex-1 bg-slate-200" />
      </div>
    </div>
  );
}
