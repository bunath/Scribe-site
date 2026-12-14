import type { Metadata } from "next";
import { CURRENT_VERSION, GITHUB_REPO, RELEASES_URL, getDownloadPlatforms } from "@/lib/downloads";
import { fmt } from "@/lib/format";
import { DownloadCards } from "@/components/download/download-cards";
import { Reveal } from "@/components/ui/reveal";
import { getDictionary, getLocale } from "@/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(getLocale(lang));
  return { title: t.meta.downloadTitle, description: fmt(t.meta.downloadDescription, { version: CURRENT_VERSION }) };
}

export default async function DownloadPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = getLocale(lang);
  const t = getDictionary(locale);
  const platforms = getDownloadPlatforms(t.downloads);

  return (
    <main id="contenu" className="overflow-x-clip">
      <section className="page-hero px-5 pb-14 pt-32 text-center sm:pt-36">
        <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-scribe-sky">{t.downloadPage.kicker}</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {fmt(t.downloadPage.title, { version: CURRENT_VERSION })}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/75">
            {t.downloadPage.subtitle}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8">
        <Reveal>
          <section>
            <DownloadCards platforms={platforms} />
          </section>
        </Reveal>

        <Reveal delay={0.08}>
          <section className="mx-auto mt-10 max-w-5xl rounded-2xl border border-scribe-line bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-scribe-ink">{t.downloadPage.updatesTitle}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-scribe-muted">
              {t.downloadPage.updatesText}
            </p>
            <p className="mt-4 text-sm">
              <a href={RELEASES_URL} target="_blank" rel="noreferrer" className="font-bold text-scribe-blue hover:text-scribe-ink">
                {t.downloadPage.allVersions}
              </a>
            </p>
          </section>
        </Reveal>

        <Reveal delay={0.12}>
          <section className="mx-auto mt-6 grid max-w-5xl gap-4 rounded-2xl border border-scribe-line bg-scribe-soft p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-scribe-blue">{t.downloadPage.helpKicker}</p>
              <h2 className="mt-2 text-xl font-extrabold text-scribe-ink">{t.downloadPage.helpTitle}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-scribe-muted">
                {t.downloadPage.helpText}
              </p>
            </div>
            <a href={GITHUB_REPO} target="_blank" rel="noreferrer" className="button-primary w-full shrink-0 sm:w-auto">
              {t.downloadPage.viewRepo}
            </a>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
