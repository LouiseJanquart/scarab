export default defineEventHandler((event) => {
  if (process.env.NODE_ENV !== "development") {
    throw createError({ statusCode: 403, statusMessage: "Interdit." });
  }

  const db = useNitroApp().db;

  db.prepare("DELETE FROM user_state WHERE key IN ('booster_date', 'booster_count')").run();

  return { success: true };
});
