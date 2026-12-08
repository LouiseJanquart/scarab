# Icône de l'app Mundus Minor

Décision du 08/12/2026 : piste « Élytre + MM », choisie par Louis parmi 6 pistes
(élytre plein cadre, lucane sous réticule, monogramme MM, lentille, carte, élytre + MM).

- Fond : gros plan de l'élytre irisée du booster Saison 01 (`public/boosters/s01-elytre.webp`), assombri, vignette noire (#08080a).
- Monogramme « MM » en Syne 800, blanc légèrement vert, halo vert néon #3CF98A.
- Plein cadre, sans transparence : l'image sert aussi d'icône « maskable » (le MM tient dans la zone sûre centrale).

Fichiers :
- Source 1024 px : `docs/visuels/icone/icone-1024.png`
- Script de génération (Python + Pillow) : `docs/visuels/icone/generer-icones.py` (piste 6)
- Déclinaisons : `public/icon-180.png` (iPhone), `public/icon-192.png`, `public/icon-512.png`, `public/favicon.ico` (16/32/48)

Le `?v=2` dans le manifeste et l'apple-touch-icon force le rechargement. Sur iPhone,
il faut quand même supprimer l'app de l'écran d'accueil et la réinstaller.
