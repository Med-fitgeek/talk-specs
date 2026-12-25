# ADR 0022 : parcours des techniques et des cadres, livraison en vagues

Date : 2026-12-25. Statut : accepté. Complète l'[ADR 0019](0019-apprendre-avant-de-repondre.md).

## Contexte

Le pilote sur trois figures convient à l'utilisateur. Une technique de repartie et le cadre PREP ne s'apprennent pas en écrivant une phrase sur un thème.

## Décision

| Étape | Technique | Cadre PREP |
|---|---|---|
| 1. Leçon | idée, exemples par situation, piège | idem |
| 2. Reconnaître | la technique dans un échange | les parties dans un exemple |
| 3 | répondre à une réplique donnée, sans chrono | prise de parole sur un sujet donné, sans chrono |
| 4 | répondre à une situation choisie dans une liste (famille, amis, travail…) | prise de parole sur un sujet choisi |
| 5 | défi chronométré | prise de parole de 60 secondes |

- Technique : les étapes 3 à 5 sont évaluées par `repartie-v1` avec la technique imposée. La règle d'acquisition ne change pas ([ADR 0010](0010-repetition-espacee.md)) : deux jours différents.
- PREP : les étapes 3 à 5 sont évaluées par `structuration-v1`.
- PREP express garde `requires: framework.prep` ([ADR 0011](0011-exercice-prep.md)).
- Un drill sans technique imposée ni suggérée reste proposé avant toute leçon.

## Livraison

| Vague | Contenu |
|---|---|
| 1 | 5 techniques du niveau 1, drills après leçon, champ `setting`, environ 60 situations de vie courante, tirage 70/30 |
| 2 | 6 autres figures du niveau 1, 5 techniques des niveaux 2 et 3 |
| 3 | 16 figures des niveaux 2 et 4, 4 dernières techniques, PREP, phrase corrigée à la découverte d'un mot |

- Un agent rédige, un autre relit ([content-validation.md](../content-validation.md)). L'utilisateur lit la première leçon de technique avant que les quatre autres soient écrites.
- Une fusion et un déploiement par vague, avec l'accord de l'utilisateur.
- Une notion sans leçon garde la découverte actuelle.
