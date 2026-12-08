<template>
  <div class="collection-page">
    <header class="page-header">
      <h1 class="large-title">COLLECTION</h1>
      <p class="count-label">
        {{ ownedCount }} / {{ catalog.length || 100 }}
        <span v-if="shop" class="pollen-label">· {{ shop.pollen.balance }} POLLEN</span>
      </p>
      <div class="progress" role="progressbar" :aria-valuenow="ownedCount" :aria-valuemax="catalog.length">
        <div class="progress-fill" :style="{ width: `${progress}%` }" />
      </div>
    </header>

    <!-- Erreur -->
    <div v-if="fetchError" class="empty-state">
      <p class="empty-title">Erreur de chargement</p>
      <p class="empty-subtitle">{{ fetchError }}</p>
      <button class="cyber-button" @click="fetchCollection">RÉESSAYER</button>
    </div>

    <template v-else-if="loaded">
      <!-- Filtres par rareté -->
      <div class="filters">
        <button
          v-for="f in FILTERS"
          :key="f.key"
          class="filter-chip"
          :class="[`filter-chip--${f.key}`, { 'filter-chip--active': filter === f.key }]"
          @click="filter = f.key"
        >
          {{ f.label }}
        </button>
      </div>

      <p v-if="ownedCount === 0" class="empty-subtitle empty-hint">
        Ouvre ton premier booster pour remplir l'index.
      </p>

      <!-- Grille : cartes obtenues et cases vides en pointillés -->
      <div class="grid">
        <template v-for="slot in slots" :key="slot.id">
          <button
            v-if="slot.card"
            type="button"
            class="slot slot--owned"
            :class="{ 'slot--lifted': zoom.card?.id === slot.id }"
            :aria-label="slot.card.name"
            @click="openZoom(slot.card, $event)"
          >
            <ScarabCard :card="slot.card" />
            <span v-if="slot.card.quantity > 1" class="slot-count">×{{ slot.card.quantity }}</span>
          </button>
          <button
            v-else
            type="button"
            class="slot slot--empty"
            :aria-label="`${slot.id} non trouvée : acheter cette carte`"
            @click="openBuy(slot.id)"
          >
            <span class="slot-q">?</span>
            <span v-if="shop" class="slot-price">{{ slotPrice(slot.rarity) }}</span>
            <span class="slot-id">// {{ slot.id }}</span>
          </button>
        </template>
      </div>
    </template>

    <!-- Case vide touchée : la carte exacte, son prix, et l'achat -->
    <BuySheet
      :open="!!buy.card"
      kicker="// CARTE MANQUANTE"
      :title="buy.card?.name || ''"
      :subtitle="buy.card ? `${buy.card.scientific_name} · ${RARITY_LABELS[buy.card.rarity]}\nTU REÇOIS EXACTEMENT CETTE CARTE` : ''"
      :price="buy.card && eurosShown ? priceOf(buy.card.rarity) : ''"
      :available="!!shop?.payments.available"
      :simulated="shop?.payments.provider === 'simulated'"
      :busy="buy.busy"
      :error="buy.error"
      :pollen-price="buy.card && shop ? shop.pollen.cardCost[buy.card.rarity] : null"
      :pollen-balance="shop?.pollen.balance ?? 0"
      @close="closeBuy"
      @confirm="confirmBuy('simulated')"
      @confirm-pollen="confirmBuy('pollen')"
    >
      <div v-if="buy.card" class="buy-card">
        <ScarabCard :card="buy.card" />
      </div>
    </BuySheet>

    <!-- Carte touchée : elle s'avance en grand au centre, fond assombri -->
    <Teleport to="body">
      <div
        v-if="zoom.card"
        class="zoom-backdrop"
        :class="{ 'zoom-backdrop--open': zoom.open }"
        @click="closeZoom"
      >
        <div class="zoom-card" :style="zoomStyle" @transitionend.self="onZoomEnd">
          <div class="zoom-tilt" :style="zoomTiltStyle">
            <ScarabCard :card="zoom.card" :tilt="zoom.open ? tilt : { x: 0, y: 0 }" />
          </div>
        </div>
        <div class="zoom-info" :class="{ 'zoom-info--open': zoom.open }">
          <p class="zoom-description">{{ zoom.card.description }}</p>
          <p class="zoom-meta">
            // OBTENUE ×{{ zoom.card.quantity }}<template v-if="obtainedOn"> · {{ obtainedOn }}</template>
          </p>
          <!-- Doubles : on peut les détruire pour du pollen (on garde toujours un exemplaire) -->
          <div v-if="zoom.card.quantity > 1 && shop" class="dismantle" @click.stop>
            <button class="dismantle-btn" :disabled="dismantling" @click="dismantle(1)">
              DÉTRUIRE UN DOUBLE · +{{ shop.pollen.fromDuplicate[zoom.card.rarity] }} POLLEN
            </button>
            <button
              v-if="zoom.card.quantity > 2"
              class="dismantle-btn dismantle-btn--all"
              :disabled="dismantling"
              @click="dismantle('all')"
            >
              LES {{ zoom.card.quantity - 1 }} DOUBLES · +{{ (zoom.card.quantity - 1) * shop.pollen.fromDuplicate[zoom.card.rarity] }}
            </button>
          </div>
          <p v-if="dismantleMsg" class="dismantle-msg">{{ dismantleMsg }}</p>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
const api = useApi();
const collection = ref([]);
const catalog = ref([]);
const fetchError = ref(null);
const loaded = ref(false);
const filter = ref("all");

const FILTERS = [
  { key: "all", label: "TOUTES" },
  { key: "common", label: "COMMUNES" },
  { key: "rare", label: "RARES" },
  { key: "epic", label: "ÉPIQUES" },
  { key: "legendary", label: "LÉGEND." },
];

const owned = computed(() => new Map(collection.value.map((c) => [c.id, c])));
const ownedCount = computed(() => collection.value.length);
const progress = computed(() =>
  catalog.value.length ? (ownedCount.value / catalog.value.length) * 100 : 0,
);

const slots = computed(() =>
  catalog.value
    .filter((c) => filter.value === "all" || c.rarity === filter.value)
    .map((c) => ({ id: c.id, rarity: c.rarity, card: owned.value.get(c.id) || null })),
);

const fetchCollection = async () => {
  fetchError.value = null;
  try {
    const res = await api("/api/cards");
    collection.value = res.cards;
    catalog.value = res.catalog || res.cards.map(({ id, rarity }) => ({ id, rarity }));
    loaded.value = true;
  } catch (err) {
    fetchError.value = err?.statusMessage || "Impossible de contacter le serveur.";
  }
};

onMounted(fetchCollection);

// ── Achat d'une carte manquante (contenu connu, autorisé partout) ──
const RARITY_LABELS = {
  common: "COMMUNE",
  rare: "RARE",
  epic: "ÉPIQUE",
  legendary: "LÉGENDAIRE",
};
const shop = ref(null);
const payments = usePayments();
const buy = reactive({ card: null, busy: false, error: "" });

const fetchShop = async () => {
  try {
    shop.value = await api("/api/shop");
  } catch {
    shop.value = null;
  }
};
onMounted(fetchShop);

const priceOf = (rarity) =>
  shop.value ? formatPrice(shop.value.cardPrices[rarity], shop.value.currency) : "";
// App des stores sans achats intégrés : la case montre le prix en pollen
const eurosShown = useEurosShown();
const slotPrice = (rarity) =>
  eurosShown ? priceOf(rarity) : shop.value ? `${shop.value.pollen.cardCost[rarity]} POLLEN` : "";

const openBuy = (id) => {
  const card = catalog.value.find((c) => c.id === id);
  if (!card) return;
  buy.card = card;
  buy.error = "";
};

const closeBuy = () => {
  if (buy.busy) return;
  buy.card = null;
};

const confirmBuy = async (provider) => {
  buy.busy = true;
  buy.error = "";
  try {
    await payments.buy({ productId: "card", cardId: buy.card.id }, provider);
    await Promise.all([fetchCollection(), fetchShop()]);
    buy.busy = false;
    buy.card = null;
  } catch (e) {
    buy.error = e?.statusMessage || e?.data?.statusMessage || "Achat impossible.";
    buy.busy = false;
  }
};

// ── Carte en grand ──
// La carte part de sa case (position mesurée) et glisse jusqu'au centre.
const { tilt, requestGyro } = useTilt();
const zoom = reactive({ card: null, from: null, open: false });

const target = () => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.min(320, vw * 0.82, (vh - 220) * (315 / 440));
  const h = w * (440 / 315);
  return { left: (vw - w) / 2, top: Math.max(24, (vh - h) / 2 - 60), width: w };
};

const zoomStyle = computed(() => {
  const r = zoom.open ? target() : zoom.from;
  if (!r) return {};
  return { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px` };
});

// Légère rotation 3D de la carte en grand (souris ou gyroscope)
const zoomTiltStyle = computed(() =>
  zoom.open
    ? {
        transform: `perspective(900px) rotateX(${(-tilt.value.y * 6).toFixed(2)}deg) rotateY(${(tilt.value.x * 8).toFixed(2)}deg)`,
      }
    : {},
);

const obtainedOn = computed(() => {
  const d = zoom.card?.unlocked_at;
  return d ? new Date(d).toLocaleDateString("fr-FR") : "";
});

// ── Détruire des doubles pour du pollen ──
const dismantling = ref(false);
const dismantleMsg = ref("");
const dismantle = async (count) => {
  if (!zoom.card) return;
  dismantling.value = true;
  dismantleMsg.value = "";
  try {
    const res = await api("/api/shop/dismantle", {
      method: "POST",
      body: { cardId: zoom.card.id, count },
    });
    zoom.card.quantity = res.quantity;
    const c = collection.value.find((x) => x.id === zoom.card.id);
    if (c) c.quantity = res.quantity;
    if (shop.value) shop.value.pollen.balance = res.pollen;
    dismantleMsg.value = `+${res.gained} POLLEN`;
  } catch (e) {
    dismantleMsg.value = e?.statusMessage || "Impossible.";
  } finally {
    dismantling.value = false;
  }
};

const openZoom = (card, e) => {
  dismantleMsg.value = "";
  requestGyro();
  const r = e.currentTarget.getBoundingClientRect();
  zoom.from = { left: r.left, top: r.top, width: r.width };
  zoom.card = card;
  zoom.open = false;
  // Deux images : la carte s'affiche sur sa case, puis la transition démarre
  requestAnimationFrame(() => requestAnimationFrame(() => (zoom.open = true)));
};

const closeZoom = () => {
  if (!zoom.open) return;
  zoom.open = false;
};

// Fin du retour vers la case : on retire la carte
const onZoomEnd = (e) => {
  if (!zoom.open && e.propertyName === "width") zoom.card = null;
};

const onKey = (e) => {
  if (e.key === "Escape") closeZoom();
};
onMounted(() => window.addEventListener("keydown", onKey));
onUnmounted(() => window.removeEventListener("keydown", onKey));
</script>

<style scoped>
.collection-page {
  --green: #3cf98a;
  min-height: 100%;
  padding-top: calc(env(safe-area-inset-top, 0px) + 1.5rem);
  padding-left: calc(env(safe-area-inset-left, 0px) + 1.25rem);
  padding-right: calc(env(safe-area-inset-right, 0px) + 1.25rem);
  padding-bottom: 2rem;
}

.page-header {
  margin-bottom: 1.25rem;
}

.large-title {
  font-family: "Syne", sans-serif;
  font-size: clamp(1.4rem, 7vw, 2.1rem);
  font-weight: 800;
  letter-spacing: 0.02em;
  white-space: nowrap;
  margin: 0 0 0.35rem;
  color: #ffffff;
}

.count-label {
  font-family: "Space Mono", monospace;
  font-size: 0.62rem;
  color: #626773;
  letter-spacing: 0.18rem;
  margin: 0 0 0.6rem;
}

/* Barre de progression néon */
.progress {
  height: 3px;
  background: #22252a;
  border-radius: 2px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: var(--green);
  box-shadow: 0 0 10px var(--green);
  border-radius: 2px;
  transition: width 0.6s ease;
}

/* Filtres */
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.1rem;
}

.filter-chip {
  --c: #a0a6b0;
  font-family: "Space Mono", monospace;
  font-size: 0.55rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 0.45rem 0.6rem;
  border-radius: 3px;
  border: 1px solid color-mix(in srgb, var(--c) 70%, transparent);
  background: transparent;
  color: var(--c);
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}
.filter-chip--all {
  --c: #ffffff;
}
.filter-chip--rare {
  --c: #4fa3ff;
}
.filter-chip--epic {
  --c: #a774ff;
}
.filter-chip--legendary {
  --c: #e6c17b;
}
.filter-chip--active {
  background: var(--c);
  color: #08080a;
  box-shadow: 0 0 12px color-mix(in srgb, var(--c) 45%, transparent);
}

/* Grille 3 colonnes */
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.6rem;
  max-width: 560px;
  margin: 0 auto;
}

.slot {
  position: relative;
  aspect-ratio: 315 / 440;
  border-radius: 4.44% / 3.18%;
}

.slot--owned {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  text-align: left;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.15s ease;
}
.slot--owned:active {
  transform: scale(0.96);
}
/* La case reste vide pendant que sa carte est en grand */
.slot--lifted {
  visibility: hidden;
}

.slot-count {
  position: absolute;
  top: -5px;
  right: -5px;
  font-family: "Space Mono", monospace;
  font-size: 0.55rem;
  font-weight: 700;
  color: #08080a;
  background-color: #ffffff;
  padding: 1px 5px;
  border-radius: 3px;
}

.slot--empty {
  width: 100%;
  padding: 0;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: border-color 0.2s ease, transform 0.15s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 1px dashed #2a2d33;
  background: rgba(255, 255, 255, 0.015);
}

.slot-q {
  font-family: "Syne", sans-serif;
  font-weight: 800;
  font-size: 1.8rem;
  color: #2a2d33;
}

.pollen-label {
  color: #3cf98a;
}

.dismantle {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-top: 0.9rem;
}

.dismantle-btn {
  padding: 0.7rem 0.8rem;
  font-family: "Space Mono", monospace;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #3cf98a;
  background: rgba(60, 249, 138, 0.06);
  border: 1px solid #3cf98a88;
  border-radius: 4px;
  cursor: pointer;
}
.dismantle-btn--all {
  color: #a0a4ad;
  border-color: #3a3f47;
  background: transparent;
}
.dismantle-btn:disabled {
  opacity: 0.5;
}

.dismantle-msg {
  margin: 0.5rem 0 0;
  font-family: "Space Mono", monospace;
  font-size: 0.6rem;
  letter-spacing: 0.12em;
  color: #3cf98a;
}

.slot--empty:active {
  transform: scale(0.96);
  border-color: #3cf98a66;
}

.slot-price {
  margin-top: 0.3rem;
  font-family: "Space Mono", monospace;
  font-size: 0.55rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #3cf98a;
  opacity: 0.75;
}

.buy-card {
  width: min(210px, 52vw);
  margin: 0.4rem 0 0.2rem;
}

.slot-id {
  position: absolute;
  bottom: 8%;
  font-family: "Space Mono", monospace;
  font-size: 0.45rem;
  letter-spacing: 0.08em;
  color: #3a3f47;
}

/* ── Carte en grand ── */
.zoom-backdrop {
  position: fixed;
  inset: 0;
  z-index: 300;
  background: rgba(5, 5, 6, 0);
  backdrop-filter: blur(0);
  -webkit-backdrop-filter: blur(0);
  cursor: zoom-out;
  transition:
    background 0.35s ease,
    backdrop-filter 0.35s ease,
    -webkit-backdrop-filter 0.35s ease;
}
.zoom-backdrop--open {
  background: rgba(5, 5, 6, 0.86);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.zoom-card {
  position: fixed;
  transition:
    left 0.42s cubic-bezier(0.22, 1, 0.36, 1),
    top 0.42s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.zoom-tilt {
  transition: transform 0.12s ease-out;
  /* Pas de will-change : il fige la carte en image et rend les textes flous */
}

.zoom-info {
  position: fixed;
  left: 50%;
  bottom: calc(env(safe-area-inset-bottom, 0px) + 49px + 1.5rem);
  width: min(320px, 82vw);
  translate: -50% 12px;
  opacity: 0;
  transition:
    opacity 0.25s ease,
    translate 0.35s ease;
}
.zoom-info--open {
  opacity: 1;
  translate: -50% 0;
  transition-delay: 0.18s;
}

.zoom-description {
  margin: 0 0 0.6rem;
  font-size: 0.95rem;
  line-height: 1.4;
  color: #e0e2e5;
}

.zoom-meta {
  margin: 0;
  font-family: "Space Mono", monospace;
  font-size: 0.6rem;
  letter-spacing: 0.12em;
  color: #626773;
}

@media (prefers-reduced-motion: reduce) {
  .zoom-card,
  .zoom-tilt {
    transition: none;
  }
}

/* États vides */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  gap: 0.75rem;
  text-align: center;
}

.empty-title {
  font-family: "Syne", sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: #626773;
  margin: 0;
}

.empty-subtitle {
  font-size: 0.8rem;
  color: #626773;
  margin: 0;
  line-height: 1.5;
}

.empty-hint {
  margin-bottom: 1rem;
}
</style>
