# Schémas du corpus et des évaluations

Ces schémas sont la référence pour `packages/shared` dans le dépôt de code. Ils sont écrits en Zod (TypeScript).

## Format de fichier du corpus

Un élément = un fichier Markdown dans `content/<kind>/<slug>.md`. L'en-tête YAML porte les champs structurés, le corps Markdown porte les explications longues si besoin.

## Validation au build

Le paquet `packages/corpus` du dépôt de code charge `content/` et refuse le build au premier problème, en les listant tous :

- en-tête YAML présent et lisible, sans clé en double ;
- champs conformes aux schémas ci-dessous, sans champ inconnu (une faute de frappe dans un nom de champ casse le build) ;
- `id` égal à `<kind>.<nom du fichier>`, fichier rangé dans le dossier de son `kind` ;
- chaque clé de `sources` présente dans `content/SOURCES.md` ;
- chaque technique citée par un scénario existe, et elle est validée si le scénario l'est ;
- le cadre cité par `requires` existe, et il est validé si la technique l'est ;
- la figure citée par un extrait existe, et elle est validée si l'extrait l'est ;
- chaque version de test a les effectifs de l'ADR 0012, dès qu'un de ses éléments est validé (contrôle ajouté quand les trois versions sont complètes) ;
- pour un cadre, `example.parts` reprend exactement les clés des étapes ;
- la notion visée par une leçon existe, et elle est validée si la leçon l'est ; une seule leçon par notion ; `answer` désigne une option existante ;
- la leçon d'une figure a `applyTopics`, `freeTopics` et `replies`, celle d'une technique a `applyLines`, `situations` et `challengeLines`, et aucune des deux n'a les champs de l'autre ;
- dans la leçon d'une technique, le `text` de chaque exemple s'écrit « réplique » Toi : « réponse », pour que l'application affiche les deux séparément ;
- une seule introduction par module et par niveau ; une introduction validée exige des mots ou des figures validés à ce niveau.

Seuls les éléments `validated` sont embarqués dans l'app.

En YAML, une valeur qui contient « : » (espace avant les deux-points, comme en français) doit être entre guillemets, sinon elle est lue comme une clé.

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
  order: z.number().int().min(1).optional(), // ordre d'introduction dans le niveau ; requis pour technique et framework, unique par module et niveau
  version: z.number().int().min(1),
  status: ContentStatus,
  validatedBy: z.enum(["user", "agent"]).optional(), // requis quand status = validated, interdit sinon (ADR 0009)
  validatedAt: z.string().date().optional(),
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
  requires: z.string().optional(), // id d'un cadre : disponible dès que ce cadre est reconnu (ADR 0011)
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

// Word : champ optionnel `vagueSentence`, phrase contenant entre crochets le mot vague que le mot remplace
// (exemple : "Il faut [faire] un plan d'action avant vendredi."). Un seul mot du corpus doit y répondre.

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
  overlaps: z.array(z.string()).default([]), // ids de figures qui répondraient aussi aux mêmes exemples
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

// Sujet de prise de parole (ADR 0011), module structuration.
export const Topic = Base.extend({
  kind: z.literal("topic"),
  question: z.string(),
  theme: z.string(),
});

// Versions de test (ADR 0012). Scenario et Topic reçoivent `form: Form.optional()` :
// un élément qui porte `form` est réservé au test et n'est jamais proposé à l'entraînement.
export const Form = z.union([z.literal(1), z.literal(2), z.literal(3)]);

// Phrase à préciser, module vocabulaire.
export const Sentence = Base.extend({
  kind: z.literal("sentence"),
  form: Form,
  sentence: z.string(), // un seul passage entre crochets : le mot vague
  partOfSpeech: z.string(),
  accepted: z.array(z.string()).min(3), // formes du dictionnaire
});

// Extrait à reconnaître, module figures.
export const Excerpt = Base.extend({
  kind: z.literal("excerpt"),
  form: Form,
  text: z.string(),
  figure: z.string(), // id d'une figure validée
});

// Introduction d'un niveau de parcours (docs/parcours.md).
export const Introduction = Base.extend({
  kind: z.literal("introduction"),
  module: z.enum(["vocabulaire", "figures"]),
  text: z.string(),
});

// Leçon d'une notion (ADR 0019, ADR 0022). Une par figure, technique ou cadre.
const Question = z.object({
  question: z.string(),
  quote: z.string().optional(), // une phrase, une réplique entre « » ou un échange
  options: z.array(z.string()).min(2).max(3),
  answer: z.number().int().min(0), // index de la bonne option
  explanation: z.string(),
});

// Leçon d'une technique : une réplique à laquelle répondre, avec qui la dit et son registre.
const LessonLine = z.object({ speaker: z.string(), line: z.string(), register: Register });
const LessonSituation = LessonLine.extend({ situation: z.string() });

export const Lesson = Base.extend({
  kind: z.literal("lesson"),
  target: z.string(), // id d'une figure, technique ou cadre
  idea: z.string(),
  illustration: z.object({ from: z.string(), to: z.string(), sentence: z.string() }).optional(),
  examples: z.array(z.object({ situation: z.string(), text: z.string() })).min(3),
  trap: Question,
  recognize: z.array(Question).min(2),
  // Leçon d'une figure.
  applyTopics: z.array(z.string()).min(3).optional(), // thèmes donnés, étape 3
  freeTopics: z.array(z.string()).min(4).optional(), // sujets au choix, étape 4
  replies: z.array(z.string()).min(2).optional(), // répliques auxquelles répondre, étape 5
  // Leçon d'une technique.
  applyLines: z.array(LessonLine).min(3).optional(), // répliques données, étape 3, sans chrono
  situations: z.array(LessonSituation).min(4).optional(), // situations au choix, étape 4, sans chrono
  challengeLines: z.array(LessonLine).min(2).optional(), // répliques chronométrées, étape 5
});

// Scenario et Persona reçoivent `setting: z.enum(["quotidien", "travail"])` (ADR 0019).

export const ContentItem = z.discriminatedUnion("kind", [Technique, Framework, Word, Figure, Persona, Scenario, Topic, Sentence, Excerpt, Introduction, Lesson]);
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

// Auto-évaluation (F-61), saisie avant de voir l'évaluation de Claude.
// "rapidite" est mesurée, donc jamais auto-évaluée ; "technique" seulement si une technique est imposée.
export const RepartieSelfEvaluation = z.object({
  rubricVersion: z.literal("repartie-v1"),
  scores: z.object({
    pertinence: Score,
    ton: Score,
    concision: Score,
    effet: Score,
    technique: Score.optional(),
  }),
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

// Auto-évaluation (F-61) d'une prise de parole.
export const StructurationSelfEvaluation = z.object({
  rubricVersion: z.literal("structuration-v1"),
  scores: z.object({ cadre: Score, clarte: Score, appuis: Score, concision: Score, enchainements: Score }),
});

export const ProductionEvaluation = z.object({
  rubricVersion: z.literal("production-v1"),
  criteria: z.object({ exactitude: Criterion, naturel: Criterion, registre: Criterion }),
  correction: z.string().nullable(),
  betterExample: z.string(),
  privacyFlag: z.boolean(),
});
```

## Joute (ADR 0013)

`POST /joute` reçoit à chaque réponse `{ persona, turns: 4 | 6, timeLimitSeconds, techniques, exchanges: [{ line, answer }] }` (`answer` vide : temps écoulé). Tant qu'il reste des tours, il renvoie la réplique du personnage ; après la dernière réponse, le debrief :

```ts
export const JouteDebrief = z.object({
  rubricVersion: z.literal("repartie-v1"),
  turns: z.array(z.object({
    turn: z.number().int().min(1).max(6),
    criteria: z.object({ pertinence: Criterion, ton: Criterion, concision: Criterion, effet: Criterion }),
    detectedTechniques: z.array(z.string()),
  })).min(1).max(6),
  bestVersion: z.object({ turn: z.number().int().min(1).max(6), technique: z.string(), text: z.string() }), // meilleure version de la réplique la plus faible
  tip: z.string(),
  privacyFlag: z.boolean(),
});
```

## Transcription

Sortie de `POST /transcribe`. Les temps sont en millisecondes entières depuis le début de l'enregistrement.

```ts
export const Transcript = z.object({
  text: z.string(),
  words: z.array(z.object({ word: z.string(), startMs: z.number().int(), endMs: z.number().int() })),
  durationMs: z.number().int().nullable(),
  language: z.string().nullable(),
});
```

Le fournisseur n'est pas renvoyé au client : il est fixé côté serveur derrière l'interface `SpeechToText`.
