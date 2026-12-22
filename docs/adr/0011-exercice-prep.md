# ADR 0011 : Exercice PREP, sujets et cadres dans la répétition espacée

- **Statut** : accepté
- **Date** : 2026-12-23

## Contexte

Le jalon 3 ajoute la structuration PREP (F-30 à F-32). Les specs ne disaient ni d'où viennent les sujets, ni comment un cadre entre en répétition espacée, ni comment noter un dépassement alors que l'enregistrement s'arrêtait à la fin du chrono.

## Décision

- **Sujets** : nouveau type d'élément `topic` (« sujet »), rédigé et relu par le circuit de validation (ADR 0009). Pas de génération à l'exécution.
- **Dépassement** : pour une prise de parole, l'enregistrement continue jusqu'à 150 % du temps visé, avec un signal à 100 %. L'application plafonne la note de concision : 1 au plus au-delà du temps visé, 0 si l'enregistrement a été coupé à 150 %. À l'écrit, le chrono est de 3 minutes et le temps n'est pas noté.
- **Cadre en répétition espacée** : une carte « étapes du cadre », corrigée sur l'appareil. Mêmes statuts que l'ADR 0010 ; une production valide est une prise de parole notée Cadre ≥ 2.
- **PREP express** : le champ `requires` d'une technique désigne un cadre ; la technique est disponible dès que ce cadre est reconnu, quel que soit le niveau de repartie.

## Conséquences

- Le jeu de test du relecteur est étendu aux sujets avant d'en valider.
- Aucun chrono de prise de parole ne dépasse les 3 minutes de la règle de conception 7.
- La reconnaissance d'un cadre dans un exemple attend un deuxième cadre.
