// Boutique : prix, produits et règles par pays.
// Décision du 08/12/2026 (docs/sortie/stores-et-boutique.md) :
//   - cartes individuelles en vente en euros partout (contenu connu) ;
//   - pollen gagné en détruisant des doubles : sert aux cartes et aux boosters, partout ;
//   - pollen vendu en euros partout SAUF en Belgique (il peut acheter des boosters,
//     donc ce serait une loot box), et seulement quand l'interrupteur PAID_POLLEN=on
//     est posé (après avis d'un avocat).
//   - le pollen acheté est compté à part : il n'achète jamais de booster en Belgique.
import { isDevRequest } from "./dev";
import { BOOSTER_ODDS } from "./booster";

// Prix en centimes d'euro. Plus tard : paliers de prix des stores.
export const CARD_PRICES = {
  common: 99,
  rare: 199,
  epic: 399,
  legendary: 799,
};

// Packs de pollen en euros (hors Belgique). Un booster coûte POLLEN_BOOSTER_COST.
export const POLLEN_PACKS = [
  { id: "pollen-250", pollen: 250, price: 499 },
  { id: "pollen-600", pollen: 600, price: 999 },
  { id: "pollen-1300", pollen: 1300, price: 1999 },
];

// Pays où le pollen n'est jamais vendu (et où le pollen acheté n'achète pas de booster).
export const NO_PAID_POLLEN = ["BE"];

// Pays du compte store du joueur. Pour l'instant envoyé par l'app (simulé) ;
// avec Apple et Google, il viendra du « storefront » vérifié dans le reçu.
export function storeCountry(event) {
  const c = String(getHeader(event, "x-store-country") || "").toUpperCase();
  return /^[A-Z]{2}$/.test(c) ? c : null;
}

// Interrupteur global de la vente de pollen (désactivé par défaut).
// En mode dev, l'en-tête x-dev-paid-pollen=on l'allume pour tester.
export function paidPollenSwitch(event) {
  if (process.env.PAID_POLLEN === "on") return true;
  return isDevRequest(event) && getHeader(event, "x-dev-paid-pollen") === "on";
}

// Le joueur peut-il acheter du pollen (et dépenser du pollen acheté en boosters) ?
// Renvoie aussi la raison (pour le mode dev).
export function paidPollenRule(event) {
  const country = storeCountry(event);
  if (!country) return { allowed: false, reason: "unknown-country", country };
  if (NO_PAID_POLLEN.includes(country))
    return { allowed: false, reason: "country", country };
  if (!paidPollenSwitch(event))
    return { allowed: false, reason: "switch-off", country };
  return { allowed: true, reason: null, country };
}

// Probabilités affichées avant tout achat de booster (règles Apple et Google).
export function boosterOdds() {
  return BOOSTER_ODDS;
}

// ── Pollen ──
// Deux soldes séparés (table wallet) :
//   - earned : gagné en détruisant des doubles. Pas de mise : il achète des boosters partout.
//   - bought : acheté en euros (hors Belgique). Il achète des cartes partout, mais des
//     boosters seulement là où la vente de pollen est autorisée.
// Une carte payée ne devient jamais du pollen gagné : on n'achète une carte que si la
// case est vide, et on ne détruit que les doubles (on garde toujours un exemplaire).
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
