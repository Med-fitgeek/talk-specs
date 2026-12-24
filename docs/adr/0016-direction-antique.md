# ADR 0016 : direction « antique »

Date : 2026-12-24. Statut : accepté (maquettes validées par l'utilisateur). Remplace, dans l'[ADR 0015](0015-interface-atelier.md), la palette, la typographie, les formes, les icônes et le logo. La structure des écrans reste.

## Contexte

L'interface « Atelier » est claire mais évoque une application de productivité, pas la rhétorique. L'utilisateur a apporté une maquette « encre, marbre et bronze » ([maquettes/antique](../maquettes/antique/)).

## Décision

La spec [design.md](../design.md) fait foi.

- Fond blanc pur, texte noir encre, un seul accent bronze (or doux en thème sombre).
- Titres et répliques en EB Garamond, texte en Nunito. Polices embarquées dans l'app (licence SIL OFL), aucun appel à un service tiers, hors-ligne compris.
- Angles de 8 px, filets fins. Les pastilles de catégorie et les cases de la semaine restent rondes.
- La réplique de l'autre est une citation entre guillemets, en italique, avec un filet.
- Détails antiques limités : un laurier à côté de la série, des chiffres romains pour les niveaux et les étapes. Ni colonnes ni textures de décor.
- Le premier onglet s'appelle « Accueil », avec un temple ; « Progression » a trois colonnes.
- Logo : deux bulles en tablettes de pierre, encre et bronze sur blanc.

## Conséquences

- Couche de présentation seulement. Moteur, API, données et textes (hors « Accueil ») inchangés.
- Quelques polices à précharger (poids à mesurer au ticket T8.1).
- Le terme de domaine reste « Repartie », sans accent, même si la maquette écrit « Répartie ».

## Alternatives écartées

- **Terracotta** : trop proche du rouge d'erreur.
- **Cormorant Garamond** : trop fine en petit.
- **Arc de triomphe** pour l'accueil : illisible en petit, lu comme une porte.
- **Fond blanc chaud** : jugé moins moderne.
