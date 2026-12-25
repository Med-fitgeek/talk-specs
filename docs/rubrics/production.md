# Rubrique : Production (vocabulaire et figures de style)

Version : `production-v1`

Utilisée quand l'apprenant emploie un mot, une expression ou une figure de style dans une phrase à lui. Les cartes « mot vers définition » sont auto-évaluées et n'utilisent pas cette rubrique.

## Critères

### 1. Exactitude
Le mot est-il employé dans son sens, ou la figure est-elle bien construite ?

| Note | Description |
|---|---|
| 0 | Faux sens, ou figure absente |
| 1 | Approximatif, ou figure confondue avec une figure voisine |
| 2 | Correct |
| 3 | Correct et dans sa nuance la plus juste |

### 2. Naturel

| Note | Description |
|---|---|
| 0 | Phrase artificielle, construite autour du mot |
| 1 | Plausible mais forcée |
| 2 | Naturelle |
| 3 | Naturelle et utilisable telle quelle à l'oral |

### 3. Registre

| Note | Description |
|---|---|
| 0 | Registre contradictoire avec le mot ou le contexte |
| 1 | Décalé |
| 2 | Cohérent |
| 3 | Cohérent et adapté au contexte demandé |

Quand un thème est donné, il sert de contexte et ne fait jamais baisser une note.

## Règle d'acquisition

Une production est **valide** si Exactitude vaut au moins 2 et Naturel au moins 2. Deux productions valides à des jours différents font passer l'élément au statut « acquis ».

## Sortie attendue

- Note et justification par critère.
- Booléen `valid` calculé par l'app, pas par Claude, selon la règle ci-dessus.
- Correction proposée si l'exactitude est inférieure à 2.
- Un exemple d'emploi plus naturel.
