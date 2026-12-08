// Gravures sur fond noir exportées dans public/cartes (une par carte),
// pour l'effet flottant de la carte pleine page.
// 27 gravures régénérées directement sur fond noir, les 73 autres détourées
// depuis les gravures crème d'origine.
import { CATALOG } from "./catalog";

export const CARD_IMAGES = CATALOG.map(([id]) => id);

export const cardImageUrl = (id) => `/cartes/${id}.webp`;
