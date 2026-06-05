<template>
  <div class="booster-page">
    <!-- Flash plein écran au moment de l'ouverture -->
    <div v-if="showFlash" class="tear-flash-overlay" />

    <!-- Compteur de boosters disponibles -->
    <div class="status-area">
      <p v-if="remaining > 0 || isTearing" class="remaining-label">
        {{ remaining }} / {{ max }} DISPONIBLE{{ remaining > 1 ? "S" : "" }}
      </p>
      <p v-else-if="!boosterCards.length" class="timer-locked-text">
        // PROCHAIN DROP DISPONIBLE DEMAIN
      </p>
    </div>

    <!-- Booster 3D CSS -->
    <div
      class="booster-scene"
      v-if="remaining > 0 && !boosterCards.length"
      @click="tearOpen"
    >
      <div
        class="booster"
        :class="{ tearing: isTearing }"
        :style="boosterTiltStyle"
      >
        <!-- Moitié haute (s'envole vers le haut au déchirement) -->
        <div class="booster-top">
          <div class="holo-layer" />
          <div class="booster-convex" />
          <div class="booster-top-shine" />
          <span class="booster-brand">SCARAB</span>
          <span class="booster-season-label">SAISON 01</span>
        </div>

        <!-- Ligne de perforation -->
        <div class="tear-line">
          <span v-for="i in 15" :key="i" class="perf" />
        </div>

        <!-- Corps principal -->
        <div class="booster-body">
          <div class="holo-layer" />
          <div class="booster-convex" />
          <span class="booster-art material-symbols-outlined holo-icon"
            >bug_report</span
          >
          <div class="booster-body-footer">
            <span class="booster-count">5 CARTES</span>
          </div>
        </div>
      </div>
    </div>

    <p
      v-if="remaining > 0 && !boosterCards.length"
      class="tap-hint-booster"
      :class="{ invisible: isTearing }"
    >
      APPUYER POUR OUVRIR
    </p>

    <!-- Overlay de révélation carte par carte -->
    <Transition name="reveal">
      <div
        v-if="boosterCards.length > 0"
        class="booster-reveal-overlay"
        @click="handleTap"
        @touchstart.passive="onTouchStart"
        @touchmove.passive="onTouchMove"
        @touchend="onTouchEnd"
      >
        <!-- Compteur de cartes restantes -->
        <p class="deck-counter" v-if="!isDeckEmpty">
          {{ boosterCards.length - currentCardIndex }} /
          {{ boosterCards.length }}
        </p>

        <!-- Pile de cartes -->
        <div class="deck-stage" v-if="!isDeckEmpty">
          <div
            v-for="(card, stackPos) in visibleStack"
            :key="currentCardIndex + stackPos"
            class="deck-slot"
            :class="{ 'flying-out': stackPos === 0 && flyingOut }"
            :style="slotStyle(stackPos)"
          >
            <!-- Carte du dessus : flip 3D -->
            <template v-if="stackPos === 0">
              <div class="card-3d-inner" :style="cardInnerStyle">
                <div
                  class="scarab-card deck-card card-face card-face-front"
                  :class="card.rarity"
                >
                  <span class="card-id">// {{ card.id }}</span>
                  <div class="image-area">
                    <span class="beetle-icon">🪲</span>
                  </div>
                  <div class="card-info">
                    <h2 class="card-name">{{ card.name }}</h2>
                    <p class="scientific-name">[{{ card.scientific_name }}]</p>
                  </div>
                  <div class="rarity-badge">
                    {{ card.rarity.toUpperCase() }}
                  </div>
                  <p class="swipe-hint">← SWIPE →</p>
                </div>
                <div
                  class="scarab-card deck-card card-face card-face-back"
                  :class="card.rarity"
                >
                  <span class="rarity-back">{{
                    card.rarity.toUpperCase()
                  }}</span>
                  <div class="description-area">
                    <p class="description-text">{{ card.description }}</p>
                  </div>
                  <p class="card-name-back">{{ card.name }}</p>
                </div>
              </div>
            </template>

            <!-- Cartes derrière : face simplifiée -->
            <template v-else>
              <div class="scarab-card deck-card" :class="card.rarity">
                <div class="image-area">
                  <span class="beetle-icon">🪲</span>
                </div>
              </div>
            </template>
          </div>
        </div>

        <!-- Footer -->
        <div class="reveal-footer">
          <template v-if="!isDeckEmpty">
            <p class="tap-hint">APPUYER POUR CONTINUER</p>
          </template>
          <template v-else>
            <button @click.stop="closeReveal" class="cyber-button">
              AJOUTER À L'INDEX
            </button>
          </template>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
const remaining = ref(0);
const max = ref(5);
const isTearing = ref(false);

// Gyroscope
const tiltX = ref(4); // rotateX par défaut
const tiltY = ref(-7); // rotateY par défaut

const boosterTiltStyle = computed(() => ({
  transform: `perspective(700px) rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg)`,
  transition: "transform 0.12s ease-out",
}));

const onDeviceOrientation = (e) => {
  // beta  : inclinaison avant/arrière (-180 à 180), 0 = à plat
  // gamma : inclinaison gauche/droite (-90 à 90),  0 = à plat
  const beta = e.beta ?? 0;
  const gamma = e.gamma ?? 0;
  // On centre autour de la position naturelle de tenu (beta≈45 sur mobile)
  const offsetBeta = beta - 45;
  const offsetGamma = gamma;
  // Plafonne et mappe sur une plage raisonnable (±25°)
  tiltX.value = Math.max(-25, Math.min(25, offsetBeta * 0.35));
  tiltY.value = Math.max(-25, Math.min(25, -offsetGamma * 0.45));
};
const showFlash = ref(false);
const boosterCards = ref([]);
const currentCardIndex = ref(0);
const flyingOut = ref(false);

// Flip 3D carte
const baseRotation = ref(0);
const liveRotation = ref(0);
const isDragging = ref(false);
let touchIsHorizontal = null;
let swipeHandled = false;
let startX = 0;
let startY = 0;

const isDeckEmpty = computed(
  () => currentCardIndex.value >= boosterCards.value.length,
);

const visibleStack = computed(() =>
  boosterCards.value.slice(currentCardIndex.value, currentCardIndex.value + 4),
);

const currentCard = computed(() => boosterCards.value[currentCardIndex.value]);

const cardInnerStyle = computed(() => ({
  transform: `rotateY(${liveRotation.value}deg)`,
  transition: isDragging.value
    ? "none"
    : "transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)",
}));

const slotStyle = (stackPos) => {
  if (stackPos === 0) return { zIndex: 10 };
  const ePos = flyingOut.value ? stackPos - 1 : stackPos;
  return {
    zIndex: 10 - stackPos,
    transform: `translateY(${ePos * -14}px) scale(${1 - ePos * 0.06})`,
    filter: `brightness(${1 - ePos * 0.14})`,
    transition: flyingOut.value
      ? "transform 0.3s ease, filter 0.3s ease"
      : "none",
  };
};

const fetchStatus = async () => {
  const res = await $fetch("/api/booster?bypass=true");
  remaining.value = res.remaining;
  max.value = res.max;
};

onMounted(() => {
  fetchStatus();
  if (typeof window !== "undefined" && "DeviceOrientationEvent" in window) {
    // iOS 13+ requiert une permission explicite
    if (typeof DeviceOrientationEvent.requestPermission === "function") {
      // On ne peut demander la permission que sur un geste utilisateur,
      // donc on l'attache au premier tap sur le booster
      window.__gyroPermissionNeeded = true;
    } else {
      window.addEventListener("deviceorientation", onDeviceOrientation, {
        passive: true,
      });
    }
  }
});

onUnmounted(() => {
  window.removeEventListener("deviceorientation", onDeviceOrientation);
});

// Ouvrir le booster : animation + fetch en parallèle
const tearOpen = async () => {
  if (isTearing.value || remaining.value === 0) return;
  // Demande permission gyro iOS 13+ au premier tap
  if (window.__gyroPermissionNeeded) {
    try {
      const perm = await DeviceOrientationEvent.requestPermission();
      if (perm === "granted") {
        window.addEventListener("deviceorientation", onDeviceOrientation, {
          passive: true,
        });
      }
    } catch {}
    window.__gyroPermissionNeeded = false;
  }
  isTearing.value = true;
  showFlash.value = true;
  setTimeout(() => {
    showFlash.value = false;
  }, 500);

  try {
    const [res] = await Promise.all([
      $fetch("/api/booster?bypass=true", { method: "POST" }),
      new Promise((resolve) => setTimeout(resolve, 700)),
    ]);
    if (res.success) {
      boosterCards.value = res.booster;
      currentCardIndex.value = 0;
      baseRotation.value = 0;
      liveRotation.value = 0;
      remaining.value = res.remaining;
    }
  } catch (err) {
    alert(err.statusMessage || "Erreur lors du drop");
  } finally {
    isTearing.value = false;
  }
};

// Swipe flip 3D
const onTouchStart = (e) => {
  if (flyingOut.value || isDeckEmpty.value) return;
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
  isDragging.value = false;
  touchIsHorizontal = null;
  swipeHandled = false;
};

const onTouchMove = (e) => {
  if (flyingOut.value || isDeckEmpty.value) return;
  const dx = e.touches[0].clientX - startX;
  const dy = e.touches[0].clientY - startY;
  if (touchIsHorizontal === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
    touchIsHorizontal = Math.abs(dx) > Math.abs(dy);
  }
  if (!touchIsHorizontal) return;
  isDragging.value = true;
  liveRotation.value =
    baseRotation.value + Math.max(-180, Math.min(180, dx * 0.65));
};

const onTouchEnd = (e) => {
  if (!isDragging.value) return;
  const dx = e.changedTouches[0].clientX - startX;
  isDragging.value = false;
  if (Math.abs(dx) > 50) {
    baseRotation.value += dx > 0 ? 180 : -180;
    swipeHandled = true;
  }
  liveRotation.value = baseRotation.value;
};

// Tap : envoie la carte vers la droite
const handleTap = () => {
  if (swipeHandled) {
    swipeHandled = false;
    return;
  }
  if (flyingOut.value || isDeckEmpty.value) return;
  flyingOut.value = true;
  setTimeout(() => {
    currentCardIndex.value++;
    baseRotation.value = 0;
    liveRotation.value = 0;
    flyingOut.value = false;
  }, 340);
};

const closeReveal = () => {
  boosterCards.value = [];
  currentCardIndex.value = 0;
  baseRotation.value = 0;
  liveRotation.value = 0;
};
</script>

<style scoped>
/* ── Page ── */
.booster-page {
  flex: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  padding: calc(env(safe-area-inset-top) + 1.5rem) 1.5rem 2rem;
}

/* ── Status ── */
.status-area {
  position: absolute;
  top: calc(env(safe-area-inset-top) + 1.2rem);
  left: 0;
  right: 0;
  text-align: center;
}

.remaining-label {
  font-size: 0.62rem;
  color: #3a3f47;
  letter-spacing: 0.18rem;
  font-weight: 700;
  margin: 0;
  text-transform: uppercase;
}

.timer-locked-text {
  font-size: 0.72rem;
  color: #bf6161;
  letter-spacing: 0.12rem;
  font-weight: 700;
  margin: 0;
}

/* ── Flash d'ouverture ── */
.tear-flash-overlay {
  position: fixed;
  inset: 0;
  background: radial-gradient(
    ellipse at center,
    rgba(255, 255, 255, 1) 0%,
    rgba(200, 215, 255, 0.7) 35%,
    transparent 70%
  );
  z-index: 999;
  pointer-events: none;
  animation: tearFlash 0.5s ease-out forwards;
}

@keyframes tearFlash {
  0% {
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

/* ── Scène booster (animation de flottement) ── */
.booster-scene {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  animation: float 4s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-11px);
  }
}

/* ── Booster ── */
.booster {
  width: 178px;
  display: flex;
  flex-direction: column;
  /* transform géré en inline style via le gyroscope */
  filter: drop-shadow(-10px 20px 30px rgba(0, 0, 0, 0.85))
    drop-shadow(0 0 0px rgba(80, 100, 220, 0));
  animation: boosterGlow 4s ease-in-out infinite;
  will-change: filter;
}

@keyframes boosterGlow {
  0% {
    filter: drop-shadow(-10px 20px 30px rgba(0, 0, 0, 0.85))
      drop-shadow(0 0 18px rgba(100, 80, 255, 0.35));
  }
  25% {
    filter: drop-shadow(-10px 20px 30px rgba(0, 0, 0, 0.85))
      drop-shadow(0 0 30px rgba(80, 180, 255, 0.55));
  }
  50% {
    filter: drop-shadow(-10px 20px 30px rgba(0, 0, 0, 0.85))
      drop-shadow(0 0 28px rgba(200, 80, 255, 0.5));
  }
  75% {
    filter: drop-shadow(-10px 20px 30px rgba(0, 0, 0, 0.85))
      drop-shadow(0 0 26px rgba(80, 220, 160, 0.45));
  }
  100% {
    filter: drop-shadow(-10px 20px 30px rgba(0, 0, 0, 0.85))
      drop-shadow(0 0 18px rgba(100, 80, 255, 0.35));
  }
}

/* Moitié haute */
.booster-top {
  width: 100%;
  height: 64px;
  background: linear-gradient(155deg, #1c2248 0%, #0d1124 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
}

/* Reflet diagonal dans le top */
.booster-top-shine {
  position: absolute;
  top: -10px;
  left: -30%;
  width: 60%;
  height: 150%;
  background: linear-gradient(
    105deg,
    transparent 30%,
    rgba(255, 255, 255, 0.06) 50%,
    transparent 70%
  );
  transform: skewX(-15deg);
  pointer-events: none;
}

.booster-brand {
  font-family: "Syne", sans-serif;
  font-size: 1.15rem;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: 0.32em;
  text-transform: uppercase;
  position: relative;
  z-index: 1;
}

.booster-season-label {
  font-size: 0.42rem;
  letter-spacing: 0.2em;
  color: rgba(255, 255, 255, 0.28);
  text-transform: uppercase;
  position: relative;
  z-index: 1;
}

/* Ligne de perforations */
.tear-line {
  width: 100%;
  height: 10px;
  background: linear-gradient(180deg, #0b0e1c 0%, #0d1022 100%);
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  padding: 0 5px;
  position: relative;
  z-index: 3;
}

.perf {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #08080a;
  flex-shrink: 0;
}

/* Corps */
.booster-body {
  width: 100%;
  height: 235px;
  background: linear-gradient(168deg, #0f1428 0%, #080b16 55%, #0c0f1e 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 1.4rem 0.8rem 1.1rem;
}

.booster-art {
  font-size: 5.5rem;
  line-height: 1;
  position: relative;
  z-index: 1;
  font-variation-settings:
    "FILL" 0,
    "wght" 200,
    "GRAD" 0,
    "opsz" 48;
}

.holo-icon {
  background: linear-gradient(
    135deg,
    #c080ff 0%,
    #80c8ff 22%,
    #80ffcc 44%,
    #ffe880 66%,
    #ff80c0 88%,
    #c080ff 100%
  );
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: holoIconShift 4s ease-in-out infinite;
}

@keyframes holoIconShift {
  0% {
    background-position: 0% 0%;
  }
  40% {
    background-position: 100% 60%;
  }
  70% {
    background-position: 50% 100%;
  }
  100% {
    background-position: 0% 0%;
  }
}

.booster-body-footer {
  position: relative;
  z-index: 1;
}

.booster-count {
  font-size: 0.5rem;
  letter-spacing: 0.2em;
  color: rgba(255, 255, 255, 0.22);
  text-transform: uppercase;
}

/* ── Couche holographique (partagée top + body) ── */
.holo-layer {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 2;
  background: linear-gradient(
    118deg,
    rgba(255, 30, 80, 0) 0%,
    rgba(255, 60, 60, 0.14) 18%,
    rgba(255, 200, 30, 0.16) 34%,
    rgba(40, 230, 80, 0.14) 50%,
    rgba(30, 140, 255, 0.16) 64%,
    rgba(160, 30, 255, 0.14) 80%,
    rgba(255, 30, 140, 0.12) 92%,
    rgba(255, 80, 60, 0) 100%
  );
  background-size: 100% 100%;
  mix-blend-mode: color-dodge;
  animation: holoShift 6s ease-in-out infinite;
}

/* ── Effet bombé / convexe ── */
.booster-convex {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 3;
  background: linear-gradient(
    to right,
    rgba(0, 0, 0, 0.65) 0%,
    rgba(0, 0, 0, 0.25) 14%,
    rgba(255, 255, 255, 0.04) 28%,
    rgba(255, 255, 255, 0.1) 48%,
    rgba(255, 255, 255, 0.04) 62%,
    rgba(0, 0, 0, 0.2) 80%,
    rgba(0, 0, 0, 0.55) 100%
  );
}

@keyframes holoShift {
  0% {
    filter: hue-rotate(0deg) brightness(0.85);
  }
  50% {
    filter: hue-rotate(180deg) brightness(1.2);
  }
  100% {
    filter: hue-rotate(360deg) brightness(0.85);
  }
}

/* ── Animation de déchirement ── */
.booster.tearing .booster-top {
  animation: tearTop 0.5s cubic-bezier(0.45, 0, 0.85, 0.15) forwards;
}
.booster.tearing .booster-body {
  animation: tearBody 0.5s cubic-bezier(0.45, 0, 0.85, 0.15) forwards;
}
.booster.tearing .tear-line {
  animation: tearLine 0.5s ease forwards;
}

@keyframes tearTop {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  12% {
    transform: translateY(-5px) rotate(-1.5deg);
    opacity: 1;
  }
  100% {
    transform: translateY(-170px) rotate(-20deg) translateX(-45px);
    opacity: 0;
  }
}

@keyframes tearBody {
  0% {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
  12% {
    transform: translateY(5px) scale(0.99);
    opacity: 1;
  }
  100% {
    transform: translateY(55px) scale(0.91);
    opacity: 0;
  }
}

@keyframes tearLine {
  0% {
    opacity: 1;
  }
  30% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

/* ── Tap hint sous le booster ── */
.tap-hint-booster {
  font-size: 0.58rem;
  letter-spacing: 0.22rem;
  color: #3a3f47;
  font-weight: 700;
  margin: 0;
  animation: pulse 2.5s ease-in-out infinite;
  transition: opacity 0.3s;
}

.tap-hint-booster.invisible {
  opacity: 0;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.45;
  }
  50% {
    opacity: 1;
  }
}

/* ── Overlay de révélation (inchangé) ── */
.booster-reveal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(5, 5, 6, 0.97);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  z-index: 150;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  padding: 2rem 1.5rem;
  cursor: pointer;
}

.deck-counter {
  font-size: 0.6rem;
  letter-spacing: 0.2rem;
  color: #3a3f47;
  font-weight: 700;
  margin: 0;
}

/* Pile */
.deck-stage {
  position: relative;
  height: calc(260px + 3 * 14px);
  width: 186px;
  margin-top: calc(3 * 14px);
}

.deck-slot {
  position: absolute;
  top: 0;
  left: 0;
  width: 186px;
  height: 260px;
}

.deck-slot.flying-out {
  animation: flyRight 0.34s cubic-bezier(0.4, 0, 1, 1) forwards;
  pointer-events: none;
}

@keyframes flyRight {
  from {
    transform: translateX(0) rotate(0deg);
    opacity: 1;
  }
  to {
    transform: translateX(130vw) rotate(22deg);
    opacity: 0;
  }
}

/* Flip 3D */
.card-3d-inner {
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
}

.deck-card {
  width: 100% !important;
  height: 100% !important;
}

.card-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  width: 100% !important;
  height: 100% !important;
}

.card-face-back {
  transform: rotateY(180deg);
  justify-content: center;
  gap: 0.75rem;
}

.swipe-hint {
  position: absolute;
  bottom: 28px;
  font-size: 0.45rem;
  letter-spacing: 0.15rem;
  color: #2a2e36;
  font-weight: 700;
  margin: 0;
}

.rarity-back {
  font-size: 0.5rem;
  letter-spacing: 0.15rem;
  color: #3a3f47;
  font-weight: 700;
}

.description-area {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 0 0.6rem;
}

.description-text {
  font-size: 0.72rem;
  color: #a0a6b0;
  text-align: center;
  line-height: 1.55;
  margin: 0;
  font-style: italic;
}

.card-name-back {
  font-size: 0.7rem;
  font-weight: 700;
  color: #4a4e57;
  margin: 0;
  text-align: center;
}

/* Footer */
.reveal-footer {
  min-height: 3rem;
  display: flex;
  align-items: center;
}

.tap-hint {
  font-size: 0.6rem;
  letter-spacing: 0.2rem;
  color: #3a3f47;
  font-weight: 700;
  margin: 0;
  animation: pulse 2s ease-in-out infinite;
}

/* Transition overlay */
.reveal-enter-active,
.reveal-leave-active {
  transition: opacity 0.25s ease;
}
.reveal-enter-from,
.reveal-leave-to {
  opacity: 0;
}
</style>
