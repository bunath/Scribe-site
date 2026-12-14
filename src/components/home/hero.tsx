import Link from "next/link";
import { CURRENT_VERSION, GITHUB_REPO } from "@/lib/downloads";
import { ScribeLogo } from "@/components/logo";

export function HomeHero() {
  return (
    <section className="hero">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-6 pb-16 pt-16 text-center sm:pt-20">
        <div className="rise-in mb-6 flex items-center gap-4">
          <ScribeLogo size={72} />
          <span className="text-5xl font-black tracking-tight sm:text-6xl">Scribe</span>
        </div>
        <p className="rise-in mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-scribe-sky">
          Martinews Scribe
        </p>
        <h1 className="rise-in max-w-3xl text-5xl font-medium leading-tight tracking-tight text-balance sm:text-6xl lg:text-7xl">
          Écrire, corriger, <span className="text-scribe-sky">partager</span>
        </h1>
        <p className="rise-in mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
          L'espace d'écriture lié à Presence : un dossier privé par personne, un tronc commun
          collaboratif, et les corrections de l'enseignant, sur Windows, macOS et Linux.
        </p>
        <div className="rise-in mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/telecharger"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-scribe-sky px-6 text-base font-bold text-scribe-ink shadow-lg shadow-black/20 transition duration-200 hover:-translate-y-1 hover:bg-white"
          >
            Télécharger Scribe
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
          </Link>
          <a
            href={GITHUB_REPO}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white/60 bg-scribe-ink/60 px-6 text-base font-bold text-white shadow-lg shadow-black/20 backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-scribe-ink"
          >
            Voir sur GitHub
          </a>
        </div>
        <p className="rise-in mt-7 flex items-center gap-2 text-sm text-white/60">
          <span className="size-2 rounded-full bg-scribe-sky shadow-md" />
          Version {CURRENT_VERSION} disponible — Windows, macOS et Linux
        </p>
      </div>
    </section>
  );
}
