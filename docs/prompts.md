# Conventions des prompts

Les prompts sont du code : versionnés, relus, testés. Ils vivent dans `packages/prompts` du dépôt de code.

## Langue

- **Instructions des prompts : en anglais**, pour leur précision et leur stabilité.
- **Contenu produit pour l'utilisateur : en français.** Chaque prompt le précise explicitement.
- Le corpus passé dans le prompt reste en français.

## Organisation

```
packages/prompts/
├── repartie-drill/
│   ├── prompt.ts          gabarit, version, schéma de sortie
│   ├── anchors/           exemples notés de référence (YAML)
│   └── prompt.test.ts     tests sur les ancrages
├── repartie-evaluate/
├── joute/
├── structuration-evaluate/
├── production-evaluate/
└── anonymize/
```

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

- **Ancrages** : pour chaque prompt d'évaluation, un jeu de réponses déjà notées (validées par l'utilisateur). Le test vérifie que chaque note est à 1 point près de la note de référence, et que l'écart moyen reste sous un seuil (0,5 par défaut).
- **Contestations** : une tentative marquée « injuste » dans l'app peut être exportée en nouvel ancrage, après correction de la note.
- **Exécution** : les tests de prompts appellent l'API réelle. Ils ne tournent pas à chaque commit, mais avant toute fusion qui touche `packages/prompts` ou change de modèle.
- **Générateurs** : pour les prompts de génération, le test vérifie la validité du schéma et des règles simples (registre respecté, longueur, absence de nom propre).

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
