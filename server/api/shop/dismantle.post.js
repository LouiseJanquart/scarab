// Détruire des doubles pour gagner du pollen.
// body : { cardId, count }  (count = nombre de doubles à détruire, "all" pour tous)
// On garde toujours au moins un exemplaire : seuls les doubles se détruisent.
import { CARDS_BY_ID } from "../../utils/cards";
import { usePlayer } from "../../utils/db";
import { POLLEN_FROM_DUPLICATE } from "../../utils/shop";

export default defineEventHandler(async (event) => {
  const { cardId, count = 1 } = (await readBody(event)) ?? {};
  const card = CARDS_BY_ID.get(cardId);
  if (!card) throw createError({ statusCode: 400, statusMessage: "Carte inconnue." });

  const { db, playerId } = await usePlayer(event);
  const [row] = await db`
    SELECT quantity FROM collection WHERE player_id = ${playerId} AND card_id = ${card.id}`;
  const duplicates = Math.max(0, (row?.quantity ?? 0) - 1);
  const n = count === "all" ? duplicates : Math.min(duplicates, Math.max(0, parseInt(count, 10) || 0));
  if (n === 0) throw createError({ statusCode: 409, statusMessage: "Aucun double à détruire." });

  const gain = n * POLLEN_FROM_DUPLICATE[card.rarity];

  // Retrait des doubles et crédit du pollen GAGNÉ dans une seule requête
  const rows = await db`
    WITH removed AS (
      UPDATE collection SET quantity = quantity - ${n}
      WHERE player_id = ${playerId} AND card_id = ${card.id} AND quantity - ${n} >= 1
      RETURNING quantity
    ), credited AS (
      INSERT INTO wallet (player_id, earned)
      SELECT ${playerId}, ${gain} FROM removed
      ON CONFLICT (player_id) DO UPDATE SET earned = wallet.earned + ${gain}
      RETURNING earned, bought
    )
    SELECT removed.quantity, credited.earned, credited.bought FROM removed, credited`;
  if (!rows.length) throw createError({ statusCode: 409, statusMessage: "Aucun double à détruire." });

  return {
    success: true,
    destroyed: n,
    gained: gain,
    quantity: rows[0].quantity,
    wallet: { earned: rows[0].earned, bought: rows[0].bought },
  };
});
