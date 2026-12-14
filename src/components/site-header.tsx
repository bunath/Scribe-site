"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { GITHUB_REPO } from "@/lib/downloads";
import { ScribeLogo } from "./logo";
import { easeOutScribe } from "@/lib/motion";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/telecharger", label: "Télécharger" },
  { href: "/blog", label: "Blog" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative mx-auto flex max-w-7xl items-center gap-2 rounded-full bg-scribe-night-deep/92 p-2 text-white shadow-xl shadow-black/25 ring-1 ring-white/10 backdrop-blur-xl sm:gap-4 sm:px-3">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-opacity hover:opacity-80">
          <ScribeLogo size={40} />
          <span className="min-w-0 leading-tight">
            <strong className="block truncate text-base font-extrabold tracking-tight sm:text-lg">
              Martinews Scribe
            </strong>
            <small className="hidden text-[10px] font-semibold uppercase tracking-widest text-scribe-sky/80 sm:block">
              Écrire, corriger, partager
            </small>
          </span>
        </Link>

        <nav className="mx-auto hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                isActive(item.href)
                  ? "bg-white/15 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            href={GITHUB_REPO}
            target="_blank"
            rel="noreferrer"
            className="hidden min-h-10 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-scribe-ink transition hover:bg-scribe-sky md:inline-flex"
          >
            GitHub
          </a>
          <Link
            href="/telecharger"
            className="hidden min-h-10 shrink-0 items-center gap-2 rounded-full bg-scribe-blue px-4 text-sm font-bold text-white shadow-lg shadow-black/25 transition hover:-translate-y-0.5 hover:bg-scribe-bright active:scale-95 sm:px-5 lg:inline-flex"
          >
            Télécharger l'app
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
          </Link>
          <button
            type="button"
            className="grid size-10 shrink-0 place-items-center rounded-full text-white transition hover:bg-white/10 lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M18 6 6 18M6 6l12 12" /></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            )}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={reduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: easeOutScribe }}
              aria-label="Navigation principale"
              className="absolute inset-x-0 top-full mt-2 grid gap-1 rounded-3xl bg-scribe-night-deep p-3 text-white shadow-2xl shadow-black/40 ring-1 ring-white/10 lg:hidden"
            >
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-2xl px-4 py-3 text-base font-semibold transition-colors ${
                    isActive(item.href) ? "bg-white/15" : "hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/telecharger"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-scribe-blue px-4 py-3 text-base font-bold text-white shadow-md transition hover:bg-scribe-bright active:scale-[0.98]"
              >
                Télécharger l'app
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
              </Link>
              <a
                href={GITHUB_REPO}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-white/20 px-4 py-3 text-base font-bold text-white transition hover:bg-white/10"
              >
                Voir sur GitHub
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
