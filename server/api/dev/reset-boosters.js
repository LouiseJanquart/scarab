import { usePlayer } from "../../utils/db";

export default defineEventHandler(async (event) => {
  if (process.env.NODE_ENV !== "development") {
    throw createError({ statusCode: 403, statusMessage: "Interdit." });
  }

  const { db, playerId } = await usePlayer(event);

  await db`
    DELETE FROM player_state
    WHERE player_id = ${playerId} AND key IN ('booster_date', 'booster_count')`;

  return { success: true };
});
