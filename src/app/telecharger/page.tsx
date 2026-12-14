import type { Metadata } from "next";
import { CURRENT_VERSION, GITHUB_REPO, RELEASES_URL } from "@/lib/downloads";
import { DownloadCards } from "@/components/download/download-cards";

export const metadata: Metadata = {
  title: "Télécharger Scribe",
  description: `Téléchargez Martinews Scribe ${CURRENT_VERSION} pour Windows, macOS ou Linux.`,
};

export default function DownloadPage() {
  return (
    <main id="contenu" className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8">
      <header className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-scribe-blue">Téléchargement</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-scribe-ink sm:text-5xl">
          Télécharger Scribe {CURRENT_VERSION}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-scribe-muted">
          Choisissez votre système : l'installeur se charge du reste, et les mises à jour
          suivantes arriveront automatiquement.
        </p>
      </header>

      <section className="mt-12">
        <DownloadCards />
      </section>

      <section className="mx-auto mt-10 max-w-5xl rounded-2xl border border-scribe-line bg-white p-6 sm:p-8">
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

      <section className="mx-auto mt-6 grid max-w-5xl gap-4 rounded-2xl border border-scribe-line bg-scribe-soft p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-scribe-blue">Besoin d'aide ?</p>
          <h2 className="mt-2 text-xl font-extrabold text-scribe-ink">Un problème avec l'installation ?</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-scribe-muted">
            Le dépôt du projet contient la documentation, les notes de version et le suivi des
            problèmes connus. Les mises à jour se vérifient aussi depuis les Paramètres de l'application.
          </p>
        </div>
        <a href={GITHUB_REPO} target="_blank" rel="noreferrer" className="button-primary shrink-0">
          Voir le dépôt GitHub
        </a>
      </section>
    </main>
  );
}
