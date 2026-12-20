# ADR 0010 : Répétition espacée et statuts des éléments

- **Statut** : accepté
- **Date** : 2026-12-21

## Contexte

T2.1 implémente la répétition espacée avec `ts-fsrs` 6. Les specs ne fixaient ni la version de FSRS ni le seuil précis de chaque statut.

## Décision

- **Planificateur** : FSRS-7, planificateur par défaut de `ts-fsrs` 6, sans fuzz (planification reproductible). Pas d'étapes d'apprentissage intra-session : les sessions sont courtes et quotidiennes.
- **Nouveau** : élément jamais présenté.
- **En apprentissage** : élément présenté, pas encore reconnu, ou reconnu puis raté en révision.
- **Reconnu** : révision réussie un jour civil (heure de Paris) postérieur à la première présentation. Un succès juste après la découverte ne prouve pas la rétention : sans cette règle, FSRS-7 rendrait un élément reconnu dès sa première réponse correcte.
- **Acquis** : deux productions valides à des jours différents (heure de Paris). Ne redescend jamais comme statut ; les cartes restent planifiées.
- **Production valide** :
  - mot ou figure : Exactitude ≥ 2 et Naturel ≥ 2 (rubrique `production-v1`) ;
  - technique : Technique ≥ 2 et Pertinence ≥ 2 dans un drill où la technique est imposée (rubrique `repartie-v1`).

## Conséquences

- Les cartes nouvelles sont introduites par la composition de session (T4.1), au plus une nouvelle notion par session (pedagogy.md).
- À réévaluer après deux semaines d'usage : si les révisions à environ 5 jours après une première réponse correcte produisent trop d'échecs, ajouter une étape d'apprentissage à 1 jour.
