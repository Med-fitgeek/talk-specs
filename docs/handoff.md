# Note de passation

Cette note permet de reprendre le projet dans de nouvelles sessions Claude Code, par exemple sur un autre compte Claude, sans l'historique des conversations. Elle décrit l'état au 2026-12-22, l'organisation du travail et les règles de délégation. Les décisions elles-mêmes sont dans les specs (ADR, backlog, PRD) : cette note n'en est qu'un point d'entrée.

## 1. État du projet au 2026-12-22 (jalon 3 : voir la section 5)

| Élément | État |
|---|---|
| Jalon 0 (fondations) | Terminé |
| Jalon 1 (premier drill de repartie) | Terminé : T1.1 à T1.7, PR #1 à #3 fusionnées |
| Circuit de validation du contenu (ADR 0009) | Terminé : TC.1 à TC.5, PR #4 à #8. Relecteur : 23/23 erreurs détectées, aucun faux refus. Notateurs : 64/64 critères à 1 point de l'utilisateur |
| Jalon 2 | T2.1 (FSRS, ADR 0010), T2.2 (révisions des techniques, champ `order`), T2.2b (page Techniques) fusionnés, PR #9 à #11 |
| T2.3 (150 mots, 25 figures) | En cours : premier lot de 25 mots fusionné (PR #12, `ea3876a`). 21 mots validés (20 par l'agent, « infime » par l'utilisateur) ; 4 en brouillon (instaurer, objecter, crucial, décisif, corrigés, à relire avec le lot suivant). Audit du lot : 5 éléments, 0 erreur |
| T2.3, figures | Fusionné, PR #15 : 22 figures validées ; antiphrase, ironie et synecdoque en `draft`, à arbitrer par l'utilisateur en fin de jalon (`content/reviews/`). Fiche `2026-12-22-audit.md` : 3 figures et 5 ancrages |
| T2.3, lot 2 de mots | Fusionné, PR #16 : 30 nouveaux mots et les 4 brouillons du lot 1 validés, 55 mots validés sur 150. Audit reporté (`content/reviews/2026-12-22-mots-lot-2-audit.md`) |
| T2.3, lot 3 de mots | Fusionné, PR #17 : 29 mots de niveau 2, 84 mots validés sur 150 ; `etayer` en `draft` (registre `courant` ou `soutenu` à arbitrer). Audit reporté (`content/reviews/2026-12-22-mots-lot-3-audit.md`) |
| T2.3, lot 4 de mots | Fusionné, PR #18 : 30 mots de niveaux 2 et 3, 114 mots validés sur 150. Audit reporté (`content/reviews/2026-12-22-mots-lot-4-audit.md`) |
| T2.3, lot 5 de mots | Fusionné, PR #19 : 38 mots, **152 mots validés** (F-42 atteint pour les mots ; 22 figures sur 25, les 3 restantes à arbitrer). Audit reporté (`content/reviews/2026-12-23-mots-lot-5-audit.md`) |
| T2.4a (cartes de révision) | Fusionné, PR #13 (`3f78df6`). Pas encore essayé sur téléphone ni déployé |
| T2.4b (production libre) | Fusionné, PR #14 (`0491fc9`), prompt testé (11 ancrages sur 11 à 1 point près). Audit de 5 ancrages (`content/reviews/2026-12-22-audit.md`) reporté à la fin du jalon. Ancrages de figures après le lot de figures |
| T2.4b, ancrages de figures | Fusionné, PR #20 : `production-evaluate@2` (19 ancrages sur 19 à 1 point près), ligatures ignorées à la saisie. Audit reporté (`content/reviews/2026-12-23-ancrages-figures-audit.md`) |
| T2.5 (hors-ligne) | Fusionné, PR #21 (`77f8ed5`). Mode avion à essayer sur téléphone |
| T2.4c (mot plus précis) | Fusionné, PR #22 (`35aa5da`) : 33 phrases. `pnpm check` au vert sur `main` (296 tests, 4 ignorés) |
| Déploiement | `talk-api` et `talk-web` redéployés le 2026-12-23 depuis `main` (`7eec86e`) à la demande de l'utilisateur ; essai sur téléphone à faire |
| Coût API Anthropic de l'app | Environ 0,40 $ en décembre, plafond mensuel 10 $ |
| Tests | `pnpm check` au vert sur `main` après la PR #15 |

Reste à faire par l'utilisateur :

- Tester sur téléphone, PWA installée, la version déployée : écran de confidentialité, drill oral (arrêt à 20 s, délai et débit plausibles), feedback en moins de 4 s, révisions qui commencent par « Reformuler », page Techniques hors-ligne.
- Remplacer l'adresse e-mail professionnelle par l'adresse personnelle dans la configuration git des deux dépôts.
- Vérifier que la ligne « Économie des crédits API » a bien été ajoutée au `CLAUDE.md` du dépôt `talk`.

## 2. Organisation des sessions

Deux sessions Claude Code travaillent ensemble :

| Session | Dossier | Modèle conseillé | Rôle |
|---|---|---|---|
| Supervision | `~/Documents/talk-specs` | Opus (ou Sonnet si le plan ne donne pas accès à Opus) | Tient les specs, tranche les décisions de conception, relit chaque PR au regard des specs, valide les fusions, relaie à l'utilisateur ce qui le concerne |
| Développement | `~/Documents/talk` | Sonnet | Implémente les tickets du backlog, une branche et une PR par ticket, s'arrête à chaque fin de ticket avec un rapport |

### Relancer la supervision

Ouvrir une session dans `~/Documents/talk-specs` et lui donner :

> Lis `docs/handoff.md`, `CLAUDE.md` et `docs/backlog.md`. Tu reprends le rôle de supervision décrit dans la note de passation. Ne lance une session de développement dans `~/Documents/talk`, avec le brief de la section 2 de la note, que lorsque je demande du travail ; puis relis ses rapports et ses PR.

### Brief de la session de développement

> Tu es la session de développement de Talk, dans `~/Documents/talk`. Lis `CLAUDE.md`, `specs/docs/handoff.md` et `specs/docs/backlog.md`, puis `git log --oneline -20` et `gh pr list`. Reprends là où le projet en est (section 1 de la note). Pour chaque ticket : branche `t<id>-<slug>` depuis `main`, specs et règles de `specs/docs/pedagogy.md` respectées, TDD pour `packages/engine`, `pnpm check` au vert, PR vers `main`, puis rapport et attente de l'accord de la supervision avant fusion (merge commit). Rapport en français : ticket et branche, ce qui est fait (ids F-xx), tests lancés, écarts par rapport aux specs, questions, ce qui demande l'utilisateur, coût API.

## 3. Règles de délégation

L'utilisateur a délégué à la session de supervision les décisions de conception et de relecture, dans le cadre des specs.

La supervision décide seule :

- l'approbation et la fusion des PR après relecture ;
- les règles de détail que les specs ne fixent pas, consignées dans les specs (ADR si la décision est structurelle) ;
- les corrections des specs.

La session de développement peut pousser elle-même dans talk-specs les corrections mécaniques de cohérence (format d'un exemple, coquille, lien), en le signalant. Toute décision passe par la supervision.

Restent à l'utilisateur :

- les tests sur téléphone (audio, notifications, hors-ligne, PWA installée) ;
- la saisie des secrets (clé API, jetons) ;
- toute dépense autre que les appels API de test ;
- l'arbitrage des contenus en `escalate` et les audits (10 % des éléments, 20 % des ancrages par lot) ;
- le déploiement, sauf demande explicite.

Décision de l'utilisateur du 2026-12-22, jusqu'à la fin du jalon 2 (« j'interviens trop ») : la supervision enchaîne les tickets sans demander, une session de développement à la fois, relit, fusionne et tranche les règles de détail. Les audits sont regroupés en une fiche en fin de jalon et ne bloquent pas la fusion ; un contenu en `escalate` reste en `draft` jusque-là. L'utilisateur n'est sollicité que pour un secret, plus de 1 $ d'API sur un ticket, le déploiement et les tests sur téléphone.

Décision de l'utilisateur du 2026-12-23, jusqu'à la fin du jalon 3 (« lance et enchaîne ») : mêmes règles que ci-dessus. S'ajoutent pour l'utilisateur la validation de la fiche PREP, la notation de 6 ancrages de structuration et les audits du jalon.

Accord permanent : les tests qui appellent l'API Anthropic (`pnpm test:prompts`) peuvent tourner sans redemander, tant que la dépense reste sous le plafond mensuel et selon les règles d'économie de [prompts.md](prompts.md). Au-delà de 1 $ sur un ticket, demander.

Décision de l'utilisateur du 2026-12-23, jusqu'à la fin du jalon 4 (« d'accord sur tout ») : la supervision enchaîne les tickets, une session de développement à la fois, relit et fusionne. Restent à l'utilisateur les audits (groupés en fin de jalon), le déploiement, les tests sur téléphone et toute dépense de plus de 1 $ sur un ticket.

## 4. Points de vigilance

- Les relectures de contenu et les notations d'ancrages tournent en sous-agents Claude Code, sur l'abonnement, jamais par l'API. Sur un plan Pro, elles consomment beaucoup : limiter les sous-agents en parallèle.
- Ne jamais exporter `ANTHROPIC_API_KEY` dans le shell : Claude Code facturerait alors l'API au lieu de l'abonnement. La clé de l'app reste dans `apps/api/.dev.vars` et dans les secrets Cloudflare.
- Les sous-agents de relecture et de notation ne doivent lire que leurs entrées : vérifier leurs transcripts après chaque contrôle de fiabilité.

## Économie de l'abonnement Claude

Décision de l'utilisateur du 2026-12-22 : continuer sur le compte actuel en surveillant les coûts. Ces règles complètent celles de l'API dans [prompts.md](prompts.md).

- **Sessions courtes** : une session de développement neuve par ticket (ou petit groupe de tickets liés), fermée ensuite. Une longue conversation est relue à chaque message.
- **Sonnet par défaut**, pour le développement comme pour la supervision. Opus seulement pour une décision de conception difficile.
- **Un sous-agent à la fois**, seulement quand le circuit de validation l'exige.
- **Relecture de contenu : deux tours au plus**, puis arbitrage ou abandon de l'élément.
- **Relecture de PR par la supervision** : le diff utile et le résultat des tests, sans relire tout le dépôt.
- **Rapports courts**, et pas de travail lancé sans demande de l'utilisateur.

## 5. Prochaines étapes

1. Jalon 2 développé. Reste à l'utilisateur : la fiche [audit-jalon-2.md](audit-jalon-2.md) (25 audits ; les 4 arbitrages sont tranchés, PR #23, 25 figures et 153 mots validés, redéployées), le déploiement et l'essai sur téléphone. La délégation élargie du 2026-12-22 prend fin ici ; le jalon 3 démarre à sa demande.
2. Lots suivants de T2.3 (125 mots, dont la relecture des 4 brouillons, puis 25 figures), 25 à 30 éléments par lot, audit utilisateur à chaque lot.
3. T2.4b (production, prompt `production-evaluate@1`, ancrages), T2.4c (« mot plus précis »), puis T2.5 (hors-ligne).
4. Jalon 3 lancé le 2026-12-23 : T3.1, T3.2a, T3.2b, T3.3, une session de développement à la fois (ADR 0011). T3.1 fusionné (PR #24), fiche PREP validée par l'utilisateur ; T3.2a fusionné (PR #25, 20 sujets validés, fiche d'audit de 3 sujets à remplir en fin de jalon) ; T3.2b fusionné (PR #26, `structuration-evaluate@1`, 16 ancrages par consensus, 10 sur 10 après deux précisions du prompt faites sur les ancrages de test, environ 0,30 $) ; T3.3 fusionné (PR #27 ; fiches d'audit scénarios et technique à remplir en fin de jalon). Jalon 3 terminé le 2026-12-23 (`main` `f2128be`, `pnpm check` et e2e au vert), `talk-api` et `talk-web` déployés à la demande de l'utilisateur. Reste à l'utilisateur : [audit-jalon-3.md](audit-jalon-3.md), [audit-jalon-2.md](audit-jalon-2.md). Essai sur téléphone fait par l'utilisateur le 2026-12-23, sans problème signalé. La délégation élargie prend fin ici. Jalons 4 et 5 ensuite, à sa demande.

5. Jalon 4 lancé le 2026-12-23 : T4.1a, T4.1b, T4.2, T4.3a, T4.3b, T4.4, T4.5 (ADR 0012, règles de session dans pedagogy.md). Session longue du week-end reportée après le jalon 5.
6. Audit du jalon 3 fait le 2026-12-23 : 11 juste, 0 erreur. Résultats à reporter dans les rapports de lot du dépôt `talk` avec une prochaine PR. Audit du jalon 2 fait le 2026-12-23 : 25 juste, 0 erreur (fiche `audit-jalon-2.md`) ; à reporter dans les fiches de lot du dépôt `talk` avec la même PR. Essai sur téléphone fait par l'utilisateur (« c'est bon ») : **jalon 2 clos**.
7. Jalon 4 terminé le 2026-12-23 : PR #28 à #34 fusionnées, `talk-api` et `talk-web` déployés le 2026-12-23 depuis `main` (`0b7a3ce`) à la demande de l'utilisateur, non essayé sur téléphone. Restent à l'utilisateur, dans cet ordre : essayer sur téléphone, passer le test de départ, puis seulement remplir la fiche d'audit des versions de test (dépôt `talk`, `content/reviews/2026-12-23-versions-de-test-audit.md`), car la lire avant fausserait le test. Deux phrases de test en `escalate` restent en `draft` ; les versions sont complètes sans elles. La délégation du jalon 4 prend fin ici. Jalon 5 à sa demande.

8. Jalon 5 lancé le 2026-12-23 : T5.0 à T5.6 du [backlog](backlog.md), décisions dans l'[ADR 0013](adr/0013-joute-et-carnet.md). Délégation (« d'accord sur tout ») : règles du jalon 4. La supervision enchaîne, une session de développement à la fois, relit et fusionne. Restent à l'utilisateur les audits groupés en fin de jalon, le déploiement, les tests sur téléphone et toute dépense de plus de 1 $ sur un ticket.

9. T5.0 fusionné le 2026-12-23 (PR #35, non déployé, pas essayé sur téléphone). Points connus, non bloquants : un test e2e hors-ligne (`progress.spec.ts`) a expiré une fois sur 6 passages ; le bouton « Évaluer » peut relancer un appel pendant qu'une évaluation est encore en cours.

10. T5.1 (PR #36) et T5.2a (PR #37) fusionnés le 2026-12-23. Audits en attente pour la fin du jalon, dépôt `talk` : `content/reviews/2026-12-23-personas-audit.md` (3 personnages) et les notes de `joute-test-01` et `joute-test-03` (`packages/prompts/src/joute/grading/2026-12-23.md`).

11. T5.2b et T5.3 fusionnés (PR #38). À essayer sur iPhone : la voix de l'adversaire, puis le micro qui démarre sans toucher après la lecture (sinon la Rapidité reste « non mesurée »). La durée d'une joute de 4 tours (moins de 6 min) n'est pas chronométrée en conditions réelles.

12. T5.4 fusionné (PR #39), avec `joute@2`. Au prochain déploiement : déployer `talk-api` (variable `GENERATE_MODEL`) avant `talk-web`. Carnet non essayé sur téléphone.

13. T5.5a fusionné (PR #40) : 8 techniques et 36 scénarios des niveaux 2 à 4. Fiche d'audit `content/reviews/2026-12-23-repartie-niveaux-2-4-audit.md` (5 éléments) pour la fin du jalon.

14. T5.5b fusionné (PR #41) : déblocage des niveaux de repartie. Chrono de 10 s du niveau 4 non mis (« possible » dans la roadmap). Annonce d'ouverture non vue sur téléphone.

15. Jalon 5 développé le 2026-12-23 : T5.6 fusionné (PR #42), `main` du dépôt `talk` en `747842e`, `talk-api` puis `talk-web` déployés à la demande de l'utilisateur. Restent à l'utilisateur : essai sur iPhone (voix, micro après la lecture, carnet, annonce de niveau, export des contestations), test de départ puis fiche des versions de test, et [audit-jalon-5.md](audit-jalon-5.md). Reste à faire côté développement : reporter les résultats des audits des jalons 2 et 3 dans les fiches de lot du dépôt `talk`. La délégation du jalon 5 prend fin ici.

24. Jalon 7 lancé le 2026-12-23 : interface « Atelier » ([ADR 0015](adr/0015-interface-atelier.md), [design.md](design.md), T7.1 à T7.7 du [backlog](backlog.md)). Délégation (« oui, les quatre ») : la supervision enchaîne avec une session de développement à la fois, relit et fusionne. Restent à l'utilisateur le déploiement (un seul, en fin de jalon), les tests sur iPhone et toute dépense de plus de 1 $ sur un ticket.

25. Jalon 7 développé le 2026-12-23 : T7.1 à T7.7 fusionnés (PR #47 à #53, `main` du dépôt `talk` en `f18a56e`), non déployé. Seul `talk-web` change : `pnpm --filter @talk/web run deploy`. Restent à l'utilisateur le déploiement et l'essai sur iPhone.

    Recette T7.7 (rapportée par la session de développement : 48 écrans et états, build local dans Chrome, clair et sombre à 375 et 430 px, texte à 200 % en clair à 375 px) :

    | Point | Résultat |
    |---|---|
    | Contrastes AA du texte | conforme (éléments désactivés exclus) |
    | Contrastes des champs | corrigé (jeton `field-edge`) ; icônes et anneau de focus non mesurés |
    | Cibles de 44 px, focus et clavier | corrigé |
    | Panneau d'étape, réduction des animations, hors-ligne, débordement | conforme |
    | Texte à 200 % | corrigé ; les noms d'onglets grossissent à peine, les dates des courbes pas du tout |
    | Rien de perdu depuis le jalon 6 | corrigé : consigne d'installation et libellé du mode de réponse au test rétablis |
    | `pnpm check`, e2e | 598 passés (10 tests de prompts ignorés), 26 sur 26 |

    Non couverts par la recette : feedback d'une prise de parole et d'une production, clôture de session, la plupart des questions du test. Déployé le 2026-12-24 (version `c68f2708`, commit `b0a92f1`) ; essai sur iPhone à faire.

26. Nouvelle icône « la réplique » (PR #54) et `talk-web` déployé le 2026-12-23 depuis `main` (`44d70f3`, version `cd711f3a`) à la demande de l'utilisateur. `talk-api` inchangé. Essai sur iPhone à faire.

27. Jalon 8 lancé le 2026-12-24 : direction « antique » ([ADR 0016](adr/0016-direction-antique.md), T8.1 à T8.3 du [backlog](backlog.md)). Le déploiement et les tests sur iPhone restent à l'utilisateur ; la fusion a été faite avec son accord.
28. Recette T8.3 le 2026-12-24 (PR 55 à 57 du dépôt `talk`, fusionnées dans `main`) : `pnpm check` 598 passés (10 tests de prompts ignorés), e2e 28 sur 28, en local. Contrastes du texte, cibles de 44 px, débordement et hors-ligne (polices comprises) conformes ; polices : 280 368 octets. À 200 % de texte, des mots longs se coupent dans le parcours. Italique d'EB Garamond ajoutée avec l'accord de l'utilisateur (latin seul : ł ou ő sont penchés par le navigateur). Non couverts : iPhone réel, VoiceOver, réponse orale, feedback évalué d'une prise de parole et d'une production, la plupart des questions du test. Déployé le 2026-12-24 (version `c68f2708`, commit `b0a92f1`) ; essai sur iPhone à faire.
29. Jalon 9 lancé le 2026-12-24 : métal et mouvement ([ADR 0017](adr/0017-metal-et-mouvement.md), T9.1 et T9.2 du [backlog](backlog.md)). La fusion et le déploiement attendent l'accord de l'utilisateur.
30. 2026-12-24 : 3 découvertes par jour dans le parcours ([ADR 0018](adr/0018-decouvertes-dans-le-parcours.md), T10.1).
31. PR 58 à 61 du dépôt `talk` ouvertes le 2026-12-24 (T9.1, T9.2, logo colonne T, T10.1), non fusionnées. Jalon 9 : `pnpm check` 600 passés, e2e 30 sur 30, « Réduire les animations » testé ; pendant le reflet, le texte blanc sur métal passe brièvement sous 4,5:1 (accepté avec la démo). T10.1 : 605 passés, e2e 28 sur 28 ; les cartes des découvertes s'ajoutent au plafond ; une session reprise peut perdre sa notion non commencée ; « Réviser tout » propose la notion du jour, comptée dans les trois. Non vérifié : fusion de T10.1 avec le jalon 9 après correctif, iPhone réel, anneau du chrono oral dans ses dernières secondes.
32. PR 58 à 61 fusionnées avec l'accord de l'utilisateur et déployées le 2026-12-24 (version `1eb2ef64`, commit `3dd200f`). Sur `main` après fusion : `pnpm check` 607 passés (10 tests de prompts ignorés), e2e 30 sur 30. Essai sur iPhone à faire.
33. **Retour d'usage et nouvelle méthode** (2026-12-25) : [ADR 0019](adr/0019-apprendre-avant-de-repondre.md) accepté (leçon avant réponse, cinq étapes, vie courante 70 %, remise à zéro). Maquette du pilote dans [maquettes/lecon/](maquettes/lecon/). Prochaine étape : jalon 11. La refonte visuelle (jalon 13) vient après le fond.
34. 2026-12-25 : jalon 11 (PR 62 à 64) fusionné et déployé avec l'accord de l'utilisateur, API `bdd3845f`, web `6445431d`, commit `dd442e4`. Sur `main` : `pnpm check` 637 passés (10 tests de prompts ignorés), e2e 34 sur 34. Textes des trois leçons validés par l'utilisateur. Restent : essai sur iPhone (T11.6), notes de référence `test-11`, `test-15`, `prod-test-21`, `prod-test-23`, et le parcours avec la vraie correction.
35. 2026-12-25 : jalon 13 (PR 65 à 68, [ADR 0020](adr/0020-tradi-moderne-et-voix-au-centre.md)) fusionné et déployé avec l'accord de l'utilisateur, web `56d357a6`, commit `4bbaaa7` ; API inchangée. Sur `main` : `pnpm check` 687 passés (10 ignorés), e2e 35 sur 35. Couleur : bronze pour l'instant, la variante lavande dégradé reste dans la maquette. Essai sur iPhone à faire. Jalon 12 à découper.
36. 2026-12-25 : style verre (PR 69, [ADR 0021](adr/0021-verre-et-couleurs-par-categorie.md)) fusionné et déployé avec l'accord de l'utilisateur, web `4accc3d6`, commit `4c5fcbb`. Sur `main` : `pnpm check` 693 passés (10 ignorés), e2e 35 sur 35. Non vérifié : iPhone, Safari, repli sans `backdrop-filter`. Jalon 12 à découper.
37. 2026-12-25 : retours après essai iPhone (PR 70, [ADR 0021](adr/0021-verre-et-couleurs-par-categorie.md)) fusionnés et déployés avec l'accord de l'utilisateur, web `ab87fca9`, commit `b6ec38d`. Acceptés avec la fusion : un niveau verrouillé ne s'ouvre plus ; barre de progression globale et « À découvrir » retirées des rubriques ; « niveaux seulement » aussi en Structuration. `pnpm check` 701 passés (10 ignorés), e2e 35 sur 35. Jalon 12 à découper.

## 6. Archives
16. Essai iPhone fait par l'utilisateur le 2026-12-23 (« pas mal », avec des améliorations) : cadrage dans l'[ADR 0014](adr/0014-chrono-et-parcours.md) et jalon 6 du [backlog](backlog.md). Délégation (« oui aux cinq ») : règles du jalon 5 pour T6.1 à T6.3 ; restent à l'utilisateur le déploiement, le téléphone et la validation de la maquette. T6.1 avant son test de départ.
17. T6.1 fusionné (PR #43, `main` du dépôt `talk` en `47200f1`), `pnpm check` au vert sur `main`. `talk-api` puis `talk-web` déployés le 2026-12-23 depuis `47200f1` à la demande de l'utilisateur ; non essayé sur iPhone (vérifier à l'oral, voix coupée, que le délai de réponse reste mesuré). La courbe marque le changement au 2026-12-23 (`CHRONO_CHANGE_DAY`). Suite : T6.2, spec et maquette du parcours.
18. T6.2 en attente de validation par l'utilisateur : spec [parcours.md](parcours.md) et maquette cliquable privée (https://claude.ai/artifact/QGKuE52LDir4oLzjWEshx3). Aucun développement du parcours avant son accord.
19. Parcours validé par l'utilisateur le 2026-12-23 (T6.2 clos). T6.3 lancé : PR 1 = T6.3a et T6.3b, PR 2 = T6.3c, PR 3 = T6.3d. La supervision relit et fusionne ; déploiement à la demande de l'utilisateur.
20. T6.3a et b fusionnés (PR #44, `main` du dépôt `talk` en `658eea5`, `pnpm check` au vert). Non déployé, non essayé sur iPhone. T6.3c lancé.
21. T6.3c fusionné (PR #45). À signaler à l'utilisateur : sur une technique découverte mais pas encore reconnue, le drill imposé reste fermé (ADR 0010) ; sans carte due, l'étape n'offre rien à faire ce jour-là. T6.3d lancé (introductions des niveaux).
22. T6.3d fusionné (PR #46, `main` du dépôt `talk` en `f83c90f`, `pnpm check` au vert, 374 éléments validés) : **jalon 6 développé**, non déployé. Restent à l'utilisateur : déploiement, essai sur iPhone, audit de 3 introductions (dépôt `talk`, `content/reviews/2026-12-23-introduction-audit.md`). À reporter avec une prochaine PR : les copies des skills `write-content` et `review-content` du dépôt `talk`.
23. Jalon 6 déployé le 2026-12-23 (`talk-api` puis `talk-web`, depuis `f83c90f`) à la demande de l'utilisateur. Essai sur iPhone fait par l'utilisateur (« c'est bon ») : **jalon 6 clos**.

Les conversations d'origine sont exportées hors des dépôts, dans `~/Documents/talk-conversations/` (supervision et développement, 2026-12-21). Elles ne sont pas nécessaires pour reprendre le travail.

## Recette du jalon 4 (2026-12-23)

Recette Playwright sur l'app déployée (`main` `0b7a3ce`), mode écrit, profil jetable, 16 évaluations : aucun défaut bloquant. Le test de départ de l'utilisateur reste à passer, plus tard. Non couverts : voix, téléphone, rappel, export, import, effacement.

Défauts à corriger en tête du jalon 5 :

1. Gênant : la courbe Rapidité ignore les drills sans réponse (`packages/engine/src/progress.ts`), alors que la rubrique les note 0.
2. Gênant : à 375 × 812, « Valider » est hors écran pendant un drill écrit (vu en navigateur, à vérifier sur téléphone, clavier ouvert).
3. Mineur : l'onglet « Libre » ne ramène pas à la liste des formats.
4. Mineur : tutoiement de l'interface et vouvoiement de la fiche PREP et de certaines pistes.
5. Mineur : la prise de parole écrite se valide par « Enregistrer », les drills par « Valider ».
6. Mineur : le premier jour, l'accueil annonce un temps de production qui n'a pas lieu.
7. À trancher : une réponse donnée hors-ligne n'est jamais évaluée (la spec ne demande pas de relance).
