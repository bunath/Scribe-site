const STEPS = [
  {
    title: "L'enseignant crée les comptes",
    text: "Depuis Presence, l'enseignant crée les comptes de la feuille d'appel. Chacun reçoit un code et choisit son mot de passe à la première connexion.",
  },
  {
    title: "Chacun écrit dans son dossier",
    text: "Chaque personne a son dossier privé. Elle y écrit avec WordScribe, importe ses fichiers DOCX et retrouve son historique.",
  },
  {
    title: "Correction et partage",
    text: "Le texte s'envoie en correction à l'enseignant, et les documents partagés rejoignent le tronc commun de la feuille.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
      <div className="mb-8">
        <p className="mb-1 text-xs font-bold uppercase tracking-widest text-scribe-blue">Comment ça marche</p>
        <h2 className="text-2xl font-extrabold tracking-tight text-scribe-ink sm:text-3xl">
          Scribe en 3 gestes
        </h2>
      </div>
      <ol className="grid gap-4 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.title} className="feature-card flex gap-4">
            <span className="step-number">{index + 1}</span>
            <div>
              <h3 className="text-base font-bold text-scribe-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-scribe-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
