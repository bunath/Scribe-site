import type { Metadata } from "next";
import { HomeHero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { Stories } from "@/components/home/stories";
import { HowItWorks } from "@/components/home/how-it-works";
import { WhatsNew } from "@/components/home/whats-new";
import { BlogTeaser } from "@/components/home/blog-teaser";
import { DownloadCta } from "@/components/home/download-cta";
import { getDictionary, getLocale } from "@/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(getLocale(lang));
  return { title: t.meta.homeTitle, description: t.meta.homeDescription };
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = getLocale(lang);
  const t = getDictionary(locale);

  return (
    <main id="contenu" className="overflow-x-clip">
      <HomeHero t={t.hero} locale={locale} />
      <Features t={t.features} />
      <Stories t={t.stories} />
      <HowItWorks t={t.howItWorks} />
      <WhatsNew t={t.whatsNew} locale={locale} />
      <BlogTeaser t={t.blogTeaser} locale={locale} />
      <DownloadCta t={t.downloadCta} locale={locale} />
    </main>
  );
}
