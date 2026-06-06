export default defineEventHandler(() => {
  const db = useNitroApp().db;

  const get = (key) =>
    db.prepare("SELECT value FROM user_state WHERE key = ?").get(key)?.value ?? null;

  // Stats depuis user_state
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
  const collectionRows = db.prepare(`
    SELECT c.rarity, uc.quantity
    FROM user_collection uc
    JOIN cards c ON uc.card_id = c.id
  `).all();

  const totalUnique    = collectionRows.length;
  const totalDuplicates= collectionRows.reduce((sum, r) => sum + Math.max(0, r.quantity - 1), 0);

  const uniqueByRarity = { common: 0, rare: 0, epic: 0, legendary: 0 };
  for (const row of collectionRows) {
    if (uniqueByRarity[row.rarity] !== undefined) uniqueByRarity[row.rarity]++;
  }

  // Catalogue total
  const catalogRows = db.prepare(`
    SELECT rarity, COUNT(*) as total FROM cards GROUP BY rarity
  `).all();
  const catalogTotal = { common: 0, rare: 0, epic: 0, legendary: 0 };
  for (const row of catalogRows) catalogTotal[row.rarity] = row.total;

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
