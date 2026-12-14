import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Martinews Scribe — Écrire, corriger, partager", template: "%s · Martinews Scribe" },
  description:
    "Martinews Scribe, l'espace d'écriture lié à Presence : écrire, corriger et partager, pour Windows, macOS et Linux.",
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className="flex min-h-dvh flex-col bg-scribe-canvas font-sans text-[#1c2b45] antialiased">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
