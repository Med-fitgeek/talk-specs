# Glossaire du domaine

Termes du produit, à employer tels quels dans les docs, le code et les prompts. Le nom de code (anglais) est entre parenthèses.

## Apprentissage

- **Module** (`module`) : grand domaine d'apprentissage. Cinq modules : repartie, structuration, vocabulaire, figures, aisance.
- **Niveau** (`level`) : étape de la roadmap d'un module. Se débloque selon une condition de passage.
- **Élément** (`ContentItem`) : unité du corpus : technique, cadre, mot, figure, personnage, scénario.
- **Corpus** (`content`) : ensemble des éléments validés, embarqué dans l'app.
- **Carte** (`card`) : forme de révision espacée d'un élément (par exemple définition vers mot). Un élément peut avoir plusieurs cartes.
- **Révision espacée** (`review`) : présentation d'une carte planifiée par FSRS.
- **Production** : réponse libre de l'apprenant qui emploie un élément. Seule une production valide fait passer un élément à « acquis ».
- **Statut d'un élément** (`status`) : nouveau, en apprentissage, reconnu, acquis.

## Exercices

- **Type d'exercice** (`ExerciseType`) : format défini par un objectif, une consigne, une contrainte et une rubrique. Exemples : drill éclair, joute, prise de parole PREP.
- **Drill éclair** (`flash-drill`) : situation unique, réponse chronométrée de 10 à 20 s.
- **Joute** (`joute`) : échange de 3 à 6 tours contre un personnage, suivi d'un debrief.
- **Personnage** (`persona`) : interlocuteur joué par Claude en joute.
- **Situation** (`situation`) : ce que dit l'interlocuteur, avec son contexte et son registre.
- **Registre** (`register`) : pro assertif, pro diplomatique, informel, humour.
- **Technique** (`technique`) : manœuvre de repartie (recadrer, concéder puis contrer, etc.).
- **Leçon** (`lesson`) : contenu validé qui enseigne une figure, une technique ou un cadre avant tout exercice.
- **Parcours d'une notion** (`notionPath`) : les cinq étapes d'une découverte (leçon, reconnaître, appliquer, créer, repartie). À distinguer du Parcours, l'onglet.
- **Cadre de vie** (`setting`) : `quotidien` ou `travail`, porté par chaque situation.
- **Cadre** (`framework`) : structure de prise de parole (PREP, STAR, etc.).
- **Sujet** (`topic`) : question sur laquelle l'apprenant fait une prise de parole.
- **Carnet** (`escalier`) : carnet de l'esprit de l'escalier, situations réelles anonymisées transformées en drills.

## Évaluation et mesure

- **Tentative** (`Attempt`) : une réponse à un exercice, avec ses mesures et son évaluation.
- **Rubrique** (`rubric`) : grille de critères notés de 0 à 3, versionnée.
- **Évaluation** (`evaluation`) : sortie de Claude selon une rubrique.
- **Auto-évaluation** (`selfEvaluation`) : notes que l'apprenant se donne sur la même rubrique.
- **Réponse modèle** (`modelAnswer`) : meilleure réponse proposée après l'évaluation.
- **Ancrage** (`anchor`) : réponse de référence déjà notée, utilisée pour calibrer et tester un prompt.
- **Délai** (`latencyMs`) : temps entre la fin de la consigne et la première parole ou la première frappe.
- **Débit** (`wordsPerMinute`) : mots par minute pendant la prise de parole.
- **Test de départ** (`baseline`) et **bilan** (`monthly`) : évaluations standardisées qui mesurent les progrès.
- **Version de test** (`form`) : lot réservé de contenu pour un test de départ ou un bilan, jamais vu à l'entraînement.
- **Journal des révisions** (`ReviewLog`) : trace de chaque réponse à une carte.

## Sessions

- **Session du jour** (`daily`) : composée automatiquement, 10 à 15 minutes.
- **Session longue** (`weekend`) : environ 30 minutes, joutes et cadres exigeants.
- **Mode libre** (`free`) : exercice choisi à la carte, depuis l'onglet « Parcours ».
- **Parcours** (`learningPath`) : chemin des étapes d'une catégorie ([docs/parcours.md](docs/parcours.md)).
- **Étape** (`step`) : technique, cadre ou niveau d'un parcours ; verrouillée, à découvrir, en cours ou acquise. À distinguer de l'étape d'une session du jour.
- **Série** (`streak`) : nombre de jours consécutifs avec au moins une session.
