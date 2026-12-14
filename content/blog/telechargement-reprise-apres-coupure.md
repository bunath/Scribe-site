---
title: "Télécharger sans peur : la reprise après coupure"
description: "Morceaux de 4 Mo, ping léger et vérification de la taille finale : comment Scribe reprend un téléchargement là où il s'était arrêté."
date: 13 décembre 2026
category: Guide
---

## Le problème des gros fichiers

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
