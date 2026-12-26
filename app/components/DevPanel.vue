<template>
  <div v-if="isDev" class="dev-panel">
    <button
      class="dev-toggle"
      :class="{ open }"
      aria-label="Mode dev"
      @click="open = !open"
    >
      DEV
    </button>

    <Transition name="dev-sheet">
      <div v-if="open" class="dev-sheet">
        <p class="dev-title">// MODE DEV</p>

        <button
          v-for="action in actions"
          :key="action.target"
          class="cyber-button dev-action"
          :class="{ danger: action.danger }"
          :disabled="busy"
          @click="run(action)"
        >
          {{ action.label }}
        </button>

        <!-- Boutique : simuler le pays du store et l'interrupteur des boosters payants -->
        <p class="dev-title dev-title--shop">// BOUTIQUE</p>
        <label class="dev-row">
          <span>PAYS DU STORE</span>
          <select v-model="country" class="dev-select" @change="applyShop">
            <option value="">AUTO ({{ autoCountry || "?" }})</option>
            <option v-for="c in COUNTRIES" :key="c" :value="c">{{ c }}</option>
          </select>
        </label>
        <label class="dev-row">
          <span>BOOSTERS EN EUROS (TEST)</span>
          <input v-model="paidBoosters" type="checkbox" @change="applyShop" />
        </label>
        <button class="cyber-button dev-action" :disabled="busy" @click="run({ target: 'pollen' })">
          ＋ 500 POLLEN
        </button>

        <button
          v-if="reminder.available"
          class="cyber-button dev-action"
          @click="testReminder"
        >
          NOTIFICATION DANS 10 S
        </button>

        <p v-if="message" class="dev-message">{{ message }}</p>
      </div>
    </Transition>
  </div>
</template>

<script setup>
const api = useApi();
const isDev = useDevMode();

const open = ref(false);
const busy = ref(false);
const message = ref("");

const actions = [
  { target: "boosters", label: "↺ RECHARGER LES BOOSTERS" },
  { target: "collection", label: "✕ VIDER LA COLLECTION" },
  { target: "stats", label: "✕ REMETTRE LES STATS À ZÉRO" },
  { target: "fill", label: "＋ DÉBLOQUER TOUTES LES CARTES" },
  {
    target: "all",
    label: "⚠ TOUT RÉINITIALISER",
    danger: true,
    confirm: "Tout réinitialiser (boosters, collection, stats) ?",
  },
];

// ── Boutique ──
const COUNTRIES = ["BE", "FR", "NL", "LU", "CH", "CA", "US"];
const country = ref(localStorage.getItem("scarab-store-country") || "");
const paidBoosters = ref(useDevPaidBoosters());
setStoreCountry("");
const autoCountry = useStoreCountry();
setStoreCountry(country.value);
const applyShop = () => {
  setStoreCountry(country.value);
  setDevPaidBoosters(paidBoosters.value);
  window.location.reload();
};

// ── Notifications ── (app iOS / Android seulement)
const reminder = useBoosterReminder();
const testReminder = async () => {
  try {
    await reminder.sendTest();
    message.value = "Programmée : quitte l'app et attends.";
  } catch (e) {
    message.value = e?.message || "Échec.";
  }
};

const run = async (action) => {
  if (action.confirm && !window.confirm(action.confirm)) return;
  busy.value = true;
  message.value = "";
  try {
    await api("/api/dev/reset", {
      method: "POST",
      body: { target: action.target },
    });
    // Recharge la page pour que l'écran courant relise l'état à jour
    window.location.reload();
  } catch (e) {
    message.value = e?.statusMessage || e?.message || "Échec.";
    busy.value = false;
  }
};
</script>

<style scoped>
.dev-panel {
  position: fixed;
  /* En bas à droite, au-dessus de la barre d'onglets (le haut porte le titre) */
  bottom: calc(4.25rem + env(safe-area-inset-bottom, 0px));
  right: 0.75rem;
  z-index: 1000;
  display: flex;
  flex-direction: column-reverse;
  align-items: flex-end;
  gap: 0.5rem;
}

.dev-toggle {
  font-family: "Space Mono", monospace;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.1rem;
  color: #f5b942;
  background: rgba(8, 8, 10, 0.9);
  border: 1px dashed #f5b94299;
  border-radius: 4px;
  padding: 0.3rem 0.5rem;
  cursor: pointer;
}

.dev-toggle.open {
  color: #e0e2e5;
  border-color: #626773;
}

.dev-sheet {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  width: 17rem;
  padding: 0.75rem;
  background: #111215;
  border: 1px solid #22252a;
  border-radius: 6px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
}

.dev-title {
  margin: 0 0 0.25rem;
  font-family: "Space Mono", monospace;
  font-size: 0.6rem;
  letter-spacing: 0.18rem;
  color: #3a3f47;
  font-weight: 700;
}

.dev-action {
  width: 100%;
  text-align: left;
  font-size: 0.62rem;
  padding: 0.55rem 0.75rem;
  color: #a0a4ad;
}

.dev-action.danger {
  color: #bf6161;
  border-color: #5a2c2c;
}

.dev-action.danger:hover:not(:disabled) {
  background-color: #bf6161;
  border-color: #bf6161;
  color: #08080a;
}

.dev-title--shop {
  margin-top: 0.6rem;
}

.dev-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-family: "Space Mono", monospace;
  font-size: 0.58rem;
  letter-spacing: 0.08em;
  color: #a0a4ad;
}

.dev-select {
  font-family: "Space Mono", monospace;
  font-size: 0.6rem;
  color: #e0e2e5;
  background: #08080a;
  border: 1px solid #3a3f47;
  border-radius: 3px;
  padding: 0.25rem;
}

.dev-message {
  margin: 0.25rem 0 0;
  font-size: 0.6rem;
  color: #bf6161;
}

.dev-sheet-enter-active,
.dev-sheet-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.dev-sheet-enter-from,
.dev-sheet-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
