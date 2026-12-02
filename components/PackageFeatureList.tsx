"use client";

import { getDigitalPackageFeatures, type DigitalTier, type PackageLevel } from "@/lib/billing/package-features";

/**
 * Yükseltme pencerelerinde paketin avantajları.
 * onlyPlus: yalnızca bir alt pakete göre yeni gelenler büyük, diğerleri tek satırda özet.
 */
export default function PackageFeatureList({
  tier,
  level,
  onlyPlus = false,
  tone = "yellow",
}: {
  tier: DigitalTier;
  level: PackageLevel;
  onlyPlus?: boolean;
  tone?: "yellow" | "purple";
}) {
  const features = getDigitalPackageFeatures(tier, level);
  const main = onlyPlus ? features.filter((f) => f.plus) : features;
  const rest = onlyPlus ? features.filter((f) => !f.plus) : [];
  const ring = tone === "purple" ? "border-purple-100 bg-purple-50/60" : "border-yellow-100 bg-yellow-50/60";

  return (
    <div className="text-left">
      <ul className="space-y-2">
        {main.map((f) => (
          <li key={f.text} className={`flex items-start gap-3 rounded-2xl border px-3 py-2.5 ${ring}`}>
            <span className="text-lg leading-6" aria-hidden>
              {f.icon}
            </span>
            <span className={`text-sm leading-6 ${f.plus ? "font-black text-slate-900" : "font-semibold text-slate-700"}`}>
              {f.text}
            </span>
          </li>
        ))}
      </ul>
      {rest.length > 0 && (
        <p className="mt-3 text-xs leading-5 text-slate-500">
          Devam edenler: {rest.map((f) => f.text.replace(/\s*\(.*?\)/g, "").split(" — ")[0]).join(" · ")}
        </p>
      )}
    </div>
  );
}
