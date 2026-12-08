# Plan : faire marcher Scarab en ligne avec Neon

Statut : **proposition, à valider par Louis** (08/12/2026).

## Le problème

La version en ligne (https://scarab-collection.netlify.app) n'affiche qu'un compte à rebours.
Netlify ne publie que les pages (`nuxt generate`, zéro fonction déployée). L'API
(`server/api/*`) et la base SQLite (`scarab.db`, fichier sur le Mac) n'existent pas en ligne,
donc l'appel `/api/booster` échoue, le compteur reste à 0 et l'écran « prochain drop » s'affiche.

Décision de Louis (08/12) : **base en ligne Neon** (plutôt que tout dans le téléphone).

## Ce qui change

1. **Base** : un projet Neon « scarab » (Postgres), avec une branche `dev` pour travailler sur le Mac.
   Une seule variable : `DATABASE_URL` (dans `.env` sur le Mac, dans les variables Netlify en ligne).
2. **Driver** : `@neondatabase/serverless` remplace `better-sqlite3` (qui ne tourne pas sur Netlify).
3. **Déploiement** : Netlify construit avec `nuxt build` (preset Netlify) au lieu de `nuxt generate`,
   pour que l'API parte en fonctions. Ajout d'un `netlify.toml`.
4. **Catalogue** : il reste dans le code (`server/utils/catalog.js` + `images.js`), plus besoin de le
   recopier dans la base. La base ne garde que ce qui bouge : joueurs, collection, état.
5. **Joueurs** : aujourd'hui la base n'a qu'un seul joueur. En ligne, chaque personne qui ouvre
   le lien doit avoir sa propre collection. Étape 1 : un identifiant de joueur anonyme créé au
   premier lancement et gardé dans le téléphone (envoyé à chaque appel). Étape 2, plus tard :
   de vrais comptes (Neon Auth) pour retrouver sa collection sur un autre appareil.

## Tables

```sql
players     (id uuid primary key, created_at timestamptz)
collection  (player_id uuid, card_id text, quantity int, unlocked_at timestamptz,
             primary key (player_id, card_id))
player_state(player_id uuid, key text, value text, primary key (player_id, key))
```

`player_state` garde les mêmes clés qu'aujourd'hui (`booster_date`, `booster_count`, `stat_*`),
pour que la logique des boosters, du streak et des stats ne change pas.

## Fichiers touchés

- `server/plugins/sqlite.js` → remplacé par `server/utils/db.js` (connexion + création des tables)
- `server/api/booster.js`, `cards.js`, `stats.js`, `dev/reset-boosters.js` : mêmes règles,
  requêtes Postgres, filtrées par joueur
- `app/` : un petit `useApi` qui ajoute l'identifiant du joueur à chaque appel
- `package.json`, `netlify.toml`, `.env.example`

Environ 500 lignes côté serveur, la logique de jeu ne change pas.

## Hors périmètre

- Les vrais comptes (étape 2).
- Les collections faites en local sur le Mac ne sont pas reprises (base de test).
