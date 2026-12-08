// Mode dev : remet à zéro une partie de l'état du joueur.
// Disponible uniquement avec `npm run dev`.
//
// body.target :
//   - "boosters"   → recharge les boosters du jour (efface le compteur et le temps d'attente)
//   - "collection" → vide la collection
//   - "stats"      → remet les statistiques à zéro (boosters ouverts, séries, tirages)
//   - "fill"       → donne un exemplaire de chaque carte du catalogue
//   - "all"        → tout réinitialiser (boosters + collection + stats)
import { CARDS } from "../../utils/cards";
import { usePlayer } from "../../utils/db";

const TARGETS = ["boosters", "collection", "stats", "fill", "all"];

export default defineEventHandler(async (event) => {
  if (process.env.NODE_ENV !== "development") {
    throw createError({ statusCode: 403, statusMessage: "Interdit." });
  }

  const { target } = (await readBody(event)) ?? {};
  if (!TARGETS.includes(target)) {
    throw createError({
      statusCode: 400,
      statusMessage: `Cible inconnue. Attendu : ${TARGETS.join(", ")}.`,
    });
  }

  const { db, playerId } = await usePlayer(event);
  const queries = [];

  if (target === "boosters" || target === "all") {
    queries.push(db`
      DELETE FROM player_state
      WHERE player_id = ${playerId} AND key IN ('booster_date', 'booster_count')`);
  }
  if (target === "collection" || target === "all") {
    queries.push(db`DELETE FROM collection WHERE player_id = ${playerId}`);
  }
  if (target === "stats" || target === "all") {
    queries.push(db`
      DELETE FROM player_state
      WHERE player_id = ${playerId} AND key LIKE 'stat\_%'`);
  }
  if (target === "fill") {
    const now = new Date().toISOString();
    for (const card of CARDS) {
      queries.push(db`
        INSERT INTO collection (player_id, card_id, quantity, unlocked_at)
        VALUES (${playerId}, ${card.id}, 1, ${now})
        ON CONFLICT (player_id, card_id) DO NOTHING`);
    }
  }

  await db.transaction(queries);

  return { success: true, target };
});
