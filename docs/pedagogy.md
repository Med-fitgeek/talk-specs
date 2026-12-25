# Pédagogie

Ce document fixe les méthodes d'apprentissage de Talk et les règles que tout exercice doit respecter. Il fait autorité : en cas de conflit avec une autre spec, il l'emporte, sauf décision contraire consignée dans un ADR.

## Méthodes retenues

| Méthode | Ce qu'elle dit | Application dans Talk |
|---|---|---|
| Répétition espacée | On retient mieux en révisant juste avant d'oublier, à intervalles croissants. | Algorithme FSRS (bibliothèque `ts-fsrs`) pour tous les éléments mémorisables : mots, figures, techniques, cadres. |
| Pratique de rappel | Se forcer à produire la réponse ancre mieux que relire. | La réponse est toujours produite avant d'être montrée. Pas de mode « lecture seule » dans les révisions. |
| Pratique délibérée | Progresser demande un objectif précis, un effort à la limite de ses capacités et un feedback immédiat. | Un exercice = un sous-objectif nommé. Difficulté ajustée au niveau. Feedback juste après la réponse. |
| Entrelacement | Mélanger les types de problèmes améliore la capacité à choisir la bonne stratégie. | La session du jour mélange modules et formats au lieu d'enchaîner un bloc par module. |
| Transfert en production | Reconnaître n'est pas savoir utiliser. | Un mot, une figure ou une technique n'est « acquis » qu'après un emploi correct dans une production libre. |
| Feedback par rubrique | Un feedback utile dit quoi améliorer et comment. | Chaque évaluation suit une rubrique publiée ([rubrics/](rubrics/)), critère par critère, avec un exemple de meilleure réponse. |
| Auto-évaluation | Savoir juger sa propre performance est une compétence à part. | Auto-évaluation optionnelle sur la même rubrique. L'écart avec l'évaluation de Claude est suivi. |
| Ancrage dans le vécu | On apprend mieux sur des situations qui nous concernent. | Carnet de l'esprit de l'escalier : les situations réelles deviennent des drills. |

## Règles de conception d'un exercice

Un type d'exercice n'est accepté que s'il respecte toutes ces règles. Le skill `new-exercise-type` les vérifie.

1. **Objectif unique et nommé** : l'exercice déclare le sous-objectif travaillé (par exemple « appliquer la technique *recadrer* sous 15 secondes »).
2. **Production avant correction** : l'apprenant répond avant de voir une réponse modèle.
3. **Feedback immédiat et explicite** : rubrique détaillée, au moins une piste d'amélioration concrète, une ou plusieurs réponses modèles.
4. **Contrainte réaliste** : les exercices de repartie et de structuration ont un chronomètre. La pression fait partie de l'entraînement.
5. **Traçabilité** : chaque tentative enregistre la version du prompt et de la rubrique utilisées, pour que les progrès restent comparables.
6. **Alimentation de la planification** : le résultat met à jour l'état de répétition espacée des éléments concernés.
7. **Durée bornée** : un exercice tient en moins de 3 minutes, une joute en moins de 6.
8. **Contenu sourcé** : la théorie vient du corpus validé, jamais d'une génération libre.

## Composition d'une session quotidienne

La session est composée automatiquement pour durer 10 à 15 minutes :

1. **Échauffement** (2 à 3 min) : révisions espacées dues, toutes catégories mélangées.
2. **Production** (3 à 4 min) : un exercice de structuration ou d'emploi de vocabulaire et de figures.
3. **Repartie** (4 à 6 min) : plusieurs drills éclairs, ou une joute, ou un drill tiré du carnet.
4. **Clôture** (1 min) : résumé, un point fort, un point à travailler.

Règles de composition :

- Les révisions dues passent en premier, plafonnées pour ne pas manger la session.
- Les éléments récemment ratés reviennent plus vite dans les drills de production.
- Une nouvelle notion au maximum par session.
- Le week-end, une session longue (30 min) propose des joutes et un cadre de structuration plus exigeant.
- Une nouvelle notion par jour dans la session, toutes catégories confondues (cadre, technique, mot, figure) : celle qui attend depuis le plus longtemps, dans cet ordre en cas d'égalité. Mots et figures sont introduits par niveau, `order`, puis id.
- Un mot ou une figure a deux cartes, présentées à l'introduction. Une carte restée sans réponse est reproposée.
- Le parcours permet d'en découvrir davantage, au choix, jusqu'à 3 par jour, celle de la session comprise ([ADR 0018](adr/0018-decouvertes-dans-le-parcours.md)). La session n'en propose plus une fois qu'une découverte est faite dans la journée.
- Plafond des révisions : 10 cartes par jour, toutes catégories. Les deux cartes d'un même élément sont séparées quand d'autres cartes permettent de les intercaler, et celle qui demande le nom passe d'abord.
- Un mode libre permet de choisir un module ou un format à la carte. Il alimente les mêmes statistiques. Les révisions y sont offertes toutes mêlées ou par module ; les découvertes s'y font depuis les étapes du parcours.

### Règles précises

| Étape | Session de 10 min | Session de 15 min |
|---|---|---|
| Échauffement | cartes dues, 10 par jour au plus, puis la nouvelle notion | idem |
| Production | une prise de parole PREP, ou 3 productions de mots et figures | idem |
| Repartie | 4 drills éclairs | 6 drills éclairs |
| Clôture | résumé | résumé |

- La durée est indicative : la session n'a pas de chronomètre global.
- Les cartes déjà répondues dans la journée comptent dans le plafond ; les cartes de la nouvelle notion s'y ajoutent.
- Une notion découverte pendant l'échauffement n'ajoute pas d'étape le jour même.
- L'étape de production prend le type qui n'a pas servi à la dernière (prise de parole, ou mots et figures). Si ce type n'a rien à proposer, l'autre le remplace ; si aucun, l'étape est omise.
- Une étape sans contenu est omise. Hors-ligne, seules les révisions se font ; les autres étapes restent à faire.
- Une seule session du jour par jour (heure de Paris). Son plan est fixé à sa création ; interrompue, elle reprend le même jour et s'abandonne le lendemain. Pour continuer après, le mode libre.
- Ce qui est fait en mode libre ne retire pas d'étape à la session.
- Passer au mode libre abandonne l'exercice affiché ; la session reprend à partir de ce qui est enregistré.
- Un drill compte dès qu'il a une réponse ou que son temps est écoulé. Une étape qui n'a plus rien à proposer est passée.
- **Clôture**, calculée sur l'appareil : le point fort est le critère à la meilleure moyenne sur les évaluations de la session, le point à travailler le critère à la plus faible, avec la piste d'amélioration de la tentative la moins bien notée. Une production n'a pas de piste : sa correction, sinon son meilleur exemple, en tient lieu. Les critères sont comptés par rubrique. Sans évaluation, seulement ce qui a été fait.
- À partir du niveau 2 de repartie, l'étape de repartie alterne entre drills et joute ([ADR 0013](adr/0013-joute-et-carnet.md)).
- La session longue du week-end attend les joutes et un deuxième cadre : après le jalon 5.
- **Série** : un jour (heure de Paris) compte dès qu'un exercice ou une carte a reçu une réponse. La série en cours finit aujourd'hui, ou hier si rien n'est encore fait aujourd'hui.

### Apprendre avant de répondre

[ADR 0019](adr/0019-apprendre-avant-de-repondre.md) :

- Une figure ou une technique qui a une leçon se découvre en cinq étapes : leçon, reconnaître, appliquer (thème donné), créer (sujet libre), repartie. Chaque étape est un exercice de moins de 3 minutes.
- Les jours avec une telle notion, la session enchaîne révisions, notion complète et drills, sans étape de production.
- Un drill n'impose ou ne suggère une technique qu'après sa leçon (à partir du jalon 12).
- Une notion découverte mais non finie passe avant toute nouvelle notion dans la session.
- Étapes 3 et 4 en registre courant, réplique de l'étape 5 en registre informel.
- Les premières cartes d'une notion comptent dans le plafond des révisions.
- Un jour avec seulement la leçon et la reconnaissance ne compte pas pour la série (aucune réponse n'est enregistrée comme tentative).
- Le tirage des situations vise 70 % de vie courante et 30 % de travail.

## Mesure des progrès

### Test de départ

Fait au premier lancement, en 15 à 20 minutes :

- 5 drills éclairs de repartie (registres variés), évalués sur la rubrique.
- 2 prises de parole de 60 secondes sur un sujet imposé, évaluées sur la rubrique de structuration.
- Un test de vocabulaire actif : produire un mot plus précis pour 10 phrases.
- Un test de reconnaissance de 10 figures de style.

### Indicateurs suivis

| Indicateur | Source | Disponible |
|---|---|---|
| Score moyen par critère de repartie | Évaluations | MVP |
| Délai avant la première parole | Horodatage de la transcription, ou première frappe à l'écrit | MVP |
| Débit (mots par minute) | Transcription | MVP |
| Score de structure | Évaluations PREP | MVP |
| Vocabulaire actif (éléments employés correctement) | Évaluations de production | MVP |
| Rétention (taux de réussite en révision) | FSRS | MVP |
| Écart entre auto-évaluation et évaluation de Claude | Évaluations | MVP |
| Régularité (série de jours, sessions par semaine) | Sessions | MVP |
| Pauses et tics de langage | Transcription horodatée | v2 |

Contenu, déroulement, correction et exceptions aux règles de conception : [ADR 0012](adr/0012-test-de-depart-et-bilans.md).

### Bilan mensuel

Toutes les 4 semaines, l'app propose de refaire un test équivalent au test de départ (contenu différent, même structure et mêmes rubriques). Le tableau de progression compare les bilans entre eux.

## Limites connues

- L'évaluation par un LLM est bruitée. On la stabilise avec des rubriques précises, des exemples d'ancrage et des tests de non-régression ([prompts.md](prompts.md)), et on regarde les tendances plutôt que les notes isolées.
- La transcription efface une partie des hésitations. Les métriques d'oral qui en dépendent sont des estimations.
