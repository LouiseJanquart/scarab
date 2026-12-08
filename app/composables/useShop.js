// Boutique côté app : pays du store, interrupteur de test et couche de paiement.

// ── Pays du compte store ──
// Plus tard : lu dans le « storefront » App Store / Google Play (plugin Capacitor).
// Pour l'instant : choisi dans le panneau dev, sinon déduit de la langue du téléphone.
const COUNTRY_KEY = "scarab-store-country";

export function useStoreCountry() {
  if (typeof window === "undefined") return "";
  const saved = localStorage.getItem(COUNTRY_KEY);
  if (saved) return saved;
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const l of langs) {
    const region = String(l || "").split("-")[1];
    if (region && /^[A-Za-z]{2}$/.test(region)) return region.toUpperCase();
  }
  // Pays inconnu : le serveur ne propose pas de boosters payants
  return "";
}

export function setStoreCountry(country) {
  if (country) localStorage.setItem(COUNTRY_KEY, country);
  else localStorage.removeItem(COUNTRY_KEY);
}

// ── Boosters en euros en test (mode dev seulement, le serveur vérifie la clé) ──
const PAID_KEY = "scarab-dev-paid-boosters";

export function useDevPaidBoosters() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(PAID_KEY) === "on";
}

export function setDevPaidBoosters(on) {
  if (on) localStorage.setItem(PAID_KEY, "on");
  else localStorage.removeItem(PAID_KEY);
}

// ── Euros affichés ? ──
// Dans l'app des stores, pas de prix en euros tant que les vrais achats intégrés
// (StoreKit / Play Billing) ne sont pas branchés : Apple et Google refusent un prix
// payable hors de leur système, et un bouton « bientôt disponible ». Le pollen reste.
// Le mode dev les garde, pour tester.
export function useEurosShown() {
  return !isNativeApp() || useDevMode();
}

// ── Prix ──
export function formatPrice(cents, currency = "EUR") {
  return new Intl.NumberFormat("fr-BE", { style: "currency", currency }).format(cents / 100);
}

// ── Couche de paiement ──
// Chaque fournisseur renvoie de quoi prouver le paiement au serveur.
// Aujourd'hui « simulated » ; demain « appstore » (StoreKit) et « playstore »
// (Google Play Billing) via Capacitor, sans toucher aux écrans.
const PROVIDERS = {
  simulated: {
    async pay() {
      return { provider: "simulated" };
    },
  },
};

export function usePayments() {
  const api = useApi();
  const provider = PROVIDERS.simulated;
  return {
    // product : { productId: "card", cardId } ou { productId: "booster-1" }
    // currency : "simulated" (euros, via le fournisseur) ou "pollen"
    async buy(product, currency = "simulated") {
      if (currency === "pollen") {
        return api("/api/shop/purchase", {
          method: "POST",
          body: { ...product, provider: "pollen" },
        });
      }
      const proof = await provider.pay(product);
      return api("/api/shop/purchase", { method: "POST", body: { ...product, ...proof } });
    },
  };
}
