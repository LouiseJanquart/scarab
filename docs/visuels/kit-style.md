# Kit de style des illustrations

Décision du 07/12/2026 : les cartes Scarab sont illustrées en **gravure encyclopédique colorisée** (planche naturaliste XIXe).
Planche test : https://www.figma.com/design/z2sBHjlxpNglkT3Pf78Hwo (style A retenu, B lithographie et C emblème écartés).
Saison 01 complète (100 cartes) générée le 07/12/2026, planche « Saison 01 · 100 cartes » dans le même fichier Figma. Chaque image source y est nommée par son numéro (ex. `S01-042 · Mordelle à 5 Points`).
Les emblèmes vectoriels (style C) restent possibles plus tard pour des icônes de rareté ou de famille.

## Outil

Figma AI, `generate_image`, modèle `gpt-image-2.5-flare`, format demandé 768 × 1024 (sortie 960 × 1280, ratio 3:4).
Pas Weave (plus de crédits).

## Prompt maître

Remplacer les trois champs entre crochets, ne rien changer d'autre :

```
Hand-colored 19th-century copperplate engraving from a natural history encyclopedia: a single [NOM ANGLAIS] ([Nom scientifique]), dorsal view from directly above, perfectly symmetrical, centered specimen with generous margins, [TRAIT DISTINCTIF], six legs and two antennae anatomically correct. Fine engraved line work, cross-hatching and stippling for volume, delicate watercolor tinting in [COULEURS]. Plain aged cream paper background, slight paper grain. No text, no labels, no border, no frame.
```

Exemple (Lucane cerf-volant) : trait distinctif « large antler-like mandibles », couleurs « dark brown and reddish mahogany mandibles ».

## Cadrage

- Vue dorsale, de dessus, symétrique, insecte centré avec de la marge (les antennes ne doivent pas toucher le bord).
- Un seul spécimen, pas de texte, pas de cadre : le nom et la rareté sont ajoutés par l'app.
- Dans la carte (63 × 88), l'illustration occupe la zone haute, recadrée en « cover ».

## Palette de la carte

| Rôle | Couleur |
|---|---|
| Fond papier | `#F3EBDD` |
| Fond zone image (vectoriel) | `#EAE0CC` |
| Filet de carte | `#C9B48A` |
| Texte nom | `#2A241C` |
| Texte nom scientifique | `#6B604E` |
| Commune | `#8A7F6A` |
| Rare | `#3E6E8E` |
| Épique | `#7B4FA0` |
| Légendaire | `#B8892B` |

Typo de la maquette : Cormorant Garamond (nom, nom scientifique en italique), IBM Plex Mono (numéro et rareté).

## Contrôle qualité avant de garder une image

- 6 pattes, 2 antennes, symétrie correcte.
- Fond crème uni, sans texte parasite.
- Teinte cohérente avec les autres cartes (même papier, même lavis).
- Sinon on régénère avec le même prompt, sans le modifier.

## Notes sur la Saison 01

- Les images suivent le nom scientifique du catalogue. Deux noms français ne collent pas à l'espèce : « Orycte Pygmée » (Peltis grossa n'est pas un orycte) et « Mordelle à 5 Points » (Mordellistena pumila n'a pas de points). À corriger dans `server/utils/catalog.js` si on veut.
- À revoir à l'œil : S01-031 Gyrin Tourbillon (pattes nageuses peu lisibles).
- Les images ne sont pas encore dans l'app : il reste à les exporter depuis Figma vers `public/` et à remplir `image_url`.
