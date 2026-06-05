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
        <!-- Couches globales sur tout le booster -->
        <div class="booster-volume" />

        <!-- Couche holographique -->
        <div class="holo-layer" :style="holoStyle" />
        <div class="holo-glare" :style="holoStyle" />

        <!-- Booster unifié (top + body fusionnés) -->
        <div class="booster-top">
          <span class="booster-brand">SCARAB</span>
          <span class="booster-season-label">SAISON 01</span>
        </div>

        <!-- Corps principal -->
        <div class="booster-body">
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

// Position de l'image holo pilotée par le gyroscope/souris
// Seul le X est piloté en inline, le Y est laissé à l'animation CSS
const holoStyle = computed(() => {
  // Plage réduite : 47% à 53% pour matcher l'amplitude du float
  const px = 30 + ((tiltY.value + 25) / 50) * 40;
  return {
    backgroundPositionX: `${px}%`,
  };
});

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

// Suivi de la souris actif ou non
const isHovered = ref(false);

// Mouse tracking sur tout l'écran (desktop)
const onMouseMove = (e) => {
  isHovered.value = true;
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / (window.innerWidth / 2); // -1 à +1
  const dy = (e.clientY - cy) / (window.innerHeight / 2); // -1 à +1
  tiltY.value = dx * 18;
  tiltX.value = -dy * 12;
};

onMounted(() => {
  fetchStatus();
  if (typeof window !== "undefined") {
    // Sur desktop, on active le tracking souris
    // Sur mobile, matchMedia pointer:coarse = pas de souris fine
    const hasMouse = window.matchMedia("(pointer: fine)").matches;
    if (hasMouse) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      isHovered.value = true;
    }
  }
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
  window.removeEventListener("mousemove", onMouseMove);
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

/* ── Scène booster (animation de flottement + glow) ── */
.booster-scene {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  animation:
    float 4s ease-in-out infinite,
    boosterGlow 4s ease-in-out infinite;
  will-change: filter;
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
  position: relative;
  width: 178px;
  display: flex;
  flex-direction: column;
  clip-path: polygon(
    2px 4px,
    2px 4px,
    5px 0px,
    8px 4px,
    8px 4px,
    11px 0px,
    14px 4px,
    14px 4px,
    17px 0px,
    20px 4px,
    20px 4px,
    23px 0px,
    26px 4px,
    26px 4px,
    29px 0px,
    32px 4px,
    32px 4px,
    35px 0px,
    38px 4px,
    38px 4px,
    41px 0px,
    44px 4px,
    44px 4px,
    47px 0px,
    50px 4px,
    50px 4px,
    53px 0px,
    56px 4px,
    56px 4px,
    59px 0px,
    62px 4px,
    62px 4px,
    65px 0px,
    68px 4px,
    68px 4px,
    71px 0px,
    74px 4px,
    74px 4px,
    77px 0px,
    80px 4px,
    80px 4px,
    83px 0px,
    86px 4px,
    86px 4px,
    89px 0px,
    92px 4px,
    92px 4px,
    95px 0px,
    98px 4px,
    98px 4px,
    101px 0px,
    104px 4px,
    104px 4px,
    107px 0px,
    110px 4px,
    110px 4px,
    113px 0px,
    116px 4px,
    116px 4px,
    119px 0px,
    122px 4px,
    122px 4px,
    125px 0px,
    128px 4px,
    128px 4px,
    131px 0px,
    134px 4px,
    134px 4px,
    137px 0px,
    140px 4px,
    140px 4px,
    143px 0px,
    146px 4px,
    146px 4px,
    149px 0px,
    152px 4px,
    152px 4px,
    155px 0px,
    158px 4px,
    158px 4px,
    161px 0px,
    164px 4px,
    164px 4px,
    167px 0px,
    170px 4px,
    170px 4px,
    173px 0px,
    176px 4px,
    176px 4px,
    176px 295px,
    176px 295px,
    173px 299px,
    170px 295px,
    170px 295px,
    167px 299px,
    164px 295px,
    164px 295px,
    161px 299px,
    158px 295px,
    158px 295px,
    155px 299px,
    152px 295px,
    152px 295px,
    149px 299px,
    146px 295px,
    146px 295px,
    143px 299px,
    140px 295px,
    140px 295px,
    137px 299px,
    134px 295px,
    134px 295px,
    131px 299px,
    128px 295px,
    128px 295px,
    125px 299px,
    122px 295px,
    122px 295px,
    119px 299px,
    116px 295px,
    116px 295px,
    113px 299px,
    110px 295px,
    110px 295px,
    107px 299px,
    104px 295px,
    104px 295px,
    101px 299px,
    98px 295px,
    98px 295px,
    95px 299px,
    92px 295px,
    92px 295px,
    89px 299px,
    86px 295px,
    86px 295px,
    83px 299px,
    80px 295px,
    80px 295px,
    77px 299px,
    74px 295px,
    74px 295px,
    71px 299px,
    68px 295px,
    68px 295px,
    65px 299px,
    62px 295px,
    62px 295px,
    59px 299px,
    56px 295px,
    56px 295px,
    53px 299px,
    50px 295px,
    50px 295px,
    47px 299px,
    44px 295px,
    44px 295px,
    41px 299px,
    38px 295px,
    38px 295px,
    35px 299px,
    32px 295px,
    32px 295px,
    29px 299px,
    26px 295px,
    26px 295px,
    23px 299px,
    20px 295px,
    20px 295px,
    17px 299px,
    14px 295px,
    14px 295px,
    11px 299px,
    8px 295px,
    8px 295px,
    5px 299px,
    2px 295px,
    2px 295px
  );
}

@keyframes boosterGlow {
  0%,
  100% {
    filter: drop-shadow(-8px 18px 28px rgba(0, 0, 0, 0.85))
      drop-shadow(0 0 18px rgba(30, 120, 70, 0.4));
  }
  50% {
    filter: drop-shadow(-8px 18px 28px rgba(0, 0, 0, 0.85))
      drop-shadow(0 0 28px rgba(40, 160, 90, 0.55));
  }
}

/* Moitié haute */
.booster-top {
  width: 100%;
  height: 64px;
  background: #0f2d18;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding-top: 18px;
}

.booster-brand {
  font-family: "Syne", sans-serif;
  font-size: 1.15rem;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.85);
  letter-spacing: 0.32em;
  text-transform: uppercase;
  position: relative;
  z-index: 7;
}

.booster-season-label {
  font-size: 0.42rem;
  letter-spacing: 0.2em;
  color: rgba(255, 255, 255, 0.3);
  text-transform: uppercase;
  position: relative;
  z-index: 7;
}

/* Corps */
.booster-body {
  width: 100%;
  height: 235px;
  background: #0f2d18;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 1.4rem 0.8rem calc(1.1rem + 18px);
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
  color: rgba(255, 255, 255, 0.2);
}

.booster-body-footer {
  position: relative;
  z-index: 1;
}

.booster-count {
  font-size: 0.5rem;
  letter-spacing: 0.2em;
  color: rgba(255, 255, 255, 0.25);
  text-transform: uppercase;
}

/* ── Couche holographique ── */
.holo-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 5;
  background-image: url("/holo.jpg");
  background-size: 800% 800%;
  background-position: 50% 50%;
  mix-blend-mode: screen;
  opacity: 0.12;
  transition: background-position-x 0.15s ease-out;
  animation: holoIdle 4s ease-in-out infinite;
}

@keyframes holoIdle {
  0%,
  100% {
    background-position-y: 50.2%;
  }
  50% {
    background-position-y: 49.8%;
  }
}

/* ── Couche de brillance ── */
.holo-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 6;
  background-image: url("/holo.jpg");
  background-size: 800% 800%;
  background-position: 50% 50%;
  mix-blend-mode: screen;
  opacity: 0.08;
  transition: background-position-x 0.15s ease-out;
  animation: holoIdle 4s ease-in-out infinite;
}

/* ── Calque de volume neumorphique ── */
.booster-volume {
  position: absolute;
  inset: 18px 0;
  pointer-events: none;
  z-index: 6;
  background: transparent;
  box-shadow:
    inset 6px 8px 20px rgba(255, 255, 255, 0.22),
    inset -6px -8px 20px rgba(0, 0, 0, 0.75);
}

.booster-volume::before,
.booster-volume::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  height: 18px;
  pointer-events: none;
  background: repeating-linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.13) 0px,
    rgba(255, 255, 255, 0.13) 1px,
    transparent 1px,
    transparent 4px
  );
}

.booster-volume::before {
  top: -18px;
  mask-image: linear-gradient(180deg, transparent 0%, black 100%);
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, black 100%);
}

.booster-volume::after {
  bottom: -18px;
  mask-image: linear-gradient(180deg, black 0%, transparent 100%);
  -webkit-mask-image: linear-gradient(180deg, black 0%, transparent 100%);
}

/* ── Animation de déchirement ── */
.booster.tearing .booster-top {
  animation: tearTop 0.5s cubic-bezier(0.45, 0, 0.85, 0.15) forwards;
}
.booster.tearing .booster-body {
  animation: tearBody 0.5s cubic-bezier(0.45, 0, 0.85, 0.15) forwards;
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
