# Design « Atelier », direction tradi-moderne

**L'[ADR 0020](adr/0020-tradi-moderne-et-voix-au-centre.md) l'emporte sur les maquettes et sur ce document en cas d'écart** (détails antiques et métal retirés, voix au centre).

Spec de l'interface, d'après l'[ADR 0015](adr/0015-interface-atelier.md) (structure) et l'[ADR 0016](adr/0016-direction-antique.md) (direction « antique »). La spec fait foi ; la maquette [maquettes/antique](maquettes/antique/) (`ecrans.html`, `direction.html`, `logo.svg`) donne l'intention visuelle. [maquettes/atelier](maquettes/atelier/) reste la référence de la disposition des écrans que la nouvelle maquette ne montre pas. Les contenus sont fictifs.

**L'[ADR 0021](adr/0021-verre-et-couleurs-par-categorie.md) fixe les couleurs et les surfaces** : il remplace les valeurs `accent` et le métal ci-dessous.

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

- Thème au choix dans Réglages : Auto (suit `prefers-color-scheme`, par défaut), Clair ou Sombre. Gardé dans le profil, appliqué dès l'ouverture sans flash, `theme-color` compris.
- Grands titres : EB Garamond 600. Répliques : EB Garamond 500 italique. Tout le reste : Nunito. Fichiers `woff2` (latin et latin étendu) servis par l'app et préchargés par le service worker, avec leur licence SIL OFL ; jamais d'appel à un service tiers.
- Tailles en `rem` (NF-05) : titre d'écran 40 (32 pendant un exercice), titre de carte 28, réplique 27, corps 15 à 17 (champs 17 au moins), secondaire 13 à 14.
- Espacements sur une base de 4 px, marge d'écran 24 (18 sous 380 px de large). Rayons : cartes, champs et boutons 8 ; pastilles et cases de la semaine rondes.
- Bouton principal 54 px de haut ; toute cible 44 px au moins. Largeur maximale 430 px, centrée. Marges de sécurité iOS respectées.
- Le manifeste et `theme-color` suivent le fond. L'icône de l'app est [logo.svg](maquettes/antique/logo.svg), avec la marge nécessaire pour la version maskable. C'est la colonne T : un chapiteau ionique dont les volutes forment la barre du T, en métal doré sur fond sombre (`#0e0d0b` pour les marges des icônes), dans les deux thèmes.
- Icônes d'onglets au trait (1,6) : maison (Accueil), chemin (Parcours), trois colonnes de hauteur croissante (Progression), curseurs (Réglages).

### Détails ([ADR 0020](adr/0020-tradi-moderne-et-voix-au-centre.md))

- Bronze uni, sans dégradé ni reflet. Désactivé : gris neutre.
- La réplique de l'autre : entre guillemets « », italique, filet `accent` à gauche.
- Effet verre sur la barre d'onglets et la barre d'action seulement, opaque en repli.
- Étapes et niveaux en chiffres arabes. Pas de laurier, de temple ni d'autre décor.

### Mouvement

| Moment | Mouvement | Durée |
|---|---|---|
| Arrivée sur un écran à onglets | éléments en cascade (fondu et 14 px), 60 ms d'écart | 450 ms |
| Appui sur un bouton ou une ligne | échelle 0,97 | 120 ms |
| Changement d'onglet | trait qui glisse, icône qui rebondit | 350 à 400 ms |
| Accueil | jours cochés un à un, jour en cours qui respire | moins de 1,5 s, puis calme |
| Réplique | fondu et filet qui descend ; elle est lisible dès le départ du chrono | 250 ms |
| 5 dernières secondes | barre ou anneau et nombre en `late`, le nombre bat | 1 s par battement |
| Feedback | piste d'abord, puis les segments se remplissent | moins de 1,5 s |
| Clôture de session | coche qui se dessine, puis titre, semaine et point fort en cascade | moins de 2 s |

- Une animation ne bloque jamais un geste, et ne retarde ni le chrono ni la saisie.
- Elle joue à l'arrivée, pas à chaque mise à jour de l'écran.
- `prefers-reduced-motion` : tout est immédiat.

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

Maquettes : [maquettes/lecon/figure.html](maquettes/lecon/figure.html) ([ADR 0019](adr/0019-apprendre-avant-de-repondre.md)) et [maquettes/lecon/fiche-et-exemples.html](maquettes/lecon/fiche-et-exemples.html) pour la fiche d'une technique et l'écran d'exemples.

- Plein écran, sans onglets. En haut : retour et cinq segments, un par étape.
- La leçon prend la teinte de son module (répartie chaude, figures violette).
- Une idée par écran.
- Écran d'exemples : trois situations différentes, deux de la vie courante puis une au travail quand il y en a une. Technique : la réplique et la réponse en deux bulles séparées, « Toi » au-dessus de la réponse. Figure : une carte par situation ; les autres exemples sont repliés sous « Tous les exemples ».
- Une citation déjà entre guillemets, ou un échange, n'en reçoit pas d'autres.
- Questions à toucher : la bonne réponse grossit brièvement et s'explique ; une mauvaise tremble et reste rejouable. La couleur n'est pas le seul signal (icône ou texte).
- Étapes 3 et 4 : champ écrit ou dictée (F-10), sans chrono, puis la correction par critère sous la réponse. Technique : étape 3 sur une réplique donnée, étape 4 sur une situation choisie dans une liste.
- Étape 5 : règles du drill (réplique au lancement du chrono).
- « Réduire les animations » supprime les mouvements sans rien retirer au contenu.

### Parcours

- L'onglet ouvre la dernière catégorie consultée (Repartie à la première visite). Les quatre catégories sont en pastilles avec icône et nom ; la rangée défile, pour accueillir un cinquième module.
- Une page de catégorie : étapes acquises sur le total, formats (repartie), chemin d'étapes par niveau, condition des niveaux fermés, « Réviser tout » avec le nombre de cartes dues.
- Toucher une étape ouvre son panneau : état, nom, « S'entraîner » (ou « Découvrir »), puis la fiche en sections dépliables. Le contenu et les règles de [parcours.md](parcours.md) ne changent pas. Une étape verrouillée montre sa condition.
- Technique qui a une leçon et n'est pas encore découverte : le panneau montre « Repartie · niveau N », le nom, l'idée de la leçon, l'illustration en deux bulles, « 5 étapes, de la leçon au défi. Tu peux t'arrêter et reprendre. », le bouton « Découvrir » (ou « Continuer la découverte »), puis deux rangées dépliables : « Quand l'utiliser, quand l'éviter » (avec « À retenir ») et « Tous les exemples » (ceux de la leçon puis ceux de la fiche). En cours et acquise, le panneau garde sa forme générale.
- Libellés d'une technique : « En cours », « Défi avec cette technique », « Le défi s'ouvre après une révision réussie. », « Rien à réviser ici pour l'instant. ».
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
