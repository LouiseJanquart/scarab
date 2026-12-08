<template>
  <!-- Feuille d'achat : contenu exact, prix, bouton. Partagée par la Collection
       (carte au choix) et l'écran Boosters (boosters supplémentaires). -->
  <Teleport to="body">
    <Transition name="buy">
      <div v-if="open" class="buy-backdrop" @click.self="!busy && $emit('close')">
        <div class="buy-sheet" role="dialog" aria-modal="true" :aria-label="title">
          <p class="buy-kicker">{{ kicker }}</p>
          <slot />
          <h2 class="buy-title">{{ title }}</h2>
          <p v-if="subtitle" class="buy-subtitle">{{ subtitle }}</p>
          <slot name="details" />

          <p v-if="simulated && available" class="buy-note">// ACHAT SIMULÉ · AUCUN PAIEMENT RÉEL</p>
          <p v-if="error" class="buy-error">{{ error }}</p>

          <!-- Paiement en pollen (monnaie gagnée en jouant) -->
          <button
            v-if="pollenPrice !== null"
            class="buy-button buy-button--pollen"
            :disabled="busy || pollenBalance < pollenPrice"
            @click="$emit('confirm-pollen')"
          >
            {{ actionLabel }} · {{ pollenPrice }} POLLEN
          </button>
          <p v-if="pollenPrice !== null" class="buy-balance">
            TU AS {{ pollenBalance }} POLLEN<template v-if="pollenBalance < pollenPrice">
              · IL T'EN MANQUE {{ pollenPrice - pollenBalance }}</template>
          </p>

          <!-- Paiement en euros -->
          <button
            v-if="price"
            class="buy-button"
            :disabled="busy || !available"
            @click="$emit('confirm')"
          >
            <template v-if="!available">EN EUROS · BIENTÔT DISPONIBLE</template>
            <template v-else-if="busy">PAIEMENT…</template>
            <template v-else>{{ actionLabel }} · {{ price }}</template>
          </button>
          <slot name="after" />
          <button class="buy-cancel" :disabled="busy" @click="$emit('close')">ANNULER</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
defineProps({
  open: { type: Boolean, default: false },
  kicker: { type: String, default: "// BOUTIQUE" },
  title: { type: String, required: true },
  subtitle: { type: String, default: "" },
  price: { type: String, default: "" },
  actionLabel: { type: String, default: "ACHETER" },
  available: { type: Boolean, default: false },
  simulated: { type: Boolean, default: true },
  busy: { type: Boolean, default: false },
  error: { type: String, default: "" },
  pollenPrice: { type: Number, default: null },
  pollenBalance: { type: Number, default: 0 },
});
defineEmits(["close", "confirm", "confirm-pollen"]);
</script>

<style scoped>
.buy-backdrop {
  --green: #3cf98a;
  position: fixed;
  inset: 0;
  z-index: 400;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: rgba(5, 5, 6, 0.82);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.buy-sheet {
  width: min(440px, 100%);
  max-height: 92dvh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55rem;
  padding: 1.25rem 1.25rem calc(env(safe-area-inset-bottom, 0px) + 1.25rem);
  background: #0d0e11;
  border: 1px solid #22252a;
  border-bottom: none;
  border-radius: 14px 14px 0 0;
  box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.6);
}

.buy-kicker {
  align-self: flex-start;
  margin: 0;
  font-family: "Space Mono", monospace;
  font-size: 0.58rem;
  letter-spacing: 0.18rem;
  color: var(--green);
}

.buy-title {
  margin: 0.4rem 0 0;
  font-family: "Syne", sans-serif;
  font-size: 1.3rem;
  font-weight: 800;
  color: #ffffff;
  text-align: center;
}

.buy-subtitle {
  margin: 0;
  font-family: "Space Mono", monospace;
  font-size: 0.6rem;
  letter-spacing: 0.1em;
  color: #8a8f99;
  text-align: center;
  line-height: 1.6;
}

.buy-note {
  margin: 0.2rem 0 0;
  font-family: "Space Mono", monospace;
  font-size: 0.55rem;
  letter-spacing: 0.12em;
  color: #f5b942;
}

.buy-error {
  margin: 0;
  font-size: 0.75rem;
  color: #bf6161;
}

.buy-button {
  width: 100%;
  margin-top: 0.4rem;
  padding: 0.95rem 1rem;
  font-family: "Space Grotesk", sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.1rem;
  color: #08080a;
  background: var(--green);
  border: none;
  border-radius: 4px;
  box-shadow: 0 0 18px rgba(60, 249, 138, 0.35);
  cursor: pointer;
  transition: transform 0.12s ease, opacity 0.2s ease;
}
.buy-button:active:not(:disabled) {
  transform: scale(0.98);
}
.buy-button:disabled {
  opacity: 0.45;
  box-shadow: none;
  cursor: not-allowed;
}

.buy-button--pollen {
  color: var(--green);
  background: transparent;
  border: 1px solid var(--green);
  box-shadow: 0 0 12px rgba(60, 249, 138, 0.15);
}

.buy-balance {
  margin: 0;
  font-family: "Space Mono", monospace;
  font-size: 0.55rem;
  letter-spacing: 0.1em;
  color: #626773;
}

.buy-subtitle {
  white-space: pre-line;
}

.buy-cancel {
  width: 100%;
  padding: 0.7rem;
  font-family: "Space Mono", monospace;
  font-size: 0.62rem;
  letter-spacing: 0.15rem;
  color: #626773;
  background: transparent;
  border: 1px solid #22252a;
  border-radius: 4px;
  cursor: pointer;
}

.buy-enter-active,
.buy-leave-active {
  transition: opacity 0.25s ease;
}
.buy-enter-active .buy-sheet,
.buy-leave-active .buy-sheet {
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.buy-enter-from,
.buy-leave-to {
  opacity: 0;
}
.buy-enter-from .buy-sheet,
.buy-leave-to .buy-sheet {
  transform: translateY(40px);
}
@media (prefers-reduced-motion: reduce) {
  .buy-enter-active .buy-sheet,
  .buy-leave-active .buy-sheet {
    transition: none;
  }
}
</style>
