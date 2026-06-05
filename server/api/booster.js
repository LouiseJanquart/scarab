import Database from "better-sqlite3";
import { join } from "path";
import { openBooster } from "../utils/booster";

const MAX_BOOSTERS_PER_DAY = 500;
const CARDS_PER_BOOSTER = 5;

export default defineEventHandler(async (event) => {
  const dbPath = join(process.cwd(), "scarab.db");
  const db = new Database(dbPath);

  const todayStr = new Date().toISOString().split("T")[0];
  const method = event.node.req.method;

  const query = getQuery(event);
  const bypassTimer = query.bypass === "true";

  // Récupère le nombre de boosters déjà ouverts aujourd'hui
  const dateRecord = db
    .prepare("SELECT value FROM user_state WHERE key = 'booster_date'")
    .get();
  const countRecord = db
    .prepare("SELECT value FROM user_state WHERE key = 'booster_count'")
    .get();

  const isToday = dateRecord?.value === todayStr;
  const openedToday = isToday ? parseInt(countRecord?.value ?? "0", 10) : 0;
  const remaining = bypassTimer
    ? MAX_BOOSTERS_PER_DAY
    : Math.max(0, MAX_BOOSTERS_PER_DAY - openedToday);

  if (method === "GET") {
    return {
      canOpen: remaining > 0,
      remaining,
      max: MAX_BOOSTERS_PER_DAY,
    };
  }

  if (method === "POST") {
    if (!bypassTimer && remaining === 0) {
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
      if (!bypassTimer) {
        // Remet le compteur à jour pour aujourd'hui
        db.prepare(
          "INSERT OR REPLACE INTO user_state (key, value) VALUES ('booster_date', ?)",
        ).run(todayStr);
        db.prepare(
          "INSERT OR REPLACE INTO user_state (key, value) VALUES ('booster_count', ?)",
        ).run(String(openedToday + 1));
      }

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
      remaining: bypassTimer ? MAX_BOOSTERS_PER_DAY : remaining - 1,
    };
  }
});
