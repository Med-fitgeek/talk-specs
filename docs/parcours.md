# Parcours (jalon 6)

Spec de l'onglet « Parcours », d'après l'[ADR 0014](adr/0014-chrono-et-parcours.md). Validée par l'utilisateur le 2026-12-23 avec la maquette ([source](maquettes/parcours.dc.html), progression fictive). La spec fait foi ; la maquette donne l'intention visuelle.

Depuis l'[ADR 0015](adr/0015-interface-atelier.md), la navigation et la présentation suivent [design.md](design.md). Les étapes, leurs états et leur contenu ci-dessous ne changent pas.

## Navigation

- Onglets : Accueil (ex-« Aujourd'hui », [ADR 0016](adr/0016-direction-antique.md)), **Parcours** (ex-« Libre »), Progression, Réglages.
- L'onglet ouvre la dernière catégorie consultée ; les quatre sont en pastilles. Chaque page montre sa barre de progression (étapes acquises sur le total).
- « Réviser tout » est sur chaque page de catégorie, avec le nombre de cartes dues.
- La page Techniques disparaît : ses fiches sont dans les étapes.

## Page d'une catégorie

Un chemin vertical d'étapes, groupées par niveau. Chaque niveau affiche sa condition de passage tant qu'il est fermé.

| Catégorie | Une étape | Étapes au MVP | En plus sur la page |
|---|---|---|---|
| Repartie | une technique | 14 techniques, niveaux 1 à 4, puis « Maîtrise » (niveau 5) | Joute, carnet, drill mélangé |
| Structuration | un cadre | PREP ; les niveaux 2 à 6 sont annoncés « à venir » | Aucun |
| Vocabulaire | un niveau | 4 | Aucun |
| Figures | un niveau | 3 (niveaux 1, 2 et 4 ; le niveau 3 ne porte aucune figure) | Aucun |

## État d'une étape

| État | Sens | Ouvrable |
|---|---|---|
| Verrouillée | niveau fermé, ou `requires` non rempli | non, la condition est affichée |
| À découvrir | niveau ouvert, notion pas encore présentée par sa carte | oui : mini-cours ; « S'entraîner » inactif |
| En cours | présentée, pas encore acquise | oui |
| Acquise | règle d'acquisition de [pedagogy.md](pedagogy.md) ; pour un niveau de vocabulaire ou de figures, tous ses éléments acquis | oui |

Les règles de déblocage ne changent pas. Toute étape « à découvrir » d'un niveau ouvert propose « Découvrir » tant que moins de 3 découvertes ont été faites dans la journée ([ADR 0018](adr/0018-decouvertes-dans-le-parcours.md)) ; au-delà, elle indique que ce sera possible demain.

Pour une notion qui a une leçon, « Découvrir » ouvre son parcours en cinq étapes, en plein écran, et reprend à l'étape non faite ([ADR 0019](adr/0019-apprendre-avant-de-repondre.md)). La leçon reste consultable ensuite dans « Comprendre ».

## Contenu d'une étape

Il s'ouvre dans un panneau, « S'entraîner » en premier.

1. **Comprendre** : la fiche validée (définition, quand l'utiliser, exemples). Pour un niveau de vocabulaire ou de figures, une courte introduction (à rédiger, relue selon l'[ADR 0009](adr/0009-validation-du-contenu.md)), puis la liste des éléments avec leur statut.
2. **S'entraîner**, limité à l'étape :
   - technique : drills qui l'imposent ;
   - cadre : prise de parole, et sa carte si elle est due ;
   - niveau de mots ou de figures : cartes dues de ce niveau, et emploi en production.
3. Progression : « vus » et « acquis » pour un niveau ; statut pour une technique ou un cadre.

Hors-ligne : les pages et les cartes fonctionnent ; les exercices qui demandent Claude le disent (F-02).

## Ce qui ne change pas

Session du jour, moteur de répétition, rubriques, corpus, données stockées. Aucune migration.

## Découpage proposé (T6.3)

| Ticket | Contenu |
|---|---|
| T6.3a | Moteur : états et progression des étapes |
| T6.3b | Onglet, accueil et pages de catégorie ; suppression de la page Techniques |
| T6.3c | Pages d'étape et entraînement limité à l'étape |
| T6.3d | Introductions des 7 niveaux de vocabulaire et de figures |
