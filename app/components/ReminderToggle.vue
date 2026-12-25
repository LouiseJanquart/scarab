<template>
  <!-- Rappel « nouveaux boosters » : dans l'app des stores seulement -->
  <div v-if="available" class="reminder">
    <button
      class="reminder-btn"
      :class="{ 'reminder-btn--on': enabled }"
      role="switch"
      :aria-checked="enabled"
      :disabled="busy"
      @click="toggle"
    >
      {{ enabled ? "✓ RAPPEL ACTIVÉ" : "ME PRÉVENIR DES NOUVEAUX BOOSTERS" }}
    </button>
    <p v-if="blocked" class="reminder-hint">
      Notifications bloquées : autorise-les dans les réglages du téléphone.
    </p>
    <p v-else-if="enabled" class="reminder-hint">
      À {{ REMINDER_HOUR }} h, quand tes boosters sont arrivés. Touche pour couper.
    </p>
  </div>
</template>

<script setup>
const { available, enabled, blocked, busy, toggle } = useBoosterReminder();
</script>

<style scoped>
.reminder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.8rem;
}

.reminder-btn {
  min-height: 44px;
  padding: 0.7rem 1.2rem;
  font-family: "Space Mono", monospace;
  font-size: 0.62rem;
  letter-spacing: 0.1em;
  color: #c4c7cd;
  background: transparent;
  border: 1px solid #3a3f47;
  border-radius: 4px;
  cursor: pointer;
}

.reminder-btn--on {
  color: #3cf98a;
  border-color: rgba(60, 249, 138, 0.45);
}

.reminder-btn:disabled {
  opacity: 0.5;
}

.reminder-hint {
  max-width: 17rem;
  margin: 0;
  font-size: 0.7rem;
  line-height: 1.4;
  text-align: center;
  color: #8a8f99;
}
</style>
