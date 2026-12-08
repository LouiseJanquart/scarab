<template>
  <div class="collection-page">
    <header class="page-header">
      <h1 class="large-title">COLLECTION</h1>
      <p class="count-label">{{ ownedCount }} / {{ catalog.length || 100 }}</p>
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
          <NuxtLink
            v-if="slot.card"
            :to="`/collection/${slot.id}`"
            class="slot slot--owned"
            :aria-label="slot.card.name"
          >
            <ScarabCard :card="slot.card" />
            <span v-if="slot.card.quantity > 1" class="slot-count">×{{ slot.card.quantity }}</span>
          </NuxtLink>
          <div v-else class="slot slot--empty" :aria-label="`${slot.id} non trouvée`">
            <span class="slot-q">?</span>
            <span class="slot-id">// {{ slot.id }}</span>
          </div>
        </template>
      </div>
    </template>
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
    .map((c) => ({ id: c.id, card: owned.value.get(c.id) || null })),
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
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.15s ease;
}
.slot--owned:active {
  transform: scale(0.96);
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

.slot-id {
  position: absolute;
  bottom: 8%;
  font-family: "Space Mono", monospace;
  font-size: 0.45rem;
  letter-spacing: 0.08em;
  color: #3a3f47;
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
