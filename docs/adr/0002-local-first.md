# ADR 0002 : Données locales d'abord

- **Statut** : accepté
- **Date** : 2026-12-17

## Contexte

Un seul utilisateur en v1, usage sur téléphone parfois sans réseau, données personnelles (réponses, situations vécues).

## Décision

- Toutes les données utilisateur vivent dans IndexedDB (Dexie) sur l'appareil.
- Le backend est sans état : il ne stocke ni audio, ni texte, ni progression.
- Export et import JSON complets, et effacement total, disponibles dès le MVP.
- Le corpus est embarqué dans l'app au build.

## Alternatives écartées

- **Base distante dès la v1** (Supabase, D1) : ajoute auth, synchronisation et responsabilité sur des données personnelles, sans besoin avéré.

## Conséquences

- Pas de synchronisation entre appareils en v1. L'export manuel sert de sauvegarde.
- Risque de perte de données si le navigateur purge le stockage : demander le stockage persistant (`navigator.storage.persist()`) et rappeler l'export.
- La couche `Store` est une interface, pour ajouter une synchronisation en v2 sans réécrire l'app.
