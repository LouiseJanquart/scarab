// Ce que le joueur peut acheter : prix des cartes (euros et pollen), packs de pollen
// (hors Belgique, interrupteur allumé), coût d'un booster en pollen, probabilités,
// solde de pollen, et si le paiement en euros est possible.
import {
  CARD_PRICES,
  POLLEN_PACKS,
  POLLEN_FROM_DUPLICATE,
  POLLEN_CARD_COST,
  POLLEN_BOOSTER_COST,
  paidPollenRule,
  boosterOdds,
} from "../../utils/shop";
import { simulatedPaymentsAllowed } from "../../utils/payments";
import { isDevRequest } from "../../utils/dev";
import { usePlayer, getWallet } from "../../utils/db";

export default defineEventHandler(async (event) => {
  const { db, playerId } = await usePlayer(event);
  const wallet = await getWallet(db, playerId);
  const rule = paidPollenRule(event);
  return {
    country: rule.country,
    currency: "EUR",
    cardPrices: CARD_PRICES,
    // Probabilités : affichées avant tout achat de booster
    odds: boosterOdds(),
    pollen: {
      earned: wallet.earned,
      bought: wallet.bought,
      total: wallet.total,
      // Pollen utilisable pour un booster : en Belgique, seulement le pollen gagné
      forBoosters: rule.allowed ? wallet.total : wallet.earned,
      packs: rule.allowed ? POLLEN_PACKS : [],
      fromDuplicate: POLLEN_FROM_DUPLICATE,
      cardCost: POLLEN_CARD_COST,
      boosterCost: POLLEN_BOOSTER_COST,
    },
    // Pourquoi la vente de pollen est masquée (affiché seulement en mode dev)
    packsHiddenReason: isDevRequest(event) ? rule.reason : undefined,
    payments: {
      provider: "simulated",
      available: simulatedPaymentsAllowed(event),
    },
  };
});
