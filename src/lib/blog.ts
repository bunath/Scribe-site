export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  content: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "scribe-1-1-0-est-disponible",
    title: "Scribe 1.1.0 est disponible",
    description:
      "Paramètres, téléchargement avec reprise jusqu'à 110 Go, fin des popups natifs et splashscreen vidéo : ce qui change dans la version 1.1.0.",
    date: "13 décembre 2026",
    category: "Version",
    content: `## Une version pour prendre le temps d'écrire

La version 1.1.0 de Martinews Scribe est disponible pour Windows, macOS et Linux. Elle se concentre sur deux chantiers : rendre l'application plus agréable au quotidien et fiabiliser les téléchargements des très gros fichiers.

## Les paramètres arrivent

Un nouvel écran **Paramètres**, accessible par la roue dentée à côté de votre nom, en haut à droite, regroupe trois choses :

- **Changer son mot de passe**, avec vérification de l'ancien mot de passe avant d'enregistrer le nouveau.
- **Vérifier les mises à jour** de l'application.
- **Lire les notes de version**, directement dans l'application.

## Télécharger sans tout recommencer

C'est le gros morceau de cette version. Les très gros fichiers, **jusqu'à 110 Go**, se téléchargent désormais par morceaux de 4 Mo, en flux disque, avec reprise au même endroit après une coupure. La mémoire ne se remplit plus pendant le téléchargement, et un fichier incomplet reprend les octets manquants au lieu d'être déclaré terminé.

Pendant une coupure, l'application envoie un ping léger au serveur, une fois par minute, et reprend dès son retour, sans afficher d'écran d'erreur en plein milieu de votre travail.

## Une interface plus calme

Toutes les confirmations et les saisies passent désormais par des fenêtres intégrées à l'application : **fin des popups natifs** du navigateur. Les messages d'erreur sont rédigés en français simple, avec un code stable côté serveur pour aider au diagnostic.

Les tailles s'affichent correctement : 110 Go s'affiche « 110.00 Go », plus jamais « 110000.0 Mo ». Les écrans Corrections et Administration affichent un chargement, un bouton Réessayer en cas d'erreur et un bouton Actualiser.

## Un démarrage en vidéo

L'application bureau démarre désormais sur un **splashscreen vidéo** de 10 secondes maximum. Un bouton « Passer » permet de l'ignorer, et si la vidéo ne charge pas, l'application démarre comme avant.

Côté technique, l'installation n'échoue plus sur le build d'esbuild, et le mode développement sous Windows ne surveille plus le dossier de compilation Rust : fin des erreurs rouges « file watcher error: EBUSY » en console.

## Comment mettre à jour

Si vous avez déjà installé Scribe, l'application vous proposera la mise à jour automatiquement. Sinon, rendez-vous sur la [page de téléchargement](/telecharger) pour récupérer l'installeur de votre système.
`,
  },
  {
    slug: "telechargement-reprise-apres-coupure",
    title: "Télécharger sans peur : la reprise après coupure",
    description:
      "Morceaux de 4 Mo, ping léger et vérification de la taille finale : comment Scribe reprend un téléchargement là où il s'était arrêté.",
    date: "13 décembre 2026",
    category: "Guide",
    content: `## Le problème des gros fichiers

Télécharger un fichier de plusieurs gigaoctets, c'est prendre le risque qu'une coupure réseau, une mise en veille ou un redémarrage du serveur vous oblige à tout recommencer. Sur une connexion fragile, un téléchargement de 110 Go pouvait ne jamais aboutir.

Scribe 1.1.0 change la façon dont les téléchargements fonctionnent, pour qu'une coupure ne soit plus qu'une pause.

## Des morceaux de 4 Mo

Au lieu de charger le fichier entier en mémoire, Scribe le télécharge **par morceaux de 4 Mo**, écrits directement sur le disque au fur et à mesure. La mémoire utilisée reste bornée à un seul morceau, quelle que soit la taille du fichier.

Chaque morceau téléchargé est enregistré : si le téléchargement s'interrompt, la reprise se fait **au même endroit**, sans retélécharger ce qui est déjà arrivé.

## Un ping léger pendant la coupure

Quand le serveur ne répond plus, Scribe n'abandonne pas. Il envoie un ping léger, une fois par minute, et reprend dès le premier ping réussi. L'écran reste stable pendant l'attente : plus de démontage de l'interface en cours de route, plus de double démarrage d'un même téléchargement.

## Une vérification à la fin

Une fois le dernier morceau reçu, Scribe vérifie la **taille finale** du fichier. Si des octets manquent, il reprend les morceaux manquants au lieu de déclarer le fichier terminé.

## La permission de reprise, expliquée

Dans le navigateur, la reprise d'un téléchargement demande l'accès au dossier de destination. Sauf si vous choisissez **« Autoriser à chaque visite »**, le navigateur redemande l'accès à chaque reprise. Scribe l'explique désormais dans son bandeau, pour que la reprise ne soit pas une surprise.

Dans l'application bureau, l'import se fait par le sélecteur de fichiers classique, sans fenêtre de permission, et la reprise des morceaux se fait côté serveur.
`,
  },
  {
    slug: "ecrire-corriger-partager",
    title: "Écrire, corriger, partager : Scribe en 3 gestes",
    description:
      "WordScribe pour écrire, l'envoi en correction pour l'enseignant, le tronc commun pour partager : le tour de Scribe en trois gestes.",
    date: "14 décembre 2026",
    category: "Découverte",
    content: `## Un espace d'écriture lié à Presence

Martinews Scribe est un espace d'écriture lié à **Presence** : un compte par personne de la feuille d'appel, un dossier privé par personne, et un tronc commun collaboratif. L'enseignant crée les comptes depuis Presence, chacun choisit son mot de passe à la première connexion.

## 1. Écrire avec WordScribe

L'éditeur **WordScribe** ouvre les documents natifs de Scribe, avec import de fichiers DOCX et export en DOCX ou PDF. La sauvegarde est automatique, et chaque document garde son **historique** : il est possible de revenir en arrière et de comparer les versions.

Les fichiers PDF et audio/vidéo importés s'ouvrent directement dans l'application, avec un aperçu intégré.

## 2. Envoyer en correction

Quand un texte est prêt, il s'envoie en correction à l'enseignant. Côté enseignant, les corrections s'affichent avec un chargement, un bouton Réessayer en cas d'erreur et un bouton Actualiser.

Pour éviter que deux personnes modifient le même document en même temps, Scribe utilise un **verrou d'édition à bail** : une seule personne modifie à la fois, les autres voient qui est en train de modifier. La sauvegarde est conditionnée à la version chargée : en cas de conflit, l'éditeur propose de recharger, d'enregistrer une copie ou de comparer l'historique.

## 3. Partager dans le tronc commun

Le **tronc commun** est collaboratif par défaut : les documents partagés sont visibles par toute la feuille. L'enseignant peut restreindre certains sous-dossiers si besoin.

Les dossiers s'importent par morceaux reprenables, et l'accusé de réception confirme la fin d'un téléchargement. Les tailles de dossier, même importantes, s'affichent correctement.

## Et la suite

Le montage vidéo, basé sur OpenReel, est en cours d'intégration : il permettra de monter une vidéo dans Scribe et de la sauvegarder comme un vrai fichier de projet, avec ses médias. Les nouveautés sont annoncées ici, sur le blog, à chaque version.
`,
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
