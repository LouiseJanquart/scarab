// Ce que le joueur peut acheter : prix des cartes (euros et pollen), boosters en euros
// (hors Belgique, interrupteur allumé), booster en pollen, probabilités, solde de
// pollen, et si le paiement en euros est possible.
import {
  CARD_PRICES,
  BOOSTER_PRODUCTS,
  POLLEN_FROM_DUPLICATE,
  POLLEN_CARD_COST,
  POLLEN_BOOSTER_COST,
  paidBoostersRule,
  boosterOdds,
} from "../../utils/shop";
import { simulatedPaymentsAllowed } from "../../utils/payments";
import { isDevRequest } from "../../utils/dev";
import { usePlayer, getPollen } from "../../utils/db";

export default defineEventHandler(async (event) => {
  const { db, playerId } = await usePlayer(event);
  const rule = paidBoostersRule(event);
  return {
    country: rule.country,
    currency: "EUR",
    cardPrices: CARD_PRICES,
    boosters: rule.allowed ? BOOSTER_PRODUCTS : [],
    // Probabilités : affichées avant tout achat de booster (euros ou pollen)
    odds: boosterOdds(),
    // Pourquoi les boosters en euros sont masqués (affiché seulement en mode dev)
    boostersHiddenReason: isDevRequest(event) ? rule.reason : undefined,
    pollen: {
      balance: await getPollen(db, playerId),
      fromDuplicate: POLLEN_FROM_DUPLICATE,
      cardCost: POLLEN_CARD_COST,
      boosterCost: POLLEN_BOOSTER_COST,
    },
    payments: {
      provider: "simulated",
      available: simulatedPaymentsAllowed(event),
    },
  };
});
