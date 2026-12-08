// Mode dev : remet à zéro une partie de l'état du joueur.
// Disponible uniquement avec `npm run dev`.
//
// body.target :
//   - "boosters"   → recharge les boosters du jour (efface le compteur et le temps d'attente)
//   - "collection" → vide la collection
//   - "stats"      → remet les statistiques à zéro (boosters ouverts, séries, tirages)
//   - "fill"       → donne un exemplaire de chaque carte du catalogue
//   - "all"        → tout réinitialiser (boosters + collection + stats)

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

  const db = useNitroApp().db;

  const resetBoosters = () =>
    db
      .prepare("DELETE FROM user_state WHERE key IN ('booster_date', 'booster_count')")
      .run();
  const resetCollection = () => db.prepare("DELETE FROM user_collection").run();
  const resetStats = () =>
    db.prepare("DELETE FROM user_state WHERE key LIKE 'stat\\_%' ESCAPE '\\'").run();
  const fillCollection = () =>
    db
      .prepare(
        `INSERT OR IGNORE INTO user_collection (card_id, quantity, unlocked_at)
         SELECT id, 1, ? FROM cards`,
      )
      .run(new Date().toISOString());

  db.transaction(() => {
    if (target === "boosters" || target === "all") resetBoosters();
    if (target === "collection" || target === "all") resetCollection();
    if (target === "stats" || target === "all") resetStats();
    if (target === "fill") fillCollection();
  })();

  return { success: true, target };
});
