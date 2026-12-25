# Rubrique : Repartie

Version : `repartie-v1`

Utilisée pour les drills éclairs, les drills du carnet et chaque tour de joute. Chaque critère est noté de 0 à 3. La note affichée est le détail par critère, jamais une moyenne seule.

## Critères

### 1. Pertinence
La réponse répond-elle vraiment à ce qui a été dit, sans esquive involontaire ?

| Note | Description |
|---|---|
| 0 | Hors sujet ou absence de réponse |
| 1 | En rapport, mais passe à côté de l'enjeu |
| 2 | Répond à l'enjeu |
| 3 | Répond à l'enjeu et reprend l'avantage (recadre, renvoie, conclut) |

### 2. Rapidité
Mesurée, pas jugée par Claude. Seuils par défaut, ajustés selon le chrono de l'exercice.

| Note | Délai avant la première parole |
|---|---|
| 0 | Temps écoulé sans réponse |
| 1 | Plus de 60 % du chrono |
| 2 | Entre 25 % et 60 % du chrono |
| 3 | Moins de 25 % du chrono, ou silence volontaire si la technique est « silence assumé » |

### 3. Ton
Le ton correspond-il au registre demandé ?

| Note | Description |
|---|---|
| 0 | Contre-productif : agressif au travail, cassant en informel, blessant |
| 1 | Inadapté (trop défensif, trop soumis, trop sec) |
| 2 | Adapté au registre |
| 3 | Adapté et maîtrisé : ferme et courtois, ou léger et juste |

### 4. Concision

| Note | Description |
|---|---|
| 0 | Confus ou très long |
| 1 | Compréhensible mais délayé |
| 2 | Court et clair |
| 3 | Une à deux phrases, chaque mot porte |

### 5. Effet
Quel effet probable sur l'interlocuteur et sur l'auditoire ?

| Note | Description |
|---|---|
| 0 | Affaiblit la position de l'apprenant |
| 1 | Neutre |
| 2 | Renforce sa position ou désamorce |
| 3 | Mémorable : fait mouche, retourne la situation ou fait rire à bon escient |

## Critère conditionnel : Technique

Quand une technique est imposée, un sixième critère s'ajoute :

| Note | Description |
|---|---|
| 0 | Technique absente |
| 1 | Technique tentée mais mal appliquée |
| 2 | Technique appliquée |
| 3 | Technique appliquée avec naturel |

## Cas particuliers

Ils s'appliquent seulement quand la technique citée est imposée.

### Disque rayé

L'exercice n'a qu'un tour : la réplique compte comme une insistance, après un premier refus. L'absence de répétition dans la réponse, l'absence du premier refus et l'arrêt de l'échange ne sont ni pénalisés ni mentionnés.

| Note Technique | Ce que montre la réponse |
|---|---|
| 0 | Elle cède, ou répond par une attaque |
| 1 | Elle ajoute des raisons ou des justifications, ou hésite et laisse la porte ouverte |
| 2 | Position claire et calme sans nouvelle raison, mais la demande n'est pas reconnue |
| 3 | La demande est brièvement reconnue, puis la position est tenue avec calme, sans nouvelle raison ni ouverture ; une offre d'aide qui ne change pas la position reste admise |

Quand l'exercice cite le premier refus, tenir la même position, avec les mêmes mots ou presque, est ce que la technique demande.

### Silence assumé à l'oral

La transcription commence au premier mot, la pause n'y apparaît donc pas. Son absence n'est ni pénalisée ni demandée. La note Technique porte sur ce que la pause sert à produire, une réponse posée : 3 courte, claire et calme ; 2 calme mais bavarde ou un peu réactive ; 1 hésitante ; 0 réplique à chaud. À l'écrit, la pause reste attendue, notée « (pause) ».

## Sortie attendue de l'évaluateur

- Note et justification d'une phrase pour chaque critère (sauf Rapidité, calculée par l'app).
- Une piste d'amélioration concrète et actionnable.
- Deux à trois réponses modèles, chacune étiquetée avec la technique employée.
- La ou les techniques détectées dans la réponse de l'apprenant.

Le schéma exact est défini dans [content/schemas.md](../../content/schemas.md) (`RepartieEvaluation`).

## Exemples d'ancrage

Dans le dépôt de code, `packages/prompts/src/repartie-evaluate/anchors.ts` : des exemples notés par l'utilisateur. Une partie calibre le prompt (au moins un par niveau de Ton et d'Effet), l'autre sert aux tests de non-régression et n'est jamais montrée au modèle. Voir [prompts.md](../prompts.md).

Quand le drill impose une figure (étape 5 du parcours d'une notion), le critère Technique juge cette figure ; une figure sous-entendue compte.
