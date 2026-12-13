# ADR 1 — Application uniquement front

**Statut :** accepté

## Contexte
CodeDNA analyse les langages des repositories publics d'un utilisateur GitHub. L'API publique GitHub est accessible en CORS depuis le navigateur.

## Décision
Aucun backend : tous les appels à l'API GitHub se font depuis le navigateur (composants client). Pas de route handler, pas de server action, pas de secret.

Le dépôt est un scaffold Next.js (le brief initial mentionnait Vite) : on le conserve, mais uniquement comme bundler/hôte statique de composants `"use client"`.

## Conséquences
- Simple à déployer (statique) et sans coût d'infra.
- Limite de 60 requêtes/heure/IP sans authentification : 1 requête pour la liste + 1 par repository. Les erreurs de rate limit sont affichées à l'utilisateur.
- Pas de cache serveur ni de token : à revisiter (ADR futur) si la limite devient bloquante.
