import { CATALOG } from "./catalog";
import { BODY_RATIO, CARD_IMAGES, cardImageUrl } from "./images";

// Le catalogue vit dans le code : la base ne garde que ce qui bouge (joueurs, collection, état).
const withImage = new Set(CARD_IMAGES);

export const CARDS = CATALOG.map(
  ([id, name, scientific_name, rarity, description, size_min, size_max, habitat]) => ({
    id,
    season: 1,
    name,
    scientific_name,
    rarity,
    image_url: withImage.has(id) ? cardImageUrl(id) : "",
    description,
    size_min,
    size_max,
    habitat,
    body_ratio: BODY_RATIO[id],
  }),
);

export const CARDS_BY_ID = new Map(CARDS.map((c) => [c.id, c]));
