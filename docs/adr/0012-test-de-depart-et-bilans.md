# ADR 0012 : Test de départ et bilans

- **Statut** : accepté
- **Date** : 2026-12-23

## Contexte

F-54 demande un test de départ puis un bilan toutes les 4 semaines, à contenu différent et structure identique. Les specs ne disaient ni d'où vient ce contenu, ni comment corriger le vocabulaire, ni si le test suit les règles des exercices d'entraînement.

## Décision

- **Versions de test** : trois versions fixes et réservées, numérotées 1 à 3. Le test de départ est la version 1, chaque bilan prend la suivante, et la 1 revient après la 3. Leur contenu n'apparaît jamais à l'entraînement. Une version contient :
  - 5 situations (`scenario` avec `form`), les quatre registres représentés ;
  - 2 sujets (`topic` avec `form`) ;
  - 10 phrases à préciser (nouveau type `sentence`) ;
  - 10 extraits à reconnaître (nouveau type `excerpt`), sur les mêmes dix figures dans les trois versions.
- **Déroulement** : drills de 20 s sans technique imposée ; prises de parole de 60 s à l'oral (3 minutes à l'écrit) structurées en PREP ; phrases et extraits sans chronomètre. Le mode de réponse est choisi au début et vaut pour tout le test.
- **Correction** : drills et prises de parole par les évaluateurs existants (`repartie-v1`, `structuration-v1`). Phrases à préciser sur l'appareil, contre la liste des réponses acceptées de l'élément, avec la même tolérance que « définition vers mot ». La consigne demande la forme du dictionnaire (verbe à l'infinitif, nom au singulier, adjectif au masculin singulier). Extraits sur l'appareil, par choix parmi six figures.
- **Feedback** : aucun pendant le test. À la fin, les résultats et le détail de chaque réponse (rubrique, piste, réponses modèles, réponses acceptées). Exception à la règle de conception 3.
- **Planification** : le test ne modifie ni FSRS, ni les statuts, ni les productions valides, ni le raccourcissement de la prise de parole. Exception à la règle de conception 6.
- **Reprise** : chaque réponse est enregistrée aussitôt, un test interrompu reprend à l'item suivant. Les résultats sont calculés quand toutes les évaluations sont arrivées.
- **Proposition** : sur l'accueil tant qu'aucun test de départ n'est fini, puis 28 jours après la fin du dernier test. Jamais bloquant.

## Précisions (T4.3b)

- Un drill ou une prise de parole sans réponse n'est pas évalué et compte 0.
- Les six figures proposées sont tirées des dix figures des tests : avec tout le catalogue, deux réponses pouvaient se défendre.
- Les réponses modèles des drills s'appuient sur les techniques de niveau 1 dans tous les tests.
- Une question quittée avant d'y répondre recommence à la reprise.

## Conséquences

- Environ 80 éléments à rédiger, relire et auditer ; le jeu de test du relecteur est étendu aux phrases et aux extraits avant d'en valider.
- Les délais et débits ne se comparent qu'entre tests passés dans le même mode.
- Après 12 semaines, une version revient : un effet de mémoire est possible.
- La liste des réponses acceptées ne peut pas être complète : une bonne réponse absente est comptée fausse.
- Le test de départ mesure le niveau au jour où il est passé, après les jalons 1 à 3.

## Alternatives écartées

- **Tirer dans le contenu d'entraînement** : mesure en partie la mémoire, et le contenu inédit s'épuise.
- **Faire juger le vocabulaire par Claude** : un prompt et des ancrages de plus, et des notes moins comparables.
