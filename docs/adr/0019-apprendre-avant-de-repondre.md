# ADR 0019 : apprendre avant de répondre, et la vie courante d'abord

Date : 2026-12-25. Statut : accepté. Complète [pedagogy.md](../pedagogy.md) et modifie les modules [repartie](../modules/01-repartie.md) et [figures](../modules/04-figures-de-style.md). Maquette du pilote : [maquettes/lecon/figure.html](../maquettes/lecon/figure.html).

## Contexte

Retour d'usage de l'utilisateur :

- les situations sont surtout professionnelles (51 des 81 situations), et les registres informels n'arrivent qu'au niveau 3. Le but est d'avoir de la repartie partout ; le travail en profite ensuite ;
- on demande de répondre à des drills sans avoir reçu de cours ;
- la découverte se réduit à une fiche à lire et deux cartes corrigées sans Claude ;
- les fiches de figures sont trop textuelles, avec peu d'exercices, et donnent peu envie d'apprendre.

## Décision

### Parcours d'une notion

Une figure ou une technique se découvre en cinq étapes :

| Étape | Contenu | Correction | Réseau |
|---|---|---|---|
| 1. Leçon | Trois écrans : l'idée illustrée, des exemples séparés par situation, le piège avec la notion voisine et une question | sur l'appareil | non |
| 2. Reconnaître | Deux questions à toucher au moins | sur l'appareil | non |
| 3. Appliquer | Une phrase sur un thème donné | Claude, `production-v1` | oui |
| 4. Créer | Une phrase sur un sujet choisi par l'apprenant | Claude, `production-v1` | oui |
| 5. Repartie | Une réplique à laquelle répondre avec la notion, sous chrono | Claude, `repartie-v1` | oui |

- La notion compte comme découverte à la fin de l'étape 2. Ses cartes sont dues à partir du lendemain.
- Interrompu, le parcours reprend à l'étape non faite. Hors-ligne, les étapes 1 et 2 se font ; les autres attendent le réseau.
- Seules les productions des étapes 3 et 4 comptent pour le statut « acquis », avec la règle actuelle (deux jours différents).
- La théorie, les exemples, les thèmes et les répliques viennent d'un élément `lesson` du corpus validé. Claude corrige, il n'écrit pas la leçon.

### Drills

Un drill n'impose ou ne suggère une technique que si sa leçon a été faite. Cette règle s'applique quand les leçons de techniques existent (jalon 12) ; d'ici là, les drills restent comme aujourd'hui.

### Session du jour

Les jours avec une nouvelle notion : révisions dues, la notion complète, puis les drills. L'étape de production de la session est retirée ces jours-là, la notion en contient déjà. Les autres jours, la session ne change pas. Les découvertes en plus restent au choix dans le parcours, jusqu'à 3 par jour ([ADR 0018](0018-decouvertes-dans-le-parcours.md)).

### Vie courante d'abord

- Chaque situation porte un cadre de vie : `quotidien` ou `travail`.
- Le tirage vise 70 % de `quotidien` (famille, amis, couple, voisins, commerces et services, soirées, inconnus) et 30 % de `travail`, dès le niveau 1.
- Les niveaux de repartie montent avec la difficulté des techniques et le chrono. Le registre n'est plus débloqué par niveau. Les conditions de passage calculées sur un registre ne changent pas.
- Les 81 situations sont gardées ; environ 60 situations de vie courante sont ajoutées.

### Ludique par l'interaction

Toucher, trier, repérer, retour animé immédiat. Pas de points ni de badges.

### Progression remise à zéro

À la mise en ligne du pilote, l'app repart de zéro : cartes, tentatives, historique, niveaux, test de départ et carnet. Les réglages sont gardés. Avant d'effacer, un écran le dit, propose l'export, et attend une confirmation. Aucune migration des anciennes données.

### Pilote

Trois figures du niveau 1 : métaphore, anaphore, hyperbole. L'utilisateur relit les trois leçons et essaie le parcours sur iPhone avant que les autres soient écrites. Les notions sans leçon gardent la découverte actuelle.

## Conséquences

- Coût estimé : trois corrections par notion, environ 0,012 $ chacune ([recherche](../research/couts-claude-2026-12.md)), soit environ 1 $ par mois à une notion par jour et 3 $ à trois, hors drills. Le plafond de 10 $ ne change pas.
- Environ 40 leçons à rédiger et relire (25 figures, 14 techniques, 1 cadre).
- Ensuite (jalon 12) : un mot découvert demande aussi une phrase corrigée.
- La refonte visuelle (vrai blanc, moins de bronze, effet verre) fait l'objet d'un jalon à part, après le fond.

## Alternatives écartées

- **Points et badges** : écartés par l'utilisateur.
- **Garder la progression** et proposer la leçon avant le prochain drill : l'utilisateur préfère tout recommencer.
- **Écrire toutes les leçons d'abord** : le format n'est pas encore éprouvé.
