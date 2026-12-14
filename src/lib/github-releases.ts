export type GitHubRelease = {
  id: number;
  tag_name: string;
  name: string | null;
  html_url: string;
  published_at: string | null;
  body: string | null;
  draft: boolean;
};

const releasesApi = "https://api.github.com/repos/bunath/Scribe/releases";
const releaseCache = new Map<string, GitHubRelease>();

function cacheKey(tag: string) {
  return `scribe-release-v1:${tag}`;
}

export function cacheRelease(release: GitHubRelease) {
  releaseCache.set(release.tag_name, release);
  try {
    window.sessionStorage.setItem(cacheKey(release.tag_name), JSON.stringify(release));
  } catch {
    // La copie en mémoire reste disponible si le stockage de session est
    // bloqué ou plein.
  }
}

export function getCachedRelease(tag: string) {
  const memory = releaseCache.get(tag);
  if (memory) return memory;

  try {
    const stored = window.sessionStorage.getItem(cacheKey(tag));
    if (!stored) return null;
    const release = JSON.parse(stored) as GitHubRelease;
    if (release.tag_name !== tag || release.draft || !release.published_at) return null;
    releaseCache.set(tag, release);
    return release;
  } catch {
    return null;
  }
}

async function readRelease<T>(response: Response): Promise<T> {
  if (!response.ok) throw new Error(`API GitHub des releases : ${response.status}`);
  return (await response.json()) as T;
}

export async function fetchPublishedReleases(signal: AbortSignal) {
  const response = await fetch(`${releasesApi}?per_page=100`, {
    headers: { Accept: "application/vnd.github+json" },
    cache: "no-store",
    signal,
  });
  const releases = await readRelease<GitHubRelease[]>(response);
  if (!Array.isArray(releases)) throw new Error("Réponse invalide de l'API GitHub");
  const published = releases.filter(
    (release) => !release.draft && Boolean(release.published_at && release.tag_name && release.html_url),
  );
  published.forEach(cacheRelease);
  return published;
}

export async function fetchReleaseByTag(tag: string, signal: AbortSignal) {
  const response = await fetch(`${releasesApi}/tags/${encodeURIComponent(tag)}`, {
    headers: { Accept: "application/vnd.github+json" },
    cache: "no-store",
    signal,
  });
  const release = await readRelease<GitHubRelease>(response);
  if (release.tag_name !== tag || release.draft || !release.published_at) {
    throw new Error("Release indisponible");
  }
  cacheRelease(release);
  return release;
}

export function formatReleaseDate(isoDate: string | null, locale: "fr" | "en" = "fr"): string {
  if (!isoDate) return "";
  try {
    return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export function releaseExcerpt(body: string | null, fallback = "Notes de version de Scribe."): string {
  if (!body) return "";
  const firstParagraph = body
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .find((part) => part && !part.startsWith("#"));
  return (
    firstParagraph
      ?.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[*_~`>|]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 220) || fallback
  );
}
