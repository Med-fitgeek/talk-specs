# Schémas du corpus et des évaluations

Ces schémas sont la référence pour `packages/shared` dans le dépôt de code. Ils sont écrits en Zod (TypeScript).

## Format de fichier du corpus

Un élément = un fichier Markdown dans `content/<kind>/<slug>.md`. L'en-tête YAML porte les champs structurés, le corps Markdown porte les explications longues si besoin.

## Éléments communs

```ts
import { z } from "zod";

export const ModuleId = z.enum(["repartie", "structuration", "vocabulaire", "figures", "aisance"]);
export const Register = z.enum(["pro-assertif", "pro-diplomatique", "informel", "humour"]);
export const ContentStatus = z.enum(["draft", "validated"]);

const Base = z.object({
  id: z.string().regex(/^[a-z]+\.[a-z0-9-]+$/), // ex. "technique.recadrer"
  module: ModuleId,
  level: z.number().int().min(1),
  version: z.number().int().min(1),
  status: ContentStatus,
  sources: z.array(z.string()).default([]), // clés de content/SOURCES.md
});
```

## Types d'éléments

```ts
export const Technique = Base.extend({
  kind: z.literal("technique"),
  name: z.string(),
  principle: z.string(),           // une phrase
  whenToUse: z.array(z.string()).min(1),
  whenToAvoid: z.array(z.string()).min(1),
  examples: z.array(z.object({
    register: Register,
    theirLine: z.string(),
    answer: z.string(),
    comment: z.string(),
  })).min(2),
});

export const Framework = Base.extend({
  kind: z.literal("framework"),
  name: z.string(),
  steps: z.array(z.object({ key: z.string(), label: z.string(), guidance: z.string() })).min(2),
  useCases: z.array(z.string()).min(1),
  targetSeconds: z.tuple([z.number(), z.number()]),
  example: z.object({ topic: z.string(), parts: z.record(z.string(), z.string()) }),
  counterExample: z.string(),
});

export const Word = Base.extend({
  kind: z.literal("word"),
  form: z.string(),
  partOfSpeech: z.string(),
  definition: z.string(),
  register: z.enum(["courant", "soutenu", "familier", "professionnel"]),
  nuances: z.array(z.object({ other: z.string(), difference: z.string() })).default([]),
  examples: z.array(z.string()).min(2),
  commonMistakes: z.array(z.string()).default([]),
  theme: z.string(),
  frequency: z.number().optional(), // fréquence par million, base lexicale ouverte
});

export const Figure = Base.extend({
  kind: z.literal("figure"),
  name: z.string(),
  family: z.enum(["analogie", "insistance", "attenuation", "opposition", "substitution", "construction", "ironie-jeu"]),
  definition: z.string(),
  effect: z.string(),
  oralUse: z.string(),
  classicExamples: z.array(z.string()).min(2),
  conversationExamples: z.array(z.string()).min(2),
  confusions: z.array(z.object({ with: z.string(), difference: z.string() })).default([]),
});

export const Persona = Base.extend({
  kind: z.literal("persona"),
  name: z.string(),
  role: z.string(),
  register: Register,
  hiddenGoal: z.string(),
  style: z.string(),
  aggressiveness: z.number().int().min(1).max(5),
  openingLines: z.array(z.string()).min(2),
});

export const Scenario = Base.extend({
  kind: z.literal("scenario"),
  register: Register,
  context: z.string(),
  theirLine: z.string(),
  suggestedTechniques: z.array(z.string()), // ids de techniques
});

export const ContentItem = z.discriminatedUnion("kind", [Technique, Framework, Word, Figure, Persona, Scenario]);
```

## Sorties des évaluateurs

```ts
const Score = z.number().int().min(0).max(3);
const Criterion = z.object({ score: Score, justification: z.string() });

export const RepartieEvaluation = z.object({
  rubricVersion: z.literal("repartie-v1"),
  criteria: z.object({
    pertinence: Criterion,
    ton: Criterion,
    concision: Criterion,
    effet: Criterion,
    technique: Criterion.optional(), // si une technique est imposée
  }),
  // "rapidite" est calculée par l'app, absente de la sortie de Claude
  detectedTechniques: z.array(z.string()),
  improvement: z.string(),
  modelAnswers: z.array(z.object({ technique: z.string(), text: z.string() })).min(2).max(3),
  privacyFlag: z.boolean(), // vrai si la réponse semble contenir une donnée confidentielle
});

export const StructurationEvaluation = z.object({
  rubricVersion: z.literal("structuration-v1"),
  criteria: z.object({
    cadre: Criterion,
    clarte: Criterion,
    appuis: Criterion,
    enchainements: Criterion,
  }),
  // "concision et temps" est en partie calculée par l'app (durée), en partie jugée
  concision: Criterion,
  breakdown: z.record(z.string(), z.string().nullable()), // étape du cadre -> extrait
  improvement: z.string(),
  restructured: z.string(),
  privacyFlag: z.boolean(),
});

export const ProductionEvaluation = z.object({
  rubricVersion: z.literal("production-v1"),
  criteria: z.object({ exactitude: Criterion, naturel: Criterion, registre: Criterion }),
  correction: z.string().nullable(),
  betterExample: z.string(),
  privacyFlag: z.boolean(),
});
```

## Transcription

```ts
export const Transcript = z.object({
  text: z.string(),
  words: z.array(z.object({ word: z.string(), start: z.number(), end: z.number() })),
  durationSec: z.number(),
  provider: z.string(),
});
```
