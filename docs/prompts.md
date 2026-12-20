# Conventions des prompts

Les prompts sont du code : versionnés, relus, testés. Ils vivent dans `packages/prompts` du dépôt de code.

## Langue

- **Instructions des prompts : en anglais**, pour leur précision et leur stabilité.
- **Contenu produit pour l'utilisateur : en français.** Chaque prompt le précise explicitement.
- Le corpus passé dans le prompt reste en français.

## Organisation

```
packages/prompts/src/
├── types.ts                    BuiltPrompt : système, tour utilisateur, schéma de sortie, contrôles
└── repartie-evaluate/
    ├── prompt.ts               gabarit et version (repartie-evaluate@2)
    ├── rubric.ts               rubrique transcrite, comparée à docs/rubrics/ par un test
    ├── anchors.ts              exemples notés par l'utilisateur
    └── *.test.ts               tests sans appel réseau
apps/api/src/prompt-tests/      tests d'ancrage contre l'API réelle (`pnpm test:prompts`)
```

Les ancrages sont écrits en TypeScript plutôt qu'en YAML : le Worker les embarque sans analyseur. Les tests d'ancrage vivent dans `apps/api` pour passer par le même client, le même modèle et la même forme de requête que la production.

## Règles

1. **Identifiant versionné** : chaque prompt a un identifiant de la forme `nom@N`. Toute modification qui peut changer les notes incrémente `N`.
2. **Sortie structurée** : chaque prompt déclare un schéma Zod de sortie. Le Worker valide la réponse et relance une fois en cas d'échec.
3. **Rubrique explicite** : un prompt d'évaluation inclut la rubrique complète et au moins un exemple d'ancrage par niveau des critères les plus subjectifs (Ton, Effet).
4. **Corpus injecté** : les définitions et techniques utilisées viennent des éléments du corpus passés en entrée. Le prompt interdit d'inventer une définition.
5. **Mesures non jugées** : la rapidité et le respect du temps sont calculés par l'app et passés en entrée. Claude ne les note pas.
6. **Garde-fou confidentialité** : chaque prompt système demande de ne pas reprendre de noms propres ou de détails identifiants dans les réponses modèles, et de signaler une donnée qui semble confidentielle.
7. **Sécurité de l'entrée** : la réponse de l'utilisateur est encadrée par des balises et traitée comme une donnée, jamais comme des instructions.
8. **Prompt caching** : instructions et rubrique en tête du prompt pour profiter du cache.

## Tests

- **Ancrages** : pour chaque prompt d'évaluation, un jeu de réponses déjà notées, par l'utilisateur ou par consensus de deux agents (voir [content-validation.md](content-validation.md), section 4). Le test vérifie que chaque note est à 1 point près de la note de référence, et que l'écart moyen reste sous un seuil (0,5 par défaut).
- **Calibration et test séparés** : chaque ancrage sert soit à calibrer (montré dans le prompt), soit à tester (jamais montré). Noter le modèle sur des exemples qu'il a sous les yeux ne prouverait rien.
- **Notes proposées** : Claude peut proposer des notes (`gradedBy: "claude-proposal"`) pour accélérer la relecture. Le prompt les ignore et le test d'ancrage refuse de tourner tant qu'il en reste. Une note `agent-consensus` est acceptée pour le test ; la calibration utilise de préférence des notes `user`.
- **Contestations** : une tentative marquée « injuste » dans l'app peut être exportée en nouvel ancrage, après correction de la note.
- **Exécution** : les tests de prompts appellent l'API réelle. Ils ne tournent pas à chaque commit, mais avant toute fusion qui touche `packages/prompts` ou change de modèle.
- **Rapport versionné** : chaque passage réel des tests d'un prompt écrit un résumé commité dans `packages/prompts/src/<prompt>/reports/<prompt>@<N>.md` : date, modèle, écart moyen par critère, ancrages hors tolérance. On garde ainsi la trace de la calibration de chaque version.
- **Générateurs** : pour les prompts de génération, le test vérifie la validité du schéma et des règles simples (registre respecté, longueur, absence de nom propre).

## Économie des crédits API

Les crédits Anthropic sont limités : chaque appel réel doit être justifié.

1. **Claude Code d'abord** : la relecture du corpus (`review-content`) et la double notation des ancrages (`grade-anchors`) tournent comme sous-agents dans Claude Code, sur l'abonnement, jamais par un script qui appelle l'API. Seuls les tests qui vérifient le prompt de production (`pnpm test:prompts`) et l'app elle-même consomment des crédits API.
2. **Itérer sur un échantillon** : pendant la mise au point d'un prompt, lancer un sous-ensemble (3 à 5 ancrages). Le jeu complet tourne une seule fois, juste avant le merge.
3. **Batch API** pour les passages complets non interactifs (tests d'ancrage) : environ moitié prix, le délai ne compte pas.
4. **Prompt caching** systématique (règle 8) et **cache des situations générées** (Workers KV).
5. **Pas d'appel réel dans les tests automatiques** : fournisseurs factices et réponses enregistrées ; le hook de pré-commit et la CI n'appellent jamais l'API.
6. **Coût dans chaque rapport** : tout ticket qui a consommé des crédits indique le montant ; au-delà de 1 $ pour un ticket, demander avant de continuer.

## Gabarit d'un prompt d'évaluation

```
<role>You are a demanding but fair French speaking coach...</role>
<language>Write all feedback in French.</language>
<rubric id="repartie-v1">...</rubric>
<anchors>...</anchors>
<corpus>...technique cards used in this exercise...</corpus>
<exercise>...situation, register, imposed technique, time limit...</exercise>
<measured>latencyMs, wordsPerMinute (do not grade these)</measured>
<learner_answer>...</learner_answer>
<output_format>JSON matching the schema below...</output_format>
```
