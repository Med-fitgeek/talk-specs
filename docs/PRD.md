# PRD : Talk, MVP

## 1. Contexte

Voir [README.md](../README.md) pour le problème et la vision. Ce document décrit ce que le MVP doit faire et comment on vérifie qu'il le fait.

## 2. Utilisateur

Un seul utilisateur en v1 : un développeur francophone qui veut améliorer son oral en contexte professionnel et personnel. Utilisation surtout sur téléphone, en sessions courtes, parfois dans les transports. Le modèle de données isole néanmoins un profil, pour pouvoir ouvrir l'app à d'autres plus tard.

## 3. Objectifs du MVP

| Objectif | Mesure de succès (après 8 semaines d'usage) |
|---|---|
| Utilisation régulière | Au moins 5 jours sur 7 en moyenne |
| Repartie plus rapide | Délai médian avant première parole en drill en baisse par rapport au test de départ |
| Repartie de meilleure qualité | Score moyen de repartie en hausse au bilan |
| Propos mieux structurés | Score PREP en hausse au bilan |
| Vocabulaire actif en hausse | Nombre d'éléments acquis en production en hausse continue |

## 4. Exigences fonctionnelles

Les identifiants (`F-xx`) sont repris dans [backlog.md](backlog.md).

### Socle

- **F-01 Installation PWA** : l'app s'installe sur l'écran d'accueil (iOS et Android) et sur ordinateur.
- **F-02 Hors-ligne** : l'app s'ouvre hors-ligne. Révisions espacées, consultation du corpus et historique fonctionnent sans réseau. Les exercices qui demandent Claude ou la transcription indiquent clairement qu'ils ont besoin du réseau.
- **F-03 Profil local** : préférences (durée de session, heure de rappel, voix de l'adversaire activée, mode de réponse par défaut).
- **F-04 Export, import, effacement** : export JSON complet, import, et bouton « tout effacer » avec confirmation.
- **F-05 Avertissement de confidentialité** : affiché à la première utilisation et rappelé dans le carnet et les champs libres. Les données saisies partent vers des services externes, ne jamais y mettre de données confidentielles ni de noms réels.
- **F-06 Interface en français** avec textes externalisés dans des fichiers de traduction.

### Réponse orale et écrite

- **F-10 Mode de réponse** : chaque exercice de production accepte une réponse écrite ou orale. Le mode par défaut se règle dans le profil.
- **F-11 Enregistrement** : enregistrement audio dans le navigateur, avec un bouton pour démarrer et arrêter, et un arrêt automatique à la fin du chronomètre (pour une prise de parole PREP, à 150 % du temps visé, ADR 0011).
- **F-12 Transcription** : l'audio est envoyé au backend, transcrit en français avec horodatage par mot, puis supprimé. La transcription est affichée et peut être corrigée avant évaluation.
- **F-13 Mesures orales** : délai avant la première parole et débit calculés à partir de l'horodatage. À l'écrit, le délai est mesuré jusqu'à la première frappe.
- **F-14 Voix de l'adversaire** : en joute, les répliques de Claude peuvent être lues par la synthèse vocale du navigateur. Option désactivable.

### Module Repartie

- **F-20 Drill éclair** : une situation (pique, objection, question piège) avec un registre, une technique éventuellement imposée, et un chronomètre de 10 à 20 secondes. Après la réponse : évaluation sur la rubrique de repartie, deux à trois réponses modèles, une piste d'amélioration. La réplique n'apparaît qu'au lancement du chrono, le reste se lit avant ([ADR 0014](adr/0014-chrono-et-parcours.md)).
- **F-21 Joute** : échange de 3 à 6 tours contre un personnage (client sceptique, collègue condescendant, ami taquin, etc.). Chronomètre par tour. Debrief à la fin, avec évaluation tour par tour et une meilleure version de la réplique la plus faible.
- **F-22 Catalogue de techniques** : fiches des techniques de repartie (définition, quand l'utiliser, exemples). Chaque technique entre en répétition espacée, puis devient imposable dans les drills.
- **F-23 Carnet de l'esprit de l'escalier** : saisie d'une situation réelle (contexte, ce qui a été dit, ce qu'on a répondu, ce qu'on aurait voulu répondre). L'app propose une anonymisation avant enregistrement, puis génère des drills à partir de la situation.
- **F-24 Registres** : chaque situation est étiquetée par registre (pro assertif, pro diplomatique, informel, humour). Les registres sont ouverts dès le niveau 1 (ADR 0019).
- **F-25 Vie courante d'abord** : chaque situation porte un cadre de vie (`quotidien` ou `travail`) ; le tirage vise 70 % de `quotidien` ([ADR 0019](adr/0019-apprendre-avant-de-repondre.md)). Accepté si, sur 100 tirages avec un corpus suffisant, 60 à 80 sont de vie courante.

### Module Structuration

- **F-30 Fiche PREP** : explication du cadre et exemples.
- **F-31 Exercice PREP** : un sujet ou une question, 30 à 60 secondes visées à l'oral (3 minutes à l'écrit), réponse orale ou écrite. Évaluation sur la rubrique de structuration : présence et qualité de chaque partie, clarté, concision.
- **F-32 PREP en repartie** : certains drills demandent explicitement une réponse PREP courte.

### Modules Vocabulaire et Figures de style

- **F-40 Révisions espacées** : cartes de rappel (définition vers mot, mot vers définition, exemple vers figure, figure vers définition). La carte « nuance entre deux mots » est prévue en v2.
- **F-41 Production** : employer un mot ou une figure dans une phrase à soi, évaluée par Claude. Un emploi correct marque l'élément comme acquis.
- **F-42 Lot de départ** : au moins 150 mots et expressions et 25 figures de style validés.
- **F-43 Déblocage** : les niveaux de vocabulaire et de figures s'ouvrent au fil de la présentation des éléments ([module 3](modules/03-vocabulaire.md)).

- **F-44 Parcours d'une notion** : leçon, reconnaître, appliquer, créer, repartie ([ADR 0019](adr/0019-apprendre-avant-de-repondre.md)). Accepté si le parcours reprend après interruption, si les étapes 1 et 2 fonctionnent hors-ligne et si les étapes 3 à 5 sont corrigées par Claude.
- **F-45 Remise à zéro** au passage à la nouvelle méthode : annoncée, export proposé, confirmée par l'utilisateur.

### Session et progression

- **F-50 Session du jour** : composée automatiquement selon [pedagogy.md](pedagogy.md), durée cible configurable (10 ou 15 minutes).
- **F-51 Mode libre** : choisir un module et un format. Présenté comme un parcours par catégorie ([ADR 0014](adr/0014-chrono-et-parcours.md), jalon 6).
- **F-52 Rappel** : notification push quotidienne à l'heure choisie (sur iOS, uniquement avec l'app installée).
- **F-53 Série de jours** affichée sur l'accueil, avec la semaine en cours en sept cases ([ADR 0015](adr/0015-interface-atelier.md)).
- **F-57 Interface** : présentation et ergonomie selon [design.md](design.md), thèmes clair et sombre.
- **F-54 Test de départ** au premier lancement, puis **bilan** proposé toutes les 4 semaines ([ADR 0012](adr/0012-test-de-depart-et-bilans.md)).
- **F-55 Tableau de progression** : courbes des indicateurs de [pedagogy.md](pedagogy.md), comparaison des bilans.
- **F-56 Historique** : liste des tentatives, avec réponse, évaluation et réponses modèles.

### Évaluation

- **F-60 Rubriques** : chaque évaluation affiche le détail par critère, une justification courte et au moins une piste concrète.
- **F-61 Auto-évaluation** : optionnelle, sur la même rubrique, avant de voir l'évaluation de Claude.
- **F-62 Contestation** : on peut marquer une évaluation comme « injuste ». Ces cas alimentent les tests de non-régression des prompts.

## 5. Exigences non fonctionnelles

- **NF-01 Latence** : la première partie du feedback d'un drill s'affiche en moins de 4 secondes après la fin de la réponse (transcription comprise), grâce au streaming.
- **NF-02 Coût** : plafond mensuel de dépenses API configuré côté serveur. Au-delà, les exercices demandant Claude sont suspendus avec un message clair.
- **NF-03 Sécurité** : la clé API n'est jamais exposée au client. Le backend n'accepte que les requêtes de l'app (jeton d'app simple en v1) et applique un quota par jour.
- **NF-04 Rétention côté serveur** : aucun stockage durable de l'audio ni des textes côté backend. Pas de journalisation du contenu des requêtes.
- **NF-05 Accessibilité** : navigation au clavier, contrastes conformes WCAG AA, tailles de texte réglables.
- **NF-06 Mobile d'abord** : utilisable d'une main sur un écran de 375 px de large.
- **NF-07 Robustesse** : toute réponse de Claude est validée par un schéma. Une réponse invalide déclenche une nouvelle tentative, puis un message d'erreur clair.

## 6. Hors périmètre du MVP

Autres cadres de structuration, module Aisance orale, mesure des pauses et tics, voix de synthèse naturelle, synchronisation, comptes multiples, anglais, tutorat libre avec Claude, badges.

## 7. Questions ouvertes

- Comportement de l'enregistrement audio dans la PWA installée sur l'appareil cible : à tester dès le premier jalon.
- Seuils exacts de déblocage des niveaux : à calibrer après deux semaines d'usage.
