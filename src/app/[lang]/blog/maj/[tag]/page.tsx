import type { Metadata } from "next";
import Link from "next/link";
import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { ReleaseArticle } from "@/components/blog/release-article";
import { localizedPath } from "@/lib/routes";
import { fmt } from "@/lib/format";

async function fetchReleaseTagList(): Promise<string[]> {
  try {
    const response = await fetch("https://api.github.com/repos/bunath/Scribe/releases?per_page=100", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) return ["v1.1.0"];
    const releases = (await response.json()) as { tag_name?: string; draft?: boolean; published_at?: string | null }[];
    const tags = releases
      .filter((release) => !release.draft && release.published_at && release.tag_name)
      .map((release) => release.tag_name as string);
    return tags.length > 0 ? tags : ["v1.1.0"];
  } catch {
    return ["v1.1.0"];
  }
}

export async function generateStaticParams() {
  const tags = await fetchReleaseTagList();
  return locales.flatMap((lang) => tags.map((tag) => ({ lang, tag })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; tag: string }>;
}): Promise<Metadata> {
  const { lang, tag } = await params;
  const t = getDictionary(getLocale(lang));
  return {
    title: fmt(t.meta.releaseTitle, { tag }),
    description: fmt(t.meta.releaseDescription, { tag }),
  };
}

export default async function ReleasePage({
  params,
}: {
  params: Promise<{ lang: string; tag: string }>;
}) {
  const { lang, tag } = await params;
  const locale = getLocale(lang);
  const t = getDictionary(locale);
  const decodedTag = decodeURIComponent(tag);

  return (
    <main id="contenu" className="mx-auto max-w-4xl overflow-x-clip px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-scribe-quiet" aria-label={t.releasePage.breadcrumbLabel}>
        <Link href={localizedPath(locale)} className="hover:text-scribe-blue">{t.nav.home}</Link>
        <span aria-hidden>/</span>
        <Link href={localizedPath(locale, "/blog")} className="hover:text-scribe-blue">{t.nav.blog}</Link>
        <span aria-hidden>/</span>
        <span className="font-semibold text-scribe-ink">{fmt(t.releases.versionLabel, { tag: decodedTag })}</span>
      </nav>

      <ReleaseArticle tag={decodedTag} t={t.releases} locale={locale} />

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-scribe-line pt-6 text-sm">
        <Link href={localizedPath(locale, "/blog")} className="font-bold text-scribe-blue hover:text-scribe-ink">
          {t.releasePage.allReleases}
        </Link>
        <Link href={localizedPath(locale, "/telecharger")} className="font-bold text-scribe-blue hover:text-scribe-ink">
          {t.releasePage.download}
        </Link>
      </div>
    </main>
  );
}
