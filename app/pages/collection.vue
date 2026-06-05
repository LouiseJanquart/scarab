<template>
  <div class="collection-page">
    <!-- Header iOS large title style -->
    <header class="page-header">
      <h1 class="large-title">Collection</h1>
      <p class="card-count-label" v-if="collection.length > 0">
        {{ collection.length }} spécimen{{ collection.length > 1 ? "s" : "" }}
      </p>
    </header>

    <!-- État vide -->
    <div v-if="collection.length === 0" class="empty-state">
      <span class="empty-icon">🪲</span>
      <p class="empty-title">Aucun spécimen</p>
      <p class="empty-subtitle">
        Ouvrez votre premier booster pour initialiser l'index.
      </p>
    </div>

    <!-- Grille de cartes -->
    <div v-else class="deck-container">
      <div
        v-for="item in collection"
        :key="item.id"
        class="scarab-card"
        :class="item.rarity"
      >
        <span class="card-id">// {{ item.id }}</span>
        <span class="card-count">x{{ item.quantity }}</span>
        <div class="image-area">
          <span class="beetle-icon">🪲</span>
        </div>
        <div class="card-info">
          <h2 class="card-name">{{ item.name }}</h2>
          <p class="scientific-name">[{{ item.scientific_name }}]</p>
        </div>
        <div class="rarity-badge">{{ item.rarity.toUpperCase() }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
const collection = ref([]);

const fetchCollection = async () => {
  const res = await $fetch("/api/cards");
  collection.value = res.cards;
};

onMounted(fetchCollection);
</script>

<style scoped>
.collection-page {
  min-height: 100%;
  padding: calc(env(safe-area-inset-top) + 3rem) 1.5rem 2rem;
}

.page-header {
  margin-bottom: 2rem;
}

.large-title {
  font-family: "Syne", sans-serif;
  font-size: 2.5rem;
  font-weight: 800;
  margin: 0 0 0.25rem;
  color: #ffffff;
}

.card-count-label {
  font-size: 0.75rem;
  color: #3a3f47;
  letter-spacing: 0.1rem;
  margin: 0;
  text-transform: uppercase;
}

/* État vide */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  gap: 0.75rem;
  text-align: center;
}

.empty-icon {
  font-size: 3rem;
  opacity: 0.3;
}

.empty-title {
  font-family: "Syne", sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: #3a3f47;
  margin: 0;
}

.empty-subtitle {
  font-size: 0.8rem;
  color: #22252a;
  margin: 0;
  max-width: 260px;
  line-height: 1.5;
}
</style>
