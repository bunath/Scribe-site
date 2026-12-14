import Link from "next/link";
import { CURRENT_VERSION } from "@/lib/downloads";

export function DownloadCta() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
      <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-scribe-line bg-gradient-to-r from-scribe-soft to-white p-6 sm:p-8">
        <div className="feature-icon !size-12" aria-hidden>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
        </div>
        <div className="min-w-0 flex-1">
          <strong className="text-lg font-extrabold text-scribe-ink">Prêt à écrire ?</strong>
          <p className="mt-1 text-sm text-scribe-muted">
            Téléchargez Scribe {CURRENT_VERSION} pour Windows, macOS ou Linux. Gratuit, et mis à jour automatiquement.
          </p>
        </div>
        <Link href="/telecharger" className="button-primary">Télécharger Scribe</Link>
      </div>
    </section>
  );
}
