# Talk

Talk est une PWA personnelle d'entraînement à la communication orale en français. Elle s'appuie sur Claude pour générer des exercices, évaluer les réponses et jouer des interlocuteurs.

Ce dépôt contient les **spécifications** du produit. Le code vivra dans un dépôt séparé, `talk`.

## Le problème

Trois difficultés précises, à l'oral, en contexte professionnel comme personnel :

1. **Manquer de mots en direct** : le mot juste vient, mais trop tard ou pas du tout.
2. **S'embrouiller sous pression** : l'idée est claire, mais l'exposé part dans tous les sens.
3. **Trouver la repartie trop tard** : la bonne réponse arrive une fois la conversation terminée (l'esprit de l'escalier).

## La promesse

Une à deux sessions de 10 à 15 minutes par jour, composées automatiquement, qui entraînent ces trois réflexes avec des méthodes d'apprentissage éprouvées, et une mesure honnête des progrès.

## Principes

- **Pédagogie d'abord** : chaque exercice respecte les règles de [docs/pedagogy.md](docs/pedagogy.md). Un exercice qui ne les respecte pas n'est pas livré.
- **Contenu curaté** : le corpus de référence (techniques, cadres, mots, figures) est rédigé puis validé par un humain. Claude génère des exercices à partir de ce corpus, il n'invente pas la théorie.
- **Feedback explicite** : chaque évaluation suit une rubrique détaillée par critère, jamais une note globale seule.
- **Mesurer pour savoir** : test de départ, indicateurs suivis, bilan toutes les 4 semaines.
- **Local d'abord** : les données restent sur l'appareil. Seul le contenu nécessaire à un appel part vers le backend.
- **Évolutif** : modules de contenu indépendants du moteur, fournisseurs (LLM, transcription, synthèse vocale) derrière des interfaces remplaçables.

## Modules

| # | Module | Priorité | Roadmap |
|---|---|---|---|
| 1 | Repartie | Centrale | [01-repartie.md](docs/modules/01-repartie.md) |
| 2 | Structuration de la pensée | Haute | [02-structuration.md](docs/modules/02-structuration.md) |
| 3 | Vocabulaire | Moyenne | [03-vocabulaire.md](docs/modules/03-vocabulaire.md) |
| 4 | Figures de style | Moyenne | [04-figures-de-style.md](docs/modules/04-figures-de-style.md) |
| 5 | Aisance orale | v2 | [05-aisance-orale.md](docs/modules/05-aisance-orale.md) |

## Périmètre du MVP

- Module Repartie complet sur ses quatre formats : drill éclair, joute, catalogue de techniques, carnet de l'esprit de l'escalier.
- Structuration avec le cadre PREP.
- Vocabulaire et figures de style en répétition espacée (version légère).
- Réponse orale (transcription) ou écrite, au choix.
- Mesures : délai avant la première parole, débit.
- Test de départ et tableau de progression.
- PWA installable, utilisable hors-ligne pour tout ce qui ne demande pas Claude.

Hors MVP : autres cadres de structuration, module Aisance orale, mesure des pauses et tics, voix de synthèse plus naturelle, synchronisation entre appareils, anglais.

## Stack retenue

React, Vite et `vite-plugin-pwa` côté client, Dexie (IndexedDB) pour le stockage, Hono sur Cloudflare Workers côté serveur, schémas Zod partagés, le tout en monorepo pnpm. Transcription avec Whisper sur Workers AI. Voir [docs/architecture.md](docs/architecture.md) et [docs/adr/](docs/adr/).

## Plan du dépôt

| Fichier | Contenu |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Règles pour les agents qui travaillent sur ce projet |
| [CONTEXT.md](CONTEXT.md) | Glossaire du domaine |
| [docs/PRD.md](docs/PRD.md) | Exigences fonctionnelles et critères d'acceptation |
| [docs/pedagogy.md](docs/pedagogy.md) | Méthodes d'apprentissage et règles de conception des exercices |
| [docs/modules/](docs/modules/) | Une roadmap par module |
| [docs/rubrics/](docs/rubrics/) | Grilles d'évaluation |
| [docs/architecture.md](docs/architecture.md) | Architecture et modèle de données |
| [docs/adr/](docs/adr/) | Décisions d'architecture |
| [docs/prompts.md](docs/prompts.md) | Conventions des prompts et de leurs tests |
| [docs/backlog.md](docs/backlog.md) | Jalons et tickets du MVP |
| [docs/research/](docs/research/) | Recherches factuelles datées |
| [content/](content/) | Schémas du corpus, exemples de référence, sources |
| [skills/](skills/) | Brouillons de skills Claude à copier dans le dépôt de code |

## Confidentialité

Le texte et l'audio saisis partent vers Cloudflare (transcription) et Anthropic (évaluation). L'app rappelle de ne jamais saisir de données confidentielles de son employeur ou de ses clients, ni de noms réels. Talk ne conserve ni l'audio ni les textes côté serveur. Si l'app sert un jour dans un cadre professionnel, son usage est à faire valider par l'équipe Compliance de l'employeur.
