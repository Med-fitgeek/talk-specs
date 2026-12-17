# ADR 0005 : Corpus versionné avec le code

- **Statut** : accepté
- **Date** : 2026-12-17

## Contexte

Le corpus (mots, figures, techniques, cadres, personnages, scénarios) est le contenu de référence du produit. Claude peut se tromper sur des définitions : le corpus doit être validé par un humain.

## Décision

- Le corpus vit dans le dépôt de code, dossier `content/`, un fichier Markdown par élément avec un en-tête YAML.
- Il est validé par les schémas Zod au build : un élément invalide casse le build.
- Ce dépôt de specs définit les schémas et contient des exemples de référence.
- Processus : Claude rédige un brouillon (`status: draft`) avec le skill `write-content`, l'utilisateur relit et passe l'élément en `status: validated`. Seuls les éléments validés sont embarqués dans l'app.
- Toute source externe est recensée dans `content/SOURCES.md` avec sa licence. Aucun contenu copié d'un dictionnaire ou d'un manuel protégé.

## Conséquences

- Le contenu est relu comme du code (diff, revue, historique).
- Modifier le fond d'un élément incrémente sa `version`, pour pouvoir interpréter l'historique des tentatives.
