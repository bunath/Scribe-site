import Link from "next/link";
import { CURRENT_VERSION } from "@/lib/downloads";
import { Reveal } from "@/components/ui/reveal";

const NEWS = [
  "Paramètres : changer son mot de passe, vérifier les mises à jour et lire les notes de version.",
  "Téléchargement en flux disque avec reprise, jusqu'à 110 Go, par morceaux de 4 Mo.",
  "Fin des popups natifs : toutes les confirmations passent par des fenêtres intégrées.",
  "Splashscreen vidéo au démarrage de l'application bureau.",
  "Erreurs en français simple, tailles affichées en Go, écrans Corrections et Administration soignés.",
];

export function WhatsNew() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-scribe-royal via-scribe-ink to-scribe-night-deep p-6 text-white shadow-xl sm:p-10">
          <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-scribe-sky px-3 py-1 text-xs font-black uppercase tracking-widest text-scribe-ink">
                Nouveautés
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Scribe {CURRENT_VERSION} est disponible
              </h2>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {NEWS.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/80">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-scribe-sky" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link href="/telecharger" className="button-primary button-sky w-full sm:w-auto">
                Télécharger la {CURRENT_VERSION}
              </Link>
              <Link href="/blog/scribe-1-1-0-est-disponible" className="button-primary button-ghost-light w-full sm:w-auto">
                Lire l'annonce sur le blog
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
