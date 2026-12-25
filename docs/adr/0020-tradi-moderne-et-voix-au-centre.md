# ADR 0020 : « tradi-moderne » et la voix au centre

Date : 2026-12-25. Statut : accepté (maquette validée par l'utilisateur le 2026-12-25 : [maquette](../maquettes/moderne/maquette.html), qui fait foi pour l'intention visuelle). Remplace la direction visuelle de l'[ADR 0016](0016-direction-antique.md) et le métal de l'[ADR 0017](0017-metal-et-mouvement.md) ; les mouvements de ce dernier restent. Complète [design.md](../design.md).

## Contexte

La cible est le jeune actif qui veut mieux parler. Aujourd'hui le seul utilisateur en est un ; l'app doit pouvoir être vendue plus tard. Analyse des écrans : le style évoque une institution, les pages d'étape sont des murs de texte, les leçons sont plates et l'élocution passe surtout par l'écrit.

## Décision

### Style

- Fond blanc, encre noire. Le bronze `#8A5F14` (sombre : `#d9b36c`) en touche unie : plus de dégradé métal ni de reflet.
- EB Garamond pour les grands titres et les citations seulement ; Nunito ailleurs.
- Temple, laurier et chiffres romains retirés. L'icône d'accueil devient une maison, la série une flamme, les étapes sont en chiffres arabes. Le logo « colonne T » reste.
- Effet verre (flou et transparence) sur les barres flottantes seulement : onglets et barre d'action. Sans `backdrop-filter`, ou avec « réduire la transparence », la barre est opaque. Le texte y garde un contraste AA.
- Un bouton désactivé est gris neutre, lisible.
- Réglages permet de choisir le thème : Auto (par défaut), Clair ou Sombre.

### La voix au centre

- Le mode de réponse par défaut est l'oral. L'écrit reste à un geste.
- Un grand bouton micro, le temps et le niveau sonore pendant l'enregistrement ; le débit (mots par minute) après.
- **Réécoute** : après une réponse orale, l'apprenant peut se réécouter. L'enregistrement reste en mémoire sur l'appareil tant que l'écran de retour est ouvert, puis il est détruit. Il n'est ni enregistré ni exporté. Le traitement côté serveur ne change pas ([ADR 0004](0004-voix.md)).

### Écrans

- **Accueil** : une seule action principale, la séance du jour avec sa durée. La série et la semaine passent en une ligne ; le détail de la séance est replié ; le test de départ reste proposé dessous, discret.
- **Page d'une étape** : un titre qui nomme le contenu (« Images et insistance », pas « 9 figures »), la liste des notions d'abord, avec la leçon à un geste, puis une introduction de deux phrases au plus.
- **Leçon** : une carte différente par situation (icône et couleur, jamais la couleur seule) et une courte animation de l'idée.
- **Auto-évaluation** : repliée derrière un bouton « Me noter d'abord » ; chaque note de 0 à 3 a un libellé.
- **Mots affichés** : « Défi » au lieu de « drill », « Ton retour » au lieu de « Feedback ». Le code et [CONTEXT.md](../../CONTEXT.md) gardent leurs termes.

- **Parcours** : les quatre catégories en pastilles ; chaque page a un titre parlant (« Avoir la réplique », « Parler clair », « Images et insistance »). Répartie montre ses formats (défi éclair, joute, carnet) puis ses techniques ; Structuration met la prise de parole PREP en avant.
- **Accueil, sous la séance** : « Reprendre » propose des raccourcis vers des exercices existants.
- **Exemples de leçon** : une teinte et une icône par situation (famille, amis, voisins, travail).

Les écrans non maquettés (progression, réglages, joute, carnet, test) suivent le même style, sans retrait de fonction.

### Commercialisation plus tard

Rien n'est construit maintenant (ni comptes, ni paiement, ni synchronisation). On évite seulement de fermer la porte : textes dans les fichiers de traduction, couleurs et polices en jetons, aucun contenu ni réglage propre à une personne dans le code, données rattachées à un profil. Avant une vente, l'authentification, les quotas par personne, la protection des données et les conditions d'utilisation seront à traiter et à faire relire.

## Conséquences

- Aucun changement du serveur ni du schéma du corpus. Les introductions de niveaux sont réécrites (vie courante, deux phrases) et relues selon le circuit habituel.
- Ce jalon (13) passe avant le jalon 12.
- Les icônes d'installation et le manifeste ne changent pas.

## Alternatives écartées

- **Liquid glass partout** : illisible sur du texte, et imité seulement sur le web.
- **Garder l'audio dans l'historique** : stockage de la voix sans besoin établi.
