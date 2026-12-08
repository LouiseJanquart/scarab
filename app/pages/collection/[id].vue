<template>
  <div class="detail-page" @click.once="requestGyro">
    <NuxtLink to="/collection" class="back-link">‹ Collection</NuxtLink>

    <div v-if="fetchError" class="detail-msg">{{ fetchError }}</div>
    <div v-else-if="loaded && !card" class="detail-msg">
      Tu n'as pas encore trouvé ce spécimen.
    </div>

    <template v-else-if="card">
      <!-- Grande carte : l'insecte monte avec la parallaxe, la carte s'incline -->
      <div class="detail-card" :style="cardStyle">
        <ScarabCard :card="card" :tilt="tilt" />
      </div>

      <p class="detail-description">{{ card.description }}</p>
      <p class="detail-meta">// OBTENUE ×{{ card.quantity }}<template v-if="obtainedOn"> · {{ obtainedOn }}</template></p>
    </template>
  </div>
</template>

<script setup>
const route = useRoute();
const api = useApi();
const { tilt, requestGyro } = useTilt();

const card = ref(null);
const loaded = ref(false);
const fetchError = ref(null);

const obtainedOn = computed(() => {
  const d = card.value?.unlocked_at;
  return d ? new Date(d).toLocaleDateString("fr-FR") : "";
});

// Légère rotation 3D de la carte entière, en plus de la parallaxe interne
const cardStyle = computed(() => ({
  transform: `perspective(900px) rotateX(${(-tilt.value.y * 6).toFixed(2)}deg) rotateY(${(tilt.value.x * 8).toFixed(2)}deg)`,
}));

onMounted(async () => {
  try {
    const res = await api("/api/cards");
    card.value = res.cards.find((c) => c.id === route.params.id) || null;
  } catch (err) {
    fetchError.value = err?.statusMessage || "Impossible de contacter le serveur.";
  }
  loaded.value = true;
});
</script>

<style scoped>
.detail-page {
  min-height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.1rem;
  padding: calc(env(safe-area-inset-top, 0px) + 1.25rem) 1.5rem 2rem;
}

.back-link {
  align-self: flex-start;
  font-size: 0.85rem;
  color: #a0a6b0;
  text-decoration: none;
}
.back-link:hover {
  color: #ffffff;
}

.detail-card {
  width: min(320px, 82vw, calc((100dvh - 300px) * 0.716));
  transition: transform 0.12s ease-out;
  will-change: transform;
}

.detail-description {
  max-width: 320px;
  margin: 0.3rem 0 0;
  font-size: 1rem;
  line-height: 1.4;
  color: #e0e2e5;
}

.detail-meta {
  max-width: 320px;
  width: 100%;
  margin: 0;
  font-family: "Space Mono", monospace;
  font-size: 0.6rem;
  letter-spacing: 0.12em;
  color: #626773;
}

.detail-msg {
  margin-top: 30vh;
  color: #626773;
  font-size: 0.9rem;
}

@media (prefers-reduced-motion: reduce) {
  .detail-card {
    transform: none !important;
  }
}
</style>
