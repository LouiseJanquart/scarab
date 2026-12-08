// Définition des raretés et de leurs pourcentages de chance (Poids total = 100)
const RARITIES = [
  { rarity: "common", weight: 60 },
  { rarity: "rare", weight: 25 },
  { rarity: "epic", weight: 12 },
  { rarity: "legendary", weight: 3 },
];

// Probabilités affichées avant l'achat d'un booster (exigence Apple et Google).
// Carte 1 : rare ou mieux garanti ; cartes 2 à 5 : probabilités normales.
const pct = (list, r) =>
  Math.round((r.weight / list.reduce((s, x) => s + x.weight, 0)) * 1000) / 10;

// 1a. Tirer une rareté parmi rare, epic, legendary uniquement
const RARITIES_GUARANTEED = RARITIES.filter((r) => r.rarity !== "common");

export const BOOSTER_ODDS = {
  cardsPerBooster: 5,
  firstCard: RARITIES_GUARANTEED.map((r) => ({
    rarity: r.rarity,
    percent: pct(RARITIES_GUARANTEED, r),
  })),
  otherCards: RARITIES.map((r) => ({ rarity: r.rarity, percent: pct(RARITIES, r) })),
};

function rollRarityAtLeastRare() {
  const totalWeight = RARITIES_GUARANTEED.reduce((sum, r) => sum + r.weight, 0);
  let random = Math.random() * totalWeight;
  for (const r of RARITIES_GUARANTEED) {
    if (random < r.weight) return r.rarity;
    random -= r.weight;
  }
  return "rare"; // Sécurité
}

// 1b. Déterminer une rareté au hasard selon les probabilités normales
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
  const pickedIds = new Set();

  for (let i = 0; i < cardCount; i++) {
    // La première carte est garantie rare ou plus
    const rolledRarity = i === 0 ? rollRarityAtLeastRare() : rollRarity();

    // On filtre par rareté ET on exclut les cartes déjà tirées dans ce booster
    let pool = availableCards.filter(
      (c) => c.rarity === rolledRarity && !pickedIds.has(c.id),
    );

    // Si jamais une rareté est vide en BDD (ex: pas encore de légendaire créée),
    // on bascule sur les communes pour éviter un crash
    if (pool.length === 0) {
      console.warn(
        `[Booster] Aucune carte de rareté "${rolledRarity}" en BDD, fallback sur "common".`,
      );
      pool = availableCards.filter(
        (c) => c.rarity === "common" && !pickedIds.has(c.id),
      );
    }

    // On pioche un insecte au hasard dans le pool final
    const randomCard = pool[Math.floor(Math.random() * pool.length)];
    boosterResult.push(randomCard);
    pickedIds.add(randomCard.id);
  }

  return boosterResult;
}
