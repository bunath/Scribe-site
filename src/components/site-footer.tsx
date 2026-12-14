import Link from "next/link";
import { GITHUB_REPO, LATEST_RELEASE_URL } from "@/lib/downloads";
import { ScribeLogo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="bg-scribe-night text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <ScribeLogo size={36} />
            <strong className="text-lg font-extrabold tracking-tight text-white">Martinews Scribe</strong>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            L'espace d'écriture lié à Presence : écrire, corriger et partager, pour Windows, macOS et Linux.
          </p>
        </div>
        <nav className="flex gap-12 text-sm" aria-label="Liens du pied de page">
          <div className="flex flex-col gap-2">
            <span className="font-bold text-white">Site</span>
            <Link href="/" className="hover:text-white">Accueil</Link>
            <Link href="/telecharger" className="hover:text-white">Télécharger</Link>
            <Link href="/blog" className="hover:text-white">Blog</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-bold text-white">Projet</span>
            <a href={GITHUB_REPO} target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href={LATEST_RELEASE_URL} target="_blank" rel="noreferrer" className="hover:text-white">Version 1.1.0</a>
          </div>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-4 text-xs sm:px-8">
          Martinews Scribe — fait pour écrire, corriger et partager.
        </p>
      </div>
    </footer>
  );
}
