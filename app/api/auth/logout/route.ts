import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Çıkışta sunucu oturum çerezini siler (tarayıcıdaki giriş bilgisi istemcide ayrıca temizlenir).
export async function POST() {
  const res = NextResponse.json({ status: "success" });
  res.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
