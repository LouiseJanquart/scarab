// Couche de paiement remplaçable.
// Aujourd'hui : achats simulés (aucun argent ne circule), réservés au mode dev
// ou au test (SIMULATED_PAYMENTS=on).
// Demain : "appstore" (StoreKit, reçu vérifié avec l'App Store Server API) et
// "playstore" (Google Play Billing, jeton vérifié avec la Play Developer API).
import { randomUUID } from "node:crypto";
import { isDevRequest } from "./dev";

export function simulatedPaymentsAllowed(event) {
  return process.env.SIMULATED_PAYMENTS === "on" || isDevRequest(event);
}

// Renvoie { provider, transactionId } si le paiement est valable, sinon lève une erreur.
export async function verifyPayment(event, { provider }) {
  if (provider === "simulated") {
    if (!simulatedPaymentsAllowed(event)) {
      throw createError({
        statusCode: 403,
        statusMessage: "Paiement bientôt disponible.",
      });
    }
    return { provider, transactionId: `sim-${randomUUID()}` };
  }
  throw createError({
    statusCode: 400,
    statusMessage: `Moyen de paiement non pris en charge : ${provider}.`,
  });
}
