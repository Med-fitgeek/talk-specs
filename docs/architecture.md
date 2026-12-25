# Architecture

## Vue d'ensemble

```
┌───────────────────────────── Appareil ─────────────────────────────┐
│  PWA React (apps/web)                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────────┐  │
│  │ UI (modules, │  │ Moteur       │  │ Stockage local           │  │
│  │ session,     │─▶│ pédagogique  │─▶│ Dexie / IndexedDB        │  │
│  │ progression) │  │ (FSRS, compo-│  │ profil, tentatives, FSRS │  │
│  └──────────────┘  │ sition, mesu-│  └──────────────────────────┘  │
│         │          │ res, niveaux)│                                │
│         │          └──────────────┘   Corpus embarqué au build     │
│         │ audio / texte                                            │
└─────────┼──────────────────────────────────────────────────────────┘
          ▼
┌──────────── Cloudflare Worker (apps/api, Hono) ─────────────┐
│  Auth par jeton d'app · quota journalier · plafond mensuel  │
│  /transcribe  ─▶ Workers AI whisper-large-v3-turbo          │
│  /evaluate    ─▶ API Anthropic (Sonnet), streaming          │
│  /generate    ─▶ API Anthropic (Haiku)                      │
│  /joute       ─▶ API Anthropic (Sonnet), streaming          │
│  Validation Zod des entrées et des sorties                  │
└─────────────────────────────────────────────────────────────┘
```

## Monorepo (dépôt `talk`)

```
talk/
├── apps/
│   ├── web/                 React, Vite, vite-plugin-pwa, Dexie
│   └── api/                 Hono sur Cloudflare Workers
├── packages/
│   ├── shared/              Schémas Zod, types, constantes de rubriques
│   ├── corpus/              Chargement et validation du corpus au build (Node)
│   ├── engine/              Moteur pédagogique pur (sans UI ni I/O)
│   └── prompts/             Prompts versionnés, exemples d'ancrage, tests
├── content/                 Corpus (Markdown + frontmatter YAML), SOURCES.md
├── docs/                    Copie des specs utiles au code (ou lien vers talk-specs)
├── .claude/skills/          Skills du projet
├── CLAUDE.md
└── CONTEXT.md
```

### Responsabilités

| Paquet | Responsabilité | Dépend de |
|---|---|---|
| `shared` | Schémas Zod partagés (corpus, évaluations, requêtes API), types | rien |
| `corpus` | Lecture de `content/`, validation au build, module `virtual:corpus` pour l'app. Outil de build, jamais embarqué. | `shared` |
| `engine` | Planification FSRS, composition de session, calcul des mesures, niveaux et déblocages, règles d'acquisition. Fonctions pures, entièrement testées. | `shared`, `ts-fsrs` |
| `prompts` | Gabarits de prompts versionnés, exemples d'ancrage, jeux de tests d'évaluation | `shared` |
| `web` | UI, stockage Dexie, enregistrement audio, synthèse vocale, service worker | `shared`, `engine` |
| `api` | Proxy sécurisé vers Anthropic et Workers AI, quotas, validation | `shared`, `prompts` |

Le moteur pédagogique est un module profond : une interface petite (`composeSession`, `recordAttempt`, `nextReviews`, `computeProgress`) qui cache la complexité (FSRS, règles de niveaux, entrelacement). C'est la partie la plus testée du projet.

## Interfaces remplaçables

Les fournisseurs externes passent par des interfaces, pour pouvoir changer sans toucher au reste :

| Interface | Implémentation v1 | Alternatives |
|---|---|---|
| `SpeechToText` (côté api) | Workers AI `whisper-large-v3-turbo` | Groq Whisper, Mistral Voxtral |
| `TextToSpeech` (côté web) | `speechSynthesis` du navigateur | Piper ou Kokoro dans le navigateur |
| `LlmClient` (côté api) | SDK Anthropic | autre modèle Claude, autre fournisseur |
| `Store` (côté web) | Dexie | synchronisation distante (v2) |

## Modèle de données (IndexedDB)

Tous les enregistrements portent `id` (UUID), `profileId`, `createdAt`, `updatedAt`.

### Profile
| Champ | Type | Note |
|---|---|---|
| displayName | string | |
| sessionMinutes | 10 \| 15 | |
| reminderTime | string \| null | « HH:mm » |
| defaultAnswerMode | "text" \| "voice" | |
| opponentVoice | boolean | synthèse vocale en joute |
| levels | Record<ModuleId, number> | niveau courant par module |
| repartieLevelSince | Date, facultatif | ouverture du niveau de repartie courant |
| seenRepartieLevel | number, facultatif | dernier niveau annoncé à l'apprenant |
| privacyAcknowledgedAt | Date \| null | |
| method | number | 2 depuis l'ADR 0019 ; son absence avec des données enregistrées déclenche la remise à zéro annoncée (F-45) |

### ContentItem (corpus, embarqué au build, lecture seule)
| Champ | Type | Note |
|---|---|---|
| id | string | identifiant stable, par exemple `technique.recadrer` |
| kind | "word" \| "figure" \| "technique" \| "framework" \| "persona" \| "scenario" \| "topic" \| "sentence" \| "excerpt" \| "lesson" | `sentence` et `excerpt` servent au test (ADR 0012) ; `lesson` : une par notion (ADR 0019) |
| module | ModuleId | |
| level | number | niveau de la roadmap |
| version | number | incrémenté à chaque modification de fond |
| data | selon `kind` | voir [content/schemas.md](../content/schemas.md) |

### NotionPath
Un enregistrement par notion commencée ([ADR 0019](adr/0019-apprendre-avant-de-repondre.md)), inclus dans l'export.

| Champ | Type | Note |
|---|---|---|
| itemId | string | la notion |
| done | number | étapes faites, de 0 à 5 |

### ReviewState
| Champ | Type | Note |
|---|---|---|
| itemId | string | |
| cardType | string | par exemple `definition-to-word` |
| fsrs | objet FSRS | état sérialisé de `ts-fsrs` |
| status | "new" \| "learning" \| "recognized" \| "acquired" | |
| validProductions | Date[] | jours des productions valides |
| firstReviewedAt | Date \| null | première présentation de la carte, null tant qu'elle est nouvelle (ADR 0010) |

### ReviewLog
Une ligne par réponse à une carte, à partir du jalon 4. Elle porte le taux de rétention et la série.

| Champ | Type | Note |
|---|---|---|
| itemId | string | |
| cardType | string | |
| reviewedAt | Date | |
| success | boolean | |
| firstPresentation | boolean | exclue du taux de rétention |

### Attempt
| Champ | Type | Note |
|---|---|---|
| sessionId | string \| null | null en mode libre |
| joute | { id, turn, turns }, facultatif | relie les tours d'une même joute (ADR 0013) |
| exerciseType | ExerciseType | `flash-drill` au jalon 1, la liste grandit avec les formats |
| itemIds | string[] | éléments du corpus concernés |
| prompt | object | situation, consigne, contraintes |
| answerMode | "text" \| "voice" | |
| answerText | string | transcription corrigée ou texte |
| transcript | object \| null | mots horodatés |
| metrics | { latencyMs, wordsPerMinute, durationMs?, targetMs?, cutAtLimit? } | les trois derniers pour les prises de parole |
| evaluation | object \| null | sortie validée de l'évaluateur, null tant qu'elle attend le réseau |
| selfEvaluation | object \| null | |
| disputed | boolean | marquée « injuste » |
| promptVersion | string \| null | par exemple `repartie-evaluate@2`, null tant que la tentative n'est pas évaluée |
| rubricVersion | string \| null | par exemple `repartie-v1`, null tant que la tentative n'est pas évaluée |
| model | string \| null | identifiant du modèle utilisé, null sans évaluation |

### Session
| Champ | Type | Note |
|---|---|---|
| kind | "daily" \| "weekend" \| "free" \| "assessment" | |
| day | string | jour civil à Paris |
| plan | object | étapes prévues, et ce qui est fait dans chacune ; l'étape `notion` `{ itemId, count: 5, done }` remplace la nouvelle notion de l'échauffement et la production |
| startedAt | Date | |
| endedAt | Date \| null | null tant que la session n'est pas finie |
| attemptIds | string[] | |

### EscalierEntry
| Champ | Type | Note |
|---|---|---|
| context | string | anonymisé |
| theirLine | string | |
| myLine | string \| null | |
| wishedLine | string \| null | |
| register | Register | |
| variants | object[] | scénarios générés |
| anonymizedAt | Date | |

### Assessment
| Champ | Type | Note |
|---|---|---|
| kind | "baseline" \| "monthly" | |
| form | 1 \| 2 \| 3 | version de test (ADR 0012) |
| answerMode | "text" \| "voice" | |
| attemptIds | string[] | drills et prises de parole |
| answers | { itemId, answer, correct }[] | phrases et extraits, corrigés sur l'appareil |
| completedAt | Date \| null | |
| scores | object \| null | agrégats par indicateur, null tant qu'une évaluation manque |

Le mode libre ne crée pas de Session. Les tentatives d'un test sont rattachées à une Session `assessment`.

**Export** (F-04) : un fichier JSON avec `formatVersion`, profil, tentatives, états de révision, journal, sessions et bilans. L'import remplace toutes les données, après confirmation. L'effacement vide tout et désactive le rappel. Les dates s'écrivent `{"$date": "…"}`. L'import garde l'heure de rappel de l'appareil et refuse un fichier dont des lignes n'appartiennent pas à son profil. Si le serveur de rappel est injoignable, rien n'est effacé tant que l'utilisateur ne l'a pas confirmé.

## API du Worker

| Route | Entrée | Sortie | Modèle |
|---|---|---|---|
| `POST /transcribe` | audio (webm/mp4), langue | mots horodatés, texte | Whisper sur Workers AI |
| `POST /generate` | au MVP : une entrée anonymisée du carnet et son registre (ADR 0013) | situation(s) validée(s) | Haiku |
| `POST /evaluate` | type d'exercice, consigne, réponse, mesures, version de rubrique | évaluation validée (streaming) | Sonnet |
| `POST /joute` | personnage, historique, réponse | réplique (streaming), puis debrief au dernier tour | Sonnet |
| `POST /anonymize` | texte du carnet | proposition anonymisée | Haiku |
| `GET /budget` | | consommation du mois | |

`/evaluate` accepte aussi `topic` (production) et `imposedFigure` (drill, jamais avec une technique imposée). L'API et le web se déploient ensemble.

Règles communes :

- Entrées et sorties validées par les schémas de `shared`.
- Le Worker n'enregistre ni l'audio ni les textes. Les journaux ne contiennent que des métadonnées (route, durée, jetons consommés).
- Le corpus nécessaire à un appel est envoyé par le client (il est embarqué dans l'app), pour que le Worker reste sans état.
- Les variantes du carnet ne sont pas mises en cache : le texte est personnel. Un cache ne se justifierait que pour des générations tirées du seul corpus.

## Hors-ligne

- Le service worker met en cache l'app et le corpus.
- Fonctionnent hors-ligne : révisions espacées (cartes à réponse fermée), consultation des fiches, historique, progression.
- Une réponse restée sans évaluation se relance par un bouton « Évaluer » dans l'historique (ADR 0013).

## Tests

| Niveau | Cible | Outil |
|---|---|---|
| Unitaires | `engine`, schémas, calcul des mesures | Vitest |
| Prompts | Évaluations sur les exemples d'ancrage, écart toléré | Vitest + appels réels, lancés à la demande |
| Composants | Écrans clés | Vitest + Testing Library |
| De bout en bout | Parcours session, installation PWA | Playwright |
| Manuel | Enregistrement audio et notifications sur l'appareil cible, PWA installée | Liste de contrôle par jalon |
