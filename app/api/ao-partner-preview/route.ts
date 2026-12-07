import { NextRequest, NextResponse } from "next/server";
import {
  PREVIEW_COOKIE,
  PREVIEW_COOKIE_MAX_AGE,
  checkPreviewPassword,
  clearFailures,
  isPreviewConfigured,
  previewToken,
  recordFailure,
  tooManyAttempts,
} from "@/lib/ao-partner/preview-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PAGE = "/ao-partner-preview";

function back(req: NextRequest, query = "") {
  return NextResponse.redirect(new URL(`${PAGE}${query}`, req.url), 303);
}

// Form gönderimi: action=login (şifre) veya action=logout
export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null);
  const action = String(form?.get("action") || "login");

  if (action === "logout") {
    const res = back(req);
    res.cookies.set(PREVIEW_COOKIE, "", { path: "/", maxAge: 0 });
    return res;
  }

  if (!isPreviewConfigured()) return back(req, "?e=config");

  const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
  const key = `ao-partner|${ip}`;
  if (tooManyAttempts(key)) return back(req, "?e=rate");

  if (!checkPreviewPassword(form?.get("password"))) {
    recordFailure(key);
    return back(req, "?e=1");
  }
  clearFailures(key);

  const res = back(req);
  res.cookies.set(PREVIEW_COOKIE, previewToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: PREVIEW_COOKIE_MAX_AGE,
  });
  return res;
}

export async function GET(req: NextRequest) {
  return back(req);
}
