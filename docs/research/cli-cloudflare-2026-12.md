# Recherche : CLI `cf` et Wrangler

- **Date de la recherche** : 2026-12-17
- **Statut** : à revérifier avant T0.4 et T0.5, la CLI `cf` a neuf jours de GA à cette date.

## Constats

### Ce qu'est `cf`
- Paquet npm `cf` (binaires `cf` et `cloudflare`), dépôt `github.com/cloudflare/cf`. Publié par le même compte npm que Wrangler (`wrangler-publisher`). Version 1.1.0 du 2026-12-10, vérifiée sur le registre npm.
- Bêta ouverte le 2026-09-28, version 1.0 en GA le 2026-12-08, en même temps que la version 2.0 du plugin Vite de Cloudflare.
- Périmètre : toute l'API publique de Cloudflare (plus de 2 900 commandes, en grande partie générées), plus le développement, le build et le déploiement des Workers.
- Sources : https://developers.cloudflare.com/changelog/post/2026-09-28-cloudflare-cli-beta/, https://blog.cloudflare.com/cloudflare-cf-cli-launch/, https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/, https://developers.cloudflare.com/cf/

### Relation avec Wrangler
- `cf dev`, `cf build` et `cf deploy` passent par le plugin Vite de Cloudflare ou par le bundler de Wrangler. Un Worker sans framework garde le bundler de Wrangler après `cf migrate`, qui exige Wrangler 4.163.0 ou plus récent.
- Le changelog de GA présente `cf` comme la CLI recommandée par défaut pour tous les projets Cloudflare, nouveaux ou existants.
- Le billet de lancement de la bêta annonce une dernière version majeure de Wrangler qui renverra vers `cf`, maintenue 18 mois après la bêta. Le changelog de GA ne donne aucune date de fin : non confirmé.
- Sources : https://developers.cloudflare.com/cf/wrangler/, changelog de GA, billet de lancement.

### Différences utiles au projet
| Besoin | Wrangler | `cf` |
|---|---|---|
| Configuration | `wrangler.jsonc` ou `wrangler.toml` | `cloudflare.config.ts` typé (`bindings.kv()`, `bindings.ai()`, `bindings.secret()`), ignoré par Wrangler |
| Secrets | `wrangler secret put` | `cf workers secrets update` ; `.dev.vars` reste lu par `cf dev` |
| Types des bindings | `wrangler types` | Types déduits de la configuration TypeScript ; pas d'équivalent documenté de `wrangler types` trouvé |
| Tests Vitest dans le runtime Workers | `@cloudflare/vitest-pool-workers` lit la config Wrangler | Non documenté. La version 0.23.0 du pool ne contient aucune référence à `cloudflare.config` (déduction, non confirmée par la doc) |
| Hors Workers | Couverture partielle | Toute l'API, sortie JSON, `cf cli search`, build puis déploiement séparés pour la CI |

Source de la correspondance des commandes : https://developers.cloudflare.com/cf/wrangler/reference/

## Non vérifié
- Le support de Wrangler pendant 18 mois.
- Un équivalent de `wrangler types` dans `cf`.
- Les noms des commandes `cf` pour KV et Workers AI.
- La compatibilité de `@cloudflare/vitest-pool-workers` avec `cloudflare.config.ts`.
