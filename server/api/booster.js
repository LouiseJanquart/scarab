import { openBooster } from "../utils/booster";
import { CARDS } from "../utils/cards";
import { usePlayer, getPlayerState } from "../utils/db";

const MAX_BOOSTERS_PER_DAY = 5;
const CARDS_PER_BOOSTER = 5;

export default defineEventHandler(async (event) => {
  const { db, playerId } = await usePlayer(event);

  const todayStr = new Date().toISOString().split("T")[0];
  const method = event.node.req.method;

  const state = await getPlayerState(db, playerId);

  // Nombre de boosters déjà ouverts aujourd'hui
  const isToday = state.booster_date === todayStr;
  const openedToday = isToday ? parseInt(state.booster_count ?? "0", 10) : 0;
  const free = Math.max(0, MAX_BOOSTERS_PER_DAY - openedToday);
  // Boosters achetés : ils servent une fois les gratuits du jour épuisés
  const bonus = Math.max(0, parseInt(state.bonus_boosters ?? "0", 10));
  const remaining = free + bonus;

  if (method === "GET") {
    return {
      canOpen: remaining > 0,
      remaining,
      free,
      bonus,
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

    const draft = openBooster(CARDS.filter((c) => c.season === 1), CARDS_PER_BOOSTER);

    // On calcule le nouvel état puis on écrit tout d'un coup
    const updates = {};
    const getState = (key) => updates[key] ?? state[key] ?? null;

    // Compteur quotidien (gratuits d'abord), sinon on consomme un booster acheté
    const usesBonus = free === 0;
    if (usesBonus) {
      updates.bonus_boosters = String(bonus - 1);
    } else {
      updates.booster_date = todayStr;
      updates.booster_count = String(openedToday + 1);
    }

    // Total boosters ouverts à vie
    updates.stat_total_boosters = String(
      parseInt(getState("stat_total_boosters") ?? "0", 10) + 1,
    );

    // Date du premier booster
    if (!getState("stat_first_booster_date")) {
      updates.stat_first_booster_date = todayStr;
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
      updates.stat_streak = String(streak + 1);
      updates.stat_last_streak_date = todayStr;
    } else {
      // Série brisée ou premier jour
      updates.stat_streak = "1";
      updates.stat_last_streak_date = todayStr;
    }

    // Meilleur streak
    const bestStreak = parseInt(getState("stat_best_streak") ?? "0", 10);
    const newStreak = parseInt(getState("stat_streak"), 10);
    if (newStreak > bestStreak) updates.stat_best_streak = String(newStreak);

    // Compteurs de raretés tirées
    for (const card of draft) {
      const key = `stat_pulled_${card.rarity}`;
      updates[key] = String(parseInt(getState(key) ?? "0", 10) + 1);
    }

    // Espèces que le joueur n'avait pas encore (pour le récap « nouvelles espèces »)
    const draftIds = [...new Set(draft.map((c) => c.id))];
    const owned = await db`
      SELECT card_id FROM collection
      WHERE player_id = ${playerId} AND card_id = ANY(${draftIds}) AND quantity > 0`;
    const ownedIds = new Set(owned.map((r) => r.card_id));
    const seen = new Set();
    const booster = draft.map((card) => {
      const isNew = !ownedIds.has(card.id) && !seen.has(card.id);
      seen.add(card.id);
      return { ...card, isNew };
    });

    const now = new Date().toISOString();
    await db.transaction([
      ...Object.entries(updates).map(
        ([key, value]) => db`
          INSERT INTO player_state (player_id, key, value)
          VALUES (${playerId}, ${key}, ${value})
          ON CONFLICT (player_id, key) DO UPDATE SET value = EXCLUDED.value`,
      ),
      // Collection (gestion des doubles)
      ...draft.map(
        (card) => db`
          INSERT INTO collection (player_id, card_id, quantity, unlocked_at)
          VALUES (${playerId}, ${card.id}, 1, ${now})
          ON CONFLICT (player_id, card_id)
          DO UPDATE SET quantity = collection.quantity + 1`,
      ),
    ]);

    return {
      success: true,
      booster,
      remaining: remaining - 1,
      free: usesBonus ? 0 : free - 1,
      bonus: usesBonus ? bonus - 1 : bonus,
    };
  }
});
