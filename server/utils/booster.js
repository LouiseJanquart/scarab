// Définition des raretés et de leurs pourcentages de chance (Poids total = 100)
const RARITIES = [
  { rarity: "common", weight: 60 },
  { rarity: "rare", weight: 25 },
  { rarity: "epic", weight: 12 },
  { rarity: "legendary", weight: 3 },
];

// 1. Déterminer une rareté au hasard selon les probabilités
function rollRarity() {
  const totalWeight = RARITIES.reduce((sum, r) => sum + r.weight, 0);
  let random = Math.random() * totalWeight;

  for (const r of RARITIES) {
    if (random < r.weight) {
      return r.rarity;
    }
    random -= r.weight;
  }
  return "common"; // Sécurité
}

// 2. Simuler l'ouverture d'un booster
// availableCards: la liste de toutes les cartes chargées depuis la BDD
// cardCount: le nombre de cartes par booster (3 par défaut)
export function openBooster(availableCards, cardCount = 3) {
  const boosterResult = [];

  for (let i = 0; i < cardCount; i++) {
    const rolledRarity = rollRarity();

    // On filtre le catalogue pour ne garder que les insectes de la rareté tirée
    let pool = availableCards.filter((c) => c.rarity === rolledRarity);

    // Si jamais une rareté est vide en BDD (ex: pas encore de légendaire créée),
    // on bascule sur les communes pour éviter un crash
    if (pool.length === 0) {
      pool = availableCards.filter((c) => c.rarity === "common");
    }

    // On pioche un insecte au hasard dans le pool final
    const randomCard = pool[Math.floor(Math.random() * pool.length)];
    boosterResult.push(randomCard);
  }

  return boosterResult;
}
