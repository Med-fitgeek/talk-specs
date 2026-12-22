# Rubrique : Structuration

Version : `structuration-v1`

Utilisée pour les prises de parole structurées selon un cadre imposé. Chaque critère est noté de 0 à 3.

## Critères

### 1. Respect du cadre
Toutes les parties du cadre sont-elles présentes, dans l'ordre ?

| Note | Description |
|---|---|
| 0 | Cadre non reconnaissable |
| 1 | Une partie sur deux environ |
| 2 | Toutes les parties, avec une faible ou mal placée |
| 3 | Toutes les parties, bien identifiables, dans l'ordre |

L'évaluateur renvoie aussi un découpage : pour chaque partie du cadre, l'extrait correspondant de la réponse, ou `null` si absente.

### 2. Clarté du message principal

| Note | Description |
|---|---|
| 0 | Impossible de dire ce que l'apprenant défend |
| 1 | Le message se devine |
| 2 | Le message est énoncé |
| 3 | Le message est énoncé d'emblée et repris en conclusion |

### 3. Qualité des appuis
Raisons, exemples, faits ou arguments selon le cadre.

| Note | Description |
|---|---|
| 0 | Absents |
| 1 | Vagues ou génériques |
| 2 | Concrets |
| 3 | Concrets, pertinents et frappants |

### 4. Concision et respect du temps

| Note | Description |
|---|---|
| 0 | Hors temps de plus de 50 %, ou très délayé |
| 1 | Délayé |
| 2 | Dans le temps, quelques longueurs |
| 3 | Dans le temps, aucune phrase superflue |

Le respect du temps est appliqué par l'application, après la note de Claude : 1 au plus au-delà du temps visé, 0 si l'enregistrement a été coupé à 150 %. Claude reçoit la durée et le temps visé comme mesures, et juge la longueur du propos. À l'écrit, aucun plafond.

### 5. Enchaînements
Transitions entre les parties.

| Note | Description |
|---|---|
| 0 | Juxtaposition sans lien |
| 1 | Liens maladroits ou répétitifs (« et après », « du coup ») |
| 2 | Liens corrects |
| 3 | Liens précis et variés (connecteurs logiques adaptés) |

## Sortie attendue

- Note et justification pour chaque critère.
- Découpage de la réponse selon le cadre.
- Une piste d'amélioration concrète.
- Une version restructurée de la réponse de l'apprenant, qui garde ses idées.
