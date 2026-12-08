import { CARDS_BY_ID } from "../utils/cards";
import { usePlayer } from "../utils/db";

export default defineEventHandler(async (event) => {
  const { db, playerId } = await usePlayer(event);

  // Collection réelle du joueur (gestion des doubles), avec le détail des cartes
  const rows = await db`
    SELECT card_id, quantity FROM collection
    WHERE player_id = ${playerId}
    ORDER BY card_id ASC`;

  const cards = rows
    .filter((r) => CARDS_BY_ID.has(r.card_id))
    .map((r) => ({ ...CARDS_BY_ID.get(r.card_id), quantity: r.quantity }));

  return {
    success: true,
    cards,
  };
});
