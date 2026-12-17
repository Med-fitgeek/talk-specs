# ADR 0007 : Quotas et plafond de dépenses dans un Durable Object

- **Statut** : accepté
- **Date** : 2026-12-17
- **Recherche** : [research/couts-claude-2026-12.md](../research/couts-claude-2026-12.md)

## Contexte

Le Worker doit appliquer un quota journalier (NF-03) et un plafond mensuel de dépenses (NF-02). Le jeton d'app est inclus dans le code du client : quiconque l'extrait peut appeler le Worker. Les quotas sont donc la vraie protection contre une facture imprévue. Les compteurs doivent rester justes même si deux appels arrivent en même temps.

## Décision

- **Stockage** : un Durable Object unique (`UsageLedger`, stockage SQLite) tient tous les compteurs. Il traite une requête à la fois, donc deux appels simultanés ne peuvent pas dépasser une limite. Workers KV reste réservé au cache des générations.
- **Limites**, réglées par des variables du Worker et non dans le code :
  - 100 appels à Claude par jour ;
  - 10 $ de dépenses Claude par mois ;
  - 60 minutes d'audio transcrit par jour.
- **Calendrier** : jours et mois suivent le fuseau Europe/Paris.
- **Ordre des vérifications** : le plafond et le quota sont vérifiés avant l'appel. Le coût réel, calculé à partir des jetons consommés et des tarifs du modèle, est ajouté après. Un mois peut donc finir au plus un appel au-dessus du plafond.
- **Refus** : HTTP 429 avec un code (`daily_quota_exceeded`, `daily_audio_quota_exceeded`, `monthly_budget_exceeded`) et la date de remise à zéro. L'app affiche un message en français.
- **Échec fermé** : un modèle sans tarif connu, une clé API absente ou une limite mal configurée bloquent l'appel au lieu de le laisser passer sans comptage.
- **Repli en cas de refus du modèle** : `claude-sonnet-5`, aux mêmes prix d'entrée et de sortie que `claude-sonnet-5-5`.

## Alternatives écartées

- **Workers KV** : cohérence éventuelle, les compteurs peuvent prendre du retard et laisser passer des appels au-delà des limites.
- **Plafond géré seulement dans la Console Claude** : protège la carte bancaire mais ne donne ni message clair dans l'app ni suivi via `GET /budget`. Il reste conseillé en filet de sécurité.

## Conséquences

- Les tarifs vivent dans le code du Worker (`pricing.ts`). Changer de modèle demande de les mettre à jour, sinon le Worker refuse l'appel.
- Le prompt `smoke@0` sert seulement à faire passer la chaîne de bout en bout avant T1.4, qui le remplace par `repartie-evaluate@1`.
- Le quota par jour est global : une seule personne utilise l'app en v1.
