import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { getBlogPosts, getPost } from "@/lib/blog";
import { BlogMarkdown } from "@/components/blog/blog-markdown";
import { localizedPath } from "@/lib/routes";

export async function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  for (const lang of locales) {
    const posts = await getBlogPosts(lang);
    for (const post of posts) params.push({ lang, slug: post.slug });
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = await getPost(getLocale(lang), slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale = getLocale(lang);
  const t = getDictionary(locale);
  const post = await getPost(locale, slug);
  if (!post) notFound();

  const posts = await getBlogPosts(locale);
  const others = posts.filter((p) => p.slug !== post.slug);

  return (
    <main id="contenu" className="mx-auto max-w-4xl overflow-x-clip px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-scribe-quiet" aria-label={t.articlePage.breadcrumbLabel}>
        <Link href={localizedPath(locale)} className="hover:text-scribe-blue">{t.nav.home}</Link>
        <span aria-hidden>/</span>
        <Link href={localizedPath(locale, "/blog")} className="hover:text-scribe-blue">{t.nav.blog}</Link>
        <span aria-hidden>/</span>
        <span className="font-semibold text-scribe-ink">{post.title}</span>
      </nav>

      <article>
        <p className="text-xs font-bold uppercase tracking-widest text-scribe-blue">
          {post.category} · {post.date}
        </p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-scribe-ink sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-scribe-muted">{post.description}</p>
        <div className="mt-8 border-t border-scribe-line pt-8">
          <BlogMarkdown content={post.content} />
        </div>
      </article>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-scribe-line pt-6 text-sm">
        <Link href={localizedPath(locale, "/blog")} className="font-bold text-scribe-blue hover:text-scribe-ink">
          {t.articlePage.allArticles}
        </Link>
        <Link href={localizedPath(locale, "/telecharger")} className="font-bold text-scribe-blue hover:text-scribe-ink">
          {t.articlePage.download}
        </Link>
      </div>

      {others.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-extrabold text-scribe-ink">{t.articlePage.readAlso}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {others.map((other) => (
              <Link key={other.slug} href={localizedPath(locale, `/blog/${other.slug}`)} className="post-card block p-5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-scribe-blue">
                  {other.category} · {other.date}
                </p>
                <h3 className="mt-2 text-base font-bold leading-snug text-scribe-ink">{other.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-scribe-muted">{other.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
