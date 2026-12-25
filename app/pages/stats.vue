<template>
  <div class="stats-page">
    <header class="page-header">
      <h1 class="large-title">Stats</h1>
    </header>

    <div v-if="stats" class="stats-content">
      <!-- Bloc principal -->
      <section class="stat-section">
        <div class="stat-grid">
          <div class="stat-card">
            <p class="stat-value">{{ stats.totalBoosters }}</p>
            <p class="stat-label">BOOSTERS OUVERTS</p>
          </div>
          <div class="stat-card">
            <p class="stat-value">{{ stats.totalPulled }}</p>
            <p class="stat-label">CARTES OBTENUES</p>
          </div>
          <div class="stat-card">
            <p class="stat-value">{{ stats.totalUnique }}</p>
            <p class="stat-label">SPÉCIMENS UNIQUES</p>
          </div>
          <div class="stat-card">
            <p class="stat-value">{{ stats.totalDuplicates }}</p>
            <p class="stat-label">DOUBLONS</p>
          </div>
        </div>
      </section>

      <!-- Streak -->
      <section class="stat-section">
        <h2 class="section-title">// SÉRIE</h2>
        <div class="stat-grid">
          <div class="stat-card stat-card--wide">
            <p class="stat-value stat-value--accent">{{ stats.streak }}</p>
            <p class="stat-label">JOURS CONSÉCUTIFS</p>
          </div>
          <div class="stat-card stat-card--wide">
            <p class="stat-value">{{ stats.bestStreak }}</p>
            <p class="stat-label">MEILLEURE SÉRIE</p>
          </div>
        </div>
        <p v-if="stats.firstDate" class="first-date">
          Premier booster le {{ formatDate(stats.firstDate) }}
        </p>
      </section>

      <!-- Raretés tirées -->
      <section class="stat-section">
        <h2 class="section-title">// TIRAGES PAR RARETÉ</h2>
        <div class="rarity-rows">
          <div class="rarity-row" v-for="r in rarities" :key="r.key">
            <div class="rarity-row-header">
              <span class="rarity-name" :class="r.key">{{ r.label }}</span>
              <span class="rarity-counts">
                {{ stats.pulled[r.key] }} tirées · {{ stats.unique[r.key] }} /
                {{ stats.catalog[r.key] }} uniques
              </span>
            </div>
            <div class="progress-bar">
              <div
                class="progress-fill"
                :class="r.key"
                :style="{
                  width: progressWidth(
                    stats.unique[r.key],
                    stats.catalog[r.key],
                  ),
                }"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Complétion globale -->
      <section class="stat-section">
        <h2 class="section-title">// COMPLÉTION S01</h2>
        <div class="completion-block">
          <p class="completion-value">{{ completionPct }}%</p>
          <div class="progress-bar progress-bar--large">
            <div
              class="progress-fill progress-fill--white"
              :style="{ width: completionPct + '%' }"
            />
          </div>
          <p class="completion-sub">
            {{ stats.totalUnique }} / {{ totalCatalog }} spécimens
          </p>
        </div>
      </section>
    </div>

    <!-- État vide -->
    <div v-else-if="!loading" class="empty-state">
      <span class="empty-icon">📊</span>
      <p class="empty-title">Aucune donnée</p>
      <p class="empty-subtitle">
        Ouvrez votre premier booster pour générer des statistiques.
      </p>
    </div>

    <!-- Réglage du rappel, accessible même quand il reste des boosters -->
    <ReminderToggle />
  </div>
</template>

<script setup>
const api = useApi();
const stats = ref(null);
const loading = ref(true);

const rarities = [
  { key: "legendary", label: "LÉGENDAIRE" },
  { key: "epic", label: "ÉPIQUE" },
  { key: "rare", label: "RARE" },
  { key: "common", label: "COMMUNE" },
];

const totalCatalog = computed(() =>
  stats.value
    ? Object.values(stats.value.catalog).reduce((s, v) => s + v, 0)
    : 0,
);

const completionPct = computed(() => {
  if (!stats.value || totalCatalog.value === 0) return 0;
  return Math.floor((stats.value.totalUnique / totalCatalog.value) * 100);
});

const progressWidth = (unique, total) => {
  if (!total) return "0%";
  return Math.floor((unique / total) * 100) + "%";
};

const formatDate = (dateStr) => {
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y}`;
};

onMounted(async () => {
  try {
    const res = await api("/api/stats");
    if (res.totalBoosters > 0) stats.value = res;
  } catch (e) {
    console.warn("[Stats] Erreur de chargement :", e);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.stats-page {
  min-height: 100%;
  padding-top: calc(env(safe-area-inset-top, 0px) + 1rem);
  padding-left: calc(env(safe-area-inset-left, 0px) + 1.5rem);
  padding-right: calc(env(safe-area-inset-right, 0px) + 1.5rem);
  padding-bottom: 2rem;
}

.page-header {
  margin-bottom: 2rem;
}

.large-title {
  font-family: "Syne", sans-serif;
  font-size: 2.5rem;
  font-weight: 800;
  margin: 0;
  color: #ffffff;
}

/* Sections */
.stat-section {
  margin-bottom: 2.5rem;
}

.section-title {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.18rem;
  color: #3a3f47;
  margin: 0 0 1rem;
}

/* Grille de stat cards */
.stat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.stat-card {
  background-color: #111215;
  border-radius: 10px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.stat-card--wide {
  grid-column: span 1;
}

.stat-value {
  font-family: "Syne", sans-serif;
  font-size: 2rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
  line-height: 1;
}

.stat-value--accent {
  color: #4caf82;
}

.stat-label {
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 0.12rem;
  color: #3a3f47;
  margin: 0;
}

/* Streak */
.first-date {
  font-size: 0.65rem;
  color: #3a3f47;
  margin: 0.75rem 0 0;
  letter-spacing: 0.05rem;
}

/* Raretés */
.rarity-rows {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.rarity-row-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.4rem;
}

.rarity-name {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.12rem;
  color: #4a4e57;
}

.rarity-name.legendary {
  color: #e6c17b;
}
.rarity-name.epic {
  color: #7b61a3;
}
.rarity-name.rare {
  color: #5b8fd4;
}
.rarity-name.common {
  color: #4a4e57;
}

.rarity-counts {
  font-size: 0.55rem;
  color: #3a3f47;
  letter-spacing: 0.05rem;
}

/* Barres de progression */
.progress-bar {
  height: 4px;
  background-color: #1e2126;
  border-radius: 2px;
  overflow: hidden;
}

.progress-bar--large {
  height: 6px;
  border-radius: 3px;
}

.progress-fill {
  height: 100%;
  border-radius: inherit;
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.progress-fill.legendary {
  background-color: #e6c17b;
}
.progress-fill.epic {
  background-color: #7b61a3;
}
.progress-fill.rare {
  background-color: #5b8fd4;
}
.progress-fill.common {
  background-color: #4a4e57;
}
.progress-fill--white {
  background-color: #ffffff;
}

/* Complétion */
.completion-block {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.completion-value {
  font-family: "Syne", sans-serif;
  font-size: 3rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
  line-height: 1;
}

.completion-sub {
  font-size: 0.65rem;
  color: #3a3f47;
  margin: 0;
  letter-spacing: 0.05rem;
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
