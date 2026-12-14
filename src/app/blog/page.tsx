import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog Scribe",
  description: "Les nouvelles de Martinews Scribe : versions, guides et découvertes.",
};

export default function BlogPage() {
  return (
    <main id="contenu" className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-scribe-blue">Blog</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-scribe-ink sm:text-5xl">
          Les nouvelles de Scribe
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-scribe-muted">
          Versions, guides et découvertes : ce qui change dans Scribe et comment en profiter.
        </p>
      </header>

      <section className="mt-12 grid gap-4 md:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="post-card block">
            <div className="post-cover">
              <span className="grid size-14 place-items-center rounded-2xl bg-white text-2xl font-black text-scribe-blue shadow-md" aria-hidden>
                A
              </span>
            </div>
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-scribe-blue">
                {post.category} · {post.date}
              </p>
              <h2 className="mt-2 text-lg font-bold leading-snug text-scribe-ink">{post.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-scribe-muted">{post.description}</p>
              <p className="mt-4 text-sm font-bold text-scribe-blue">Lire l'article →</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
