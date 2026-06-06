import { openBooster } from "../utils/booster";

const MAX_BOOSTERS_PER_DAY = 5;
const CARDS_PER_BOOSTER = 5;

export default defineEventHandler(async (event) => {
  const db = useNitroApp().db;

  const todayStr = new Date().toISOString().split("T")[0];
  const method = event.node.req.method;

  const query = getQuery(event);

  // Récupère le nombre de boosters déjà ouverts aujourd'hui
  const dateRecord = db
    .prepare("SELECT value FROM user_state WHERE key = 'booster_date'")
    .get();
  const countRecord = db
    .prepare("SELECT value FROM user_state WHERE key = 'booster_count'")
    .get();

  const isToday = dateRecord?.value === todayStr;
  const openedToday = isToday ? parseInt(countRecord?.value ?? "0", 10) : 0;
  const remaining = Math.max(0, MAX_BOOSTERS_PER_DAY - openedToday);

  if (method === "GET") {
    return {
      canOpen: remaining > 0,
      remaining,
      max: MAX_BOOSTERS_PER_DAY,
    };
  }

  if (method === "POST") {
    if (remaining === 0) {
      throw createError({
        statusCode: 429,
        statusMessage: "Plus de boosters disponibles aujourd'hui.",
      });
    }

    const availableCards = db
      .prepare("SELECT * FROM cards WHERE season = 1")
      .all();
    const draft = openBooster(availableCards, CARDS_PER_BOOSTER);

    const runTransaction = db.transaction(() => {
      const upsert = (key, value) =>
        db
          .prepare(
            "INSERT OR REPLACE INTO user_state (key, value) VALUES (?, ?)",
          )
          .run(key, value);
      const getState = (key) =>
        db.prepare("SELECT value FROM user_state WHERE key = ?").get(key)
          ?.value ?? null;

      // Compteur quotidien
      upsert("booster_date", todayStr);
      upsert("booster_count", String(openedToday + 1));

      // Total boosters ouverts à vie
      const totalBoosters = parseInt(
        getState("stat_total_boosters") ?? "0",
        10,
      );
      upsert("stat_total_boosters", String(totalBoosters + 1));

      // Date du premier booster
      if (!getState("stat_first_booster_date")) {
        upsert("stat_first_booster_date", todayStr);
      }

      // Streak : jours consécutifs d'ouverture
      const lastStreakDate = getState("stat_last_streak_date");
      const streak = parseInt(getState("stat_streak") ?? "0", 10);
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];

      if (lastStreakDate === todayStr) {
        // Déjà compté aujourd'hui, on ne touche pas au streak
      } else if (lastStreakDate === yesterdayStr) {
        // Jour consécutif
        upsert("stat_streak", String(streak + 1));
        upsert("stat_last_streak_date", todayStr);
      } else {
        // Série brisée ou premier jour
        upsert("stat_streak", "1");
        upsert("stat_last_streak_date", todayStr);
      }

      // Meilleur streak
      const bestStreak = parseInt(getState("stat_best_streak") ?? "0", 10);
      const newStreak = parseInt(getState("stat_streak"), 10);
      if (newStreak > bestStreak) upsert("stat_best_streak", String(newStreak));

      // Compteurs de raretés tirées
      for (const card of draft) {
        const key = `stat_pulled_${card.rarity}`;
        const current = parseInt(getState(key) ?? "0", 10);
        upsert(key, String(current + 1));
      }

      // Collection
      const checkOwned = db.prepare(
        "SELECT quantity FROM user_collection WHERE card_id = ?",
      );
      const insertNew = db.prepare(
        "INSERT INTO user_collection (card_id, quantity, unlocked_at) VALUES (?, 1, ?)",
      );
      const updateQuantity = db.prepare(
        "UPDATE user_collection SET quantity = quantity + 1 WHERE card_id = ?",
      );

      const now = new Date().toISOString();
      for (const card of draft) {
        const owned = checkOwned.get(card.id);
        if (owned) {
          updateQuantity.run(card.id);
        } else {
          insertNew.run(card.id, now);
        }
      }
    });

    runTransaction();

    return {
      success: true,
      booster: draft,
      remaining: remaining - 1,
    };
  }
});
