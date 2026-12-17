# ADR 0008 : Rappel quotidien par Web Push

- **Statut** : accepté
- **Date** : 2026-12-17

## Contexte

F-52 demande une notification push quotidienne à l'heure choisie, y compris sur iPhone, où le Web Push n'est disponible que dans une PWA installée sur l'écran d'accueil. Une notification ne peut pas partir de l'appareil lui-même quand l'app est fermée : il faut un serveur qui l'envoie à l'heure prévue. Cela contredit en partie le Worker « sans état » de l'architecture.

## Décision

- **Web Push standard** (RFC 8030, chiffrement RFC 8291, authentification VAPID RFC 8292), avec la bibliothèque `@block65/webcrypto-web-push`, écrite pour Workers et compatible avec le service push d'Apple.
- **Un Durable Object par appareil** (`ReminderScheduler`), nommé par une empreinte SHA-256 de l'adresse d'abonnement. Il garde seulement l'abonnement (adresse et clés fournies par le navigateur) et l'heure du rappel.
- **Alarme du Durable Object** réglée sur la prochaine échéance, en heure de Paris, changements d'heure compris. Après l'envoi, l'alarme passe au lendemain. Pas de tâche planifiée qui tourne chaque minute.
- **Message minimal** : le message push ne contient que le type (`daily` ou `test`). Le texte français est choisi par le service worker de l'app.
- **Nettoyage** : si le service push répond que l'abonnement n'existe plus (404 ou 410), le rappel est effacé. « Désactiver » efface aussi l'abonnement côté navigateur.
- **Bouton « Tester dans 1 minute »** pour vérifier la chaîne sans attendre l'heure du rappel.
- **Service worker écrit à la main** (`apps/web/src-sw/sw.ts`, stratégie `injectManifest`) : Workbox précharge toujours l'app pour le hors-ligne, et le même fichier gère les événements push.
- **Clés VAPID** : la clé privée est un secret du Worker ; la clé publique est une variable du Worker et du build de l'app.

## Alternatives écartées

- **Tâche planifiée chaque minute** (cron du Worker) : tourne 1 440 fois par jour pour un seul rappel, et demande une liste centrale des abonnements.
- **Notifications locales programmées** (Notification Triggers) : abandonnées par les navigateurs, absentes d'iOS.
- **Pas de serveur, rappel affiché à l'ouverture de l'app** : ne répond pas à F-52.

## Conséquences

- Le serveur garde une donnée par appareil : l'adresse d'abonnement, qui identifie le navigateur auprès d'Apple ou de Google, et l'heure du rappel. Aucun contenu d'exercice. L'export et l'effacement (F-04) devront aussi désactiver le rappel.
- Le rappel n'est pas lié au profil local : chaque appareil qui l'active a le sien.
- L'heure choisie est gardée dans `localStorage` jusqu'à l'arrivée du profil Dexie (T1.3).
- La réception réelle ne se teste que sur l'appareil cible, PWA installée : Chrome sans fenêtre refuse l'abonnement push.
