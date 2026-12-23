# ADR 0015 : interface « Atelier »

Date : 2026-12-23. Statut : accepté (maquettes validées par l'utilisateur).

## Contexte

Les fonctionnalités conviennent à l'utilisateur, l'interface non : ni moderne ni ergonomique. L'audit à 375 × 812 relève surtout un en-tête de 230 px sur chaque écran, une navigation en haut, des exercices sans mode concentré, un feedback long et plat, des fiches qui repoussent « S'entraîner » tout en bas et une progression faite d'une dizaine de graphiques presque vides.

Trois directions ont été comparées en maquettes cliquables. L'utilisateur a retenu « Atelier », puis demandé une base noire et blanche avec un accent violet encre.

## Décision

La spec [design.md](../design.md) fait foi ; la maquette ([maquettes/atelier](../maquettes/atelier/), contenus fictifs) donne l'intention visuelle.

- Base noire et blanche, un seul accent (violet encre), thèmes clair et sombre selon le réglage de l'appareil. Les catégories n'ont pas de couleur propre.
- Barre d'onglets en bas ; plus de titre, de slogan ni de consigne d'installation sur chaque écran.
- Exercices en plein écran, sans onglets.
- Feedback : la piste, les notes et les réponses modèles sont visibles ; les justifications se déplient.
- Parcours : l'onglet ouvre une catégorie, les quatre en pastilles. L'accueil du parcours disparaît.
- L'étape s'ouvre dans un panneau, « S'entraîner » en premier. La page d'étape disparaît.
- Un niveau entièrement acquis se replie sur une ligne.
- Série : la semaine en cours en sept cases, en plus du nombre de jours d'affilée.
- Cartes dues visibles sur « Aujourd'hui ».
- L'annonce d'un nouveau niveau attend l'accueil.
- Progression : une mesure à la fois.
- Aucun point, badge ni fonctionnalité nouvelle.

## Conséquences

- Refonte de la couche d'interface seulement. Moteur, rubriques, corpus, API et données stockées ne changent pas, hors le calcul des jours de la semaine. Aucune migration.
- Les mesures (délai, débit) et le moment où part le chrono ne changent pas : les courbes et les tests restent comparables.
- [parcours.md](../parcours.md) est mis à jour.
- Un seul déploiement à la fin du jalon.

## Alternatives écartées

- **« Clarté »** (liste épurée) et **« Studio »** (grille contrastée).
- **Une couleur par catégorie** : écartée au profit d'une base noire et blanche.
- **Bleu encre** : éclairci pour le thème sombre, il paraissait changer de couleur.
- **Garder l'accueil du parcours** : un toucher de plus pour la même information.
