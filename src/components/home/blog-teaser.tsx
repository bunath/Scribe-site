import Link from "next/link";
import { getBlogPosts } from "@/lib/blog";
import { Reveal } from "@/components/ui/reveal";

export async function BlogTeaser() {
  const posts = (await getBlogPosts()).slice(0, 3);
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20">
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-scribe-blue">Blog</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-scribe-ink sm:text-4xl">
              Les dernières nouvelles de Scribe
            </h2>
          </div>
          <Link href="/blog" className="text-sm font-bold text-scribe-blue hover:text-scribe-ink">
            Voir tous les articles →
          </Link>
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
                <h3 className="mt-2 text-base font-bold leading-snug text-scribe-ink">{post.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-scribe-muted">{post.description}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
