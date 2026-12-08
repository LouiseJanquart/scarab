import { CARDS, CARDS_BY_ID } from "../utils/cards";
import { usePlayer, getPlayerState } from "../utils/db";

export default defineEventHandler(async (event) => {
  const { db, playerId } = await usePlayer(event);

  const state = await getPlayerState(db, playerId);
  const get = (key) => state[key] ?? null;

  // Stats depuis l'état du joueur
  const totalBoosters  = parseInt(get("stat_total_boosters")   ?? "0", 10);
  const streak         = parseInt(get("stat_streak")           ?? "0", 10);
  const bestStreak     = parseInt(get("stat_best_streak")      ?? "0", 10);
  const firstDate      = get("stat_first_booster_date");
  const pulledCommon   = parseInt(get("stat_pulled_common")    ?? "0", 10);
  const pulledRare     = parseInt(get("stat_pulled_rare")      ?? "0", 10);
  const pulledEpic     = parseInt(get("stat_pulled_epic")      ?? "0", 10);
  const pulledLegendary= parseInt(get("stat_pulled_legendary") ?? "0", 10);
  const totalPulled    = pulledCommon + pulledRare + pulledEpic + pulledLegendary;

  // Stats depuis la collection
  const collectionRows = (
    await db`SELECT card_id, quantity FROM collection WHERE player_id = ${playerId}`
  ).filter((r) => CARDS_BY_ID.has(r.card_id));

  const totalUnique    = collectionRows.length;
  const totalDuplicates= collectionRows.reduce((sum, r) => sum + Math.max(0, r.quantity - 1), 0);

  const uniqueByRarity = { common: 0, rare: 0, epic: 0, legendary: 0 };
  for (const row of collectionRows) {
    const rarity = CARDS_BY_ID.get(row.card_id).rarity;
    if (uniqueByRarity[rarity] !== undefined) uniqueByRarity[rarity]++;
  }

  // Catalogue total
  const catalogTotal = { common: 0, rare: 0, epic: 0, legendary: 0 };
  for (const card of CARDS) catalogTotal[card.rarity] = (catalogTotal[card.rarity] ?? 0) + 1;

  return {
    totalBoosters,
    totalPulled,
    totalUnique,
    totalDuplicates,
    firstDate,
    streak,
    bestStreak,
    pulled: { common: pulledCommon, rare: pulledRare, epic: pulledEpic, legendary: pulledLegendary },
    unique: uniqueByRarity,
    catalog: catalogTotal,
  };
});
