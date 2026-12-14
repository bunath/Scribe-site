import type { Metadata } from "next";
import { HomeHero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { HowItWorks } from "@/components/home/how-it-works";
import { WhatsNew } from "@/components/home/whats-new";
import { BlogTeaser } from "@/components/home/blog-teaser";
import { DownloadCta } from "@/components/home/download-cta";

export const metadata: Metadata = {
  title: "Martinews Scribe — Écrire, corriger, partager",
  description:
    "Martinews Scribe, l'espace d'écriture lié à Presence : écrire, corriger et partager, pour Windows, macOS et Linux.",
};

export default function HomePage() {
  return (
    <main id="contenu">
      <HomeHero />
      <Features />
      <HowItWorks />
      <WhatsNew />
      <BlogTeaser />
      <DownloadCta />
    </main>
  );
}
