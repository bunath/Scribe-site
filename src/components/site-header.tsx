"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GITHUB_REPO } from "@/lib/downloads";
import { ScribeLogo } from "./logo";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/telecharger", label: "Télécharger" },
  { href: "/blog", label: "Blog" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-scribe-night/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <ScribeLogo size={38} />
          <span className="leading-tight">
            <strong className="block text-lg font-extrabold tracking-tight">Martinews Scribe</strong>
            <small className="block text-[11px] font-semibold uppercase tracking-widest text-scribe-sky/80">
              Écrire, corriger, partager
            </small>
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Navigation principale">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition sm:px-4 ${
                isActive(item.href)
                  ? "bg-white/15 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={GITHUB_REPO}
            target="_blank"
            rel="noreferrer"
            className="ml-2 hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-scribe-ink transition hover:bg-scribe-sky sm:inline-flex"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
