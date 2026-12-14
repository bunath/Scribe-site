import { Reveal } from "@/components/ui/reveal";

/**
 * Maquette de présentation de l'interface Scribe, en CSS uniquement.
 * Données entièrement fictives — aucune capture de l'application réelle.
 */
export function ProductMockup() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20" aria-label="Aperçu de l'application">
      <Reveal>
        <div className="mb-8 text-center">
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-scribe-blue">L'application</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-scribe-ink sm:text-4xl">
            Tes dossiers, tes documents, tes corrections
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-scribe-muted sm:text-base">
            Un dossier privé, un tronc commun partagé, et les corrections de l'enseignant,
            réunis dans une seule fenêtre.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <figure className="group relative mx-auto w-full min-w-0 transition duration-500 hover:-translate-y-1">
          <div className="relative isolate px-1 pb-12 sm:px-2 sm:pb-14">
            <div className="monitor-frame relative z-10 overflow-hidden rounded-[1.25rem] p-[7px] pb-0 transition-shadow duration-500 group-hover:shadow-[0_42px_95px_-28px_rgba(0,0,0,0.9)] sm:rounded-[1.55rem] sm:p-[10px] sm:pb-0">
              <div className="overflow-hidden rounded-[0.8rem] border border-black/60 bg-[#10141c] shadow-inner">
                {/* Barre de titre de l'app */}
                <div className="flex items-center gap-2 border-b border-white/10 bg-[#171c28] px-3 py-2 sm:gap-3 sm:px-4">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#1f3a5f] text-[13px] font-black text-white" aria-hidden>A</span>
                  <span className="min-w-0 truncate text-[11px] font-bold text-white sm:text-xs">Martinews Scribe</span>
                  <span className="ml-auto hidden h-6 w-40 items-center rounded-full bg-white/10 px-3 text-[10px] text-white/50 sm:flex">
                    Rechercher un document…
                  </span>
                  <span className="ml-auto grid size-6 shrink-0 place-items-center rounded-full bg-scribe-sky text-[10px] font-black text-scribe-ink sm:ml-0" aria-hidden>M</span>
                </div>

                <div className="flex min-h-0 text-left">
                  {/* Barre latérale */}
                  <div className="hidden w-36 shrink-0 flex-col gap-1 border-r border-white/10 bg-[#131826] p-3 sm:flex md:w-44">
                    <p className="px-2 pb-1 text-[9px] font-bold uppercase tracking-widest text-white/40">Mes dossiers</p>
                    {[
                      { label: "Mes dossiers", active: true },
                      { label: "Partagés avec moi", active: false },
                      { label: "Corrections", active: false },
                      { label: "Tronc commun", active: false },
                    ].map((item) => (
                      <span
                        key={item.label}
                        className={`truncate rounded-lg px-2 py-1.5 text-[11px] font-semibold ${
                          item.active ? "bg-scribe-blue text-white" : "text-white/65"
                        }`}
                      >
                        {item.label}
                      </span>
                    ))}
                    <p className="mt-4 px-2 pb-1 text-[9px] font-bold uppercase tracking-widest text-white/40">Raccourcis</p>
                    <span className="truncate rounded-lg px-2 py-1.5 text-[11px] font-semibold text-white/65">Nouveau document</span>
                    <span className="truncate rounded-lg px-2 py-1.5 text-[11px] font-semibold text-white/65">Importer un dossier</span>
                  </div>

                  {/* Liste de documents */}
                  <div className="w-full min-w-0 flex-1 p-3 sm:p-4">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <p className="min-w-0 truncate text-[11px] font-bold text-white sm:text-xs">Mes dossiers</p>
                      <span className="shrink-0 rounded-full bg-scribe-sky px-2 py-0.5 text-[9px] font-black text-scribe-ink">+ Nouveau</span>
                    </div>
                    <div className="grid gap-2">
                      {[
                        { name: "Article sur le climat.docx", meta: "Modifié il y a 2 h · 12 Ko", active: true },
                        { name: "Rapport de stage.docx", meta: "Modifié hier · 48 Ko", active: false },
                        { name: "Poème d'automne.docx", meta: "En correction · 8 Ko", active: false },
                      ].map((doc) => (
                        <div
                          key={doc.name}
                          className={`flex min-w-0 items-center gap-2 rounded-xl border px-2.5 py-2 sm:gap-3 sm:px-3 ${
                            doc.active ? "border-scribe-sky/50 bg-white/10" : "border-white/10 bg-white/[0.03]"
                          }`}
                        >
                          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-scribe-blue text-[11px] font-black text-white" aria-hidden>W</span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[11px] font-bold text-white sm:text-xs">{doc.name}</span>
                            <span className="block truncate text-[9px] text-white/45 sm:text-[10px]">{doc.meta}</span>
                          </span>
                          {doc.active && (
                            <span className="hidden shrink-0 rounded-full bg-scribe-success/20 px-2 py-0.5 text-[9px] font-bold text-emerald-300 sm:inline">Ouvert</span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Aperçu WordScribe */}
                    <div className="mt-3 rounded-xl border border-white/10 bg-white p-3 text-left sm:p-4">
                      <p className="truncate text-[11px] font-extrabold text-scribe-ink sm:text-xs">Article sur le climat</p>
                      <div className="mt-2 grid gap-1.5" aria-hidden>
                        <span className="h-1.5 w-11/12 rounded bg-scribe-ink/25" />
                        <span className="h-1.5 w-full rounded bg-scribe-ink/15" />
                        <span className="h-1.5 w-10/12 rounded bg-scribe-ink/15" />
                        <span className="h-1.5 w-9/12 rounded bg-scribe-ink/10" />
                      </div>
                      <p className="mt-2 hidden text-[10px] font-semibold text-scribe-blue sm:block">WordScribe · sauvegarde automatique</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mentons de l'écran */}
              <div aria-hidden className="relative flex h-6 items-center justify-center bg-gradient-to-b from-[#272a31] to-[#202229] sm:h-7">
                <span className="size-1.5 rounded-full border border-white/10 bg-[#50535a] shadow-inner" />
              </div>
            </div>
            <div aria-hidden className="monitor-stand absolute bottom-2 left-1/2 z-0 h-10 w-[17%] -translate-x-1/2 sm:h-12" />
            <div aria-hidden className="absolute bottom-0 left-1/2 z-10 h-2 w-[48%] -translate-x-1/2 rounded-full border border-white/10 bg-gradient-to-b from-[#444750] to-[#24262d] shadow-[0_7px_14px_rgba(0,0,0,0.4)] sm:h-2.5 sm:w-[45%]" />
          </div>
          <figcaption className="-mt-1 text-center text-xs font-medium text-scribe-quiet sm:text-sm">
            Maquette de présentation · données fictives
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
