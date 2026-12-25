# ADR 0021 : verre transparent et couleurs par catégorie

Date : 2026-12-25. Statut : accepté. Remplace le bronze et la règle « effet verre sur les barres seulement » de l'[ADR 0020](0020-tradi-moderne-et-voix-au-centre.md) ; le reste de cet ADR demeure.

## Contexte

Après la mise en ligne, l'utilisateur n'a retenu ni le bronze ni les variantes lavande. Il a validé la variante « verre » de la [maquette](../maquettes/moderne/maquette.html), qui fait foi pour l'intention visuelle.

## Décision

- Fond blanc (sombre : presque noir), encre noire, accent égal à l'encre : boutons principaux, sélection et jours cochés.
- Des halos de couleur diffus, fixes derrière le contenu, avec un mouvement lent. Palette par catégorie : répartie chaude (corail, ambre, rose), structuration bleue (bleu, turquoise), figures et leçons violettes. Accueil et autres écrans : mélange. Le vocabulaire prend la palette verte (vert, turquoise), absente de la maquette.
- Cartes, lignes, pastilles et barres en verre : fond translucide, flou, liseré clair.
- La couleur ne porte jamais seule une information. Les couleurs d'état (juste, faux, chrono final) restent distinctes des halos.

## Garde-fous

- Contrastes AA mesurés sur la zone de halo la plus défavorable, dans les deux thèmes.
- Sans `backdrop-filter`, ou avec « réduire la transparence » : surfaces opaques et halos retirés. « Réduire les animations » : halos immobiles.
- Le défilement doit rester fluide sur iPhone : si nécessaire, le flou est réservé aux barres et aux cartes principales, les lignes de liste restant translucides sans flou.

## Conséquences

La touche traditionnelle repose sur la police des titres, les citations et l'encre noire. Les icônes d'installation et le logo ne changent pas.

## Retour après essai sur iPhone (2026-12-25)

- Les quatre rubriques du Parcours sont sur deux lignes. En clair, chaque bouton a le fond de sa couleur ; la rubrique choisie est plus soutenue, avec un contour de la même couleur en plus foncé (pas de noir).
- La page d'une rubrique montre seulement les niveaux (« Niveau 1 », « Niveau 2 »…) ; les éléments apparaissent en ouvrant un niveau.
- En clair, les cartes sont plus opaques, avec un bord visible. Le mode sombre ne change pas.
- L'accueil n'affiche plus la date.
