# Module 1 : Repartie

**Priorité** : centrale. C'est le module autour duquel le MVP est construit.

## Objectif

Répondre vite, juste et sur le bon ton à une pique, une objection, une question piège ou une critique, en contexte professionnel comme personnel.

## Compétences visées

1. **Réagir vite** : réduire le délai entre la fin de la phrase de l'autre et sa propre réponse.
2. **Choisir une technique** : savoir quelle manœuvre utiliser selon la situation.
3. **Adapter le ton au registre** : ferme sans agressivité au travail, léger entre amis.
4. **Être concis** : une repartie efficace tient en une ou deux phrases.
5. **Tenir sur la durée** : enchaîner plusieurs échanges sans perdre le fil.

## Cadre de vie et registres

La vie courante passe d'abord ([ADR 0019](../adr/0019-apprendre-avant-de-repondre.md)) : chaque situation porte un cadre de vie, `quotidien` (famille, amis, couple, voisins, commerces et services, soirées, inconnus) ou `travail`, et le tirage vise 70 % de `quotidien`. Les quatre registres sont ouverts dès le niveau 1 ; les niveaux montent avec les techniques et le chrono. Dans la roadmap ci-dessous, la mention d'un registre ne limite plus le tirage ; les conditions de passage ne changent pas.

Registres :

| Registre | Situations types |
|---|---|
| Pro assertif | Objection client, question piège en réunion, remise en cause de son travail |
| Pro diplomatique | Désaccord avec un collègue ou un supérieur, tension à désamorcer, demande déraisonnable |
| Informel | Taquinerie entre amis, remarque en famille, débat de comptoir |
| Humour | Pique à retourner avec légèreté, autodérision, décalage |

## Catalogue de techniques

Liste de départ, à rédiger en fiches dans le corpus (`technique`). Chaque fiche contient : définition, quand l'utiliser, quand l'éviter, deux exemples par registre pertinent.

| Technique | Principe |
|---|---|
| Reformuler | Reprendre les mots de l'autre pour gagner du temps et montrer qu'on a compris |
| Retourner la question | Renvoyer la charge de la preuve ou de la précision |
| Recadrer | Changer l'angle ou le cadre de la discussion |
| Concéder puis contrer | Reconnaître une part de vrai, puis avancer son point |
| Demander une précision | Désamorcer une généralité ou une attaque floue |
| Exagérer (réduction à l'absurde) | Pousser l'argument de l'autre jusqu'à l'absurde |
| Prendre au pied de la lettre | Répondre littéralement à une formule figurée |
| Autodérision | Désarmer une pique en la prenant pour soi avec humour |
| Décalage humoristique | Répondre sur un registre inattendu |
| Le « disque rayé » | Répéter calmement sa position face à l'insistance |
| Nommer le procédé | Mettre en lumière la manœuvre de l'autre (« c'est une question piège ») |
| Silence assumé | Marquer une pause volontaire avant de répondre |
| Pont vers son message | Passer de la question posée au message qu'on veut faire passer |
| PREP express | Répondre en point, raison, exemple, point en moins de 20 secondes |

**PREP express** porte `requires: framework.prep` : disponible dès que le cadre PREP est reconnu, quel que soit le niveau (F-32, [ADR 0011](../adr/0011-exercice-prep.md)). Elle suit ensuite la règle commune : carte de technique, puis imposable dans les drills une fois reconnue, sur les scénarios qui la suggèrent. Une fois rencontrée, elle reste disponible même si le cadre repasse en apprentissage. Ces drills demandent explicitement une réponse PREP courte.

## Formats d'exercice

| Format | Durée | Description | MVP |
|---|---|---|---|
| Drill éclair | 10 à 20 s par réponse | Une situation, une réponse chronométrée, une évaluation et des réponses modèles | Oui |
| Drill à technique imposée | 15 à 20 s | Comme le drill éclair, mais avec une technique à employer | Oui |
| Joute | 3 à 6 tours, moins de 6 min | Échange contre un personnage joué par Claude, debrief final | Oui |
| Révision de technique | moins de 1 min | Carte de répétition espacée : reconnaître ou nommer la technique utilisée dans un exemple | Oui |
| Drill du carnet | 15 à 20 s | Rejouer une situation réelle du carnet de l'esprit de l'escalier | Oui |
| Analyse de repartie | 2 min | Étudier une repartie connue ou modèle, identifier la technique et l'effet | v2 |
| Joute vocale continue | 5 min | Joute entièrement à l'oral, voix de synthèse et transcription en continu | v2 |

## Personnages de joute (lot de départ)

Chaque personnage est une fiche du corpus (`persona`) : rôle, objectif caché, style, niveau d'agressivité, registre.

- Client sceptique sur le prix
- Collègue qui s'attribue votre travail
- Manager pressé qui veut une réponse en une phrase
- Prospect qui compare avec un concurrent
- Ami taquin
- Oncle qui a un avis sur tout
- Interlocuteur condescendant

L'ouverture de la joute, son déroulement et le choix des personnages : [ADR 0013](../adr/0013-joute-et-carnet.md).

## Roadmap par niveaux

| Niveau | Contenu | Condition de passage |
|---|---|---|
| 1. Fondations | 5 techniques de base (reformuler, demander une précision, retourner la question, concéder puis contrer, silence assumé). Registre pro assertif. Chrono 20 s. | 5 techniques acquises, score moyen de 2 sur 3 sur 10 drills |
| 2. Pression | Chrono 15 s. Registre pro diplomatique. Ajout de recadrer, pont vers son message, disque rayé, PREP express. Première joute. | Délai médian inférieur à 4 s, 3 joutes terminées |
| 3. Informel | Registre informel. Prendre au pied de la lettre, nommer le procédé. Personnages informels. | Score moyen de 2 sur 3 sur le registre informel |
| 4. Humour | Autodérision, décalage, exagération. Chrono 10 s possible. | Score « effet » moyen de 2 sur 3 en registre humour |
| 5. Maîtrise | Mélange libre de tous les registres, joutes longues, personnages durs. | Aucun : niveau d'entretien |

Les seuils sont à calibrer après deux semaines d'usage.

### Calcul des conditions (T5.5b)

- « 10 drills » : les 10 derniers drills d'entraînement évalués sur des scénarios du corpus (ni test, ni carnet, ni joute). Il en faut 10.
- « Score moyen » : moyenne de tous les critères notés, Rapidité comprise.
- Niveau 1 vers 2 : les 5 techniques du niveau 1 au statut « acquis » et le score moyen sur les 10 derniers drills.
- Niveau 2 vers 3 : délai médian des 10 derniers drills répondus, à l'oral comme à l'écrit, et 3 joutes terminées.
- Niveau 3 vers 4 : score moyen des 10 derniers drills du registre informel. Niveau 4 vers 5 : note « effet » moyenne des 10 derniers drills du registre humour.
- Seuls comptent les drills et les joutes faits depuis l'ouverture du niveau courant, dont la date est gardée dans le profil. Les techniques acquises avant restent acquises.
- La condition est vérifiée sur l'appareil. Un niveau ouvert ne se referme pas, et on monte d'un niveau à la fois.

## Carnet de l'esprit de l'escalier

Champs d'une entrée :

- Contexte (lieu, type de relation, enjeu), sans nom réel.
- La phrase de l'autre.
- Ce qu'on a répondu (ou pas).
- Ce qu'on aurait voulu répondre.
- Registre.

Traitement :

1. L'app propose une version anonymisée (noms, entreprises et détails identifiants remplacés), à valider.
2. Claude génère trois variantes de la situation pour l'entraînement.
3. Les variantes entrent dans la rotation des drills, avec une priorité plus élevée la première semaine.

## Évaluation

Rubrique : [rubrics/repartie.md](../rubrics/repartie.md).
