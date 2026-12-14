"use client";

import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localeSwitchPath } from "@/lib/routes";

export function LanguageSwitch({
  locale,
  pathname,
  label,
  className = "",
  onSelect,
}: {
  locale: Locale;
  pathname: string;
  label: string;
  className?: string;
  onSelect?: () => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex shrink-0 items-center rounded-full border border-white/15 bg-white/5 p-1 text-xs font-bold ${className}`}
    >
      {(["fr", "en"] as const).map((target) => (
        <span key={target}>
          {target === locale ? (
            <span
              aria-current="page"
              className="inline-flex min-w-9 justify-center rounded-full bg-white px-2.5 py-1.5 text-scribe-ink"
            >
              {target.toUpperCase()}
            </span>
          ) : (
            <Link
              href={localeSwitchPath(target, pathname)}
              lang={target}
              onClick={onSelect}
              className="inline-flex min-w-9 justify-center rounded-full px-2.5 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              {target.toUpperCase()}
            </Link>
          )}
        </span>
      ))}
    </div>
  );
}
