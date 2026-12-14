Martinews Scribe — Site vitrine
================================

Site de présentation de Martinews Scribe, adapté de la structure du site
Pieride (Next.js + React + Tailwind CSS), en français uniquement.

Pages
-----
- /            Accueil : hero, fonctionnalités, Scribe en 3 gestes (navigation manuelle, sans défilement auto), nouveautés 1.1.0, blog, téléchargement
- /telecharger Téléchargements : Windows, macOS (installateur .dmg recommandé + application .app seule) et Linux (version 1.1.0)
- /blog        Blog : articles + notes de mise à jour (récupérées automatiquement depuis GitHub)
- /blog/[slug] Un article du blog (2 articles : reprise après coupure, écrire-corriger-partager)
- /blog/maj/[tag] Notes de version d'une release GitHub (ex. /blog/maj/v1.1.0)

Articles du blog
----------------
Les articles vivent dans content/blog/*.md, avec un frontmatter
(title, description, date, category). Ils sont lus au moment du build
par src/lib/blog.ts. Pour ajouter un article, il suffit d'ajouter un
fichier .md : la page /blog et la page article sont générées
automatiquement. Les notes de mise à jour, elles, ne sont pas des
fichiers : elles sont récupérées côté client depuis l'API GitHub
(src/lib/github-releases.ts, dépôt bunath/Scribe).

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
