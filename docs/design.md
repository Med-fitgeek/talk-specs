# Design « Atelier »

Spec de l'interface, d'après l'[ADR 0015](adr/0015-interface-atelier.md). La spec fait foi ; la maquette ([maquettes/atelier](maquettes/atelier/) : `index.html`, écrans dans `screens.js`, jetons dans `systeme.html`) donne l'intention visuelle. Ses contenus sont fictifs.

## 1. Règle générale

La refonte change la présentation, pas les fonctions. **Toute information, action ou état présent dans l'app au jalon 6 est conservé**, même absent de la maquette (par exemple : techniques repérées, alerte de confidentialité, explication de la Rapidité, note d'auto-évaluation à côté de celle de Claude, confirmations de suppression et d'import, mots horodatés du test du micro, « Voir plus » de l'historique, tous les états du rappel). Les textes restent ceux de `fr.ts` sauf besoin du nouvel écran.

La maquette contient des raccourcis (menu « Écrans », bascule de thème, clavier dessiné) qui ne font pas partie de l'app.

## 2. Principes

- Une action principale par écran, en bas, à portée du pouce.
- Pendant un exercice : plein écran, sans onglets, une croix pour quitter. Quitter garde le comportement actuel (reprise de session, joute abandonnée, test repris).
- Le violet montre ce que tu peux faire. Sur « Aujourd'hui », ce qui est fait est en noir (en blanc en thème sombre).
- Aucune information portée par la couleur seule : toujours un mot, une icône ou une forme.
- Rien n'interrompt un exercice.

## 3. Jetons

| Jeton | Clair | Sombre | Usage |
|---|---|---|---|
| `bg` | `#fafafa` | `#0b0b0c` | fond |
| `card` | `#ffffff` | `#17171a` | cartes, champs, onglets |
| `ink` | `#111113` | `#f4f4f5` | texte, fait, sélection neutre |
| `muted` | `#5c5c63` | `#a1a1aa` | texte secondaire |
| `line` | `#e4e4e7` | `#2a2a2f` | séparateurs |
| `line-strong` | `#c4c4ca` | `#48484f` | bords de boutons et de pastilles, verrouillé |
| `field-edge` | `#85858c` | `#74747d` | bords de champs (3:1 au moins) |
| `soft` | `#f0f0f2` | `#222227` | zones mises en avant |
| `accent` | `#46258f` | `#b8a4ff` | action, progression, chrono |
| `on-accent` | `#ffffff` | `#160a3d` | texte sur accent |
| `danger` | `#b42318` | `#ff8f86` | faux, effacement |
| `good` | `#1f7a3d` | `#6fdc96` | juste |

La carte « Session du jour » est noire dans les deux thèmes (`#111113` ; en sombre `card` avec un bord `line-strong`), avec un bouton `#b8a4ff` à texte `#160a3d`.

- Le thème suit `prefers-color-scheme`. Pas de réglage dans l'app.
- Police système arrondie (`ui-rounded`), aucun fichier à charger. Tailles en `rem` (NF-05) : titre d'écran 30, réplique 23, corps 16 à 17 (champs 17 au moins), secondaire 14, étiquette 12,5 en capitales, chiffres tabulaires.
- Espacements sur une base de 4 px, marge d'écran 18. Rayons : cartes 22, champs 14, boutons et pastilles arrondis.
- Bouton principal 54 px de haut ; toute cible 44 px au moins. Largeur maximale 430 px, centrée. Marges de sécurité iOS respectées.
- Le manifeste et `theme-color` suivent le fond. L'icône de l'app est « la réplique » : deux bulles qui se répondent, blanche et `#b8a4ff` sur `#111113`, sans marge.

## 4. Composants

Bouton (principal, contour, discret, danger) ; barre d'onglets (Aujourd'hui, Parcours, Progression, Réglages) ; en-tête d'exercice (croix, avancement par segments, compteur) ; chrono (anneau, ou barre quand le clavier est ouvert et en joute, toujours avec le nombre) ; réplique en bulle ; bouton micro de 96 px ; notes en trois segments avec la valeur écrite ; encart de piste ; étape de parcours ; panneau montant ; liste groupée ; section dépliable ; pastilles ; état vide ou erreur (icône, titre, phrase, une action) ; chargement.

## 5. Écrans

### Aujourd'hui

- Haut : salutation, nombre de jours d'affilée, semaine en cours en sept cases (lundi à dimanche, heure de Paris). Une case est cochée si le jour compte pour la série ([pedagogy.md](pedagogy.md)) ; le jour en cours non encore compté est entouré de pointillés.
- Carte « Session du jour » : seulement les étapes que la session aura, avec leur détail (dont les cartes dues) et une durée indicative. États : à commencer, à reprendre (étapes faites cochées), faite (résumé et lien vers le parcours), hors-ligne (révisions seules), rien au programme.
- Test de départ ou bilan proposé : **sous** la carte de session ; au-dessus s'il est en cours ou attend ses résultats.
- Niveau de repartie ouvert : annoncé ici, jamais au milieu d'un exercice.

### Exercices

- Avant le chrono : contexte, registre, technique ou cadre imposé, objectif ; la réplique ou le sujet est masqué ([ADR 0014](adr/0014-chrono-et-parcours.md)). Le mode de réponse se change d'un bouton discret sous « Commencer ».
- Pendant : la technique ou le cadre imposé reste visible.
- À l'écrit, réplique, champ et « Valider » tiennent au-dessus du clavier.
- Transcription à corriger, puis auto-évaluation facultative (boutons de 48 px), puis feedback.
- Feedback, dans l'ordre : piste d'amélioration ; réponse et mesures ; notes par critère ; réponses modèles **visibles** ; justifications dépliables ; découpage selon le cadre et version restructurée (prise de parole) dépliables.
- Joute : échange en bulles, debrief avec la piste en tête et un tour par section dépliable.

### Parcours

- L'onglet ouvre la dernière catégorie consultée (Repartie à la première visite). Les quatre catégories sont en pastilles avec icône et nom ; la rangée défile, pour accueillir un cinquième module.
- Une page de catégorie : étapes acquises sur le total, formats (repartie), chemin d'étapes par niveau, condition des niveaux fermés, « Réviser tout » avec le nombre de cartes dues.
- Toucher une étape ouvre son panneau : état, nom, « S'entraîner » (ou « Découvrir »), puis la fiche en sections dépliables. Le contenu et les règles de [parcours.md](parcours.md) ne changent pas. Une étape verrouillée montre sa condition.
- Un niveau dont toutes les étapes sont acquises est replié sur une ligne.

### Progression

- Courbes : série, niveau de repartie (ouvre sa condition de passage), puis **une mesure à la fois**, choisie par pastilles. Toutes les mesures actuelles restent choisissables, avec leurs repères (pointillés du changement de chrono). Un point touché donne sa valeur ; les valeurs par semaine restent en tableau.
- Historique : groupé par jour, chaque ligne montre la réplique, le sujet ou l'élément, le type et le résultat.

### Réglages

Listes groupées : session (durée, voix de l'adversaire), rappel et micro, mes données. La consigne d'installation est en bas de l'écran.

## 6. Accessibilité et mouvement

- Contrastes WCAG AA dans les deux thèmes ; focus visible ; rôles et noms accessibles conservés.
- Le panneau d'étape est une boîte de dialogue : focus retenu, fermeture par la croix, le fond ou Échap.
- Animations de 200 à 300 ms (réplique, panneau, réussite). Avec « Réduire les animations », aucune.

## 7. Évolutivité

| À venir | Où cela se loge |
|---|---|
| Cadres 2 à 9 | étapes du parcours Structuration ; la bande du cadre accepte 3 à 5 parties |
| Aisance orale | cinquième pastille, mesures dans le sélecteur de Progression |
| Session longue | même carte, plus d'étapes |
| Drills hors-ligne | bandeau hors-ligne, réponses « à évaluer » dans l'historique |
| Voix plus naturelle | une ligne de réglage |
| Synchronisation | un groupe dans Réglages |
| Anglais | aucun texte dans les images, libellés qui passent à la ligne |
