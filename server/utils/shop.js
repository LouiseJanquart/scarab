// Boutique : prix, produits et règles par pays.
// Décision du 08/12/2026 (docs/sortie/stores-et-boutique.md) :
//   - une seule monnaie, le pollen : gagné en détruisant des doubles, JAMAIS vendu.
//     Il achète des cartes et des boosters partout, Belgique comprise (pas de mise).
//   - en euros : cartes individuelles partout (contenu connu) ; boosters partout SAUF
//     en Belgique (loot boxes interdites), et seulement quand l'interrupteur
//     PAID_BOOSTERS=on est posé (après avis d'un avocat).
import { isDevRequest } from "./dev";
import { BOOSTER_ODDS } from "./booster";

// Prix en centimes d'euro. Plus tard : paliers de prix des stores.
export const CARD_PRICES = {
  common: 99,
  rare: 199,
  epic: 399,
  legendary: 799,
};

// Boosters en euros (hors Belgique, interrupteur allumé)
export const BOOSTER_PRODUCTS = [
  { id: "booster-1", boosters: 1, price: 199 },
  { id: "booster-5", boosters: 5, price: 799 },
];

// Pays où les boosters ne se vendent jamais en euros.
export const NO_PAID_BOOSTERS = ["BE"];

// Pays du compte store du joueur. Pour l'instant envoyé par l'app (simulé) ;
// avec Apple et Google, il viendra du « storefront » vérifié dans le reçu.
export function storeCountry(event) {
  const c = String(getHeader(event, "x-store-country") || "").toUpperCase();
  return /^[A-Z]{2}$/.test(c) ? c : null;
}

// Interrupteur global des boosters en euros (désactivé par défaut).
// En mode dev, l'en-tête x-dev-paid-boosters=on l'allume pour tester.
export function paidBoostersSwitch(event) {
  if (process.env.PAID_BOOSTERS === "on") return true;
  return isDevRequest(event) && getHeader(event, "x-dev-paid-boosters") === "on";
}

// Le joueur peut-il acheter des boosters en euros ? Renvoie aussi la raison (mode dev).
export function paidBoostersRule(event) {
  const country = storeCountry(event);
  if (!country) return { allowed: false, reason: "unknown-country", country };
  if (NO_PAID_BOOSTERS.includes(country))
    return { allowed: false, reason: "country", country };
  if (!paidBoostersSwitch(event))
    return { allowed: false, reason: "switch-off", country };
  return { allowed: true, reason: null, country };
}

// Probabilités affichées avant tout achat de booster (règles Apple et Google).
export function boosterOdds() {
  return BOOSTER_ODDS;
}

// ── Pollen : gagné en détruisant des doubles, jamais vendu ──
// On ne détruit que les doubles (on garde toujours un exemplaire), et une carte ne
// s'achète que si la case est vide : une carte payée ne devient jamais du pollen.
export const POLLEN_FROM_DUPLICATE = {
  common: 5,
  rare: 15,
  epic: 40,
  legendary: 100,
};

export const POLLEN_CARD_COST = {
  common: 40,
  rare: 100,
  epic: 250,
  legendary: 600,
};

export const POLLEN_BOOSTER_COST = 100;
