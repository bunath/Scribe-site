Martinews Scribe — Site vitrine
================================

Site de présentation de Martinews Scribe, adapté de la structure du site
Pieride (Next.js + React + Tailwind CSS), en français et en anglais,
avec thème clair et thème sombre.

Pages
-----
- /            Redirige vers /fr (langue par défaut)
- /fr et /en   Accueil : hero, fonctionnalités, Scribe en 3 gestes
               (navigation manuelle, sans défilement auto), nouveautés 1.1.0,
               blog, téléchargement
- /fr/telecharger et /en/telecharger
               Téléchargements : Windows, macOS (installateur .dmg recommandé
               + application .app seule) et Linux (version 1.1.0)
- /fr/blog et /en/blog
               Blog : articles + notes de mise à jour (récupérées
               automatiquement depuis GitHub)
- /fr/blog/[slug] et /en/blog/[slug]
               Un article du blog (2 articles : reprise après coupure,
               écrire-corriger-partager)
- /fr/blog/maj/[tag] et /en/blog/maj/[tag]
               Notes de version d'une release GitHub (ex. /fr/blog/maj/v1.1.0)

Langues
-------
Les routes sont préfixées par la langue : /fr et /en. Le français est la
langue par défaut (la racine / redirige vers /fr). Le sélecteur FR/EN est
dans la navigation (et dans le menu mobile) ; il mène à la même page dans
l'autre langue. Les chaînes de l'interface vivent dans
src/i18n/dictionaries/fr.ts et en.ts ; les pages sont dans src/app/[lang]/.
Les articles du blog sont des fichiers .md : content/blog/*.md en français,
content/blog/en/*.md en anglais (lus au build par src/lib/blog.ts).
Les notes de mise à jour viennent de GitHub et sont publiées en français :
en version anglaise, elles s'affichent telles quelles.

Thème sombre
------------
Le bouton lune/soleil est dans la navigation (et dans le menu mobile).
Le choix est mémorisé dans localStorage (clé « scribe-theme ») ; sans
choix mémorisé, c'est la préférence du système qui est respectée
(prefers-color-scheme). Un petit script dans le layout applique le thème
avant le premier rendu pour éviter le flash. Les règles sombres sont
dans src/app/globals.css (html[data-theme="dark"]).

Articles du blog
----------------
Les articles vivent dans content/blog/*.md (français) et
content/blog/en/*.md (anglais), avec un frontmatter (title, description,
date, category). Ils sont lus au moment du build par src/lib/blog.ts.
Pour ajouter un article, il suffit d'ajouter un fichier .md dans chaque
langue : la page /blog et la page article sont générées automatiquement.
Les notes de mise à jour, elles, ne sont pas des fichiers : elles sont
récupérées côté client depuis l'API GitHub (src/lib/github-releases.ts,
dépôt bunath/Scribe).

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
