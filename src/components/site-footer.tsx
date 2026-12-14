import Link from "next/link";
import { CURRENT_VERSION, GITHUB_REPO, LATEST_RELEASE_URL } from "@/lib/downloads";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { localizedPath } from "@/lib/routes";
import { fmt } from "@/lib/format";
import { ScribeLogo } from "./logo";

export function SiteFooter({ t, locale }: { t: Dictionary["footer"]; locale: Locale }) {
  return (
    <footer className="bg-scribe-night-deep text-white/70">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8">
        <p className="text-center text-2xl font-black tracking-tight text-white sm:text-3xl">
          {t.sloganLine1} <span className="text-scribe-sky">{t.sloganLine2}</span>.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed">
          {t.tagline}
        </p>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-white/10 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <ScribeLogo size={36} />
            <strong className="text-lg font-extrabold tracking-tight text-white">Martinews Scribe</strong>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            {fmt(t.versionLine, { version: CURRENT_VERSION })}
          </p>
        </div>
        <nav className="flex gap-12 text-sm" aria-label={t.navLabel}>
          <div className="flex flex-col gap-2">
            <span className="font-bold text-white">{t.site}</span>
            <Link href={localizedPath(locale)} className="hover:text-white">{t.home}</Link>
            <Link href={localizedPath(locale, "/telecharger")} className="hover:text-white">{t.download}</Link>
            <Link href={localizedPath(locale, "/blog")} className="hover:text-white">{t.blog}</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-bold text-white">{t.project}</span>
            <a href={GITHUB_REPO} target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href={LATEST_RELEASE_URL} target="_blank" rel="noreferrer" className="hover:text-white">{fmt(t.version, { version: CURRENT_VERSION })}</a>
          </div>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-4 text-xs sm:px-8">
          {t.bottom}
        </p>
      </div>
    </footer>
  );
}
