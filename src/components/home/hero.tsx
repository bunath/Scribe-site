"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { CURRENT_VERSION } from "@/lib/downloads";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { localizedPath } from "@/lib/routes";
import { ScribeLogo } from "@/components/logo";
import { easeOutScribe } from "@/lib/motion";
import { fmt } from "@/lib/format";

export function HomeHero({ t, locale }: { t: Dictionary["hero"]; locale: Locale }) {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.65, delay, ease: easeOutScribe },
  });

  return (
    <section className="hero relative isolate flex min-h-svh items-center justify-center overflow-hidden px-5 pb-16 pt-32 text-center sm:pt-36">
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1.1, ease: easeOutScribe }}
        className="absolute inset-0 -z-10"
      >
        <div className="hero-dots absolute inset-0" />
        <div className="hero-glow absolute -left-24 top-1/4 size-72 rounded-full bg-scribe-bright/30 blur-3xl sm:size-96" />
        <div className="hero-glow absolute -right-20 bottom-0 size-72 rounded-full bg-scribe-sky/20 blur-3xl sm:size-96" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-scribe-night-deep to-transparent" />
      </motion.div>

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <motion.div {...reveal(0.16)} className="mb-6 flex flex-wrap items-center justify-center gap-4 sm:mb-8">
          <ScribeLogo size={72} />
          <span className="text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            Martinews Scribe
          </span>
        </motion.div>

        <motion.p
          {...reveal(0.3)}
          className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-scribe-sky sm:text-base"
        >
          {t.kicker}
        </motion.p>

        <motion.h1 {...reveal(0.42)} className="hero-title flex flex-col font-medium text-balance">
          <span>{t.titleLine1}</span>
          <span className="mt-1 text-scribe-sky">{t.titleLine2}</span>
        </motion.h1>

        <motion.p {...reveal(0.54)} className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 text-pretty sm:text-xl">
          {t.subtitle}
        </motion.p>

        <motion.div {...reveal(0.66)} className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
          <a
            href="#decouvrir"
            className="button-primary button-sky inline-flex min-h-12 w-full items-center gap-2 px-6 text-base sm:w-auto"
          >
            {t.discover}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 5v14m0 0 4-4m-4 4-4-4" /></svg>
          </a>
          <Link
            href={localizedPath(locale, "/telecharger")}
            className="button-primary button-ghost-light inline-flex min-h-12 w-full items-center gap-2 px-6 text-base sm:w-auto"
          >
            {t.downloadApp}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
          </Link>
        </motion.div>

        <motion.p {...reveal(0.78)} className="mt-7 flex flex-wrap items-center justify-center gap-2 text-sm text-white/60">
          <span className="size-2 shrink-0 rounded-full bg-scribe-sky shadow-md" aria-hidden />
          {fmt(t.versionAvailable, { version: CURRENT_VERSION })}
        </motion.p>

        <motion.a
          {...reveal(0.9)}
          href="#decouvrir"
          aria-label={t.scrollToContent}
          className="mt-9 grid size-10 place-items-center rounded-full border border-white/35 text-white/75 transition hover:border-white hover:text-white"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m6 9 6 6 6-6" /></svg>
        </motion.a>

        <motion.p {...reveal(0.9)} className="mt-4 text-xs font-semibold uppercase tracking-widest text-white/40">
          {t.openSource}
        </motion.p>
      </div>
    </section>
  );
}
