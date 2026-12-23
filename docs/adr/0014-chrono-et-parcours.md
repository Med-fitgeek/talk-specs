# ADR 0014 : lancement du chrono et parcours par catégorie

Date : 2026-12-23. Statut : accepté (retours de l'utilisateur après essai sur iPhone).

## Contexte

- En drill, la situation n'apparaît qu'à « Commencer » : on la lit chrono en marche.
- Le contenu est réparti entre la session du jour, le mode libre et la page Techniques : on ne voit ni le chemin ni où l'on en est.

L'objectif est de réorganiser l'existant pour le rendre plus intuitif et ludique, sans le refaire.

## Décision : chrono

- **Drill** (session, mode libre, test de départ et bilans, carnet) : avant le chrono, le contexte, le registre et la technique ou le cadre imposé sont lisibles sans limite. « Commencer » révèle la réplique adverse et lance le chrono.
- **Prise de parole PREP** : l'objectif est lisible avant ; « Commencer » révèle le sujet et lance le chrono.
- **Joute** : pas de bouton à chaque tour. Le chrono part après la lecture à voix haute ; voix coupée, après un délai de lecture d'une seconde pour 15 caractères de réplique, entre 3 et 10 s.
- La Rapidité se mesure à partir de l'apparition de la réplique (ou du sujet). En joute, à partir du départ du chrono.
- L'historique de Rapidité est gardé, et la courbe marque la date du changement : les mesures antérieures incluent la lecture.

## Décision : parcours

- L'onglet « Libre » devient « Parcours » et absorbe la page Techniques. La joute et le carnet restent accessibles depuis la page repartie.
- Une page par catégorie (repartie, structuration, vocabulaire, figures), avec un chemin d'étapes tiré des niveaux existants : une étape par technique en repartie, par cadre en structuration, par niveau en vocabulaire et en figures.
- Une étape contient la description ou le mini-cours, les exemples et « S'entraîner » limité à l'étape. Les fiches validées sont réutilisées ; les introductions manquantes (niveaux de vocabulaire et de figures) sont rédigées et relues selon l'[ADR 0009](0009-validation-du-contenu.md).
- Les étapes verrouillées sont visibles et grisées, avec leur condition. Les règles de déblocage ne changent pas.
- Dans un niveau ouvert, le mini-cours se lit à tout moment. « S'entraîner » s'active une fois la notion découverte par sa carte ; la règle d'une nouvelle notion par jour reste.
- Une étape de vocabulaire ou de figures montre ses éléments « vus » et « acquis » ; elle est acquise quand tous le sont, sans effet sur le déblocage.
- Côté ludique : état de chaque étape (verrouillée, en cours, acquise) et barre de progression par catégorie. Ni points ni badges.

## Conséquences

- Le chrono est livré seul, avant le test de départ de l'utilisateur, pour que la référence reste comparable.
- Le parcours passe par une spec et une maquette cliquable validées par l'utilisateur avant tout développement.
