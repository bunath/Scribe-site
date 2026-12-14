export type Dictionary = typeof dictionary;

const dictionary = {
  meta: {
    homeTitle: "Martinews Scribe — Écrire, corriger, partager",
    homeDescription:
      "Martinews Scribe, l'espace d'écriture lié à Presence : écrire, corriger et partager, pour Windows, macOS et Linux.",
    downloadTitle: "Télécharger Scribe",
    downloadDescription: "Téléchargez Martinews Scribe {version} pour Windows, macOS ou Linux.",
    blogTitle: "Blog Scribe",
    blogDescription: "Les nouvelles de Martinews Scribe : versions, guides et découvertes.",
    releaseTitle: "Notes de version {tag}",
    releaseDescription: "Ce qui change dans la version {tag} de Martinews Scribe.",
  },
  nav: {
    label: "Navigation principale",
    tagline: "Écrire, corriger, partager",
    home: "Accueil",
    download: "Télécharger",
    blog: "Blog",
    downloadApp: "Télécharger l'app",
    github: "GitHub",
    viewOnGithub: "Voir sur GitHub",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
    theme: "Thème",
    themeToLight: "Passer au thème clair",
    themeToDark: "Passer au thème sombre",
  },
  hero: {
    kicker: "Écris, crée et collabore",
    titleLine1: "Écrire, corriger,",
    titleLine2: "partager",
    subtitle:
      "L'espace d'écriture lié à Presence : un dossier privé par personne, un tronc commun collaboratif, et les corrections de l'enseignant, sur Windows, macOS et Linux.",
    discover: "Découvrir Scribe",
    downloadApp: "Télécharger l'app",
    versionAvailable: "Version {version} disponible — Windows, macOS et Linux",
    scrollToContent: "Défiler vers la suite",
    openSource: "Application de bureau open source",
  },
  features: {
    kicker: "Fonctionnalités",
    title: "Tout pour écrire, corriger et partager",
    intro: "Scribe réunit l'écriture, la correction et le partage dans un seul espace.",
    pillars: [
      {
        title: "Écrire avec WordScribe",
        text: "Documents natifs, import DOCX, export DOCX et PDF, sauvegarde automatique et historique des versions.",
      },
      {
        title: "Corriger sans se perdre",
        text: "Envoi en correction à l'enseignant, verrou d'édition à bail et sauvegarde conditionnée pour éviter les écrasements.",
      },
      {
        title: "Partager en un geste",
        text: "Un tronc commun collaboratif par feuille, des partages ciblés et un accusé de réception en fin de téléchargement.",
      },
    ],
    more: [
      {
        title: "Télécharger sans peur",
        text: "Des fichiers jusqu'à 110 Go, téléchargés par morceaux de 4 Mo avec reprise au même endroit après une coupure.",
      },
      {
        title: "Un compte par personne",
        text: "Lié à Presence : un compte par personne de la feuille d'appel, un dossier privé par personne.",
      },
      {
        title: "Toujours à jour",
        text: "Mises à jour automatiques signées via GitHub Releases, pour Windows, macOS et Linux.",
      },
    ],
  },
  stories: {
    kicker: "Trois gestes",
    title: "Un seul espace pour tout le travail",
    ariaLabel: "Écrire, corriger, partager",
    choosePanel: "Choisir un volet",
    previous: "Volet précédent",
    next: "Volet suivant",
    correctionRequest: "« Reformule ce paragraphe »",
    correctionRequestText: "Correction de l'enseignant, directement sur le document.",
    correctionDone: "Paragraphe reformulé ✓",
    correctionDoneText: "La correction est prise en compte, l'historique garde l'original.",
    shareRows: [
      { name: "Tronc commun", meta: "Toute la feuille · 24 documents" },
      { name: "Partagé avec moi", meta: "3 documents · lecture" },
    ],
    slides: [
      {
        title: "Écrire",
        text: "WordScribe est fait pour écrire longtemps sans se battre avec l'outil : le document se sauvegarde tout seul et son historique est toujours là.",
        bullets: [
          "Documents natifs, import DOCX, export DOCX et PDF",
          "Sauvegarde automatique et historique des versions",
          "Aperçus PDF, audio et vidéo dans l'application",
        ],
      },
      {
        title: "Corriger",
        text: "Le texte part chez l'enseignant en un geste, et personne n'écrase le travail de l'autre : un seul auteur modifie à la fois.",
        bullets: [
          "Envoi en correction à l'enseignant",
          "Verrou d'édition à bail : on voit qui modifie",
          "Sauvegarde conditionnée à la version chargée",
        ],
      },
      {
        title: "Partager",
        text: "Le tronc commun réunit les documents de toute la feuille, et chaque partage sait qui peut le voir — avec un accusé de réception à la fin du téléchargement.",
        bullets: [
          "Tronc commun collaboratif par feuille",
          "Partages ciblés, en lecture ou en modification",
          "Accusé de réception en fin de téléchargement",
        ],
      },
    ],
  },
  howItWorks: {
    kicker: "Comment ça marche",
    title: "Scribe en 3 gestes",
    steps: [
      {
        title: "L'enseignant crée les comptes",
        text: "Depuis Presence, l'enseignant crée les comptes de la feuille d'appel. Chacun reçoit un code et choisit son mot de passe à la première connexion.",
      },
      {
        title: "Chacun écrit dans son dossier",
        text: "Chaque personne a son dossier privé. Elle y écrit avec WordScribe, importe ses fichiers DOCX et retrouve son historique.",
      },
      {
        title: "Correction et partage",
        text: "Le texte s'envoie en correction à l'enseignant, et les documents partagés rejoignent le tronc commun de la feuille.",
      },
    ],
  },
  whatsNew: {
    badge: "Nouveautés",
    title: "Scribe {version} est disponible",
    news: [
      "Paramètres : changer son mot de passe, vérifier les mises à jour et lire les notes de version.",
      "Téléchargement en flux disque avec reprise, jusqu'à 110 Go, par morceaux de 4 Mo.",
      "Fin des popups natifs : toutes les confirmations passent par des fenêtres intégrées.",
      "Splashscreen vidéo au démarrage de l'application bureau.",
      "Erreurs en français simple, tailles affichées en Go, écrans Corrections et Administration soignés.",
    ],
    download: "Télécharger la {version}",
    readNotes: "Lire les notes de la 1.1.0",
  },
  blogTeaser: {
    kicker: "Blog",
    title: "Les dernières nouvelles de Scribe",
    viewAll: "Voir tous les articles →",
  },
  downloadCta: {
    title: "Prêt à écrire ?",
    text: "Téléchargez Scribe {version} pour Windows, macOS ou Linux. Gratuit, et mis à jour automatiquement.",
    button: "Télécharger Scribe",
  },
  footer: {
    sloganLine1: "Écrire, corriger,",
    sloganLine2: "partager",
    tagline:
      "L'espace d'écriture lié à Presence, pour Windows, macOS et Linux. Application de bureau open source.",
    versionLine: "Version {version} — écrire, corriger et partager, pour Windows, macOS et Linux.",
    navLabel: "Liens du pied de page",
    site: "Site",
    project: "Projet",
    home: "Accueil",
    download: "Télécharger",
    blog: "Blog",
    version: "Version {version}",
    bottom: "Martinews Scribe — fait pour écrire, corriger et partager.",
  },
  downloadPage: {
    kicker: "Téléchargement",
    title: "Télécharger Scribe {version}",
    subtitle:
      "Choisissez votre système : l'installeur se charge du reste, et les mises à jour suivantes arriveront automatiquement.",
    updatesTitle: "Mises à jour automatiques et signées",
    updatesText:
      "Une fois Scribe installé, l'application vérifie les mises à jour et vous propose les nouvelles versions. Chaque version est signée : l'application refuse toute mise à jour dont la signature ne correspond pas à la clé officielle du projet.",
    allVersions: "Toutes les versions sur GitHub →",
    helpKicker: "Besoin d'aide ?",
    helpTitle: "Un problème avec l'installation ?",
    helpText:
      "Le dépôt du projet contient la documentation, les notes de version et le suivi des problèmes connus. Les mises à jour se vérifient aussi depuis les Paramètres de l'application.",
    viewRepo: "Voir le dépôt GitHub",
  },
  downloads: {
    windows: {
      name: "Windows",
      description: "Installeur pour Windows 10 et 11 (64 bits).",
      files: [{ label: "Installeur .exe" }],
    },
    macos: {
      name: "macOS",
      description:
        "Image disque universelle, Apple Silicon et Intel. L'archive .app est l'application seule, à dézipper et glisser dans Applications.",
      files: [
        { label: "Installeur .dmg — recommandé" },
        {
          label: "Application .app seule",
          note: "À dézipper, puis glisser l'application dans le dossier Applications.",
        },
      ],
    },
    linux: {
      name: "Linux",
      description: "Paquet Debian ou AppImage, 64 bits.",
      files: [{ label: "Paquet .deb" }, { label: "AppImage" }],
    },
  },
  blogPage: {
    kicker: "Blog",
    title: "Les nouvelles de Scribe",
    subtitle: "Versions, guides et découvertes : ce qui change dans Scribe et comment en profiter.",
    articlesTitle: "Articles",
    articlesText: "Des guides et des présentations pour bien utiliser Scribe, écrits en français.",
    releasesTitle: "Notes de mise à jour",
    releasesText: "Les notes de chaque version de Scribe, publiées automatiquement depuis GitHub.",
    readArticle: "Lire l'article →",
  },
  articlePage: {
    breadcrumbLabel: "Fil d'Ariane",
    allArticles: "← Tous les articles",
    download: "Télécharger Scribe →",
    readAlso: "À lire aussi",
  },
  releasePage: {
    breadcrumbLabel: "Fil d'Ariane",
    allReleases: "← Toutes les notes de mise à jour",
    download: "Télécharger Scribe →",
  },
  releases: {
    loading: "Chargement des notes de mise à jour",
    failed: "Les notes de mise à jour n'ont pas pu être chargées depuis GitHub.",
    viewReleases: "Voir les releases sur GitHub →",
    empty: "Aucune note de mise à jour publiée pour le moment.",
    readNotes: "Lire les notes de version →",
    versionLabel: "Version {tag}",
    noNotes: "Aucune note rédigée pour cette version.",
    downloadVersion: "Télécharger cette version",
    viewRelease: "Voir la release sur GitHub",
    notesLabel: "Notes de mise à jour",
    fallbackExcerpt: "Notes de version de Scribe.",
  },
};

export default dictionary;
