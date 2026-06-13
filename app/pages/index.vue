<template>
  <div class="booster-page">
    <!-- Flash plein écran au moment de l'ouverture -->
    <div v-if="showFlash" class="tear-flash-overlay" />

    <!-- Compteur de boosters disponibles -->
    <div class="status-area">
      <p v-if="remaining > 0 || isTearing" class="remaining-label">
        {{ remaining }} / {{ max }} DISPONIBLE{{ remaining > 1 ? "S" : "" }}
      </p>
    </div>

    <!-- SVG global : tous les clipPaths du booster -->
    <svg width="0" height="0" style="position: absolute; overflow: hidden">
      <defs>
        <!-- Forme complète dentée -->
        <clipPath id="booster-teeth" clipPathUnits="userSpaceOnUse">
          <path
            d="M2,4 L5,0 L8,4 L11,0 L14,4 L17,0 L20,4 L23,0 L26,4 L29,0 L32,4 L35,0 L38,4 L41,0 L44,4 L47,0 L50,4 L53,0 L56,4 L59,0 L62,4 L65,0 L68,4 L71,0 L74,4 L77,0 L80,4 L83,0 L86,4 L89,0 L92,4 L95,0 L98,4 L101,0 L104,4 L107,0 L110,4 L113,0 L116,4 L119,0 L122,4 L125,0 L128,4 L131,0 L134,4 L137,0 L140,4 L143,0 L146,4 L149,0 L152,4 L155,0 L158,4 L161,0 L164,4 L167,0 L170,4 L173,0 L176,4 L176,296 L173,300 L170,296 L167,300 L164,296 L161,300 L158,296 L155,300 L152,296 L149,300 L146,296 L143,300 L140,296 L137,300 L134,296 L131,300 L128,296 L125,300 L122,296 L119,300 L116,296 L113,300 L110,296 L107,300 L104,296 L101,300 L98,296 L95,300 L92,296 L89,300 L86,296 L83,300 L80,296 L77,300 L74,296 L71,300 L68,296 L65,300 L62,296 L59,300 L56,296 L53,300 L50,296 L47,300 L44,296 L41,300 L38,296 L35,300 L32,296 L29,300 L26,296 L23,300 L20,296 L17,300 L14,296 L11,300 L8,296 L5,300 L2,296 Z"
          />
        </clipPath>
        <!-- Moitié haute seulement (dents en haut + déchirure en bas) -->
        <clipPath id="booster-teeth-top" clipPathUnits="userSpaceOnUse">
          <path
            d="M2,4 L5,0 L8,4 L11,0 L14,4 L17,0 L20,4 L23,0 L26,4 L29,0 L32,4 L35,0 L38,4 L41,0 L44,4 L47,0 L50,4 L53,0 L56,4 L59,0 L62,4 L65,0 L68,4 L71,0 L74,4 L77,0 L80,4 L83,0 L86,4 L89,0 L92,4 L95,0 L98,4 L101,0 L104,4 L107,0 L110,4 L113,0 L116,4 L119,0 L122,4 L125,0 L128,4 L131,0 L134,4 L137,0 L140,4 L143,0 L146,4 L149,0 L152,4 L155,0 L158,4 L161,0 L164,4 L167,0 L170,4 L173,0 L176,4
          L176,79
          C160,77 148,82 134,78 C120,74 108,80 94,77 C80,74 66,81 52,77 C38,73 22,79 0,74
          Z"
          />
        </clipPath>
        <!-- Moitié basse seulement (déchirure en haut + dents en bas) -->
        <clipPath id="booster-teeth-body" clipPathUnits="userSpaceOnUse">
          <path
            d="
          M0,74 C22,79 38,73 52,77 C66,81 80,74 94,77 C108,80 120,74 134,78 C148,82 160,77 176,79
          L176,296 L173,300 L170,296 L167,300 L164,296 L161,300 L158,296 L155,300 L152,296 L149,300 L146,296 L143,300 L140,296 L137,300 L134,296 L131,300 L128,296 L125,300 L122,296 L119,300 L116,296 L113,300 L110,296 L107,300 L104,296 L101,300 L98,296 L95,300 L92,296 L89,300 L86,296 L83,300 L80,296 L77,300 L74,296 L71,300 L68,296 L65,300 L62,296 L59,300 L56,296 L53,300 L50,296 L47,300 L44,296 L41,300 L38,296 L35,300 L32,296 L29,300 L26,296 L23,300 L20,296 L17,300 L14,296 L11,300 L8,296 L5,300 L2,296
          Z"
          />
        </clipPath>
      </defs>
    </svg>

    <!-- Booster 3D CSS -->
    <div
      class="booster-scene"
      :class="{
        'booster-scene--tearing': isTearing,
        'booster-scene--enter': boosterEntering,
      }"
      v-if="remaining > 0 && (!boosterCards.length || isTearing)"
      @click="tearOpen"
    >
      <!-- Booster au repos -->
      <div
        class="booster"
        :class="{ 'booster--hidden': isTearing }"
        :style="boosterTiltStyle"
      >
        <div class="booster-inner">
          <div class="booster-bg" />
          <div class="booster-texture-top" />
          <div class="booster-texture-bottom" />
          <div class="booster-volume" />
          <div class="holo-layer" :style="holoStyle" />
          <div class="holo-glare" :style="holoStyle" />
        </div>
        <div class="booster-content">
          <div class="booster-top-content">
            <span class="booster-brand">SCARAB</span>
            <span class="booster-season-label">SAISON 01</span>
          </div>
          <div class="booster-body-content">
            <span class="booster-art material-symbols-outlined"
              >bug_report</span
            >
            <div class="booster-body-footer">
              <span class="booster-count">5 CARTES</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Morceaux de déchirement (apparaissent uniquement pendant isTearing) -->
      <template v-if="isTearing">
        <!-- Moitié haute qui s'envole -->
        <div class="booster booster-tear-top" :style="boosterTiltStyle">
          <div class="booster-inner booster-inner--top">
            <div class="booster-bg" />
            <div class="booster-texture-top" />
            <div class="booster-volume booster-volume--top-half" />
            <div class="holo-layer" :style="holoStyle" />
            <div class="holo-glare" :style="holoStyle" />
          </div>
          <!-- Inscriptions du haut : même layout flex que le booster original -->
          <div class="booster-top-content">
            <span class="booster-brand">SCARAB</span>
            <span class="booster-season-label">SAISON 01</span>
          </div>
        </div>

        <!-- Moitié basse qui tombe -->
        <div class="booster booster-tear-body" :style="boosterTiltStyle">
          <div class="booster-inner booster-inner--body">
            <div class="booster-bg" />
            <div class="booster-texture-bottom" />
            <div class="booster-volume booster-volume--body-half" />
            <div class="holo-layer" :style="holoStyle" />
            <div class="holo-glare" :style="holoStyle" />
          </div>
          <!-- Inscriptions du bas, position absolue identique au booster original -->
          <span class="booster-art booster-art--abs material-symbols-outlined"
            >bug_report</span
          >
          <span class="booster-count booster-count--abs">5 CARTES</span>
        </div>
      </template>
    </div>

    <p
      v-if="remaining > 0 && !boosterCards.length && !isTearing"
      class="tap-hint-booster"
    >
      APPUYER POUR OUVRIR
    </p>

    <!-- Timer compte à rebours -->
    <div
      v-if="remaining === 0 && !boosterCards.length && !isTearing"
      class="timer-block"
    >
      <p class="timer-label">// PROCHAIN DROP DANS</p>
      <p class="timer-countdown">{{ countdown }}</p>
      <button
        v-if="isDev"
        class="cyber-button dev-reset-btn"
        @click="devResetBoosters"
      >
        ↺ RESET BOOSTERS
      </button>
    </div>

    <!-- Overlay de révélation carte par carte -->
    <Transition name="reveal">
      <div
        v-if="boosterCards.length > 0"
        class="booster-reveal-overlay"
        :class="{ 'booster-reveal-overlay--dim': overlayDimmed }"
        @click="handleTap"
        @touchstart.passive="onTouchStart"
        @touchmove.passive="onTouchMove"
        @touchend="onTouchEnd"
        @mousedown="onMouseDown"
        @mousemove="onMouseDrag"
        @mouseup="onMouseUp"
      >
        <!-- Compteur de cartes restantes -->
        <p class="deck-counter" v-if="!isDeckEmpty">
          {{ boosterCards.length - currentCardIndex }} /
          {{ boosterCards.length }}
        </p>

        <!-- Pile de cartes -->
        <div
          class="deck-stage"
          :class="{ 'deck-stage--advanced': deckAdvanced }"
          v-if="!isDeckEmpty"
        >
          <div
            v-for="(card, stackPos) in visibleStack"
            :key="currentCardIndex + stackPos"
            class="deck-slot"
            :class="{ 'flying-out': stackPos === 0 && flyingOut }"
            :style="slotStyle(stackPos)"
          >
            <template v-if="stackPos === 0">
              <div class="card-3d-inner" :style="cardInnerStyle">
                <div
                  class="scarab-card deck-card card-face card-face-front"
                  :class="card.rarity"
                >
                  <span class="card-id">// {{ card.id }}</span>
                  <div class="image-area">
                    <img
                      v-if="card.image_url"
                      :src="card.image_url"
                      :alt="`Image de ${card.name}`"
                      class="card-image"
                    />
                    <span v-if="!card.image_url" class="beetle-icon">🪲</span>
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
            <template v-else>
              <div class="scarab-card deck-card" :class="card.rarity">
                <span class="card-id">// {{ card.id }}</span>
                <div class="image-area">
                  <img
                    v-if="card.image_url"
                    :src="card.image_url"
                    :alt="`Image de ${card.name}`"
                    class="card-image"
                  />
                  <span v-if="!card.image_url" class="beetle-icon">🪲</span>
                </div>
                <div class="card-info">
                  <h2 class="card-name">{{ card.name }}</h2>
                  <p class="scientific-name">[{{ card.scientific_name }}]</p>
                </div>
                <div class="rarity-badge">{{ card.rarity.toUpperCase() }}</div>
              </div>
            </template>
          </div>
        </div>

        <!-- Footer -->
        <div class="reveal-footer">
          <p class="tap-hint" :class="{ invisible: !tapHintVisible }">
            APPUYER POUR CONTINUER
          </p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
const remaining = ref(0);
const max = ref(5);
const isTearing = ref(false);

// Compte à rebours jusqu'à minuit
const countdown = ref("");
let countdownInterval = null;

const updateCountdown = () => {
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight - now;
  const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  countdown.value = `${h}:${m}:${s}`;
};

// Gyroscope
const tiltX = ref(4); // rotateX par défaut
const tiltY = ref(-7); // rotateY par défaut

const boosterTiltStyle = computed(() => ({
  transform: `perspective(700px) rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg)`,
  transition: "transform 0.12s ease-out",
}));

// Le booster fait 299px total, le top 64px soit ~21.4%
// Pour que l'image soit continue entre top et body,
// on calcule le backgroundPosition de chaque section
// comme si elle faisait partie d'un seul grand bloc
const holoX = computed(() => 30 + ((tiltY.value + 25) / 50) * 40);

const holoStyle = computed(() => ({
  backgroundPositionX: `${holoX.value}%`,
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
const cardsReady = ref(false);
const cardsAdvancing = ref(false);
const showReveal = ref(false);
const overlayDimmed = ref(false);
const deckAdvanced = ref(false);
const tapHintVisible = ref(false);
const currentCardIndex = ref(0);
const flyingOut = ref(false);

// Permission gyroscope iOS 13+
const gyroPermissionNeeded = ref(false);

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

const {
  public: { isDev },
} = useRuntimeConfig();

const fetchStatus = async () => {
  const res = await $fetch("/api/booster");
  remaining.value = res.remaining;
  max.value = res.max;
};

const devResetBoosters = async () => {
  await $fetch("/api/dev/reset-boosters");
  await fetchStatus();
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
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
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
      gyroPermissionNeeded.value = true;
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
  clearInterval(countdownInterval);
});

// Ouvrir le booster
const tearOpen = async () => {
  if (isTearing.value || remaining.value === 0) return;
  // Demande permission gyro iOS 13+ au premier tap
  if (gyroPermissionNeeded.value) {
    try {
      const perm = await DeviceOrientationEvent.requestPermission();
      if (perm === "granted") {
        window.addEventListener("deviceorientation", onDeviceOrientation, {
          passive: true,
        });
      }
    } catch (err) {
      console.warn("[Gyro] Permission refusée ou non supportée :", err);
    }
    gyroPermissionNeeded.value = false;
  }

  isTearing.value = true;
  cardsReady.value = false;
  cardsAdvancing.value = false;
  showFlash.value = true;
  setTimeout(() => {
    showFlash.value = false;
  }, 500);

  // Lance le fetch et l'attente de l'animation en parallèle
  const tearWait = new Promise((resolve) => setTimeout(resolve, 600));

  try {
    const res = await $fetch("/api/booster", { method: "POST" });
    if (res.success) {
      boosterCards.value = res.booster;
      currentCardIndex.value = 0;
      baseRotation.value = 0;
      liveRotation.value = 0;
      remaining.value = res.remaining;
      cardsReady.value = true; // cartes visibles derrière le booster
    }
  } catch (err) {
    alert(err.statusMessage || "Erreur lors du drop");
    isTearing.value = false;
    return;
  }

  // Attend que l'animation soit finie (au moins 600ms depuis le début)
  await tearWait;

  // Les cartes avancent
  cardsAdvancing.value = true;

  // Fin du tearing
  isTearing.value = false;
  cardsReady.value = false;
  cardsAdvancing.value = false;
  showReveal.value = true;
  overlayDimmed.value = true;
  deckAdvanced.value = true;
  // Le texte apparaît une fois la transition du scale terminée (500ms)
  await new Promise((resolve) => setTimeout(resolve, 500));
  tapHintVisible.value = true;
};

// Drag flip 3D — souris
let mouseStartX = 0;
let mouseIsDragging = false;
let mouseDragStarted = false;

const onMouseDown = (e) => {
  if (flyingOut.value || isDeckEmpty.value) return;
  e.preventDefault();
  mouseStartX = e.clientX;
  mouseIsDragging = true;
  mouseDragStarted = false;
  swipeHandled = false;
};

const onMouseDrag = (e) => {
  if (!mouseIsDragging || flyingOut.value || isDeckEmpty.value) return;
  const dx = e.clientX - mouseStartX;
  if (Math.abs(dx) > 6) mouseDragStarted = true;
  if (!mouseDragStarted) return;
  isDragging.value = true;
  liveRotation.value =
    baseRotation.value + Math.max(-180, Math.min(180, dx * 0.65));
};

const onMouseUp = (e) => {
  if (!mouseIsDragging) return;
  const dx = e.clientX - mouseStartX;
  mouseIsDragging = false;
  isDragging.value = false;
  if (mouseDragStarted && Math.abs(dx) > 50) {
    baseRotation.value += dx > 0 ? 180 : -180;
    swipeHandled = true;
  }
  liveRotation.value = baseRotation.value;
  mouseDragStarted = false;
};

// Swipe flip 3D — touch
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
    if (currentCardIndex.value >= boosterCards.value.length) {
      closeReveal();
    }
  }, 340);
};

const boosterEntering = ref(false);

const closeReveal = () => {
  overlayDimmed.value = false;
  deckAdvanced.value = false;
  tapHintVisible.value = false;
  cardsReady.value = false;
  cardsAdvancing.value = false;
  boosterCards.value = [];
  currentCardIndex.value = 0;
  baseRotation.value = 0;
  liveRotation.value = 0;
  // Anime l'entrée du prochain booster depuis la gauche
  if (remaining.value > 0) {
    boosterEntering.value = true;
    setTimeout(() => {
      boosterEntering.value = false;
    }, 500);
  }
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
  /* padding latéral uniquement, le centrage vertical gère le reste */
  padding: 0 1.5rem;
}

/* ── Status ── */
.status-area {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 1rem);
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

.timer-block {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 1rem);
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
}

.timer-label {
  font-size: 0.62rem;
  color: #3a3f47;
  letter-spacing: 0.18rem;
  font-weight: 700;
  margin: 0;
}

.timer-countdown {
  font-family: "Syne", sans-serif;
  font-size: 1.8rem;
  font-weight: 800;
  color: #bf6161;
  margin: 0;
  letter-spacing: 0.1em;
}

.dev-reset-btn {
  margin-top: 0.5rem;
  font-size: 0.65rem;
  padding: 0.5rem 1rem;
  border-color: #3a3f47;
  color: #626773;
}

.dev-reset-btn:hover {
  color: #08080a;
  background-color: #626773;
  border-color: #626773;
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
  position: relative;
  z-index: 200;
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

.booster-scene--tearing {
  animation-play-state: paused;
}

.booster-scene--enter {
  animation:
    slideInFromLeft 0.5s cubic-bezier(0.34, 1.2, 0.64, 1) forwards,
    boosterGlow 4s ease-in-out 0.5s infinite;
}

@keyframes slideInFromLeft {
  from {
    transform: translateX(-120vw);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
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
  height: 300px;
  z-index: 5;
}

/* Wrapper qui reçoit le clip SVG — isolé du contenu pour ne pas couper le texte */
.booster-inner {
  position: absolute;
  inset: 0;
  clip-path: url(#booster-teeth);
}

.booster-bg {
  position: absolute;
  inset: 0;
  background: #0f2d18;
}

/* Texture dents haut — 18px en haut */
.booster-texture-top {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 18px;
  background: repeating-linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.13) 0px,
    rgba(255, 255, 255, 0.13) 1px,
    transparent 1px,
    transparent 4px
  );
  mask-image: linear-gradient(180deg, black 0%, transparent 100%);
  -webkit-mask-image: linear-gradient(180deg, black 0%, transparent 100%);
}

/* Texture dents bas — 18px en bas */
.booster-texture-bottom {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 18px;
  background: repeating-linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.13) 0px,
    rgba(255, 255, 255, 0.13) 1px,
    transparent 1px,
    transparent 4px
  );
  mask-image: linear-gradient(180deg, transparent 0%, black 100%);
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, black 100%);
}

/* Volume 3D — s'arrête à 18px des bords pour rester dans la zone unie */
.booster-volume {
  position: absolute;
  top: 18px;
  bottom: 18px;
  left: 0;
  right: 0;
  pointer-events: none;
  background: transparent;
  box-shadow:
    inset 6px 8px 20px rgba(255, 255, 255, 0.22),
    inset -6px -8px 20px rgba(0, 0, 0, 0.75);
}

/* Holo — sur tout le booster */
.holo-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("/holo.jpg");
  background-size: 800% 800%;
  background-position: 50% 50%;
  mix-blend-mode: screen;
  opacity: 0.13;
  transition: background-position-x 0.15s ease-out;
  animation: holoIdle 4s ease-in-out infinite;
}

.holo-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("/holo.jpg");
  background-size: 800% 800%;
  background-position: 50% 50%;
  mix-blend-mode: screen;
  opacity: 0.07;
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

/* Contenu texte/icône — par-dessus le clip, pas coupé */
.booster-content {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  pointer-events: none;
}

.booster-top-content {
  height: 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding-top: 4px;
}

.booster-body-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 1.4rem 0.8rem 1.4rem;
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

.booster-art {
  font-size: 5rem;
  line-height: 1;
  position: relative;
  z-index: 1;
  color: rgba(255, 255, 255, 0.12);
  font-variation-settings:
    "FILL" 0,
    "wght" 100,
    "GRAD" 0,
    "opsz" 48;
}

.booster-body-footer {
  position: relative;
  z-index: 1;
}

.booster-count {
  font-size: 0.5rem;
  letter-spacing: 0.2em;
  color: rgba(255, 255, 255, 0.2);
  text-transform: uppercase;
}

/* ── Animation de déchirement ── */

/* Booster original : invisible pendant le tearing */
.booster--hidden {
  opacity: 0;
  pointer-events: none;
}

/* Les deux clones sont superposés exactement par-dessus le booster original */
.booster-tear-top,
.booster-tear-body {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
}

/* Inscriptions du clone body — positionnées comme dans le booster original */
.booster-art--abs {
  position: absolute;
  /* padding-top du body : 1.4rem ≈ 22px, depuis le haut du body à 64px */
  top: 86px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 5rem;
  line-height: 1;
  color: rgba(255, 255, 255, 0.12);
  font-variation-settings:
    "FILL" 0,
    "wght" 100,
    "GRAD" 0,
    "opsz" 48;
}

.booster-count--abs {
  position: absolute;
  /* padding-bottom du body : 1.4rem ≈ 22px depuis le bas */
  bottom: 22px;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 0.5rem;
  letter-spacing: 0.2em;
  color: rgba(255, 255, 255, 0.2);
  text-transform: uppercase;
}

/* ClipPaths SVG sur les wrappers internes — chaque clone ne montre que sa moitié */
.booster-inner--top {
  clip-path: url(#booster-teeth-top);
}
.booster-inner--body {
  clip-path: url(#booster-teeth-body);
}

/* Volume 3D adapté à chaque moitié */
.booster-volume--top-half {
  position: absolute;
  top: 18px;
  bottom: 0;
  left: 0;
  right: 0;
  background: transparent;
  box-shadow:
    inset 6px 8px 20px rgba(255, 255, 255, 0.22),
    inset -6px 0px 12px rgba(0, 0, 0, 0.4);
}
.booster-volume--body-half {
  position: absolute;
  top: 0;
  bottom: 18px;
  left: 0;
  right: 0;
  background: transparent;
  box-shadow:
    inset 6px 0px 12px rgba(255, 255, 255, 0.1),
    inset -6px -8px 20px rgba(0, 0, 0, 0.75);
}

/* Animations */
.booster-tear-top {
  animation: tearTop 0.6s cubic-bezier(0.45, 0, 0.85, 0.15) forwards;
}
.booster-tear-body {
  animation: tearBody 0.6s cubic-bezier(0.45, 0, 0.85, 0.15) forwards;
}

@keyframes tearTop {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  10% {
    transform: translateY(-4px) rotate(-1deg);
    opacity: 1;
  }
  100% {
    transform: translateY(-160px) rotate(-18deg) translateX(-40px);
    opacity: 0;
  }
}

@keyframes tearBody {
  0% {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
  10% {
    transform: translateY(4px) scale(0.99);
    opacity: 1;
  }
  100% {
    transform: translateY(140px) scale(0.88);
    opacity: 0;
  }
}

/* ── Tap hint sous le booster ── */
.tap-hint-booster {
  font-size: 0.58rem;
  letter-spacing: 0.22rem;
  color: #3a3f47;
  font-weight: 700;
  animation: pulse 2.5s ease-in-out infinite;
  transition: opacity 0.3s;
}

.tap-hint-booster.invisible {
  opacity: 0;
  transition: none;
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
  background-color: transparent;
  backdrop-filter: blur(0px);
  -webkit-backdrop-filter: blur(0px);
  z-index: 150;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  /* Respecte la safe area sur tous les côtés */
  padding: calc(env(safe-area-inset-top, 0px) + 1rem)
    calc(env(safe-area-inset-right, 0px) + 1.5rem)
    calc(env(safe-area-inset-bottom, 0px) + 49px + 1rem)
    calc(env(safe-area-inset-left, 0px) + 1.5rem);
  cursor: pointer;
  transition:
    background-color 0.4s ease,
    backdrop-filter 0.4s ease;
}

.booster-reveal-overlay--dim {
  background-color: rgba(5, 5, 6, 0.97);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

.deck-counter {
  font-size: 0.6rem;
  letter-spacing: 0.2rem;
  color: #3a3f47;
  font-weight: 700;
  margin: 0;
  min-height: 1.5rem;
  display: flex;
  align-items: center;
}

/* Pile */
.deck-stage {
  position: relative;
  height: calc(260px + 3 * 14px);
  width: 186px;
  margin-top: calc(3 * 14px);
  transform: scale(0.85);
  transition: transform 0.5s cubic-bezier(0.34, 1.2, 0.64, 1);
}

.deck-stage--advanced {
  transform: scale(1);
}

.deck-slot {
  position: absolute;
  top: 0;
  left: 0;
  width: 186px;
  height: 260px;
  pointer-events: none;
}

.deck-slot:first-child {
  pointer-events: auto;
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

.card-image {
  max-width: 100%;
  max-height: 120px;
  object-fit: contain;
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

.tap-hint.invisible {
  opacity: 0;
  animation: none;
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
