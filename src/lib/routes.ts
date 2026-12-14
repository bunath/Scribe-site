import type { Locale } from "@/i18n/config";

export function localeSwitchPath(locale: Locale, currentPath: string) {
  const suffix = currentPath.replace(/^\/(?:fr|en)(?=\/|$)/, "") || "";
  return localizedPath(locale, suffix);
}

export function localizedPath(locale: Locale, path: string = "") {
  const suffix = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${suffix}`;
}
