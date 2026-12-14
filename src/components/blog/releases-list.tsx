"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  fetchPublishedReleases,
  formatReleaseDate,
  releaseExcerpt,
  type GitHubRelease,
} from "@/lib/github-releases";
import { RELEASES_URL } from "@/lib/downloads";

export function ReleasesList() {
  const [releases, setReleases] = useState<GitHubRelease[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchPublishedReleases(controller.signal)
      .then((published) => {
        setReleases(published);
        setFailed(false);
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setFailed(true);
      });
    return () => controller.abort();
  }, []);

  if (failed) {
    return (
      <div className="rounded-3xl border border-scribe-line bg-white p-6 text-sm leading-relaxed text-scribe-muted">
        Les notes de mise à jour n'ont pas pu être chargées depuis GitHub.{" "}
        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-scribe-blue hover:text-scribe-ink"
        >
          Voir les releases sur GitHub →
        </a>
      </div>
    );
  }

  if (!releases) {
    return (
      <div className="grid gap-4 md:grid-cols-3" aria-label="Chargement des notes de mise à jour">
        {[0, 1, 2].map((i) => (
          <div key={i} className="animate-pulse rounded-3xl border border-scribe-line bg-white p-5">
            <div className="h-3 w-24 rounded bg-scribe-line" />
            <div className="mt-3 h-5 w-3/4 rounded bg-scribe-line" />
            <div className="mt-3 h-3 w-full rounded bg-scribe-line" />
            <div className="mt-2 h-3 w-2/3 rounded bg-scribe-line" />
          </div>
        ))}
      </div>
    );
  }

  if (releases.length === 0) {
    return (
      <p className="text-sm leading-relaxed text-scribe-muted">
        Aucune note de mise à jour publiée pour le moment.
      </p>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {releases.map((release) => (
        <Link
          key={release.tag_name}
          href={`/blog/maj/${encodeURIComponent(release.tag_name)}`}
          className="post-card block h-full"
        >
          <div className="post-cover">
            <span
              className="grid size-14 place-items-center rounded-2xl bg-white text-base font-black text-scribe-blue shadow-md"
              aria-hidden
            >
              {release.tag_name.replace(/^v/, "")}
            </span>
          </div>
          <div className="p-5">
            <p className="text-[11px] font-bold uppercase tracking-widest text-scribe-blue">
              Version {release.tag_name} · {formatReleaseDate(release.published_at)}
            </p>
            <h3 className="mt-2 text-lg font-bold leading-snug text-scribe-ink">
              {release.name?.trim() || release.tag_name}
            </h3>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-scribe-muted">
              {releaseExcerpt(release.body)}
            </p>
            <p className="mt-4 text-sm font-bold text-scribe-blue">Lire les notes de version →</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
