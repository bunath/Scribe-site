"use client";

import { useEffect, useState } from "react";
import {
  cacheRelease,
  fetchReleaseByTag,
  formatReleaseDate,
  getCachedRelease,
  releaseExcerpt,
  type GitHubRelease,
} from "@/lib/github-releases";
import { BlogMarkdown } from "@/components/blog/blog-markdown";
import { LATEST_RELEASE_URL, RELEASES_URL } from "@/lib/downloads";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { fmt } from "@/lib/format";

export function ReleaseArticle({ tag, t, locale }: { tag: string; t: Dictionary["releases"]; locale: Locale }) {
  const [release, setRelease] = useState<GitHubRelease | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const cached = getCachedRelease(tag);
    if (cached) {
      setRelease(cached);
      setLoading(false);
    }

    const controller = new AbortController();
    fetchReleaseByTag(tag, controller.signal)
      .then((fresh) => {
        cacheRelease(fresh);
        setRelease(fresh);
        setFailed(false);
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setFailed(!cached);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [tag]);

  if (loading && !release) {
    return (
      <div aria-label={t.loading}>
        <div className="h-4 w-48 animate-pulse rounded bg-scribe-line" />
        <div className="mt-6 h-10 w-3/4 animate-pulse rounded bg-scribe-line" />
        <div className="mt-6 grid gap-3">
          <div className="h-4 w-full animate-pulse rounded bg-scribe-line" />
          <div className="h-4 w-11/12 animate-pulse rounded bg-scribe-line" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-scribe-line" />
        </div>
      </div>
    );
  }

  if (failed || !release) {
    return (
      <div className="rounded-3xl border border-scribe-line bg-white p-6 text-sm leading-relaxed text-scribe-muted">
        {t.failed}{" "}
        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-scribe-blue hover:text-scribe-ink"
        >
          {t.viewReleases}
        </a>
      </div>
    );
  }

  const title = release.name?.trim() || release.tag_name;
  const body = release.body?.trim() || "";

  return (
    <article>
      <p className="text-xs font-bold uppercase tracking-widest text-scribe-blue">
        {t.notesLabel} · {fmt(t.versionLabel, { tag: release.tag_name })} · {formatReleaseDate(release.published_at, locale)}
      </p>
      <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-scribe-ink sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-scribe-muted">{releaseExcerpt(release.body, t.fallbackExcerpt)}</p>
      <div className="mt-8 border-t border-scribe-line pt-8">
        {body ? (
          <BlogMarkdown content={body} />
        ) : (
          <p className="text-sm leading-relaxed text-scribe-muted">
            {t.noNotes}
          </p>
        )}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href={LATEST_RELEASE_URL}
          target="_blank"
          rel="noreferrer"
          className="button-primary w-full sm:w-auto"
        >
          {t.downloadVersion}
        </a>
        <a
          href={release.html_url}
          target="_blank"
          rel="noreferrer"
          className="button-primary button-ghost w-full sm:w-auto"
        >
          {t.viewRelease}
        </a>
      </div>
    </article>
  );
}
