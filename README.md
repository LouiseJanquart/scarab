# Scarab

Application mobile-first de collection de cartes d'insectes. Ouvrez des boosters, découvrez des spécimens et constituez votre index entomologique.

Construit avec **Nuxt 4**, **Vue 3** et **SQLite** (better-sqlite3).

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
| Base de données | SQLite via better-sqlite3   |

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

Ces actions passent par `POST /api/dev/reset`, qui répond 403 hors de `npm run dev`. Le bouton n'existe pas dans un build de production.

## Base de données

La base SQLite (`scarab.db`) est créée automatiquement à la racine du projet au premier démarrage. Le catalogue de 12 cartes (Saison 01) est seedé automatiquement s'il est absent.

Pour repartir d'une base vierge :

```bash
rm scarab.db
```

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
  plugins/
    sqlite.js        # Initialisation DB + seeding
  utils/
    booster.js       # Logique de tirage (raretés)
```

## Production

```bash
npm run build
npm run preview
```
