import type { Metadata } from "next";
import { CURRENT_VERSION, GITHUB_REPO, RELEASES_URL } from "@/lib/downloads";
import { DownloadCards } from "@/components/download/download-cards";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Télécharger Scribe",
  description: `Téléchargez Martinews Scribe ${CURRENT_VERSION} pour Windows, macOS ou Linux.`,
};

export default function DownloadPage() {
  return (
    <main id="contenu" className="overflow-x-clip">
      <section className="page-hero px-5 pb-14 pt-32 text-center sm:pt-36">
        <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-scribe-sky">Téléchargement</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Télécharger Scribe {CURRENT_VERSION}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/75">
            Choisissez votre système : l'installeur se charge du reste, et les mises à jour
            suivantes arriveront automatiquement.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8">
        <Reveal>
          <section>
            <DownloadCards />
          </section>
        </Reveal>

        <Reveal delay={0.08}>
          <section className="mx-auto mt-10 max-w-5xl rounded-2xl border border-scribe-line bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-scribe-ink">Mises à jour automatiques et signées</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-scribe-muted">
              Une fois Scribe installé, l'application vérifie les mises à jour et vous propose les
              nouvelles versions. Chaque version est signée : l'application refuse toute mise à jour
              dont la signature ne correspond pas à la clé officielle du projet.
            </p>
            <p className="mt-4 text-sm">
              <a href={RELEASES_URL} target="_blank" rel="noreferrer" className="font-bold text-scribe-blue hover:text-scribe-ink">
                Toutes les versions sur GitHub →
              </a>
            </p>
          </section>
        </Reveal>

        <Reveal delay={0.12}>
          <section className="mx-auto mt-6 grid max-w-5xl gap-4 rounded-2xl border border-scribe-line bg-scribe-soft p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-scribe-blue">Besoin d'aide ?</p>
              <h2 className="mt-2 text-xl font-extrabold text-scribe-ink">Un problème avec l'installation ?</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-scribe-muted">
                Le dépôt du projet contient la documentation, les notes de version et le suivi des
                problèmes connus. Les mises à jour se vérifient aussi depuis les Paramètres de l'application.
              </p>
            </div>
            <a href={GITHUB_REPO} target="_blank" rel="noreferrer" className="button-primary w-full shrink-0 sm:w-auto">
              Voir le dépôt GitHub
            </a>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
