// Gravures déjà exportées dans public/cartes (fond noir, pour l'effet flottant).
// Les autres cartes restent sans image tant que leur gravure n'est pas refaite.
export const CARD_IMAGES = [
  "S01-001",
  "S01-002",
  "S01-004",
  "S01-005",
  "S01-006",
  "S01-010",
  "S01-011",
  "S01-062",
  "S01-095",
  "S01-097",
];

export const cardImageUrl = (id) => `/cartes/${id}.webp`;
