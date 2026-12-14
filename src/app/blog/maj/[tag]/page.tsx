import type { Metadata } from "next";
import Link from "next/link";
import { ReleaseArticle } from "@/components/blog/release-article";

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
  return tags.map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  const { tag } = await params;
  return {
    title: `Notes de version ${tag}`,
    description: `Ce qui change dans la version ${tag} de Martinews Scribe.`,
  };
}

export default async function ReleasePage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);

  return (
    <main id="contenu" className="mx-auto max-w-4xl overflow-x-clip px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-scribe-quiet" aria-label="Fil d'Ariane">
        <Link href="/" className="hover:text-scribe-blue">Accueil</Link>
        <span aria-hidden>/</span>
        <Link href="/blog" className="hover:text-scribe-blue">Blog</Link>
        <span aria-hidden>/</span>
        <span className="font-semibold text-scribe-ink">Version {decodedTag}</span>
      </nav>

      <ReleaseArticle tag={decodedTag} />

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-scribe-line pt-6 text-sm">
        <Link href="/blog" className="font-bold text-scribe-blue hover:text-scribe-ink">
          ← Toutes les notes de mise à jour
        </Link>
        <Link href="/telecharger" className="font-bold text-scribe-blue hover:text-scribe-ink">
          Télécharger Scribe →
        </Link>
      </div>
    </main>
  );
}
