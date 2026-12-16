# Proposition : fiche info des bestioles

**Statut : maquette à valider par Louis** (pas de code avant sa validation).
Maquettes : Figma `z2sBHjlxpNglkT3Pf78Hwo`, page « 02 · Écrans de l'app », cadre « Fiche info des bestioles · à valider (08/12) » (nœud 62:6859). Exemples : Carabe Doré (commune) et Lucane Cerf-Volant (légendaire).

## Accès
- Dans la collection, la carte en grand garde sa description. On ajoute un bouton « Ouvrir la fiche complète » sous la carte ; toucher la carte en grand fait la même chose.
- La fiche monte depuis le bas, défile verticalement et se ferme en glissant vers le bas ou avec « ‹ Collection ».

## Contenu (dans l'ordre de la page)
0. **Gravure en grand** sur grille, cercle gradué à la couleur de rareté, 4 ou 5 annotations façon planche (mandibules, pronotum, élytres…). Puis nom, nom latin + auteur, étiquettes (rareté, ordre, famille, zone), description de la carte.
1. **Classification** : règne → espèce, en arbre vertical (latin + français).
2. **Taille réelle** : plage en mm, règle graduée (une bande par sexe si besoin), comparaison avec une pièce de 2 € à l'échelle, bouton « voir en taille réelle sur l'écran (1:1) ».
3. **Habitat et répartition** : carte d'Europe en points (présent / absent), phrase sur l'aire, milieux en étiquettes, strates (cime, troncs, herbes, litière, sol) avec qui vit où (adulte, larve).
4. **Période d'activité** : calendrier de 12 mois (pic, actif, repos), barre de 24 h jour/nuit, une phrase.
5. **Cycle de vie** : œuf, larve, nymphe, adulte avec durées, et « sa vie en une barre » (proportions de chaque stade).
6. **Régime** : type (prédateur, mangeur de bois mort…), adulte et larve, aliments en étiquettes.
7. **Statut de protection** : échelle UICN LC → EX avec repère, puis protections (directive Habitats, Berne…).
8. **Détails au microscope** : 3 gros plans recadrés dans la gravure de la carte, avec un mot chacun.
9. **Le savais-tu ?** : 2 ou 3 anecdotes.
10. **Dans ta collection** : rareté, chance par carte, numéro, exemplaires, première capture, bouton « Voir la carte », sources.

## Visuels sans nouvelle illustration
Rien n'est généré : la gravure de la carte sert pour le grand visuel, l'échelle et les gros plans (simples recadrages). Pictogrammes œuf, larve, nymphe, carte en points, échelles et barres sont dessinés en vectoriel. La carte de répartition se calcule à partir d'une liste de pays par espèce (fond Natural Earth, grille de points).

## Données à ajouter par espèce (100 fiches)
Déjà là : nom, latin, rareté, description, taille min/max, habitat court (`server/utils/catalog.js`, voir `docs/especes-taille-habitat.md`).
À rédiger : auteur et année, famille (latin + français), annotations de la gravure (3 à 5 points), aire (pays + phrase), milieux, strates, mois d'activité, heures, cycle (4 durées), régime, statut UICN et protections, 3 cadrages de gros plans, 2 ou 3 anecdotes, sources.
Les chiffres des deux exemples viennent de l'INPN et de Wikipédia ; à relire avant la mise en ligne (notamment le statut et les heures d'activité du Carabe Doré).
