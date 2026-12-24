# ADR 0017 : bronze métallique et mouvement

Date : 2026-12-24. Statut : accepté (démo validée par l'utilisateur). Complète l'[ADR 0016](0016-direction-antique.md).

## Contexte

La direction « antique » est jugée fade. L'utilisateur veut plus de modernité, d'animation et un effet de prestige.

## Décision

La spec [design.md](../design.md) fait foi ; la démo [mouvement.html](../maquettes/antique/mouvement.html) donne l'intention.

- Bronze `#8A5F14` en thème clair ; reflet métallique sur ce qui se touche ou se gagne, texte bronze uni.
- Mouvement de niveau « vivant » : il guide et récompense, il ne fait jamais attendre.
- Laurier redessiné en couronne de feuilles.
- Nouveau logo, la colonne T : les bulles de messagerie de l'ADR 0016 sont jugées peu prestigieuses (couronne et T, médaille et guillemets écartés).

## Conséquences

- Couche de présentation seulement, sans dépendance nouvelle (CSS et SVG).
- « Réduire les animations » coupe tout mouvement ; le métal immobile reste.

## Alternatives écartées

- **Sobre** : ne répond pas à la demande.
- **Spectaculaire** (drill en panneau, barre translucide, feuilles en pluie) : éloigne du « marbre ».
- **Reflet plus clair** en thème clair : le texte blanc passerait sous 4,5:1.
