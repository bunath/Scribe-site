import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts } from "@/lib/blog";
import { ReleasesList } from "@/components/blog/releases-list";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Blog Scribe",
  description: "Les nouvelles de Martinews Scribe : versions, guides et découvertes.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <main id="contenu" className="overflow-x-clip">
      <section className="page-hero px-5 pb-14 pt-32 sm:pt-36">
        <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-7xl sm:px-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-scribe-sky">Blog</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Les nouvelles de Scribe
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">
            Versions, guides et découvertes : ce qui change dans Scribe et comment en profiter.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8">
        <section aria-label="Articles">
          <Reveal>
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold tracking-tight text-scribe-ink sm:text-3xl">
                Articles
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-scribe-muted">
                Des guides et des présentations pour bien utiliser Scribe, écrits en français.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.1} className="h-full">
                <Link href={`/blog/${post.slug}`} className="post-card block h-full">
                  <div className="post-cover">
                    <span className="grid size-14 place-items-center rounded-2xl bg-white text-2xl font-black text-scribe-blue shadow-md" aria-hidden>
                      A
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-scribe-blue">
                      {post.category} · {post.date}
                    </p>
                    <h3 className="mt-2 text-lg font-bold leading-snug text-scribe-ink">{post.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-scribe-muted">{post.description}</p>
                    <p className="mt-4 text-sm font-bold text-scribe-blue">Lire l'article →</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section aria-label="Notes de mise à jour" className="mt-16">
          <Reveal>
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold tracking-tight text-scribe-ink sm:text-3xl">
                Notes de mise à jour
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-scribe-muted">
                Les notes de chaque version de Scribe, publiées automatiquement depuis GitHub.
              </p>
            </div>
          </Reveal>
          <ReleasesList />
        </section>
      </div>
    </main>
  );
}
