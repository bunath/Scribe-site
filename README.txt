Martinews Scribe — Site vitrine
================================

Site de présentation de Martinews Scribe, adapté de la structure du site
Pieride (Next.js + React + Tailwind CSS), en français uniquement.

Pages
-----
- /            Accueil : hero, fonctionnalités, Scribe en 3 gestes, nouveautés 1.1.0, blog, téléchargement
- /telecharger Téléchargements : Windows, macOS et Linux (version 1.1.0)
- /blog        Blog : liste des articles
- /blog/[slug] Un article du blog (3 articles : Scribe 1.1.0, reprise après coupure, écrire-corriger-partager)

Tester en local
---------------
    pnpm install
    pnpm dev

Puis ouvrir http://localhost:3000 dans le navigateur.

Production
----------
    pnpm build
    pnpm start

Technique
---------
- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4
- Articles du blog en Markdown, dans src/lib/blog.ts
- Téléchargements dans src/lib/downloads.ts (liens vers les releases GitHub)
- Logo : le « A » blanc dans un carré bleu, dans public/favicon.svg
- Aucune image externe : CSS et SVG uniquement

Ce site est un site web classique : il se lance avec « pnpm dev », pas avec
« pnpm tauri dev », qui sert à l'application bureau Scribe.
