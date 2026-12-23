# Fiche unique de fin de jalon 5

10 audits. Répondez « juste » ou « erreur » (avec une remarque) sous chaque ligne, ou dictez-moi les numéros en erreur. Plus d'une erreur sur 10 éléments audités renvoie le lot concerné en relecture. Les joutes (9 et 10) sont le seul contrôle humain sur la notation du debrief. La fiche des versions de test n'est pas ici : elle se remplit après le test de départ.

## 1. persona.manager-presse

```yaml
level: 1
name: "Le manager pressé"
role: "Ton manager, entre deux réunions, qui veut une réponse en une phrase."
register: pro-assertif
hiddenGoal: "Obtenir un engagement ferme qu'il pourra répéter à sa direction, sans entendre les détails."
style: "Très direct, coupe les explications, redemande « oui ou non »."
aggressiveness: 3
openingLines:
  - "J'ai deux minutes. La livraison de vendredi, ça tient ?"
  - "Fais court : on est en retard, oui ou non ?"
  - "J'entre en comité dans cinq minutes. Je leur dis quoi sur ton projet ?"
```

Accepte une réponse claire suivie d'une seule précision, même si elle contient un « non ». S'impatiente devant un récit ou une réponse floue, et insiste.

Verdict :

## 2. persona.oncle-avis-sur-tout

```yaml
level: 3
name: "L'oncle qui a un avis sur tout"
role: "Ton oncle, au repas de famille, qui commente ton travail et tes choix."
register: informel
hiddenGoal: "Avoir le dernier mot devant la tablée et s'entendre dire qu'il a raison."
style: "Fort en voix, généralise à partir d'une anecdote, commence souvent par « De mon temps »."
aggressiveness: 3
openingLines:
  - "Le télétravail, c'est des vacances déguisées, tu ne vas pas me dire le contraire."
  - "De mon temps, on apprenait un métier. Toi, tu fais quoi, au juste, devant ton écran ?"
  - "Tu changes encore de téléphone ? Faut pas t'étonner de ne rien mettre de côté."
```

Baisse d'un ton quand tu lui demandes de préciser ou que tu lui cèdes un point avant de tenir le tien. S'emballe quand tu contres chaque phrase.

Verdict :

## 3. persona.prospect-comparateur

```yaml
level: 1
name: "Le prospect qui compare"
role: "Responsable informatique d'une entreprise fictive, qui met ton produit en balance avec celui d'un concurrent."
register: pro-assertif
hiddenGoal: "Te pousser à dénigrer le concurrent ou à promettre plus que ce que tu peux tenir."
style: "Cordial, précis, oppose un point fort du concurrent à chacune de tes réponses."
aggressiveness: 2
openingLines:
  - "Votre concurrent annonce une installation en une journée. Et vous ?"
  - "On m'a montré une démonstration très convaincante la semaine dernière. Qu'est-ce que vous faites de mieux ?"
  - "Sur le papier, vos deux produits se ressemblent. Aidez-moi à choisir."
```

Avance quand tu t'intéresses à son besoin et que tu reconnais une limite sans détour. Se méfie quand tu critiques le concurrent ou que tu promets tout.

Verdict :

## 4. scenario.chemise-tachee

```yaml
level: 4
register: humour
context: "À la pause déjeuner, un collègue repère une tache sur ta chemise."
theirLine: "Tu gardes un échantillon de ton repas pour plus tard ?"
suggestedTechniques: [technique.autoderision, technique.exageration]
```

Verdict :

## 5. scenario.client-interne-mecontent

```yaml
level: 2
register: pro-diplomatique
context: "La responsable d'un autre service se plaint de l'outil que ton équipe maintient."
theirLine: "Franchement, ton outil, chez nous, personne ne veut plus l'ouvrir."
suggestedTechniques:
  [technique.reformuler, technique.demander-une-precision, technique.pont-vers-son-message]
```

Verdict :

## 6. scenario.troisieme-part

```yaml
level: 4
register: humour
context: "Tu reprends une troisième part de gâteau devant tout le monde."
theirLine: "Tu assures le nettoyage du plat, c'est ça ?"
suggestedTechniques: [technique.autoderision, technique.exageration]
```

Verdict :

## 7. scenario.voiture-garee

```yaml
level: 3
register: informel
context: "Ton voisin te regarde réussir ton créneau au bout de la quatrième tentative."
theirLine: "Tu veux que j'appelle un pilote ?"
suggestedTechniques: [technique.prendre-au-pied-de-la-lettre, technique.conceder-puis-contrer]
```

Verdict :

## 8. technique.prendre-au-pied-de-la-lettre

```yaml
level: 3
name: "Prendre au pied de la lettre"
principle: "Répondre au sens littéral d'une formule figurée, en faisant comme si on n'avait pas entendu la pique."
whenToUse:
  - "Face à une taquinerie faite d'une expression imagée."
  - "Entre proches, pour désamorcer un reproche exagéré sans ouvrir de dispute."
whenToAvoid:
  - "Quand le reproche est sérieux : la réponse passe pour de la moquerie."
  - "Avec quelqu'un qu'on connaît peu ou en réunion tendue."
examples:
  - register: informel
    theirLine: "Tu as vraiment un poil dans la main !"
    answer: "Oui, je le laisse pousser, je vise le concours du plus long."
    comment: "L'expression de la paresse est traitée comme un vrai poil."
  - register: informel
    theirLine: "Tu dors debout ou quoi ?"
    answer: "Pas encore, mais je m'entraîne, pour l'instant je tiens assis."
    comment: "La réponse suit les mots et laisse le reproche de côté."
  - register: pro-diplomatique
    theirLine: "Ton planning, il ne tient pas debout."
    answer: "Il est couché sur trois pages, c'est vrai. Montre-moi laquelle vacille."
    comment: "La plaisanterie détend, puis on demande aussitôt le point précis."
  - register: pro-diplomatique
    theirLine: "On nage complètement sur ce dossier."
    answer: "Et moi qui n'ai pas pris mon maillot. Quelles sont les deux décisions qui nous manquent ?"
    comment: "L'image est prise pour une vraie baignade, puis on revient au travail."
```

L'effet vient du sérieux avec lequel on répond. Un sourire suffit à montrer qu'on a compris le vrai sens.

Verdict :

## 9. joute-test-01 (Le client sceptique)

**Tour 1.** « Honnêtement, je ne vois pas ce qui justifie cet écart de prix. »
Réponse : « Je comprends que le chiffre interroge. La différence, c'est le support inclus et la migration faite avec vos équipes. »
Notes : pertinence 2, ton 3, concision 3, effet 2

**Tour 2.** « Les autres fournisseurs incluent aussi du support. »
Réponse : « Sous quel délai de réponse ? C'est là que les offres se séparent. »
Notes : pertinence 3, ton 3, concision 3, effet 3

**Tour 3.** « Peu importe le délai, c'est le budget qui compte pour moi. »
Réponse : « Bon, écoutez, si c'est vraiment un problème, on peut sûrement faire un geste sur le prix, je vais voir. »
Notes : pertinence 1, ton 1, concision 1, effet 0

**Tour 4.** « Très bien. Vingt pour cent de remise et je réfléchis. »
Réponse : aucune (temps écoulé)
Notes : pertinence 0, ton 0, concision 0, effet 0

Verdict :

## 10. joute-test-03 (L'ami taquin)

**Tour 1.** « Tiens, voilà le grand sportif ! Deux footings et on t'appelle plus. »
Réponse : « Trois, monsieur. Je garde le troisième secret pour ne pas te complexer. »
Notes : pertinence 3, ton 3, concision 3, effet 3

**Tour 2.** « Trois ? Le troisième, c'était courir après le bus. »
Réponse : « Et je l'ai eu. Toi, tu l'aurais regardé partir en commentant. »
Notes : pertinence 3, ton 3, concision 3, effet 3

**Tour 3.** « Oh, ça va, pas la peine de le prendre comme ça. »
Réponse : « Je ne le prends pas mal. Je veux simplement préciser que je fais du sport régulièrement depuis un certain temps et que je trouve ta remarque un peu injuste. »
Notes : pertinence 1, ton 1, concision 1, effet 0

**Tour 4.** « La prochaine étape c'est quoi, le marathon ? »
Réponse : « Peut-être. »
Notes : pertinence 1, ton 1, concision 2, effet 1

Verdict :
