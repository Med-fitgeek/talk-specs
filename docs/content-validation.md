# Validation du contenu

Ce document décrit comment le corpus et les exemples d'ancrage sont validés sans que l'utilisateur relise tout. Décision : [ADR 0009](adr/0009-validation-du-contenu.md).

Principe : **l'agent qui rédige ne valide jamais**. Un agent relecteur distinct, sans accès au raisonnement du rédacteur, juge chaque élément selon la charte ci-dessous. L'utilisateur tranche les cas douteux et audite un échantillon. La fiabilité des agents est mesurée contre les jugements déjà faits par l'utilisateur, pas supposée.

## 1. Charte de contenu

La charte écrit les critères de l'utilisateur. Le relecteur l'applique comme s'il était l'utilisateur.

### Pour qui
- Un développeur francophone, bon niveau d'études, qui parle un français courant et veut gagner en précision et en répartie.
- Contextes **professionnels** : entreprise de logiciel B2B, réunions d'équipe, échanges avec un manager, démos et rendez-vous client, désaccords techniques, négociation de délais.
- Contextes **personnels** : amis, famille, débats informels, taquineries.

### Ce qui rend un élément bon
1. **Exact** : sens, registre et définition conformes aux références (voir section 3). Aucune approximation tolérée sur la théorie.
2. **Utilisable à l'oral** : un exemple doit pouvoir être dit tel quel dans une vraie conversation, pas seulement écrit.
3. **Ancré dans les contextes ci-dessus** : au moins un exemple pro quand le registre le permet. Les exemples littéraires sont acceptés pour les figures de style, en plus d'exemples de conversation.
4. **Naturel** : pas de phrase construite autour du mot, pas de dialogue de manuel.
5. **Juste de ton** : ferme sans agressivité en pro, léger sans méchanceté en informel. Pas d'humour qui rabaisse une personne pour son identité.
6. **Concis** : définitions en une phrase, répliques de repartie en une ou deux phrases.
7. **Fictif** : aucune personne, entreprise, marque ou client réels dans les exemples (sauf citations littéraires classiques, attribuées).
8. **Original** : aucune définition ou exemple copié d'un dictionnaire, d'un manuel ou d'un site. Les références servent à vérifier.

### Registre d'un mot
Le champ `register` reprend la marque des références lexicographiques (TLFi, Wiktionnaire). Un mot sans marque est `courant`, même s'il est plus précis ou plus recherché que le vocabulaire de tous les jours : c'est justement le but du module. `soutenu` ou `familier` exigent une marque dans au moins une référence. Le contexte d'usage (professionnel, informel) se montre par les exemples, pas par le registre.

### Ce qui est refusé d'office
- Une définition contredite par les références.
- Un exemple qui illustre en fait une autre notion (confusion litote et euphémisme, recadrer et esquiver, etc.).
- Un scénario sans enjeu clair ou sans réponse possible en moins de 20 secondes.

## 2. Circuit pour un élément du corpus

```
draft ──▶ relecture agent ──▶ validated (validatedBy: agent)
             │
             └──▶ doute ou refus ──▶ correction par le rédacteur, ou arbitrage utilisateur
                                         └──▶ validated (validatedBy: user)
```

1. **Rédaction** : skill `write-content`, statut `draft`.
2. **Relecture** : skill `review-content`, exécuté par un sous-agent neuf qui ne reçoit que le fichier de l'élément, le schéma, la charte et la roadmap du module. Pour chaque élément, il rend un verdict :
   - `accept` : tous les points de la liste de contrôle sont satisfaits, références consultées à l'appui ;
   - `fix` : défaut corrigeable, avec la correction précise attendue ; l'élément repart au rédacteur puis repasse en relecture (deux allers-retours au plus, ensuite arbitrage utilisateur) ;
   - `escalate` : doute sur le sens, le registre ou le ton que les références ne tranchent pas ; l'utilisateur décide.
3. **Validation** : sur `accept`, le statut passe à `validated` avec `validatedBy: agent` et la date. Le rapport de relecture est versionné.
4. **Audit** : à chaque lot, l'utilisateur relit un échantillon tiré au hasard d'au moins 10 % des éléments validés par l'agent (au moins 3 éléments). Il note chaque élément « juste » ou « erreur ».

## 3. Liste de contrôle du relecteur

| Type | Vérifications |
|---|---|
| Tous | Schéma valide ; critères 1 à 8 de la charte ; cohérence avec le niveau et le registre de la roadmap ; « tu » quand le texte s'adresse à l'apprenant (les répliques d'un personnage gardent la forme que la situation appelle, ADR 0013) |
| `word` | Sens et registre confirmés dans au moins une référence lexicographique (CNRTL / TLFi, Wiktionnaire) ; nuances avec les synonymes exactes ; exemples employant le mot dans le sens défini |
| `figure` | Définition recoupée dans au moins deux sources ; chaque exemple illustre bien cette figure et pas une voisine ; citations littéraires exactes et correctement attribuées |
| `technique` | Principe distinct des autres techniques du catalogue ; exemples qui appliquent vraiment la technique ; « quand l'éviter » réaliste |
| `framework` | Étapes conformes au cadre tel qu'il est généralement enseigné ; exemple qui suit les étapes ; contre-exemple qui les viole clairement |
| `persona` | Objectif caché cohérent avec le style ; répliques d'ouverture dans le registre ; rien d'identifiable |
| `scenario` | Enjeu clair ; techniques suggérées pertinentes ; réponse possible en moins de 20 secondes |
| `topic` | Question ouverte, c'est-à-dire qui appelle un avis argumenté (« Faut-il… » et « A ou B » conviennent), à laquelle on peut répondre en 60 s sans connaissance spécialisée ; contexte professionnel ou personnel de la charte ; ni politique, ni religion, ni santé ; rien d'identifiable |
| `sentence` | Le mot entre crochets est vraiment vague et la phrase dit assez pour le préciser ; chaque réponse acceptée remplace le passage sans changer le sens ni casser la syntaxe (après accord) ; pas d'oubli évident dans la liste |
| `excerpt` | L'extrait illustre la figure déclarée et aucune autre de la liste ; il n'est repris d'aucun exemple de la fiche |
| `introduction` | Module `vocabulaire` ou `figures` et niveau existant ; 60 à 100 mots environ ; dit ce que le niveau couvre et pourquoi cela aide à l'oral ; tout ce qui est affirmé se retrouve dans les éléments validés du niveau ou dans la spec du module (aucune théorie nouvelle, aucun fait inventé) ; les éléments cités appartiennent au niveau, avec leur sens et leur registre exacts |
| Élément de test (`form`) | Pas de quasi-doublon d'un contenu d'entraînement ; difficulté comparable entre les trois versions |

Le relecteur cite dans son rapport les références consultées (URL) pour chaque point de sens. Un verdict `fix` ou `escalate` sur le sens ou une nuance doit s'appuyer sur une référence qui le soutient : une objection que les références ne soutiennent pas n'est pas un défaut. Au second tour, le relecteur reçoit le rapport du premier tour et vérifie les corrections ; il ne soulève un nouveau défaut que s'il cite une référence.

## 4. Circuit pour les exemples d'ancrage

Les ancrages fixent le niveau d'exigence des évaluations. Ils restent la partie la plus sensible.

1. **Double notation à l'aveugle** (skill `grade-anchors`) : deux sous-agents neufs notent chaque ancrage selon la rubrique, sans voir la note de l'autre ni l'évaluation produite par le prompt testé. Ils utilisent le modèle le plus capable disponible, différent ou plus fort que le modèle évaluateur, avec raisonnement étendu.
2. **Consensus** : si les deux notes diffèrent d'au plus 1 point sur chaque critère, la note retenue est la moyenne arrondie vers le bas (la plus exigeante). L'ancrage prend `gradedBy: "agent-consensus"`.
3. **Désaccord** : un écart de 2 points ou plus sur un critère envoie l'ancrage à l'utilisateur, qui note (`gradedBy: "user"`).
4. **Audit** : l'utilisateur relit au moins 20 % des ancrages `agent-consensus` de chaque lot (au moins 2).
5. **Séparation** : un ancrage noté par consensus peut servir au test ; les ancrages de calibration (montrés au prompt) restent de préférence notés par l'utilisateur, car un modèle calibré uniquement par des notes de Claude risque de tester sa propre façon de juger.

## 5. Mesurer la fiabilité des agents

Exception (décision de l'utilisateur du 2026-12-23) : les 6 ancrages de calibration de `structuration-v1` sont notés par consensus d'agents. Il n'existe donc pas de référence utilisateur pour cette rubrique ni de contrôle d'accord ; les notateurs ne sont vérifiés que sur la repartie. Les audits du jalon en sont le seul contrôle humain.

Les agents ne sont crus que s'ils ont prouvé qu'ils jugent comme l'utilisateur.

- **Notateurs d'ancrages** : avant le premier usage, puis à chaque changement de modèle, les deux notateurs notent à l'aveugle les ancrages déjà notés par l'utilisateur (le jeu de référence, aujourd'hui 15 ancrages). Les notateurs ne reçoivent que les entrées collées dans leur consigne et n'ouvrent aucun fichier du dépôt : sinon ils pourraient lire les notes de l'utilisateur et le contrôle ne prouverait rien. Exigence : note retenue à 1 point près de celle de l'utilisateur sur au moins 90 % des critères, et aucun écart de 2 points ou plus sur Ton ou Effet. Sinon, on révise le skill avant de l'utiliser.
- **Relecteur du corpus** : un jeu de test, qui couvre chaque type d'élément avant d'en valider un lot (mots et figures inclus avant T2.3), contient des copies d'éléments validés dans lesquelles on a introduit des erreurs connues (faux sens, mauvaise figure, registre décalé, nom réel, exemple copié, technique confondue). Exigence : au moins 90 % des erreurs détectées (`fix` ou `escalate`), et aucun élément correct refusé à tort sur plus de 10 % des cas.
- **Audit continu** : si l'audit d'un lot trouve plus d'une erreur sur 10 éléments audités, le lot entier repasse en relecture et la liste de contrôle est durcie avant le lot suivant.

## 6. Traçabilité

- Champ `validatedBy: "user" | "agent"` et `validatedAt` sur chaque élément validé. Les 35 éléments existants sont `user`.
- `gradedBy: "user" | "agent-consensus" | "claude-proposal"` et `gradedAt` (date de notation, qui délimite les lots à auditer) sur chaque ancrage. Les 15 ancrages existants sont `user`.
- Rapports de relecture et de notation commités dans `content/reviews/` (corpus) et `packages/prompts/src/<prompt>/grading/` (ancrages).
- Les résultats des audits sont notés dans le rapport du lot.
