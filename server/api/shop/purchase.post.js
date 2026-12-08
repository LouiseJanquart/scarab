// Achats :
//   - { productId: "card", cardId, provider }  carte précise, seulement si la case est vide ;
//       provider "simulated" (euros) ou "pollen"
//   - { productId: "booster", provider: "pollen" }  un booster en pollen (partout)
//   - { productId: "booster-1" | "booster-5", provider }  boosters en euros
//       (hors Belgique, interrupteur PAID_BOOSTERS allumé)
// Le pollen est débité dans la même requête SQL que la remise du contenu.
import { randomUUID } from "node:crypto";
import { CARDS_BY_ID } from "../../utils/cards";
import { usePlayer } from "../../utils/db";
import {
  CARD_PRICES,
  BOOSTER_PRODUCTS,
  POLLEN_CARD_COST,
  POLLEN_BOOSTER_COST,
  paidBoostersRule,
  storeCountry,
} from "../../utils/shop";
import { verifyPayment } from "../../utils/payments";

const fail = (statusCode, statusMessage) => createError({ statusCode, statusMessage });

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) ?? {};
  const { productId, cardId, provider = "simulated" } = body;
  const withPollen = provider === "pollen";
  const country = storeCountry(event);

  // 1. Le produit, son prix, et s'il peut être vendu à ce joueur
  let item;
  if (productId === "card") {
    const card = CARDS_BY_ID.get(cardId);
    if (!card) throw fail(400, "Carte inconnue.");
    item = {
      productId: `card-${card.rarity}`,
      card,
      boosters: 0,
      price: withPollen ? POLLEN_CARD_COST[card.rarity] : CARD_PRICES[card.rarity],
    };
  } else if (productId === "booster") {
    if (!withPollen) throw fail(400, "Ce booster se paie en pollen.");
    item = { productId, card: null, boosters: 1, price: POLLEN_BOOSTER_COST };
  } else {
    const product = BOOSTER_PRODUCTS.find((p) => p.id === productId);
    if (!product || withPollen) throw fail(400, "Produit inconnu.");
    if (!paidBoostersRule(event).allowed) throw fail(403, "Boosters non disponibles à l'achat.");
    item = { productId, card: null, boosters: product.boosters, price: product.price };
  }

  const { db, playerId } = await usePlayer(event);

  // Une carte ne s'achète que si la case est vide
  if (item.card) {
    const [row] = await db`
      SELECT quantity FROM collection WHERE player_id = ${playerId} AND card_id = ${item.card.id}`;
    if (row && row.quantity > 0) throw fail(409, "Tu as déjà cette carte.");
  }

  const now = new Date().toISOString();
  let transactionId;
  let pollen;

  if (withPollen) {
    // 2a. Débit du pollen et remise du contenu en une seule requête
    const cost = item.price;
    const rows = item.card
      ? await db`
          WITH paid AS (
            UPDATE wallet SET pollen = pollen - ${cost}
            WHERE player_id = ${playerId} AND pollen >= ${cost}
            RETURNING pollen
          ), granted AS (
            INSERT INTO collection (player_id, card_id, quantity, unlocked_at)
            SELECT ${playerId}, ${item.card.id}, 1, ${now} FROM paid
            ON CONFLICT (player_id, card_id) DO UPDATE SET quantity = collection.quantity + 1
            RETURNING 1
          )
          SELECT pollen FROM paid`
      : await db`
          WITH paid AS (
            UPDATE wallet SET pollen = pollen - ${cost}
            WHERE player_id = ${playerId} AND pollen >= ${cost}
            RETURNING pollen
          ), granted AS (
            INSERT INTO player_state (player_id, key, value)
            SELECT ${playerId}, 'bonus_boosters', '1' FROM paid
            ON CONFLICT (player_id, key)
            DO UPDATE SET value = (player_state.value::int + 1)::text
            RETURNING 1
          )
          SELECT pollen FROM paid`;
    if (!rows.length) throw fail(402, "Pas assez de pollen.");
    pollen = rows[0].pollen;
    transactionId = `pollen-${randomUUID()}`;
    await db`
      INSERT INTO purchases
        (transaction_id, player_id, product_id, card_id, boosters, price_cents, currency, country, provider)
      VALUES (${transactionId}, ${playerId}, ${item.productId}, ${item.card?.id ?? null},
              ${item.boosters}, ${cost}, 'POLLEN', ${country}, 'pollen')`;
  } else {
    // 2b. Paiement en euros (simulé pour l'instant), puis inscription et remise du contenu
    ({ transactionId } = await verifyPayment(event, { provider, ...body }));
    await db.transaction([
      db`INSERT INTO purchases
           (transaction_id, player_id, product_id, card_id, boosters, price_cents, country, provider)
         VALUES (${transactionId}, ${playerId}, ${item.productId}, ${item.card?.id ?? null},
                 ${item.boosters}, ${item.price}, ${country}, ${provider})`,
      item.card
        ? db`
            INSERT INTO collection (player_id, card_id, quantity, unlocked_at)
            VALUES (${playerId}, ${item.card.id}, 1, ${now})
            ON CONFLICT (player_id, card_id) DO UPDATE SET quantity = collection.quantity + 1`
        : db`
            INSERT INTO player_state (player_id, key, value)
            VALUES (${playerId}, 'bonus_boosters', ${String(item.boosters)})
            ON CONFLICT (player_id, key)
            DO UPDATE SET value = (player_state.value::int + ${item.boosters})::text`,
    ]);
  }

  return { success: true, transactionId, card: item.card, boosters: item.boosters, pollen };
});
