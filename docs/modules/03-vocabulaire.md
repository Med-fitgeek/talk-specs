# Module 3 : Vocabulaire

**Priorité** : moyenne. Version légère dans le MVP (répétition espacée et production).

## Objectif

Passer des mots connus passivement à des mots disponibles en direct, en particulier les mots précis qui remplacent les termes vagues (« faire », « truc », « problème », « important »).

## Contenu

Le corpus contient des éléments de type `word` (mot ou expression), regroupés en thèmes :

| Thème | Exemple |
|---|---|
| Verbes précis à la place de « faire », « mettre », « dire » | élaborer, instaurer, affirmer, objecter |
| Nuances d'intensité | important, crucial, déterminant, décisif |
| Connecteurs logiques | néanmoins, en revanche, dès lors, a fortiori |
| Vocabulaire de l'argumentation | concéder, réfuter, étayer, nuancer |
| Vocabulaire des émotions et des relations | agacement, désarroi, condescendance |
| Expressions idiomatiques utiles à l'oral | couper l'herbe sous le pied, botter en touche |
| Vocabulaire professionnel soutenu | arbitrer, prioriser, enjeu, levier |

Chaque élément contient : forme, définition, registre, synonymes et nuances, deux exemples, erreurs fréquentes. Les fréquences d'usage proviennent d'une base lexicale ouverte (voir [content/SOURCES.md](../../content/SOURCES.md)).

## Formats d'exercice

| Format | Description | MVP |
|---|---|---|
| Carte définition vers mot | Retrouver le mot à partir de sa définition | Oui |
| Carte mot vers définition | Expliquer le mot avec ses propres mots, puis s'auto-évaluer après affichage de la définition | Oui |
| Mot plus précis | Une phrase avec un mot vague, proposer un mot plus juste | Oui |
| Production libre | Employer le mot dans une phrase à soi, évalué par Claude | Oui |
| Nuance | Choisir entre deux mots proches et expliquer la différence | v2 |
| Défi de conversation | Placer trois mots imposés dans une joute | v2 |

### Correction des cartes

Les cartes se corrigent sans appel à Claude et ne font jamais passer un élément à « acquis ».

- **Définition vers mot** : la définition est accompagnée de la nature du mot et de sa première lettre, pour écarter les synonymes. La réponse tapée est comparée à la forme sans tenir compte de la casse, des accents, de la forme de l'apostrophe, des ligatures (« œ » et « oe », « æ » et « ae ») ni des espaces en bordure. Sinon, la forme attendue est affichée et la révision est comptée comme ratée.
- **Mot vers définition** : réponse libre, puis la définition est affichée et l'apprenant choisit « réussi » ou « raté ».

### Production libre

- Proposée pour un élément déjà présenté et pas encore acquis, un par exercice ; les éléments récemment ratés passent d'abord (dernier échec en révision ou en production, effacé par la réussite suivante sur la même carte), puis ceux jamais produits, puis la production la plus ancienne. Un élément produit validement le jour même n'est pas reproposé.
- La consigne impose un registre tiré parmi courant, soutenu et professionnel, compatible avec le mot : mot courant, les trois ; soutenu, soutenu ou professionnel ; professionnel, courant ou professionnel ; familier, courant. Une figure accepte les trois. Pas de situation générée.
- Réponse tapée ou dictée, sans chronomètre.
- Les productions valides d'un élément sont enregistrées sur sa carte « définition vers mot » (ou « exemple vers figure ») : le statut « acquis » de l'élément se lit sur cette carte.

- **Mot plus précis** : pour un mot qui a une phrase `vagueSentence`, la phrase est affichée avec le mot vague entre crochets, la nature et la première lettre du mot attendu ; la réponse (forme du dictionnaire) est corrigée comme « définition vers mot ». La carte n'apparaît qu'à partir du lendemain de l'introduction du mot.

## Statuts d'un élément

1. **Nouveau** : pas encore vu.
2. **En apprentissage** : en révision espacée.
3. **Reconnu** : réussi en révision un jour (heure de Paris) postérieur à sa première présentation. Un échec en révision le fait redescendre en apprentissage.
4. **Acquis** : employé correctement en production libre au moins deux fois, à des jours différents. Ce statut ne redescend pas, mais les cartes de l'élément restent planifiées.

Règles détaillées : [ADR 0010](../adr/0010-repetition-espacee.md).

## Roadmap par niveaux

| Niveau | Contenu |
|---|---|
| 1 | Verbes précis et nuances d'intensité (lot de départ du MVP) |
| 2 | Connecteurs logiques et vocabulaire de l'argumentation |
| 3 | Expressions idiomatiques |
| 4 | Vocabulaire professionnel soutenu |
| 5 | Lots personnalisés : mots rencontrés et ajoutés par l'utilisateur (v2) |

**Déblocage** (vocabulaire et figures) : le niveau suivant s'ouvre quand tous les éléments validés des niveaux ouverts ont été présentés. Un niveau sans élément est franchi d'office. Un niveau ouvert ne se referme pas.

Répartition visée des 150 éléments du MVP : environ 60 au niveau 1, 40 au niveau 2, 25 au niveau 3 et 25 au niveau 4.

## Évaluation

Rubrique : [rubrics/production.md](../rubrics/production.md).
