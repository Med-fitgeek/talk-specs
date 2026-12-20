# ADR 0009 : Validation du contenu par des agents, avec audit

- **Statut** : accepté
- **Date** : 2026-12-20
- **Remplace en partie** : [ADR 0005](0005-corpus-dans-le-code.md), sur la règle « seul l'utilisateur passe un élément en `validated` »

## Contexte

L'utilisateur relisait tout le corpus et notait tous les ancrages. C'est trop long à l'échelle de la v1 (150 mots, 25 figures, 7 personnages, des dizaines de scénarios, des ancrages pour chaque prompt). Le risque à maîtriser : un contenu faux enseigné comme juste, et des évaluations calibrées sur les préférences de Claude plutôt que celles de l'utilisateur.

## Décision

- Le circuit de [content-validation.md](../content-validation.md) remplace la relecture intégrale.
- Un agent relecteur distinct du rédacteur valide les éléments du corpus (`validatedBy: agent`). Deux agents notent les ancrages à l'aveugle (`gradedBy: agent-consensus`).
- L'utilisateur arbitre les désaccords et les doutes, et audite un échantillon : 10 % des éléments, 20 % des ancrages par lot.
- La fiabilité des agents est mesurée contre les jugements existants de l'utilisateur avant usage, puis à chaque changement de modèle.
- Les ancrages de calibration restent notés par l'utilisateur de préférence.

## Alternatives écartées

- **Relecture intégrale par l'utilisateur** : la plus sûre, mais trop coûteuse en temps, et c'est la raison de cette décision.
- **Validation par le seul agent rédacteur** : sujette à l'auto-confirmation.
- **Un seul agent notateur pour les ancrages** : pas de signal de désaccord pour repérer les cas difficiles.

## Conséquences

- Temps utilisateur réduit à l'audit et aux arbitrages, de l'ordre de 5 à 10 minutes par lot.
- Coût API supplémentaire pour la relecture et la double notation, sous le plafond mensuel.
- Nouveaux champs de traçabilité dans les schémas, nouveaux skills `review-content` et `grade-anchors`.
- Si l'audit révèle des erreurs répétées, retour à une relecture plus large par l'utilisateur pour le module concerné.
