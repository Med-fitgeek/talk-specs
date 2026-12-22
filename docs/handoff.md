# Note de passation

Cette note permet de reprendre le projet dans de nouvelles sessions Claude Code, par exemple sur un autre compte Claude, sans l'historique des conversations. Elle décrit l'état au 2026-12-21, l'organisation du travail et les règles de délégation. Les décisions elles-mêmes sont dans les specs (ADR, backlog, PRD) : cette note n'en est qu'un point d'entrée.

## 1. État du projet au 2026-12-21

| Élément | État |
|---|---|
| Jalon 0 (fondations) | Terminé |
| Jalon 1 (premier drill de repartie) | Terminé : T1.1 à T1.7, PR #1 à #3 fusionnées |
| Circuit de validation du contenu (ADR 0009) | Terminé : TC.1 à TC.5, PR #4 à #8. Relecteur : 23/23 erreurs détectées, aucun faux refus. Notateurs : 64/64 critères à 1 point de l'utilisateur |
| Jalon 2 | T2.1 (FSRS, ADR 0010), T2.2 (révisions des techniques, champ `order`), T2.2b (page Techniques) fusionnés, PR #9 à #11 |
| T2.3 (150 mots, 25 figures) | En cours : premier lot de 25 mots dans la PR #12, non fusionnée. 20 mots validés par l'agent après trois tours de relecture ; 5 en brouillon (instaurer, objecter, crucial, décisif à corriger selon le rapport `content/reviews/2026-12-21-lot-1-tour-3.md` ; infime à trancher par l'utilisateur). Audit : majeur, négligeable, disposer justes ; préconiser et déterminant à auditer |
| Déploiement | `talk-api` et `talk-web` déployés le 2026-12-21 depuis `main` (`8a8f70f`) sur le compte Cloudflare personnel |
| Coût API Anthropic de l'app | Environ 0,40 $ en décembre, plafond mensuel 10 $ |
| Tests | 239 tests et 5 e2e au vert sur `main` |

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

Accord permanent : les tests qui appellent l'API Anthropic (`pnpm test:prompts`) peuvent tourner sans redemander, tant que la dépense reste sous le plafond mensuel et selon les règles d'économie de [prompts.md](prompts.md). Au-delà de 1 $ sur un ticket, demander.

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

1. Finir la PR #12 (commit `fe09c68`) : instaurer, objecter, crucial et décisif sont corrigés mais restent en `draft`, à relire avec le lot suivant ; « infime » à trancher par l'utilisateur ; préconiser et déterminant à auditer ; puis fusion. Travail suivant proposé, car peu coûteux : T2.4.
2. Lots suivants de T2.3 (125 mots, puis 25 figures), 25 à 30 éléments par lot, audit utilisateur à chaque lot.
3. T2.4 (production pour vocabulaire et figures, prompt `production-evaluate@1`, ancrages), puis T2.5 (hors-ligne).
4. Jalons 3 à 5 selon le backlog.

## 6. Archives

Les conversations d'origine sont exportées hors des dépôts, dans `~/Documents/talk-conversations/` (supervision et développement, 2026-12-21). Elles ne sont pas nécessaires pour reprendre le travail.
