import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Martinews Scribe — Écrire, corriger, partager", template: "%s · Martinews Scribe" },
  description:
    "Martinews Scribe, l'espace d'écriture lié à Presence : écrire, corriger et partager, pour Windows, macOS et Linux.",
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
};

// Applique le thème avant le premier rendu : choix mémorisé dans
// localStorage, sinon préférence du système. Sans ce script, le site
// s'afficherait brièvement en clair avant de basculer en sombre.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("scribe-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" data-theme="light">
      <body className="flex min-h-dvh flex-col bg-scribe-canvas font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
