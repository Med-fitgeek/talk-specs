# ADR 0013 : Joute et carnet

- **Statut** : accepté
- **Date** : 2026-12-23

## Contexte

Le jalon 5 ajoute la joute (F-21), le carnet (F-23), le déblocage de la repartie (F-24) et la contestation (F-62). Les specs ne disaient ni quand la joute s'ouvre, ni son chronomètre, ni comment traiter le texte brut du carnet, et le corpus des niveaux 2 à 4 manquait.

## Décision

### Joute

- Ouverte dès le niveau 1 en mode libre ; dans la session du jour à partir du niveau 2.
- Un personnage est proposé quand son registre est débloqué. Au niveau 1 : les personnages pro assertif.
- 4 tours (6 au niveau 5), sans technique imposée. Chrono par tour : celui du drill au même niveau.
- Un tour sans réponse compte 0 et la joute continue.
- Debrief en fin de joute seulement : chaque tour sur `repartie-v1` (Rapidité calculée par l'app), une meilleure version de la réplique la plus faible, une piste.
- Une tentative par tour, reliée aux autres tours de la même joute. Une joute quittée avant la fin n'est pas reprise et ne compte pas dans les « 3 joutes terminées ».
- Voix de l'adversaire activée par défaut, désactivable dans le profil.
- Hors-ligne : indisponible.
- À partir du niveau 2, l'étape de repartie de la session alterne entre drills et joute.

### Carnet

- Le texte saisi part vers l'API pour proposer une anonymisation, avec l'avertissement de confidentialité affiché sur l'écran. Seule la version validée par l'apprenant est enregistrée.
- 3 variantes par entrée, jouables en drill, prioritaires la première semaine.

### Contestation

- Une évaluation peut être marquée « injuste ». L'export produit un JSON de la tentative (situation, réponse, mesures, évaluation, versions).
- Avant de devenir un ancrage, tout texte libre ou issu du carnet est réécrit avec des personnes et des entreprises fictives.

## Autres décisions prises avec le jalon 5

- Une réponse restée sans évaluation (hors-ligne) se relance par un bouton « Évaluer » dans l'historique. Pas de file automatique. Les réponses d'un test gardent leur propre reprise.
- L'interface et le corpus tutoient l'apprenant.
- Le corpus de repartie des niveaux 2 à 4 (techniques et scénarios par registre) est rédigé avant le déblocage (T5.5a).

## Alternatives écartées

- **Joute réservée au niveau 2** : le format resterait fermé des semaines.
- **Anonymisation sur l'appareil** : peu fiable sur du texte libre.
- **File d'évaluation automatique** : plus de cas à gérer qu'un bouton, pour un usage rare.

## Précisions (T5.2b)

- Chaque tour garde sa propre évaluation : critères, techniques détectées, piste du debrief, et la meilleure version sur le tour concerné. Un debrief qui échoue se redemande à l'écran ou depuis l'historique.
- Dans la session du jour, la joute compte pour une unité, quelle que soit la durée. L'alternance commence par la joute ; une joute quittée est reproposée.
- Les tours d'une joute débriefée entrent dans les courbes de repartie. Un tour muet y compte 0 sur tous les critères. Un tour répondu compte pour la série même si la joute est quittée.
- Pas d'auto-évaluation en joute, et aucune carte de technique n'est créditée.
- Le chrono d'un tour attend la fin de la lecture de la réplique. Après une transcription ratée, le tour recommence à l'écrit avec un nouveau chrono.

## Précisions (T5.4)

- Les quatre registres sont proposés à la saisie, même non débloqués, et les variantes entrent dans les drills quel que soit le niveau.
- « Prioritaire la première semaine » : une variante a 5 fois plus de chances d'être tirée pendant 7 jours, puis le même poids qu'un autre scénario.
- Les drills du carnet n'imposent aucune technique ; leur chrono suit le niveau.
- Une entrée ne se modifie pas. La supprimer conserve dans l'historique les réponses déjà données, avec leur texte anonymisé.
- `POST /generate` reçoit la situation validée et son registre. Ses réponses ne sont pas mises en cache, le texte étant personnel.
