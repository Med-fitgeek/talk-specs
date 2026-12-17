# Recherche : coûts de l'API Claude

- **Date de la recherche** : 2026-12-17
- **Statut** : à revérifier à chaque changement de modèle, et avant de relever le plafond mensuel.

## Constats

### Tarifs par million de jetons (API Claude directe)

| Modèle | Entrée | Écriture cache 5 min | Lecture cache | Sortie |
|---|---|---|---|---|
| Claude Sonnet 5.5 (`claude-sonnet-5-5`) | 2 $ | 2,50 $ | 0,10 $ | 10 $ |
| Claude Sonnet 5 (`claude-sonnet-5`) | 2 $ | 2,50 $ | 0,20 $ | 10 $ |
| Claude Haiku 5.5 (`claude-haiku-5-5`), prompt de moins de 100 000 jetons | 0,10 $ | 0,125 $ | 0,01 $ | 0,50 $ |

- Haiku 5.5 coûte cinq fois plus cher au-delà de 100 000 jetons de prompt. Les prompts du projet en restent très loin.
- L'API n'a pas d'offre gratuite. Les crédits s'achètent dans la Console Claude, 5 $ minimum.
- Source : https://platform.claude.com/docs/en/about-claude/pricing

### Ordre de grandeur pour Talk
Une évaluation de drill d'environ 3 000 jetons d'entrée (consignes, rubrique, ancrages, réponse) et 600 jetons de sortie coûte environ 0,012 $ avec Sonnet 5.5, ou moins si les consignes sont lues depuis le cache. Avec 100 appels par jour pendant 30 jours, la dépense maximale serait d'environ 36 $. Le plafond de 10 $ par mois coupe donc avant le quota journalier si l'usage est intensif. À l'usage prévu (1 à 2 sessions par jour), la dépense attendue est de l'ordre de 1 à 3 $ par mois. Ces chiffres sont des estimations à confirmer avec `GET /budget` sur le premier mois.

### Repli automatique en cas de refus
Le Worker demande un repli sur `claude-sonnet-5` si Sonnet 5.5 refuse de répondre. Les deux modèles ont les mêmes prix d'entrée et de sortie. L'usage renvoyé par l'API détaille chaque modèle qui a tourné (`usage.iterations`), et le Worker facture chaque partie au prix de son modèle.

## Points non vérifiés

- Les règles exactes de facturation d'une réponse refusée en cours de route puis reprise par le modèle de repli. La page des tarifs n'en parle pas.

## Conclusion

Voir [adr/0007-quotas-et-plafond.md](../adr/0007-quotas-et-plafond.md).
