import Link from "next/link";
import { CURRENT_VERSION } from "@/lib/downloads";
import { Reveal } from "@/components/ui/reveal";

export function DownloadCta() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
      <Reveal>
        <div className="relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-gradient-to-r from-scribe-ink to-scribe-night-deep p-6 text-white shadow-xl sm:p-10 lg:flex-row lg:items-center">
          <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden />
          <div className="feature-icon-dark relative !size-14 shrink-0" aria-hidden>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
          </div>
          <div className="relative min-w-0 flex-1">
            <strong className="text-xl font-extrabold tracking-tight sm:text-2xl">Prêt à écrire ?</strong>
            <p className="mt-1 text-sm leading-relaxed text-white/70 sm:text-base">
              Téléchargez Scribe {CURRENT_VERSION} pour Windows, macOS ou Linux. Gratuit, et mis à jour automatiquement.
            </p>
          </div>
          <Link href="/telecharger" className="button-primary button-sky relative w-full shrink-0 sm:w-auto">
            Télécharger Scribe
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
