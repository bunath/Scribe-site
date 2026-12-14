"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/ui/reveal";
import { easeOutScribe } from "@/lib/motion";

type Slide = {
  number: string;
  title: string;
  text: string;
  bullets: string[];
  visual: React.ReactNode;
};

function DocVisual({ lines }: { lines: string[] }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white p-4 shadow-xl sm:p-5" aria-hidden>
      <div className="mb-3 flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-lg bg-scribe-blue text-[11px] font-black text-white">W</span>
        <span className="h-2 w-24 rounded bg-scribe-ink/25" />
      </div>
      <div className="grid gap-2">
        {lines.map((width) => (
          <span key={width} className="h-2 rounded bg-scribe-ink/15" style={{ width }} />
        ))}
      </div>
    </div>
  );
}

const SLIDES: Slide[] = [
  {
    number: "01",
    title: "Écrire",
    text: "WordScribe est fait pour écrire longtemps sans se battre avec l'outil : le document se sauvegarde tout seul et son historique est toujours là.",
    bullets: [
      "Documents natifs, import DOCX, export DOCX et PDF",
      "Sauvegarde automatique et historique des versions",
      "Aperçus PDF, audio et vidéo dans l'application",
    ],
    visual: <DocVisual lines={["92%", "100%", "84%", "70%"]} />,
  },
  {
    number: "02",
    title: "Corriger",
    text: "Le texte part chez l'enseignant en un geste, et personne n'écrase le travail de l'autre : un seul auteur modifie à la fois.",
    bullets: [
      "Envoi en correction à l'enseignant",
      "Verrou d'édition à bail : on voit qui modifie",
      "Sauvegarde conditionnée à la version chargée",
    ],
    visual: (
      <div className="grid gap-3" aria-hidden>
        <div className="rounded-2xl border border-white/10 bg-white p-4 shadow-xl">
          <p className="text-xs font-bold text-scribe-ink">« Reformule ce paragraphe »</p>
          <p className="mt-1 text-[11px] leading-relaxed text-scribe-muted">Correction de l'enseignant, directement sur le document.</p>
        </div>
        <div className="ml-6 rounded-2xl border border-scribe-sky/40 bg-scribe-soft p-4 shadow-xl">
          <p className="text-xs font-bold text-scribe-ink">Paragraphe reformulé ✓</p>
          <p className="mt-1 text-[11px] leading-relaxed text-scribe-muted">La correction est prise en compte, l'historique garde l'original.</p>
        </div>
      </div>
    ),
  },
  {
    number: "03",
    title: "Partager",
    text: "Le tronc commun réunit les documents de toute la feuille, et chaque partage sait qui peut le voir — avec un accusé de réception à la fin du téléchargement.",
    bullets: [
      "Tronc commun collaboratif par feuille",
      "Partages ciblés, en lecture ou en modification",
      "Accusé de réception en fin de téléchargement",
    ],
    visual: (
      <div className="grid gap-3" aria-hidden>
        {[
          { name: "Tronc commun", meta: "Toute la feuille · 24 documents" },
          { name: "Partagé avec moi", meta: "3 documents · lecture" },
        ].map((row) => (
          <div key={row.name} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white p-4 shadow-xl">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-scribe-soft text-scribe-blue">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg>
            </span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-bold text-scribe-ink">{row.name}</span>
              <span className="block truncate text-[11px] text-scribe-muted">{row.meta}</span>
            </span>
          </div>
        ))}
      </div>
    ),
  },
];

export function Stories() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const slide = SLIDES[index];

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % SLIDES.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  const goTo = (next: number) => setIndex((next + SLIDES.length) % SLIDES.length);

  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20" aria-label="Écrire, corriger, partager">
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-scribe-blue">Trois gestes</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-scribe-ink sm:text-4xl">
              Un seul espace pour tout le travail
            </h2>
          </div>
          <div className="flex items-center gap-2" role="tablist" aria-label="Choisir un volet">
            {SLIDES.map((item, i) => (
              <button
                key={item.number}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={item.title}
                onClick={() => goTo(i)}
                className={`grid min-h-10 min-w-10 place-items-center rounded-full text-sm font-extrabold transition ${
                  i === index
                    ? "bg-scribe-blue text-white shadow-lg shadow-blue-900/20"
                    : "border border-scribe-line bg-white text-scribe-muted hover:border-scribe-bright hover:text-scribe-ink"
                }`}
              >
                {item.number}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div
          className="overflow-hidden rounded-3xl border border-scribe-line bg-white shadow-sm"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.number}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -48 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: easeOutScribe }}
              className="grid gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:items-center"
            >
              <div className="min-w-0">
                <p className="text-5xl font-black tracking-tight text-scribe-soft sm:text-6xl" aria-hidden>
                  {slide.number}
                </p>
                <h3 className="-mt-4 text-2xl font-extrabold tracking-tight text-scribe-ink sm:text-3xl">
                  {slide.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-scribe-muted sm:text-base">{slide.text}</p>
                <ul className="mt-5 grid gap-2.5">
                  {slide.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-scribe-muted">
                      <span className="mt-2 size-2 shrink-0 rounded-full bg-scribe-success" aria-hidden />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 rounded-2xl bg-gradient-to-br from-scribe-soft via-white to-scribe-soft p-4 sm:p-6">
                {slide.visual}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between border-t border-scribe-line px-5 py-4 sm:px-8">
            <p className="text-xs font-bold uppercase tracking-widest text-scribe-quiet">
              {index + 1} / {SLIDES.length} · {slide.title}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Volet précédent"
                className="grid size-10 place-items-center rounded-full border border-scribe-line bg-white text-scribe-ink transition hover:border-scribe-bright hover:text-scribe-blue"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Volet suivant"
                className="grid size-10 place-items-center rounded-full border border-scribe-line bg-white text-scribe-ink transition hover:border-scribe-bright hover:text-scribe-blue"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
