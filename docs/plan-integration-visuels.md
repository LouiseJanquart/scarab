# Plan d'intégration des visuels validés (08/12/2026)

Louis a validé dans Figma la carte pleine page, le dos, le booster élytre, les écrans et le storyboard d'ouverture. Ce plan dit comment on les met dans l'app. On avance étape par étape, une PR courte par étape, et Louis regarde chaque étape avant la suivante.

## Aujourd'hui dans le code

- La carte est écrite trois fois à la main : deux fois dans `app/pages/index.vue` (face et pile de l'ouverture), une fois dans `app/pages/collection.vue`.
- `image_url` est vide pour les 100 cartes (`server/plugins/sqlite.js` met `""`).
- Le booster est fait en CSS avec une icône Material Symbols.
- Polices : Syne et Space Grotesk. Space Mono manque.
- Le catalogue (`server/utils/catalog.js`) n'a ni taille ni habitat.

## Étapes

### 1. Les images (pas de code applicatif)
- Exporter les 100 gravures depuis Figma vers `public/cartes/S01-xxx.webp` (fond noir, environ 600 px de large).
- Seules 10 gravures existent sur fond noir. Les 90 autres sont à régénérer dans Figma AI avant l'export, ce qui consomme des crédits.
- Exporter la couverture élytre vers `public/boosters/s01-elytre.webp`.
- Remplir `image_url` au seed : `/cartes/${id}.webp`. Petit patch dans `sqlite.js`, avec une remise à jour des lignes existantes.

### 2. Données de la carte
- Ajouter à `catalog.js` deux champs par espèce : taille (en mm, min et max) et habitat court. C'est ce qui permet une échelle juste.
- Ajouter les colonnes `size_min`, `size_max` et `habitat` à la table `cards`.
- À trancher : je remplis les 100 espèces moi-même et Louis relit, ou on affiche « — » pour l'instant.

### 3. Composant `ScarabCard.vue` (nouveau fichier)
- Il reprend la carte pleine page : bande latérale avec règle, nom vertical qui se réduit pour tenir, numéro, cercle gradué, échelle calculée, cartouche taille et habitat, couleur par rareté.
- Il gère la parallaxe : fond ×0,2, cadre ×0,5, insecte ×1,2. Elle suit la souris ou le gyroscope, comme le holo actuel. Il n'y a pas d'ombre.
- Il a deux tailles : grande (ouverture, détail) et mini (grille).
- Il est accompagné de `ScarabCardBack.vue` pour le dos.
- On ajoute Space Mono dans `app.vue`.

### 4. Brancher la carte dans les écrans
- Dans `index.vue` et `collection.vue`, on remplace les trois blocs de carte écrits à la main par `<ScarabCard>`. Seul le gabarit de la carte change, pas la logique.
- Dans la collection, les espèces manquantes s'affichent en cases vides en pointillés, comme dans la maquette.

### 5. Booster élytre
- Dans `index.vue`, on remplace le décor CSS du booster par l'image élytre, la silhouette crantée, le logo SCARAB et la mention « Saison 01 · 5 cartes ».
- On garde le holo, le gyroscope et le déchirement existants. Seul l'habillage change.

### 6. Ouverture
- On aligne les timings sur le storyboard : rebond au toucher, flash vert, pile de 5 dos, flip 3D avec l'insecte qui décolle 100 ms après, tremblement et halo pour les légendaires, récap en éventail.
- C'est l'étape qui touche le plus `index.vue`. Elle passera en dernier, avec un diff à part.

## Ce qu'on ne touche pas
- La logique de tirage (`booster.js`), la base, les API, les stats.

## Avancement (08/12/2026)

- Étapes 1, 3 et 4 : fusionnées (PR 1).
- Étapes 5 et 6, écrans Collection et Détail : branche `claude/project-thread-fr88uv`.
  - Booster élytre 240 × 400 (image, soudures, logo, « Saison 01 · 5 cartes »), holo et gyroscope gardés.
  - Dos de carte `ScarabCardBack.vue`.
  - Ouverture : rebond 120 ms, bande arrachée 0,6 s avec ligne néon, flash vert 300 ms, pile de 5 dos, flip 450 ms, insecte qui décolle 100 ms après, charge 600 ms (lueur ; tremblement pour épique et légendaire), titre de rareté, récap en éventail avec les nouvelles espèces.
  - Geste : toucher ou swipe retourne la carte, puis l'envoie (la description passe dans la fiche détail).
  - Collection : progression, filtres par rareté, cases vides en pointillés. Détail : `/collection/:id`.
  - API : `/api/booster` renvoie `isNew` par carte, `/api/cards` renvoie `unlocked_at` et le catalogue (numéro, rareté).
- Étape 2 (taille et habitat) : pas faite, « — » affiché.
