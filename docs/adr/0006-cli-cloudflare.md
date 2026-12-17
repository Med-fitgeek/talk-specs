# ADR 0006 : CLI Cloudflare, Wrangler plutôt que `cf` pour le MVP

- **Statut** : accepté
- **Date** : 2026-12-17
- **Recherche** : [research/cli-cloudflare-2026-12.md](../research/cli-cloudflare-2026-12.md)

## Contexte

Le Worker `apps/api` (Hono) utilise Workers AI, Workers KV et des secrets, et doit être testé avec Vitest dans le runtime Workers. Cloudflare a publié le 2026-12-08 une nouvelle CLI, `cf`, qu'il recommande par défaut pour tous les projets. Elle couvre toute l'API Cloudflare et utilise un fichier de configuration TypeScript que Wrangler ne lit pas. Pour un Worker sans framework, elle passe de toute façon par le bundler de Wrangler.

## Décision

- **Wrangler pour `apps/api`** : configuration dans `wrangler.jsonc`, développement local, déploiement, secrets et génération des types (`wrangler types`).
- **Tests du Worker** avec `@cloudflare/vitest-pool-workers`, qui s'appuie sur la configuration Wrangler.
- **`cf` en appoint, facultatif** : tâches de compte et de ressources (KV, Workers AI, journaux), qui fonctionnent sans migrer le projet. Aucun script du dépôt n'en dépend.
- **Pas de `cloudflare.config.ts`** tant que la condition de réexamen n'est pas remplie.

## Alternatives écartées

- **Tout passer à `cf` dès maintenant** : GA trop récente, intégration avec le pool Vitest non documentée, pas d'équivalent documenté de `wrangler types`. Le gain (configuration typée, couverture de l'API) ne sert pas un Worker unique avec trois bindings.
- **Utiliser les deux pour le même Worker** : deux fichiers de configuration à garder alignés, sans bénéfice.

## Conséquences

- Un seul fichier de configuration, compris par tous les outils actuels du projet.
- Si Cloudflare arrête Wrangler, une migration sera à faire. `cf migrate --dry-run` donne son périmètre.
- **Réexamen** quand le premier de ces événements se produit : le pool Vitest pour Workers documente la prise en charge de `cloudflare.config.ts`, Cloudflare annonce une date de fin de support de Wrangler, ou le jalon 5 est terminé.

## Note du 2026-12-17 (T0.4)

`@cloudflare/vitest-pool-workers` 0.23.0 n'accepte que Vitest 4, alors que le dépôt de code utilise Vitest 5. Les routes du Worker sont donc testées sous Node, avec Hono et un fournisseur `SpeechToText` simulé. Le pool reviendra quand il prendra en charge Vitest 5. Le reste de la décision ne change pas.
