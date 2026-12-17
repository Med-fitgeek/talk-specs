# ADR 0003 : Usage des modèles Claude

- **Statut** : accepté
- **Date** : 2026-12-17

## Contexte

Claude génère des exercices, évalue des réponses et joue des interlocuteurs. Le coût doit rester faible, et l'évaluation doit être assez stable pour suivre des progrès.

## Décision

| Tâche | Modèle | Raison |
|---|---|---|
| Génération de situations, anonymisation | Haiku (dernière version) | Rapide, peu coûteux, tâche guidée par le corpus |
| Évaluation sur rubrique | Sonnet (dernière version) | Jugement plus fin et plus stable |
| Joute (personnage et debrief) | Sonnet (dernière version) | Cohérence du personnage, qualité des répliques |

Règles :

- Les identifiants de modèles sont configurés côté serveur, pas en dur dans le code métier.
- Toute sortie est structurée (JSON validé par Zod). Une sortie invalide est relancée une fois.
- Les prompts sont versionnés et la version est enregistrée avec chaque tentative ([prompts.md](../prompts.md)).
- Claude ne produit jamais la théorie : définitions et techniques viennent du corpus validé, passé dans le prompt.
- Pas de tutorat libre en v1.
- Mise en cache des prompts système et des extraits de corpus (prompt caching) pour réduire le coût.
- Plafond mensuel de dépenses et quota journalier appliqués par le Worker.

## Conséquences

- Coût attendu de quelques euros par mois à l'usage prévu, à vérifier sur le premier mois avec `GET /budget`.
- Changer de modèle demande de relancer les tests d'évaluation sur les exemples d'ancrage avant de déployer.
