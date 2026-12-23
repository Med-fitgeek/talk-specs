# Fiche unique de fin de jalon 3

**Résultat (2026-12-23)** : 11 juste, 0 erreur. Aucun lot ne repasse en relecture.

11 audits. Répondez « juste » ou « erreur » (avec une remarque) sous chaque ligne, ou dictez-moi les numéros en erreur. Plus d'une erreur sur 10 éléments audités renvoie le lot concerné en relecture. Les ancrages (8 à 11) sont le seul contrôle humain sur la notation PREP. La fiche du jalon 2 ([audit-jalon-2.md](audit-jalon-2.md)) reste ouverte.

## 1. topic.cadeau-ou-experience

```yaml
question: "Vaut-il mieux offrir un objet ou une sortie à un proche ?"
theme: "famille et amis"
```

Verdict : juste

## 2. topic.vacances-organisees

```yaml
question: "En vacances, vaut-il mieux tout prévoir à l'avance ou improviser sur place ?"
theme: "loisirs"
```

Verdict : juste

## 3. topic.client-insatisfait

```yaml
question: "Que faire en premier quand un client se dit déçu ?"
theme: "démos et clients"
```

Verdict : juste

## 4. scenario.apport-annuel

```yaml
register: pro-assertif
context: "Entretien annuel avec votre manager."
theirLine: "Je ne vois pas ce que tu as apporté cette année."
suggestedTechniques:
  [technique.demander-une-precision, technique.silence-assume, technique.prep-express]
```

Verdict : juste

## 5. scenario.trop-petits

```yaml
register: pro-assertif
context: "Rencontre avec un grand compte fictif qui découvre votre entreprise."
theirLine: "Vous êtes trop petits pour un client comme nous."
suggestedTechniques:
  [technique.conceder-puis-contrer, technique.retourner-la-question, technique.prep-express]
```

Verdict : juste

## 6. scenario.equipe-trop-chere

```yaml
register: pro-assertif
context: "Arbitrage budgétaire entre les équipes d'une entreprise fictive."
theirLine: "Pourquoi ton équipe coûte plus cher que les autres ?"
suggestedTechniques:
  [technique.demander-une-precision, technique.conceder-puis-contrer, technique.prep-express]
```

Verdict : juste

## 7. technique.prep-express

```yaml
requires: framework.prep
name: "PREP express"
principle: "Répondre en quatre temps très courts, en moins de vingt secondes : sa position, une raison, un exemple, puis la position reprise."
whenToUse:
  - "Quand on vous demande votre avis à l'improviste et qu'une réponse construite est attendue."
  - "Quand une objection appelle une position claire et un argument, pas seulement une pirouette."
  - "Quand vous sentez que vous allez vous justifier longuement : le cadre vous oblige à choisir une seule raison."
whenToAvoid:
  - "Face à une simple pique ou à une taquinerie : un développement en quatre temps paraît scolaire et lourd."
  - "Quand vous ne savez pas encore ce que vous pensez : mieux vaut demander une précision ou un délai."
  - "Quand la personne attend une écoute plutôt qu'un avis, par exemple si elle exprime une inquiétude."
examples:
  - register: pro-diplomatique
    theirLine: "Tu crois vraiment qu'on doit repousser la mise en production ?"
    answer: "Oui, d'une semaine. Les tests de reprise ne sont pas finis. Hier encore, un import a échoué sur les gros fichiers. Une semaine maintenant, ça évite un retour arrière chez le client."
    comment: "La position arrive dès le premier mot, une seule raison la porte, un fait récent l'illustre et la conclusion la reprend avec son bénéfice."
  - register: pro-diplomatique
    theirLine: "À quoi ça sert, ces relectures de code ? Ça nous ralentit."
    answer: "Je les garderais. Elles attrapent les erreurs avant le client. La semaine dernière, une relecture nous a évité d'effacer des données. Donc on garde, quitte à les faire plus courtes."
    comment: "La réponse défend une position sans attaquer la personne qui objecte, et la reprise finale ouvre un compromis."
  - register: informel
    theirLine: "Franchement, pourquoi tu prends le train et pas la voiture ?"
    answer: "Le train, sans hésiter. Je peux faire autre chose pendant le trajet. La dernière fois, j'ai fini mon livre avant d'arriver. Bref, moi, je reste fidèle au train."
    comment: "Même à l'oral détendu, les quatre temps tiennent en quelques phrases et la réponse se termine net."
  - register: informel
    theirLine: "Tu vas encore prendre la même pizza ?"
    answer: "Oui, la même. Au moins, je sais que je vais me régaler. La dernière fois que j'ai changé, j'ai lorgné sur la tienne toute la soirée. Donc la même, sans regret."
    comment: "La position, la raison, l'anecdote et la reprise tiennent en quatre phrases, avec le sourire."
```

Verdict : juste

## 8. Ancrage prep-cal-02 (calibration)

Sujet : Faut-il bannir le téléphone à table quand on reçoit des amis ?, à l'oral.

> Alors le téléphone à table, c'est une grande question, hein. Moi j'ai des amis, ça dépend, il y en a qui regardent tout le temps. Après bon, des fois il faut bien, si on attend un message. Et du coup l'autre soir on a fait des crêpes, c'était sympa, enfin il y avait du monde. Et après il y a aussi les photos, on aime bien en prendre. Donc voilà, je sais pas trop, c'est comme on le sent, chacun fait un peu comme il veut, quoi.

Notes : cadre 0, clarte 0, appuis 1, concision 0, enchainements 1.

Verdict : juste

## 9. Ancrage prep-cal-03 (calibration)

Sujet : La documentation doit-elle s'écrire avant ou après le développement ?, à l'écrit.

> Je pense qu'il faut écrire la documentation avant de développer. C'est mieux parce que ça aide à bien faire les choses et à être plus organisé.

Notes : cadre 1, clarte 2, appuis 1, concision 3, enchainements 2.

Verdict : juste

## 10. Ancrage prep-test-05 (test)

Sujet : Vaut-il mieux relire le code à deux, côte à côte, ou chacun de son côté ?, à l'écrit.

> Je recommande la relecture à deux, côte à côte, pour les changements délicats. D'une part, l'auteur explique ses choix de vive voix, ce qui fait apparaître les hypothèses fragiles avant même que le collègue ne lise le code. D'autre part, les désaccords se règlent en quelques minutes au lieu de traîner sur deux jours de commentaires. Récemment, sur une migration de base de données, mon binôme m'a arrêté à la troisième ligne : mon script aurait effacé l'historique des commandes. En revanche, pour une petite correction, chacun de son côté suffit. Je réserverais donc le côte à côte à tout ce qui touche aux données.

Notes : cadre 3, clarte 3, appuis 3, concision 3, enchainements 3.

Verdict : juste

## 11. Ancrage prep-test-10 (test)

Sujet : Pour vivre au quotidien, qu'est-ce qui l'emporte : la ville ou la campagne ?, à l'oral.

> La ville, sans hésiter. D'abord parce que tout est proche, et quand tout est proche on gagne du temps chaque jour. Par exemple, je vais au travail à pied en douze minutes, alors qu'un ancien collègue fait une heure et demie de voiture par jour depuis qu'il a déménagé. Du coup, la ville l'emporte pour moi.

Notes : cadre 3, clarte 3, appuis 3, concision 2, enchainements 2.

Verdict : juste
