# Décision : design de carte « pleine page tech »

Validé par Louis le 07/12/2026. Maquettes : Figma `z2sBHjlxpNglkT3Pf78Hwo`, page « Jeu · maquettes v2 (néon) », planche « Cartes · Pleine page tech ».

## Mise en page (carte 315 × 440)
- **Bande latérale gauche** (52 px) teintée à la couleur de rareté, avec règle graduée sur son bord droit.
  - En haut : pastille viseur. En bas : code-barres.
  - **Nom de l'espèce en vertical**, Syne ExtraBold, capitales, centré dans la bande. Taille réduite si besoin pour ne jamais déborder sur les ornements.
- **Zone image** à droite, fond sombre avec grille fine.
  - **Insecte décalé vers la droite et grand** (pas centré sur la carte : moins dynamique). Il reste dans le cercle gradué, sans déborder sur les ornements.
  - **Grand cercle gradué** autour de l'insecte. Il ne touche pas la règle de la bande : jonction par un trait pointillé et un repère. Les grosses graduations de la règle sont calées sur le centre du cercle, pour qu'une grosse graduation de la règle soit en face de la grosse graduation horizontale du cercle.
  - **Échelle en haut à gauche juste** : calculée par espèce à partir de la taille réelle (unité 2, 5, 10 ou 30 mm selon l'espèce). Formule de la maquette : longueur du corps dessiné ≈ 0,62 × hauteur de l'illustration ; à mesurer précisément par gravure à l'intégration.
  - Numéro de carte en haut à droite (Syne, contour seul).
- **Bas** : nom scientifique, fiche (taille, habitat), rareté en toutes lettres, jauge de rareté en 1 à 4 barres.

## Style
- Néon techno, fond sombre. Une couleur par rareté : Commune #A0A6B0, Rare #4FA3FF, Épique #A774FF, Légendaire #E6C17B. Lueur externe de la même couleur.
- Typo : Syne ExtraBold (nom, numéro), Space Mono (données).
- Gravures colorisées sur fond noir, posées en mode « éclaircir » (LIGHTEN). Pas d'ombre sous l'insecte.
- **Parallax** : la carte suit la souris ou le gyroscope ; l'insecte bouge plus que le cadre (fond × 0,2, cadre × 0,5, insecte × 1,2).

## Reste à faire
- Régénérer les 90 gravures restantes sur fond noir (10 faites).
- Booster : pas encore validé. Pas de code avant sa validation, sauf demande de Louis.
