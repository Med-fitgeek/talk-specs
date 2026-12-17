# ADR 0001 : Stack technique

- **Statut** : accepté
- **Date** : 2026-12-17

## Contexte

L'app est une PWA mobile d'abord, développée surtout avec Claude par un développeur qui connaît bien React et Java, moyennement TypeScript et Python. Le backend a peu de responsabilités : garder la clé API, appliquer des quotas, appeler Claude et la transcription en streaming.

## Décision

- **Client** : React, Vite, `vite-plugin-pwa` (Workbox), Dexie pour IndexedDB, `ts-fsrs` pour la répétition espacée.
- **Serveur** : TypeScript sur Cloudflare Workers avec Hono. Workers AI pour la transcription, Workers KV pour le cache.
- **Partagé** : schémas Zod, types TypeScript.
- **Organisation** : monorepo pnpm (`apps/web`, `apps/api`, `packages/*`).
- **Tests** : Vitest, Testing Library, Playwright.

## Alternatives écartées

- **Java avec Spring** pour le backend : maîtrisé, mais surdimensionné pour un proxy sans état, plus coûteux à héberger, et sans partage de types avec le client.
- **Python avec FastAPI** : même problème de partage de types, niveau moyen.
- **Svelte** : léger, mais React est déjà maîtrisé et l'outillage PWA est équivalent.
- **Next.js** : le rendu serveur n'apporte rien à une app local-first.

## Conséquences

- Un seul langage de bout en bout, des schémas partagés entre client, serveur et prompts.
- Hébergement gratuit au volume prévu.
- Montée en compétence TypeScript à prévoir, facilitée par Claude.
