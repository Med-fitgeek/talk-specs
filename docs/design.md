# Design « Atelier »

Spec de l'interface, d'après l'[ADR 0015](adr/0015-interface-atelier.md) (structure) et l'[ADR 0016](adr/0016-direction-antique.md) (direction « antique »). La spec fait foi ; la maquette [maquettes/antique](maquettes/antique/) (`ecrans.html`, `direction.html`, `logo.svg`) donne l'intention visuelle. [maquettes/atelier](maquettes/atelier/) reste la référence de la disposition des écrans que la nouvelle maquette ne montre pas. Les contenus sont fictifs.

## 1. Règle générale

La refonte change la présentation, pas les fonctions. **Toute information, action ou état présent dans l'app au jalon 6 est conservé**, même absent de la maquette (par exemple : techniques repérées, alerte de confidentialité, explication de la Rapidité, note d'auto-évaluation à côté de celle de Claude, confirmations de suppression et d'import, mots horodatés du test du micro, « Voir plus » de l'historique, tous les états du rappel). Les textes restent ceux de `fr.ts` sauf besoin du nouvel écran.

La maquette contient des raccourcis (menu « Écrans », bascule de thème, clavier dessiné) qui ne font pas partie de l'app.

## 2. Principes

- Une action principale par écran, en bas, à portée du pouce.
- Pendant un exercice : plein écran, sans onglets, une croix pour quitter. Quitter garde le comportement actuel (reprise de session, joute abandonnée, test repris).
- L'accent montre ce que tu peux faire et ce qui est fait.
- Aucune information portée par la couleur seule : toujours un mot, une icône ou une forme.
- Rien n'interrompt un exercice.

## 3. Jetons

| Jeton | Clair | Sombre | Usage |
|---|---|---|---|
| `bg` | `#ffffff` | `#141311` | fond |
| `card` | `#ffffff` | `#1d1b18` | cartes, champs |
| `ink` | `#1c1a17` | `#f2ede3` | texte |
| `muted` | `#5e574c` | `#aba294` | texte secondaire |
| `line` | `#d9d1c0` | `#38332b` | filets, bords de cartes |
| `line-strong` | `#c9bfa9` | `#4d463b` | bords de pastilles, verrouillé |
| `field-edge` | `#8c8272` | `#7c7466` | bords de champs (3:1 au moins) |
| `soft` | `#f6f2ea` | `#25221d` | zones mises en avant |
| `accent` | `#8a5f14` | `#d9b36c` | action, progression, chrono, fait |
| `on-accent` | `#ffffff` | `#1c1a17` | texte sur accent |
| `late` | `#9e4a2f` | `#e08a6a` | chrono dans les 5 dernières secondes |
| `danger` | `#b42318` | `#ff8f86` | faux, effacement |
| `good` | `#1f7a3d` | `#6fdc96` | juste |

La carte « Session du jour » est une carte ordinaire (bord `line`, bouton `accent`).

- Le thème suit `prefers-color-scheme`. Pas de réglage dans l'app.
- Titres d'écran et de carte, chiffres romains : EB Garamond 600. Répliques : EB Garamond 500 italique. Tout le reste : Nunito. Fichiers `woff2` (latin et latin étendu) servis par l'app et préchargés par le service worker, avec leur licence SIL OFL ; jamais d'appel à un service tiers.
- Tailles en `rem` (NF-05) : titre d'écran 40 (32 pendant un exercice), titre de carte 28, réplique 27, corps 15 à 17 (champs 17 au moins), secondaire 13 à 14.
- Espacements sur une base de 4 px, marge d'écran 24 (18 sous 380 px de large). Rayons : cartes, champs et boutons 8 ; pastilles et cases de la semaine rondes.
- Bouton principal 54 px de haut ; toute cible 44 px au moins. Largeur maximale 430 px, centrée. Marges de sécurité iOS respectées.
- Le manifeste et `theme-color` suivent le fond. L'icône de l'app est [logo.svg](maquettes/antique/logo.svg), avec la marge nécessaire pour la version maskable. C'est la colonne T : un chapiteau ionique dont les volutes forment la barre du T, en métal doré sur fond sombre (`#0e0d0b` pour les marges des icônes), dans les deux thèmes.
- Icônes d'onglets au trait (1,6) : temple (Accueil), chemin (Parcours), trois colonnes de hauteur croissante (Progression), curseurs (Réglages).

### Détails antiques

- Un laurier à côté du nombre de jours d'affilée, et nulle part ailleurs.
- Chiffres romains pour les niveaux et les étapes (session, parcours), avec le nombre en chiffres arabes pour les lecteurs d'écran. Jamais pour les notes, durées, comptes ou chronos.
- La réplique de l'autre : entre guillemets « », italique, filet `accent` à gauche.
- Pas de colonnes, de textures ni d'autre décor.

### Métal ([ADR 0017](adr/0017-metal-et-mouvement.md))

- `metal` clair : `linear-gradient(105deg, #62430a 0%, #8a5f14 24%, #996d1e 44%, #996d1e 52%, #8a5f14 70%, #5e3f08 100%)`, texte blanc. Aucun point sous le texte plus clair que `#996d1e`.
- `metal` sombre : `linear-gradient(105deg, #b88f45 0%, #d9b36c 24%, #f3da9e 46%, #f3da9e 52%, #d9b36c 70%, #b88f45 100%)`, texte `on-accent`.
- Filet de lumière en haut et ombre en bas (intérieurs), ombre portée légère sous le bouton principal.
- Sur : bouton principal, jours cochés, segments des notes, barres de progression et du chrono, trait d'onglet actif, laurier. Texte et icônes en `accent` uni.

### Mouvement

| Moment | Mouvement | Durée |
|---|---|---|
| Arrivée sur un écran à onglets | éléments en cascade (fondu et 14 px), 60 ms d'écart | 450 ms |
| Appui sur un bouton ou une ligne | échelle 0,97 | 120 ms |
| Changement d'onglet | trait qui glisse, icône qui rebondit | 350 à 400 ms |
| Accueil | laurier feuille par feuille, jours cochés un à un, jour en cours qui respire | moins de 1,5 s, puis calme |
| Bouton principal | reflet qui passe | toutes les 6 s |
| Réplique | fondu et filet qui descend ; elle est lisible dès le départ du chrono | 250 ms |
| 5 dernières secondes | barre ou anneau et nombre en `late`, le nombre bat | 1 s par battement |
| Feedback | piste d'abord, puis les segments se remplissent | moins de 1,5 s |
| Clôture de session | grande couronne de laurier, puis titre, semaine et point fort en cascade | moins de 2 s |

- Une animation ne bloque jamais un geste, et ne retarde ni le chrono ni la saisie.
- Elle joue à l'arrivée, pas à chaque mise à jour de l'écran.
- `prefers-reduced-motion` : tout est immédiat.
- Laurier : couronne ouverte en haut, deux rameaux de feuilles pleines, en `metal` ; il remplace le laurier au trait.

## 4. Composants

Bouton (principal, contour, discret, danger) ; barre d'onglets (Accueil, Parcours, Progression, Réglages) ; en-tête d'exercice (croix, avancement par segments, compteur) ; chrono (anneau, ou barre quand le clavier est ouvert et en joute, toujours avec le nombre) ; réplique en citation ; bouton micro de 96 px ; notes en trois segments avec la valeur écrite ; encart de piste ; étape de parcours ; panneau montant ; liste groupée ; section dépliable ; pastilles ; état vide ou erreur (icône, titre, phrase, une action) ; chargement.

## 5. Écrans

### Accueil

- Haut : salutation, nombre de jours d'affilée, semaine en cours en sept cases rondes (lundi à dimanche, heure de Paris). Une case est cochée si le jour compte pour la série ([pedagogy.md](pedagogy.md)) ; le jour en cours non encore compté est entouré de pointillés.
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

### Leçon et parcours d'une notion

Maquette : [maquettes/lecon/figure.html](maquettes/lecon/figure.html) ([ADR 0019](adr/0019-apprendre-avant-de-repondre.md)).

- Plein écran, sans onglets. En haut : retour et cinq segments, un par étape.
- Une idée par écran ; un exemple par bloc, avec sa situation.
- Questions à toucher : la bonne réponse grossit brièvement et s'explique ; une mauvaise tremble et reste rejouable. La couleur n'est pas le seul signal (icône ou texte).
- Étapes 3 et 4 : champ écrit ou dictée (F-10), puis la correction par critère sous la réponse.
- Étape 5 : règles du drill (réplique au lancement du chrono).
- « Réduire les animations » supprime les mouvements sans rien retirer au contenu.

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
