import Link from "next/link";
import { CURRENT_VERSION } from "@/lib/downloads";

const NEWS = [
  "Paramètres : changer son mot de passe, vérifier les mises à jour et lire les notes de version.",
  "Téléchargement en flux disque avec reprise, jusqu'à 110 Go, par morceaux de 4 Mo.",
  "Fin des popups natifs : toutes les confirmations passent par des fenêtres intégrées.",
  "Splashscreen vidéo au démarrage de l'application bureau.",
  "Erreurs en français simple, tailles affichées en Go, écrans Corrections et Administration soignés.",
];

export function WhatsNew() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
      <div className="rounded-2xl border border-scribe-line bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-scribe-soft px-3 py-1 text-xs font-bold uppercase tracking-widest text-scribe-blue">
            Nouveautés
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight text-scribe-ink">
            Scribe {CURRENT_VERSION} est disponible
          </h2>
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {NEWS.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-scribe-muted">
              <span className="mt-2 size-2 shrink-0 rounded-full bg-scribe-success" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/telecharger" className="button-primary">Télécharger la {CURRENT_VERSION}</Link>
          <Link href="/blog/scribe-1-1-0-est-disponible" className="button-secondary">Lire l'annonce sur le blog</Link>
        </div>
      </div>
    </section>
  );
}
