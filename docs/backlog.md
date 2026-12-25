# Backlog du MVP

Découpage en jalons. Chaque jalon se termine sur une version utilisable au quotidien. Les identifiants `F-xx` renvoient au [PRD](PRD.md). Chaque ticket commence par une passe du skill `grilling` si sa conception n'est pas évidente.

## Jalon 0 : Fondations et levée des risques

Objectif : prouver sur l'appareil cible que les points risqués fonctionnent.

| Ticket | Contenu | Fait quand |
|---|---|---|
| T0.1 | Monorepo pnpm, TypeScript strict, Vitest, lint, hook de pré-commit (schémas et tests) | `pnpm test` passe sur un dépôt vide de logique |
| T0.2 | Copie des skills, `CLAUDE.md` et `CONTEXT.md` adaptés au dépôt de code | Les skills sont listés dans Claude Code |
| T0.3 | PWA minimale installable (F-01) | Installée sur l'appareil cible |
| T0.4 | Enregistrement audio dans la PWA installée, envoi au Worker, transcription Whisper (F-11, F-12) | Une phrase dite sur l'appareil revient transcrite avec horodatage |
| T0.5 | Worker Hono : jeton d'app, quota journalier, plafond mensuel, route `/evaluate` en streaming (NF-02, NF-03) | Un appel au-delà du quota est refusé proprement |
| T0.6 | Notification push sur la PWA installée (F-52) | Une notification de test arrive à l'heure prévue |

## Jalon 1 : Premier drill de repartie

Objectif : faire chaque jour des drills éclairs réels.

| Ticket | Contenu | Fait quand |
|---|---|---|
| T1.1 | Schémas Zod du corpus et validation au build (ADR 0005) | Un élément invalide casse le build |
| T1.2 | Corpus : 5 techniques du niveau 1, 30 scénarios pro assertif, validés | Éléments en `validated` |
| T1.3 | Stockage Dexie : Profile, Attempt (F-03) | Les tentatives survivent à un redémarrage |
| T1.4 | Prompt `repartie-evaluate` (livré en @2), rubrique `repartie-v1`, au moins 15 ancrages notés par l'utilisateur | Tests d'ancrage au vert |
| T1.5 | Écran drill éclair : situation, chrono, réponse texte ou voix, mesures (F-10, F-13, F-20) | Un drill complet en moins de 1 min |
| T1.6 | Écran de feedback : rubrique détaillée, réponses modèles, auto-évaluation optionnelle (F-60, F-61) | Affichage en streaming en moins de 4 s (NF-01) |
| T1.7 | Avertissement de confidentialité (F-05) | Affiché au premier lancement et dans les champs libres |

## Circuit de validation du contenu (ADR 0009)

À faire avant les gros lots de contenu de T2.3, juste après le jalon 1.

| Ticket | Contenu | Fait quand |
|---|---|---|
| TC.1 | Champs `validatedBy` et `validatedAt` dans le schéma du corpus (requis si `validated`, les 35 éléments existants passent à `user`) ; valeur `agent-consensus` pour `gradedBy` ; la validation au build rapporte les comptes par `validatedBy` | `pnpm check` au vert, 35 éléments `user` |
| TC.2 | Copier les skills `review-content` et `grade-anchors`, mettre à jour `write-content` et `edit-prompt` depuis `specs/skills/` | Skills listés dans Claude Code |
| TC.3 | Jeu de test du relecteur : copies d'éléments validés avec erreurs introduites (au moins 12 cas, 6 types d'erreur) et quelques éléments corrects ; le relecteur tourne en sous-agent Claude Code (pas d'appel API), un script calcule détection et faux refus à partir de ses rapports | Détection ≥ 90 %, faux refus ≤ 10 % ([content-validation.md](content-validation.md), section 5) |
| TC.4 | Contrôle d'accord des notateurs sur les 15 ancrages de l'utilisateur, en sous-agents Claude Code (pas d'appel API) | Accord ≥ 90 % à 1 point près, aucun écart de 2 points sur Ton ou Effet |
| TC.5 | Commande `pnpm content:audit` : tire l'échantillon d'audit d'un lot (10 % des éléments `agent`, 20 % des ancrages `agent-consensus`) et produit une fiche d'audit à remplir | Fiche générée pour un lot de test |

## Jalon 2 : Moteur pédagogique et révisions

| Ticket | Contenu | Fait quand |
|---|---|---|
| T2.1 | `engine` : FSRS, statuts d'éléments, règle d'acquisition (TDD) | Couverture complète des règles de [pedagogy.md](pedagogy.md) |
| T2.2 | Cartes de révision des techniques (F-22) | Révisions dues présentées chaque jour |
| T2.2b | Page Techniques : catalogue consultable par niveau, fiche complète, statut de chaque technique (F-22) | Toutes les techniques débloquées consultables hors-ligne |
| T2.3 | Corpus : 150 mots et 25 figures validés (F-42). Prérequis : jeu de test du relecteur étendu aux mots et aux figures (dont « mauvaise figure »), contrôle repassé | Éléments en `validated` |
| T2.4a | Cartes de révision du vocabulaire et des figures (F-40), sans appel API ; cartes de figures testées avec des données factices tant qu'aucune figure n'est validée | Les cartes de mots dues sont présentées chaque jour |
| T2.4b | Production libre, prompt `production-evaluate@2`, ancrages sur les mots (F-41) ; ancrages de figures après le lot de figures | Un élément passe à « acquis » après deux productions valides |
| T2.4c | Carte « mot plus précis » (F-40) : champ `vagueSentence` sur une trentaine de mots de niveau 1, corrigée sur l'appareil | Une carte avec un mot vague est corrigée hors-ligne |
| T2.5 | Hors-ligne : révisions fermées et consultation sans réseau (F-02) | Mode avion : une session de révision complète |

## Jalon 3 : Structuration PREP

| Ticket | Contenu | Fait quand |
|---|---|---|
| T3.1 | Fiche et carte PREP, cadre comme nouvelle notion (F-30, ADR 0011) | Fiche consultable hors-ligne, carte corrigée sur l'appareil |
| T3.2a | Type `topic`, 20 sujets validés (jeu de test du relecteur étendu), écran de prise de parole écrit ou oral, chrono (F-31) | Une prise de parole est enregistrée |
| T3.2b | Prompt `structuration-evaluate@1`, ancrages (6 de l'utilisateur, environ 10 par consensus), feedback, auto-évaluation | Découpage par étape affiché, ancrages au vert |
| T3.3 | Technique « PREP express » (`requires`), ajoutée aux scénarios adaptés ; drills associés (F-32) | Un drill demande une réponse PREP courte |

## Jalon 4 : Session du jour et progression

| Ticket | Contenu | Fait quand |
|---|---|---|
| T4.1a | `engine` : composition de session (F-50, règles de [pedagogy.md](pedagogy.md)) ; schémas `Session` et `ReviewLog`, stockage, journal écrit à chaque carte | Tests du moteur au vert, réponses aux cartes journalisées |
| T4.1b | Écran de session du jour, navigation Aujourd'hui / Libre / Progression / Réglages, durée de 10 ou 15 min dans les réglages | Une session complète se fait et reprend après interruption |
| T4.2 | Mode libre (F-51), série de jours (F-53), déblocage des niveaux de vocabulaire et de figures (F-43) | Série affichée, niveau 2 ouvert selon la règle |
| T4.3a | Types `sentence` et `excerpt`, champ `form`, jeu de test du relecteur étendu, trois versions de test validées (ADR 0012) | Environ 80 éléments `validated`, exclus de l'entraînement |
| T4.3b | Écran de test, résultats en `Assessment`, proposition toutes les 4 semaines (F-54) | Un test interrompu reprend, résultats stockés |
| T4.4 | Tableau de progression et historique (F-55, F-56) | Tous les indicateurs MVP affichés |
| T4.5 | Export, import, effacement (F-04) | Aller-retour export puis import sans perte, rappel désactivé à l'effacement |

## Jalon 5 : Joute et carnet

| Ticket | Contenu | Fait quand |
|---|---|---|
| T5.0 | Défauts de la recette du jalon 4 ([handoff.md](handoff.md)) : 1 à 6 corrigés, et bouton « Évaluer » dans l'historique pour le 7 (ADR 0013) ; tutoiement partout | Chaque défaut a un test ou une capture à 375 × 812 |
| T5.1 | Jeu de test du relecteur étendu aux personnages, puis 7 personnages validés | Contrôle au vert, éléments `validated` |
| T5.2a | Joute : moteur, prompt `joute@1`, ancrages (F-21, ADR 0013) | Tests du moteur et ancrages au vert |
| T5.2b | Écran de joute et debrief (F-21) | Une joute de 4 tours en moins de 6 min |
| T5.3 | Voix de l'adversaire avec `speechSynthesis` (F-14), avec T5.2b | Désactivable dans le profil |
| T5.4 | Carnet : saisie, anonymisation, 3 variantes (F-23) | Une situation réelle devient trois drills |
| T5.5a | Corpus de repartie des niveaux 2 à 4 : techniques et scénarios par registre | Éléments `validated` |
| T5.5b | Registres et déblocage des niveaux de repartie (F-24) | Le niveau 2 s'ouvre selon la règle |
| T5.6 | Contestation d'une évaluation et export en ancrage (F-62) | Un export donne un ancrage utilisable |

## Jalon 6 : retours d'usage (ADR 0014)

| Ticket | Contenu | Fait quand |
|---|---|---|
| T6.1 | Chrono : lecture avant le lancement (drill, prise de parole), délai de lecture en joute, marque sur la courbe Rapidité ([ADR 0014](adr/0014-chrono-et-parcours.md)) | Aucun texte à lire ne décompte le chrono, sauf la réplique ou le sujet |
| T6.2 | Parcours : spec et maquette cliquable | Validées par l'utilisateur |
| T6.3a | Moteur : états et progression des étapes ([parcours.md](parcours.md)) | Tests du moteur au vert |
| T6.3b | Onglet « Parcours », accueil, pages de catégorie ; page Techniques supprimée | Chaque étape est atteignable, e2e au vert |
| T6.3c | Pages d'étape, entraînement limité à l'étape | Une étape se lit hors-ligne et s'entraîne |
| T6.3d | Introductions des 7 niveaux de vocabulaire et de figures (ADR 0009) | Éléments `validated` |

## Jalon 7 : interface « Atelier » (ADR 0015)

Spec : [design.md](design.md). Les tickets se font dans l'ordre. Chacun laisse l'app utilisable, avec `pnpm check` et les e2e au vert, et des captures à 375 × 812 en clair et en sombre. Un seul déploiement, à la fin.

| Ticket | Contenu | Fait quand |
|---|---|---|
| T7.1 | Fondations : jetons, thèmes clair et sombre, typographie, boutons et champs, barre d'onglets en bas, en-tête supprimé, manifeste | Tous les écrans existants sont lisibles dans les deux thèmes |
| T7.2 | Aujourd'hui : jours de la semaine (moteur, en TDD), carte de session et ses états, place du test, clôture, annonce de niveau | Les états de la section 5 sont atteignables |
| T7.3 | Exercices en plein écran : drill, chrono, transcription, auto-évaluation, feedback, prise de parole, production, états d'erreur | Aucun onglet pendant un exercice ; « Valider » visible clavier ouvert |
| T7.4 | Cartes de révision, nouvelle notion, joute, carnet, test de départ et bilans | Même règle générale : rien n'est retiré |
| T7.5 | Parcours : pastilles, chemin, niveau replié, panneau d'étape | Chaque étape est atteignable et lisible hors-ligne |
| T7.6 | Progression (une mesure à la fois, historique par jour) et Réglages | Toutes les mesures et actions actuelles sont présentes |
| T7.7 | Recette : contrastes, cibles de 44 px, focus, réduction des animations, hors-ligne | Recette notée dans la note de passation |

## Jalon 8 : direction « antique » (ADR 0016)

Spec : [design.md](design.md). Même règle qu'au jalon 7 : rien n'est retiré, `pnpm check` et e2e au vert, captures en clair et en sombre. Un seul déploiement, à la demande de l'utilisateur.

| Ticket | Contenu | Fait quand |
|---|---|---|
| T8.1 | Jetons des deux thèmes, polices embarquées, rayons, onglets (« Accueil », nouvelles icônes), manifeste et logo | Aucune requête tierce ; polices disponibles hors-ligne ; poids ajouté noté |
| T8.2 | Écrans : titres, réplique en citation, semaine, laurier, carte de session, chiffres romains, parcours en liste à filets, feedback, progression, réglages | Les écrans suivent la maquette et la section 5 |
| T8.3 | Recette : contrastes, cibles, focus, texte à 200 %, hors-ligne, débordement | Recette notée dans la passation |

## Jalon 9 : métal et mouvement (ADR 0017)

Spec : [design.md](design.md). Même règle qu'au jalon 8.

| Ticket | Contenu | Fait quand |
|---|---|---|
| T9.1 | Bronze `#8A5F14`, métal des deux thèmes, couronne de laurier, logo à la nouvelle teinte | Contrastes AA sur le point le plus clair du métal |
| T9.2 | Mouvements du tableau de la section 3 | Rien ne bloque ni ne retarde ; « Réduire les animations » testé en navigateur |

## Jalon 10 : découvertes dans le parcours (ADR 0018)

| Ticket | Contenu | Fait quand |
|---|---|---|
| T10.1 | Moteur (en TDD) : 3 découvertes par jour au choix dans le parcours, session inchangée ; textes d'attente | Tests du moteur et e2e au vert ; une 4e découverte est refusée le même jour |

## Après le MVP

- Drills hors-ligne : réserve locale de situations et évaluation différée.
- Calibrer les seuils de niveaux après deux semaines d'usage.
- Cadres de structuration 2 à 9.
- Module Aisance orale : pauses, tics, exercices dédiés.
- Voix de synthèse plus naturelle (Piper ou Kokoro).
- Synchronisation entre appareils.
- Anglais.

## Jalon 11 : pilote « apprendre avant de répondre » (ADR 0019)

Trois figures : métaphore, anaphore, hyperbole. Même règle qu'aux jalons précédents : `pnpm check` et e2e au vert, un seul déploiement, à la demande de l'utilisateur.

| Ticket | Contenu | Fait quand |
|---|---|---|
| T11.1 | Schéma `lesson`, contrôles de build, trois leçons (`write-content` puis `review-content`) | L'utilisateur a relu les trois leçons |
| T11.2 | Moteur (en TDD) : étapes d'un parcours de notion, reprise, hors-ligne, cartes dues le lendemain, session les jours de notion ; `architecture.md` à jour | Tests du moteur au vert |
| T11.3 | Écrans de la leçon et des cinq étapes, d'après la maquette | e2e du parcours complet ; « Réduire les animations » testé |
| T11.4 | Correction des étapes 3 à 5 : thème et figure imposée transmis au prompt ; dire dans les rubriques si la version change ; ancrages | Tests de prompts au vert, 1 $ au plus |
| T11.5 | Remise à zéro (F-45) | Export proposé et confirmation demandée avant tout effacement |
| T11.6 | Recette et essai sur iPhone | Retour de l'utilisateur sur le parcours |

## Jalon 12 : généraliser la méthode (ADR 0019 et [ADR 0022](adr/0022-lecons-de-techniques-et-de-cadres.md))

Trois vagues, une fusion et un déploiement par vague. `pnpm check` et e2e au vert ; prompts testés pour 1 $ au plus par ticket.

### Vague 1 : repartie et vie courante

| Ticket | Contenu | Fait quand |
|---|---|---|
| T12.1 | Schéma `lesson` étendu aux techniques ; leçon de « reformuler » | L'utilisateur a validé le ton |
| T12.2 | Les 4 autres leçons du niveau 1 (`write-content` puis `review-content`) | Relecture acceptée |
| T12.3 | Moteur et écrans du parcours d'une technique ; drills après leçon (en TDD) | e2e du parcours ; aucun drill n'impose ni ne suggère une technique sans leçon |
| T12.4 | Champ `setting`, étiquetage des 81 situations, tirage 70/30 (en TDD) | Sur 100 tirages, 60 à 80 de vie courante |
| T12.5 | Environ 60 situations de vie courante | Relecture acceptée |
| T12.6 | Prompt des étapes 3 et 4 sans chrono (rubrique inchangée), ancrages, recette | Tests de prompts au vert |

### Vague 2

Leçons des 6 autres figures du niveau 1 et des 5 techniques des niveaux 2 et 3.

### Vague 3

Leçons des 16 figures des niveaux 2 et 4, des 4 dernières techniques et de PREP ; phrase corrigée à la découverte d'un mot.

## Jalon 13 : refonte visuelle

[ADR 0020](adr/0020-tradi-moderne-et-voix-au-centre.md). Passe avant le jalon 12. Référence : [maquette](maquettes/moderne/maquette.html), validée le 2026-12-25. Même règle qu'aux jalons précédents : rien n'est retiré hors des décisions de l'ADR.

| Ticket | Contenu | Fait quand |
|---|---|---|
| T13.1 | Jetons, bronze uni, titres, icônes, effet verre, boutons désactivés, mots affichés | Contrastes AA dans les deux thèmes |
| T13.2 | Accueil, page d'étape, leçon, auto-évaluation ; introductions réécrites et relues | Captures en clair et en sombre |
| T13.3 | Voix par défaut, écran d'enregistrement, débit, réécoute en mémoire | L'audio n'est ni stocké ni exporté (testé) |
