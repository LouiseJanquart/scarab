// Achats :
//   - { productId: "card", cardId, provider }  carte précise, seulement si la case est vide
//       provider "simulated" (euros) ou "pollen"
//   - { productId: "booster", provider: "pollen" }  un booster supplémentaire en pollen
//   - { productId: "pollen-250" | …, provider }  pack de pollen en euros (hors Belgique,
//       interrupteur PAID_POLLEN allumé)
// Le pollen est débité dans la même requête SQL que la remise du contenu.
import { randomUUID } from "node:crypto";
import { CARDS_BY_ID } from "../../utils/cards";
import { usePlayer } from "../../utils/db";
import {
  CARD_PRICES,
  POLLEN_PACKS,
  POLLEN_CARD_COST,
  POLLEN_BOOSTER_COST,
  paidPollenRule,
  storeCountry,
} from "../../utils/shop";
import { verifyPayment } from "../../utils/payments";

const fail = (statusCode, statusMessage) => createError({ statusCode, statusMessage });

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) ?? {};
  const { productId, cardId, provider = "simulated" } = body;
  const withPollen = provider === "pollen";
  const rule = paidPollenRule(event);
  const country = storeCountry(event);

  // 1. Le produit, son prix, et s'il peut être vendu à ce joueur
  let item;
  if (productId === "card") {
    const card = CARDS_BY_ID.get(cardId);
    if (!card) throw fail(400, "Carte inconnue.");
    item = {
      productId: `card-${card.rarity}`,
      card,
      price: withPollen ? POLLEN_CARD_COST[card.rarity] : CARD_PRICES[card.rarity],
    };
  } else if (productId === "booster") {
    if (!withPollen) throw fail(400, "Un booster se paie en pollen.");
    item = { productId, booster: true, price: POLLEN_BOOSTER_COST };
  } else {
    const pack = POLLEN_PACKS.find((p) => p.id === productId);
    if (!pack || withPollen) throw fail(400, "Produit inconnu.");
    if (!rule.allowed) throw fail(403, "Pollen non disponible à l'achat.");
    item = { productId, pollen: pack.pollen, price: pack.price };
  }

  const { db, playerId } = await usePlayer(event);
  await db`INSERT INTO wallet (player_id) VALUES (${playerId}) ON CONFLICT DO NOTHING`;

  // Une carte ne s'achète que si la case est vide
  if (item.card) {
    const [row] = await db`
      SELECT quantity FROM collection WHERE player_id = ${playerId} AND card_id = ${item.card.id}`;
    if (row && row.quantity > 0) throw fail(409, "Tu as déjà cette carte.");
  }

  const now = new Date().toISOString();
  let transactionId;
  let wallet;

  if (withPollen) {
    const cost = item.price;
    // Pollen acheté d'abord, puis pollen gagné. Pour un booster, là où la vente de
    // pollen n'est pas autorisée (Belgique), seul le pollen gagné compte.
    const boughtUsable = item.booster && !rule.allowed ? false : true;
    const rows = item.card
      ? await db`
          WITH paid AS (
            UPDATE wallet SET
              bought = bought - LEAST(bought, ${cost}),
              earned = earned - (${cost} - LEAST(bought, ${cost}))
            WHERE player_id = ${playerId} AND bought + earned >= ${cost}
            RETURNING earned, bought
          ), granted AS (
            INSERT INTO collection (player_id, card_id, quantity, unlocked_at)
            SELECT ${playerId}, ${item.card.id}, 1, ${now} FROM paid
            ON CONFLICT (player_id, card_id) DO UPDATE SET quantity = collection.quantity + 1
            RETURNING 1
          )
          SELECT earned, bought FROM paid`
      : boughtUsable
        ? await db`
            WITH paid AS (
              UPDATE wallet SET
                bought = bought - LEAST(bought, ${cost}),
                earned = earned - (${cost} - LEAST(bought, ${cost}))
              WHERE player_id = ${playerId} AND bought + earned >= ${cost}
              RETURNING earned, bought
            ), granted AS (
              INSERT INTO player_state (player_id, key, value)
              SELECT ${playerId}, 'bonus_boosters', '1' FROM paid
              ON CONFLICT (player_id, key)
              DO UPDATE SET value = (player_state.value::int + 1)::text
              RETURNING 1
            )
            SELECT earned, bought FROM paid`
        : await db`
            WITH paid AS (
              UPDATE wallet SET earned = earned - ${cost}
              WHERE player_id = ${playerId} AND earned >= ${cost}
              RETURNING earned, bought
            ), granted AS (
              INSERT INTO player_state (player_id, key, value)
              SELECT ${playerId}, 'bonus_boosters', '1' FROM paid
              ON CONFLICT (player_id, key)
              DO UPDATE SET value = (player_state.value::int + 1)::text
              RETURNING 1
            )
            SELECT earned, bought FROM paid`;
    if (!rows.length) throw fail(402, "Pas assez de pollen.");
    wallet = rows[0];
    transactionId = `pollen-${randomUUID()}`;
    await db`
      INSERT INTO purchases
        (transaction_id, player_id, product_id, card_id, boosters, price_cents, currency, country, provider)
      VALUES (${transactionId}, ${playerId}, ${item.productId}, ${item.card?.id ?? null},
              ${item.booster ? 1 : 0}, ${cost}, 'POLLEN', ${country}, 'pollen')`;
  } else {
    // Paiement en euros (simulé pour l'instant), puis inscription et remise du contenu
    ({ transactionId } = await verifyPayment(event, { provider, ...body }));
    await db.transaction([
      db`INSERT INTO purchases
           (transaction_id, player_id, product_id, card_id, boosters, price_cents, country, provider)
         VALUES (${transactionId}, ${playerId}, ${item.productId}, ${item.card?.id ?? null},
                 0, ${item.price}, ${country}, ${provider})`,
      item.card
        ? db`
            INSERT INTO collection (player_id, card_id, quantity, unlocked_at)
            VALUES (${playerId}, ${item.card.id}, 1, ${now})
            ON CONFLICT (player_id, card_id) DO UPDATE SET quantity = collection.quantity + 1`
        : db`UPDATE wallet SET bought = bought + ${item.pollen} WHERE player_id = ${playerId}`,
    ]);
  }

  return { success: true, transactionId, card: item.card ?? null, wallet };
});
