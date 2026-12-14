import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog";

export function BlogTeaser() {
  const posts = BLOG_POSTS.slice(0, 3);
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-scribe-blue">Blog</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-scribe-ink sm:text-3xl">
            Les dernières nouvelles de Scribe
          </h2>
        </div>
        <Link href="/blog" className="text-sm font-bold text-scribe-blue hover:text-scribe-ink">
          Voir tous les articles →
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {posts.map((post) => (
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
              <h3 className="mt-2 text-base font-bold leading-snug text-scribe-ink">{post.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-scribe-muted">{post.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
