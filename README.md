# Scarab

Application mobile-first de collection de cartes d'insectes. Ouvrez des boosters, découvrez des spécimens et constituez votre index entomologique.

Construit avec **Nuxt 4**, **Vue 3** et **Postgres Neon** (@neondatabase/serverless).

## Fonctionnalités

- **Boosters** — Ouverture avec animation de déchirement, effet holographique réactif au gyroscope (mobile) et à la souris (desktop)
- **Révélation carte par carte** — Pile de cartes avec flip 3D au swipe et éjection au tap
- **Collection** — Index de tous les spécimens obtenus, avec gestion des doublons
- **Système de raretés** — Commune (60%), Rare (25%), Épique (12%), Légendaire (3%)

## Stack

| Couche          | Techno                      |
| --------------- | --------------------------- |
| Framework       | Nuxt 4 (SSR désactivé, SPA) |
| UI              | Vue 3, CSS natif            |
| Serveur         | Nitro (intégré Nuxt)        |
| Base de données | Postgres Neon (projet « scarab ») |

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

L'app est disponible sur `http://127.0.0.1:3000`.

En mode développement, un bouton **DEV** apparaît en haut à droite de l'app. Il ouvre un panneau pour :

- recharger les boosters du jour (efface le temps d'attente) ;
- vider la collection ;
- remettre les stats à zéro (boosters ouverts, séries, tirages) ;
- débloquer toutes les cartes du catalogue ;
- tout réinitialiser d'un coup.

Ces actions passent par `POST /api/dev/reset`, qui répond 403 hors de `npm run dev`, sauf avec la bonne clé.

En ligne : ouvrir l'app avec `?dev=CLÉ` (la clé est la variable `DEV_KEY` du site Netlify). La clé reste dans le navigateur et le bouton DEV apparaît ; `?dev=off` l'enlève. Le panneau n'agit que sur le joueur de cet appareil.

## App iOS et Android

L'app des stores emballe ce même code avec Capacitor (dossiers `ios/` et `android/`).
`npm run app:ios` ou `npm run app:android` construit l'app et ouvre Xcode ou Android Studio.
Tout est expliqué dans [docs/sortie/app-native.md](docs/sortie/app-native.md).

## Base de données

Postgres sur Neon (projet « scarab » : branche `main` pour le site en ligne, branche `dev` pour travailler en local).
Copier `.env.example` en `.env` et y mettre la chaîne de connexion de la branche `dev` (console Neon, bouton « Connect »).
Les tables (`players`, `collection`, `player_state`) sont créées automatiquement au premier appel.
Le catalogue des cartes vit dans le code (`server/utils/catalog.js`), pas dans la base.

Chaque appareil a un joueur anonyme (identifiant gardé dans le navigateur, envoyé dans l'en-tête `x-player-id`).

## Structure

```
app/
  pages/
    index.vue        # Page booster
    collection.vue   # Page collection
  components/
    TabBar.vue       # Barre de navigation
  app.vue            # Shell principal
server/
  api/
    booster.js       # GET/POST ouverture de booster
    cards.js         # GET collection du joueur
  utils/
    booster.js       # Logique de tirage (raretés)
    db.js            # Connexion Neon, tables, joueur
    cards.js         # Catalogue servi depuis le code
```

## Production

```bash
npm run build
npm run preview
```
