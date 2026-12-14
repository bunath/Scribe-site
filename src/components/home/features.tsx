import { Reveal } from "@/components/ui/reveal";

type Feature = { title: string; text: string; icon: React.ReactNode };

const ICONS = {
  pen: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
  ),
  check: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>
  ),
  share: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg>
  ),
  download: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
  ),
  users: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  ),
  refresh: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 12a9 9 0 1 1-2.64-6.36" /><path d="M21 3v6h-6" /></svg>
  ),
};

const PILLARS: Feature[] = [
  {
    title: "Écrire avec WordScribe",
    text: "Documents natifs, import DOCX, export DOCX et PDF, sauvegarde automatique et historique des versions.",
    icon: ICONS.pen,
  },
  {
    title: "Corriger sans se perdre",
    text: "Envoi en correction à l'enseignant, verrou d'édition à bail et sauvegarde conditionnée pour éviter les écrasements.",
    icon: ICONS.check,
  },
  {
    title: "Partager en un geste",
    text: "Un tronc commun collaboratif par feuille, des partages ciblés et un accusé de réception en fin de téléchargement.",
    icon: ICONS.share,
  },
];

const MORE: Feature[] = [
  {
    title: "Télécharger sans peur",
    text: "Des fichiers jusqu'à 110 Go, téléchargés par morceaux de 4 Mo avec reprise au même endroit après une coupure.",
    icon: ICONS.download,
  },
  {
    title: "Un compte par personne",
    text: "Lié à Presence : un compte par personne de la feuille d'appel, un dossier privé par personne.",
    icon: ICONS.users,
  },
  {
    title: "Toujours à jour",
    text: "Mises à jour automatiques signées via GitHub Releases, pour Windows, macOS et Linux.",
    icon: ICONS.refresh,
  },
];

export function Features() {
  return (
    <section id="decouvrir" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-scribe-blue">Fonctionnalités</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-scribe-ink sm:text-4xl">
              Tout pour écrire, corriger et partager
            </h2>
          </div>
          <p className="max-w-sm text-sm text-scribe-muted">
            Scribe réunit l'écriture, la correction et le partage dans un seul espace.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-3">
        {PILLARS.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 0.12} className="h-full">
            <article className="feature-card-dark flex h-full flex-col">
              <div className="feature-icon-dark">{feature.icon}</div>
              <h3 className="mt-5 text-xl font-extrabold tracking-tight">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{feature.text}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MORE.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 0.1} className="h-full">
            <article className="feature-card h-full">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="mt-4 text-base font-bold text-scribe-ink">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-scribe-muted">{feature.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
