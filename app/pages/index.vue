<template>
  <div class="booster-page">
    <!-- Flash vert plein écran au moment de l'ouverture (300 ms) -->
    <div v-if="showFlash" class="tear-flash-overlay" />

    <!-- En-tête : titre et boosters disponibles -->
    <header class="page-header">
      <h1 class="large-title">SCARAB</h1>
      <p v-if="remaining > 0 || isTearing" class="remaining-label">
        {{ remaining }} / {{ max }} DISPONIBLE{{ remaining > 1 ? "S" : "" }}
      </p>
    </header>

    <!-- SVG global : silhouette crantée du booster (coordonnées 176 × 300,
         ramenées à la boîte de l'élément pour suivre sa taille) -->
    <svg width="0" height="0" style="position: absolute; overflow: hidden">
      <defs>
        <!-- Forme complète dentée -->
        <clipPath id="booster-teeth" clipPathUnits="objectBoundingBox">
          <path
            transform="scale(0.0056818 0.0033333)"
            d="M2,4 L5,0 L8,4 L11,0 L14,4 L17,0 L20,4 L23,0 L26,4 L29,0 L32,4 L35,0 L38,4 L41,0 L44,4 L47,0 L50,4 L53,0 L56,4 L59,0 L62,4 L65,0 L68,4 L71,0 L74,4 L77,0 L80,4 L83,0 L86,4 L89,0 L92,4 L95,0 L98,4 L101,0 L104,4 L107,0 L110,4 L113,0 L116,4 L119,0 L122,4 L125,0 L128,4 L131,0 L134,4 L137,0 L140,4 L143,0 L146,4 L149,0 L152,4 L155,0 L158,4 L161,0 L164,4 L167,0 L170,4 L173,0 L176,4 L176,296 L173,300 L170,296 L167,300 L164,296 L161,300 L158,296 L155,300 L152,296 L149,300 L146,296 L143,300 L140,296 L137,300 L134,296 L131,300 L128,296 L125,300 L122,296 L119,300 L116,296 L113,300 L110,296 L107,300 L104,296 L101,300 L98,296 L95,300 L92,296 L89,300 L86,296 L83,300 L80,296 L77,300 L74,296 L71,300 L68,296 L65,300 L62,296 L59,300 L56,296 L53,300 L50,296 L47,300 L44,296 L41,300 L38,296 L35,300 L32,296 L29,300 L26,296 L23,300 L20,296 L17,300 L14,296 L11,300 L8,296 L5,300 L2,296 Z"
          />
        </clipPath>
        <!-- Bande du haut qu'on arrache (dents en haut + déchirure juste sous la soudure) -->
        <clipPath id="booster-teeth-top" clipPathUnits="objectBoundingBox">
          <path
            transform="scale(0.0056818 0.0033333)"
            d="M2,4 L5,0 L8,4 L11,0 L14,4 L17,0 L20,4 L23,0 L26,4 L29,0 L32,4 L35,0 L38,4 L41,0 L44,4 L47,0 L50,4 L53,0 L56,4 L59,0 L62,4 L65,0 L68,4 L71,0 L74,4 L77,0 L80,4 L83,0 L86,4 L89,0 L92,4 L95,0 L98,4 L101,0 L104,4 L107,0 L110,4 L113,0 L116,4 L119,0 L122,4 L125,0 L128,4 L131,0 L134,4 L137,0 L140,4 L143,0 L146,4 L149,0 L152,4 L155,0 L158,4 L161,0 L164,4 L167,0 L170,4 L173,0 L176,4
          L176,27
          C160,25 148,30 134,26 C120,22 108,28 94,25 C80,22 66,29 52,25 C38,21 22,27 2,22
          Z"
          />
        </clipPath>
        <!-- Corps du booster (déchirure en haut + dents en bas) -->
        <clipPath id="booster-teeth-body" clipPathUnits="objectBoundingBox">
          <path
            transform="scale(0.0056818 0.0033333)"
            d="
          M2,22 C22,27 38,21 52,25 C66,29 80,22 94,25 C108,28 120,22 134,26 C148,30 160,25 176,27
          L176,296 L173,300 L170,296 L167,300 L164,296 L161,300 L158,296 L155,300 L152,296 L149,300 L146,296 L143,300 L140,296 L137,300 L134,296 L131,300 L128,296 L125,300 L122,296 L119,300 L116,296 L113,300 L110,296 L107,300 L104,296 L101,300 L98,296 L95,300 L92,296 L89,300 L86,296 L83,300 L80,296 L77,300 L74,296 L71,300 L68,296 L65,300 L62,296 L59,300 L56,296 L53,300 L50,296 L47,300 L44,296 L41,300 L38,296 L35,300 L32,296 L29,300 L26,296 L23,300 L20,296 L17,300 L14,296 L11,300 L8,296 L5,300 L2,296
          Z"
          />
        </clipPath>
      </defs>
    </svg>

    <!-- Booster Saison 01 · élytre -->
    <div
      class="booster-scene"
      :class="{
        'booster-scene--tearing': isTearing,
        'booster-scene--enter': boosterEntering,
        'booster-scene--press': isPressing,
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
          <div class="booster-cover" />
          <div class="booster-shade" />
          <div class="booster-seams" />
          <div class="holo-layer" :style="holoStyle" />
          <div class="holo-glare" :style="holoStyle" />
        </div>
        <div class="booster-content">
          <span class="booster-brand">SCARAB</span>
          <span class="booster-season-label">SAISON 01 · 5 CARTES</span>
        </div>
      </div>

      <!-- Morceaux de déchirement (uniquement pendant isTearing) -->
      <template v-if="isTearing">
        <!-- Bande du haut qui s'arrache et part en rotation -->
        <div class="booster booster-tear-top" :style="boosterTiltStyle">
          <div class="booster-inner booster-inner--top">
            <div class="booster-cover" />
            <div class="booster-shade" />
            <div class="booster-seams" />
            <div class="holo-layer" :style="holoStyle" />
            <div class="holo-glare" :style="holoStyle" />
          </div>
        </div>

        <!-- Corps du booster -->
        <div class="booster booster-tear-body" :style="boosterTiltStyle">
          <div class="booster-inner booster-inner--body">
            <div class="booster-cover" />
            <div class="booster-shade" />
            <div class="booster-seams" />
            <div class="holo-layer" :style="holoStyle" />
            <div class="holo-glare" :style="holoStyle" />
          </div>
          <div class="booster-content">
            <span class="booster-brand">SCARAB</span>
            <span class="booster-season-label">SAISON 01 · 5 CARTES</span>
          </div>
          <!-- Ligne néon qui brille le long de la déchirure -->
          <div class="tear-glow" />
        </div>
      </template>
    </div>

    <p
      v-if="remaining > 0 && !boosterCards.length && !isTearing"
      class="tap-hint-booster"
    >
      APPUYER POUR OUVRIR
    </p>

    <!-- Compte à rebours -->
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

    <!-- Révélation carte par carte, puis récap -->
    <Transition name="reveal">
      <div
        v-if="boosterCards.length > 0"
        class="booster-reveal-overlay"
        :class="{ 'booster-reveal-overlay--dim': overlayDimmed }"
        @click="handleTap"
        @touchstart.passive="onTouchStart"
        @touchend="onTouchEnd"
        @mousedown="onMouseDown"
        @mouseup="onMouseUp"
      >
        <template v-if="!showRecap">
          <!-- Compteur -->
          <p class="deck-counter" v-if="!isDeckEmpty">
            {{ currentCardIndex + 1 }} / {{ boosterCards.length }}
          </p>

          <!-- Titre de rareté (rare et plus), place réservée pour que la carte ne saute pas -->
          <div class="rarity-title-slot">
            <Transition name="rarity-title">
              <p
                v-if="phase === 'up' && currentCard && currentCard.rarity !== 'common'"
                :key="currentCardIndex"
                class="rarity-title"
                :class="`rarity-title--${currentCard.rarity}`"
              >
                {{ RARITY_LABELS[currentCard.rarity] }}
              </p>
            </Transition>
          </div>

          <!-- Pile de 5 dos -->
          <div
            class="deck-stage"
            :class="{ 'deck-stage--rise': deckRising }"
            v-if="!isDeckEmpty"
          >
            <div
              v-for="(card, stackPos) in visibleStack"
              :key="currentCardIndex + stackPos"
              class="deck-slot"
              :class="{
                'flying-out': stackPos === 0 && flyingOut,
                'flying-out--left': stackPos === 0 && flyingOut && flyDir < 0,
              }"
              :style="slotStyle(stackPos)"
            >
              <template v-if="stackPos === 0">
                <div
                  class="card-tilt"
                  :class="{ 'card-tilt--3d': phase === 'flipping' }"
                  :style="cardTiltStyle"
                >
                <div
                  class="card-3d-inner"
                  :class="[
                    `card-3d-inner--${card.rarity}`,
                    phase === 'up' ? 'card-3d-inner--face' : 'card-3d-inner--dos',
                    {
                      'card-3d-inner--charging': phase === 'charging',
                      'card-3d-inner--halo': phase === 'up' && card.rarity !== 'common',
                    },
                  ]"
                  :style="cardInnerStyle"
                >
                  <div
                    class="card-face card-face-front"
                    :class="{ 'card-face--lifted': insectShown }"
                  >
                    <ScarabCard :card="card" :tilt="cardTilt" />
                  </div>
                  <div class="card-face card-face-back">
                    <ScarabCardBack />
                  </div>
                </div>
                </div>
              </template>
              <template v-else>
                <!-- Les cartes du dessous s'inclinent avec celle du dessus -->
                <div class="card-tilt" :style="cardTiltStyle">
                  <ScarabCardBack />
                </div>
              </template>
            </div>
          </div>

          <!-- Footer -->
          <div class="reveal-footer">
            <p class="tap-hint" :class="{ invisible: !tapHintVisible }">
              {{ phase === "up" ? "← SWIPE →" : "TOUCHER POUR RETOURNER" }}
            </p>
          </div>
        </template>

        <!-- Récap : les 5 cartes en éventail -->
        <div v-else class="recap" @click.stop>
          <header class="recap-header">
            <h2 class="large-title">TON BOOSTER</h2>
            <p class="remaining-label">
              {{ newCount }} NOUVELLE{{ newCount > 1 ? "S" : "" }} ESPÈCE{{ newCount > 1 ? "S" : "" }}
            </p>
          </header>
          <div class="recap-fan">
            <div
              v-for="(card, i) in boosterCards"
              :key="`recap-${i}`"
              class="recap-card"
              :style="fanStyle(i)"
            >
              <ScarabCard :card="card" />
              <span v-if="card.isNew" class="recap-new">NOUVEAU</span>
            </div>
          </div>
          <div class="recap-actions">
            <button class="cyber-button" @click="goToCollection">
              VOIR LA COLLECTION
            </button>
            <button class="recap-close" @click="closeReveal">
              {{ remaining > 0 ? "OUVRIR LE SUIVANT" : "FERMER" }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
const api = useApi();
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
const overlayDimmed = ref(false);
const tapHintVisible = ref(false);
const currentCardIndex = ref(0);
const flyingOut = ref(false);
const flyDir = ref(1);
const isPressing = ref(false);
const deckRising = ref(false);
const showRecap = ref(false);

// État de la carte du dessus : face cachée, charge (rare et plus), retournement, révélée
const phase = ref("down");
const insectShown = ref(false);

const RARITY_LABELS = {
  rare: "RARE",
  epic: "ÉPIQUE",
  legendary: "LÉGENDAIRE",
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const vibrate = (pattern) => {
  if (typeof navigator !== "undefined" && navigator.vibrate) {
    navigator.vibrate(pattern);
  }
};

// Permission gyroscope iOS 13+
const gyroPermissionNeeded = ref(false);

// Flip 3D carte : 180° = dos visible, 0° (ou 360°) = face visible
const liveRotation = ref(180);
let swipeHandled = false;
let startX = 0;
let startY = 0;

const isDeckEmpty = computed(
  () => currentCardIndex.value >= boosterCards.value.length,
);

const visibleStack = computed(() =>
  boosterCards.value.slice(currentCardIndex.value, currentCardIndex.value + 5),
);

const currentCard = computed(() => boosterCards.value[currentCardIndex.value]);

const newCount = computed(
  () => boosterCards.value.filter((c) => c.isNew).length,
);

// Inclinaison normalisée (-1 à 1) pour la parallaxe de la carte
const cardTilt = computed(() => ({
  x: Math.max(-1, Math.min(1, tiltY.value / 18)),
  y: Math.max(-1, Math.min(1, -tiltX.value / 12)),
}));

// Toute la carte s'oriente vers le curseur (ou suit le gyroscope) :
// rotation 3D réelle de la carte entière, la parallaxe interne ne fait
// qu'ajouter de la profondeur par-dessus.
const cardTiltStyle = computed(() => ({
  transform: `perspective(900px) rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg)`,
}));

const cardInnerStyle = computed(() => ({
  transform: `rotateY(${liveRotation.value}deg)`,
}));

const slotStyle = (stackPos) => {
  if (stackPos === 0) return { zIndex: 10 };
  const ePos = flyingOut.value ? stackPos - 1 : stackPos;
  return {
    zIndex: 10 - stackPos,
    transform: `translateY(${ePos * -8}px) scale(${1 - ePos * 0.04})`,
    filter: `brightness(${1 - ePos * 0.16})`,
    transition: flyingOut.value
      ? "transform 0.3s ease, filter 0.3s ease"
      : "none",
  };
};

// Récap : éventail de 5 cartes
const fanStyle = (i) => {
  const n = boosterCards.value.length;
  const mid = (n - 1) / 2;
  const off = i - mid;
  return {
    zIndex: i + 1,
    transform: `translateX(${off * 40}px) translateY(${Math.abs(off) * 8}px) rotate(${off * 7}deg)`,
    animationDelay: `${i * 60}ms`,
  };
};

const isDev = useDevMode();

const fetchStatus = async () => {
  const res = await api("/api/booster");
  remaining.value = res.remaining;
  max.value = res.max;
};

const devResetBoosters = async () => {
  await api("/api/dev/reset", {
    method: "POST",
    body: { target: "boosters" },
  });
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

// Ouvrir le booster (storyboard : rebond, déchirure 0,6 s, flash vert, pile qui monte)
const tearOpen = async () => {
  if (isTearing.value || isPressing.value || remaining.value === 0) return;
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

  // 0 s : rebond au toucher (0,97 → 1, 120 ms)
  isPressing.value = true;
  const draw = api("/api/booster", { method: "POST" }).then(
    (res) => ({ res }),
    (err) => ({ err }),
  );
  await wait(120);
  isPressing.value = false;

  // 0 → 0,6 s : la bande s'arrache, vibration légère
  isTearing.value = true;
  vibrate(15);

  const { res, err } = await draw;
  if (err || !res?.success) {
    alert(err?.statusMessage || "Erreur lors du drop");
    isTearing.value = false;
    return;
  }
  await wait(600);

  // 0,6 → 1,1 s : flash vert (300 ms), la pile de 5 dos monte
  showFlash.value = true;
  setTimeout(() => (showFlash.value = false), 300);

  boosterCards.value = res.booster;
  remaining.value = res.remaining;
  currentCardIndex.value = 0;
  liveRotation.value = 180;
  phase.value = "down";
  insectShown.value = false;
  showRecap.value = false;
  isTearing.value = false;
  overlayDimmed.value = true;
  deckRising.value = true;
  await wait(500);
  deckRising.value = false;
  tapHintVisible.value = true;
};

// Retourner la carte du dessus
const revealCard = async (dir = 1) => {
  const card = currentCard.value;
  if (!card || phase.value !== "down") return;
  const rarity = card.rarity;

  // Rare et plus : la carte charge (lueur, et tremblement pour épique / légendaire)
  if (rarity !== "common") {
    phase.value = "charging";
    vibrate(rarity === "rare" ? 10 : 20);
    await wait(600);
  }

  // Flip 3D (450 ms) ; l'insecte décolle 100 ms après
  phase.value = "flipping";
  liveRotation.value = dir < 0 ? 360 : 0;
  await wait(450);
  phase.value = "up";
  if (rarity === "legendary") vibrate([60, 40, 120]);
  else if (rarity === "epic") vibrate([40, 30, 60]);
  else if (rarity === "rare") vibrate(25);
  await wait(100);
  insectShown.value = true;
};

// Passer à la carte suivante (la carte part dans le sens du geste)
const nextCard = (dir = 1) => {
  if (flyingOut.value || phase.value !== "up") return;
  flyDir.value = dir;
  flyingOut.value = true;
  setTimeout(() => {
    phase.value = "down";
    insectShown.value = false;
    liveRotation.value = 180;
    currentCardIndex.value++;
    flyingOut.value = false;
    if (currentCardIndex.value >= boosterCards.value.length) {
      showRecap.value = true;
    }
  }, 340);
};

const act = (dir = 1) => {
  if (showRecap.value || isDeckEmpty.value || deckRising.value) return;
  if (phase.value === "down") revealCard(dir);
  else if (phase.value === "up") nextCard(dir);
};

// Swipe — souris
let mouseStartX = 0;
let mouseIsDown = false;

const onMouseDown = (e) => {
  if (showRecap.value) return;
  mouseStartX = e.clientX;
  mouseIsDown = true;
  swipeHandled = false;
};

const onMouseUp = (e) => {
  if (!mouseIsDown) return;
  mouseIsDown = false;
  const dx = e.clientX - mouseStartX;
  if (Math.abs(dx) > 50) {
    swipeHandled = true;
    act(dx > 0 ? 1 : -1);
  }
};

// Swipe — tactile
const onTouchStart = (e) => {
  if (showRecap.value) return;
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
  swipeHandled = false;
};

const onTouchEnd = (e) => {
  if (showRecap.value) return;
  const dx = e.changedTouches[0].clientX - startX;
  const dy = e.changedTouches[0].clientY - startY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    swipeHandled = true;
    act(dx > 0 ? 1 : -1);
  }
};

// Tap : retourne la carte, puis l'envoie vers la droite
const handleTap = () => {
  if (swipeHandled) {
    swipeHandled = false;
    return;
  }
  act(1);
};

const boosterEntering = ref(false);

const closeReveal = () => {
  overlayDimmed.value = false;
  tapHintVisible.value = false;
  showRecap.value = false;
  boosterCards.value = [];
  currentCardIndex.value = 0;
  liveRotation.value = 180;
  phase.value = "down";
  insectShown.value = false;
  // Anime l'entrée du prochain booster depuis la gauche
  if (remaining.value > 0) {
    boosterEntering.value = true;
    setTimeout(() => {
      boosterEntering.value = false;
    }, 500);
  }
};

const goToCollection = () => {
  closeReveal();
  navigateTo("/collection");
};
</script>


<style scoped>
/* ── Page ── */
.booster-page {
  --green: #3cf98a;
  flex: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.75rem;
  padding: calc(env(safe-area-inset-top, 0px) + 6.5rem) 1.5rem 1.5rem;
}

/* ── En-tête ── */
.page-header {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 1.5rem);
  left: calc(env(safe-area-inset-left, 0px) + 1.5rem);
  right: 1.5rem;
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

.remaining-label {
  font-family: "Space Mono", monospace;
  font-size: 0.62rem;
  color: #626773;
  letter-spacing: 0.18rem;
  margin: 0;
  text-transform: uppercase;
}

.timer-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
}

.timer-label {
  font-family: "Space Mono", monospace;
  font-size: 0.62rem;
  color: #626773;
  letter-spacing: 0.18rem;
  margin: 0;
}

.timer-countdown {
  font-family: "Syne", sans-serif;
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--green);
  text-shadow: 0 0 18px rgba(60, 249, 138, 0.45);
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

/* ── Flash vert d'ouverture (300 ms) ── */
.tear-flash-overlay {
  position: fixed;
  inset: 0;
  background: radial-gradient(
    ellipse at center,
    rgba(200, 255, 222, 0.95) 0%,
    rgba(60, 249, 138, 0.6) 35%,
    transparent 72%
  );
  z-index: 999;
  pointer-events: none;
  animation: tearFlash 0.3s ease-out forwards;
}

@keyframes tearFlash {
  0% {
    opacity: 0;
  }
  25% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

/* ── Scène booster (flottement + lueur verte) ── */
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

/* Rebond au toucher : 0,97 → 1 en 120 ms */
.booster-scene--press .booster {
  animation: pressBounce 0.12s ease-out;
}

@keyframes pressBounce {
  0% {
    scale: 0.97;
  }
  100% {
    scale: 1;
  }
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

@keyframes boosterGlow {
  0%,
  100% {
    filter: drop-shadow(-8px 18px 28px rgba(0, 0, 0, 0.85))
      drop-shadow(0 0 18px rgba(60, 249, 138, 0.3));
  }
  50% {
    filter: drop-shadow(-8px 18px 28px rgba(0, 0, 0, 0.85))
      drop-shadow(0 0 30px rgba(60, 249, 138, 0.5));
  }
}

/* ── Booster (240 × 400, comme la maquette) ── */
.booster {
  position: relative;
  width: min(240px, 62vw, 40dvh);
  aspect-ratio: 240 / 400;
  z-index: 5;
}

/* Wrapper qui reçoit la silhouette crantée ; le design continue jusqu'aux bords */
.booster-inner {
  position: absolute;
  inset: 0;
  clip-path: url(#booster-teeth);
}

/* Image de couverture : élytre irisée */
.booster-cover {
  position: absolute;
  inset: 0;
  background: #050806 url("/boosters/s01-elytre.webp") center / cover no-repeat;
}

/* Dégradé de lisibilité sous le logo */
.booster-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.25) 0%,
    transparent 14%,
    transparent 58%,
    rgba(0, 0, 0, 0.82) 88%,
    rgba(0, 0, 0, 0.9) 100%
  );
}

/* Soudures pointillées en haut et en bas */
.booster-seams {
  position: absolute;
  inset: 4% 0;
  border-top: 1px dashed rgba(255, 255, 255, 0.45);
  border-bottom: 1px dashed rgba(255, 255, 255, 0.45);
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
  opacity: 0.16;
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
  opacity: 0.08;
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

/* Logo et mention, en bas (maquette : y 313 et 350 sur 400) */
.booster-content {
  position: absolute;
  left: 0;
  right: 0;
  top: 78%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55em;
  pointer-events: none;
  font-size: min(10px, 2.6vw, 1.67dvh);
}

.booster-brand {
  font-family: "Syne", sans-serif;
  font-size: 3.2em;
  font-weight: 800;
  line-height: 1;
  color: #ffffff;
  letter-spacing: 0.1em;
  text-shadow: 0 0 14px rgba(60, 249, 138, 0.55);
}

.booster-season-label {
  font-family: "Space Mono", monospace;
  font-weight: 700;
  font-size: 0.85em;
  letter-spacing: 0.3em;
  color: var(--green);
}

/* ── Déchirement ── */
.booster--hidden {
  opacity: 0;
  pointer-events: none;
}

.booster-tear-top,
.booster-tear-body {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
}

.booster-inner--top {
  clip-path: url(#booster-teeth-top);
}
.booster-inner--body {
  clip-path: url(#booster-teeth-body);
}

/* Ligne néon le long de la déchirure */
.tear-glow {
  position: absolute;
  left: 0;
  top: 8.2%;
  height: 2px;
  width: 100%;
  background: var(--green);
  box-shadow:
    0 0 8px var(--green),
    0 0 18px rgba(60, 249, 138, 0.7);
  transform-origin: left center;
  animation: tearGlow 0.6s ease-out forwards;
}

@keyframes tearGlow {
  0% {
    transform: scaleX(0);
    opacity: 1;
  }
  55% {
    transform: scaleX(1);
    opacity: 1;
  }
  100% {
    transform: scaleX(1);
    opacity: 0;
  }
}

/* La bande s'arrache et part en rotation (0 → 0,6 s) */
.booster-tear-top {
  animation: tearTop 0.6s cubic-bezier(0.45, 0, 0.6, 1) forwards;
}
.booster-tear-body {
  animation: tearBody 0.6s ease-in forwards;
}

@keyframes tearTop {
  0% {
    translate: 0 0;
    rotate: 0deg;
    opacity: 1;
  }
  30% {
    translate: 6px -4px;
    rotate: -2deg;
    opacity: 1;
  }
  100% {
    translate: 90px -150px;
    rotate: -24deg;
    opacity: 0;
  }
}

@keyframes tearBody {
  0%,
  60% {
    translate: 0 0;
    scale: 1;
    opacity: 1;
  }
  100% {
    translate: 0 40px;
    scale: 0.96;
    opacity: 0;
  }
}

/* ── Indication sous le booster ── */
.tap-hint-booster {
  font-family: "Space Mono", monospace;
  font-size: 0.62rem;
  letter-spacing: 0.3rem;
  color: #a0a6b0;
  font-weight: 700;
  margin: 0;
  animation: pulse 2.5s ease-in-out infinite;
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

/* ── Overlay de révélation ── */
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
  gap: 0.75rem;
  padding: calc(env(safe-area-inset-top, 0px) + 1rem)
    calc(env(safe-area-inset-right, 0px) + 1.5rem)
    calc(env(safe-area-inset-bottom, 0px) + 49px + 1rem)
    calc(env(safe-area-inset-left, 0px) + 1.5rem);
  cursor: pointer;
  user-select: none;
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
  font-family: "Space Mono", monospace;
  font-size: 0.62rem;
  letter-spacing: 0.25rem;
  color: #626773;
  font-weight: 700;
  margin: 0;
}

/* Titre de rareté au-dessus de la carte */
.rarity-title-slot {
  height: 2.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rarity-title {
  font-family: "Syne", sans-serif;
  font-weight: 800;
  font-size: 2rem;
  letter-spacing: 0.08em;
  margin: 0;
}
.rarity-title--rare {
  color: #4fa3ff;
  text-shadow: 0 0 20px rgba(79, 163, 255, 0.6);
}
.rarity-title--epic {
  color: #a774ff;
  text-shadow: 0 0 20px rgba(167, 116, 255, 0.6);
}
.rarity-title--legendary {
  color: #e6c17b;
  text-shadow: 0 0 24px rgba(230, 193, 123, 0.7);
}

.rarity-title-enter-active {
  transition:
    opacity 0.3s ease,
    transform 0.4s cubic-bezier(0.34, 1.4, 0.64, 1);
}
.rarity-title-leave-active {
  transition: opacity 0.15s ease;
}
.rarity-title-enter-from {
  opacity: 0;
  transform: scale(0.8);
}
.rarity-title-leave-to {
  opacity: 0;
}

/* Pile (carte 315 × 440 ramenée à 260 de large) */
.deck-stage {
  --card-w: min(260px, 70vw, calc((100dvh - 260px) * 0.716));
  position: relative;
  width: var(--card-w);
  aspect-ratio: 315 / 440;
  perspective: 1200px;
}

/* La pile de 5 dos monte (0,6 → 1,1 s) */
.deck-stage--rise {
  animation: deckRise 0.5s cubic-bezier(0.22, 1.2, 0.36, 1) both;
}

@keyframes deckRise {
  from {
    transform: translateY(70px) scale(0.92);
    opacity: 0;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

.deck-slot {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.deck-slot:first-child {
  pointer-events: auto;
}

.deck-slot.flying-out {
  animation: flyRight 0.34s cubic-bezier(0.4, 0, 1, 1) forwards;
  pointer-events: none;
}
.deck-slot.flying-out--left {
  animation-name: flyLeft;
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

@keyframes flyLeft {
  from {
    transform: translateX(0) rotate(0deg);
    opacity: 1;
  }
  to {
    transform: translateX(-130vw) rotate(-22deg);
    opacity: 0;
  }
}

/* Toute la carte s'oriente vers le curseur ou le gyroscope */
.card-tilt {
  width: 100%;
  height: 100%;
  transition: transform 0.12s ease-out;
  /* Pas de will-change ni de preserve-3d au repos : sous une inclinaison
     3D, Chrome dessine alors la carte en basse résolution puis l'étire,
     d'où des textes flous. La 3D imbriquée ne sert que pendant le flip. */
}
.card-tilt--3d,
.card-tilt--3d .card-3d-inner {
  transform-style: preserve-3d;
}

@media (prefers-reduced-motion: reduce) {
  .card-tilt {
    transform: none !important;
  }
}

/* Flip 3D (450 ms) */
.card-3d-inner {
  --glow: transparent;
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}
/* Hors flip, la carte est plate : on masque la face qui n'est pas visible */
.card-3d-inner--face .card-face-back,
.card-3d-inner--dos .card-face-front {
  visibility: hidden;
}
.card-tilt--3d .card-face {
  visibility: visible;
}
.card-3d-inner--rare {
  --glow: rgba(79, 163, 255, 0.75);
}
.card-3d-inner--epic {
  --glow: rgba(167, 116, 255, 0.8);
}
.card-3d-inner--legendary {
  --glow: rgba(230, 193, 123, 0.9);
}

.card-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: 4.44% / 3.18%;
}

.card-face-back {
  transform: rotateY(180deg);
}

/* Avant le flip : lueur qui pulse ; épique et légendaire tremblent (600 ms) */
.card-3d-inner--charging .card-face-back {
  animation: chargeGlow 0.3s ease-in-out infinite alternate;
}
.card-3d-inner--epic.card-3d-inner--charging,
.card-3d-inner--legendary.card-3d-inner--charging {
  animation: tremble 0.6s linear;
}

@keyframes chargeGlow {
  from {
    box-shadow: 0 0 10px var(--glow);
  }
  to {
    box-shadow:
      0 0 34px var(--glow),
      0 0 70px var(--glow);
  }
}

@keyframes tremble {
  0%,
  100% {
    translate: 0 0;
  }
  10% {
    translate: -2px 1px;
  }
  20% {
    translate: 2px -1px;
  }
  30% {
    translate: -3px 0;
  }
  40% {
    translate: 3px 1px;
  }
  50% {
    translate: -3px -1px;
  }
  60% {
    translate: 3px 0;
  }
  70% {
    translate: -2px 1px;
  }
  80% {
    translate: 2px -1px;
  }
  90% {
    translate: -1px 0;
  }
}

/* Après le flip : halo de la rareté */
.card-3d-inner--halo .card-face-front {
  animation: halo 1.6s ease-out forwards;
}

@keyframes halo {
  0% {
    box-shadow:
      0 0 60px var(--glow),
      0 0 120px var(--glow);
  }
  100% {
    box-shadow: 0 0 28px var(--glow);
  }
}

/* L'insecte décolle de la carte 100 ms après le flip */
.card-face-front :deep(.sc-insect) {
  opacity: 0;
}
/* Pas de « forwards » : une animation qui reste figée sur sa fin garde
   l'insecte en calque animé, et sous l'inclinaison 3D Chrome dessine
   alors toute la carte en basse résolution (textes flous). L'état final
   est posé en CSS, l'animation se termine vraiment. */
.card-face--lifted :deep(.sc-insect) {
  opacity: 1;
  animation: insectLift 0.45s cubic-bezier(0.34, 1.5, 0.64, 1) backwards;
}

@keyframes insectLift {
  0% {
    opacity: 0;
    transform: scale(0.86);
  }
  60% {
    opacity: 1;
    transform: scale(1.05);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

/* Footer */
.reveal-footer {
  min-height: 2.5rem;
  display: flex;
  align-items: center;
}

.tap-hint {
  font-family: "Space Mono", monospace;
  font-size: 0.62rem;
  letter-spacing: 0.25rem;
  color: #626773;
  font-weight: 700;
  margin: 0;
  animation: pulse 2s ease-in-out infinite;
}

.tap-hint.invisible {
  opacity: 0;
  animation: none;
}

/* ── Récap ── */
.recap {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: calc(env(safe-area-inset-top, 0px) + 1.5rem) 1.5rem
    calc(env(safe-area-inset-bottom, 0px) + 49px + 2rem);
  cursor: default;
}

.recap-header {
  align-self: stretch;
}
.recap-header .large-title {
  font-size: clamp(1.3rem, 6.2vw, 2.1rem);
}

.recap-fan {
  position: relative;
  width: min(120px, 28vw);
  aspect-ratio: 315 / 440;
}

.recap-card {
  position: absolute;
  inset: 0;
  transform-origin: 50% 120%;
  animation: fanIn 0.45s cubic-bezier(0.34, 1.3, 0.64, 1) both;
}

@keyframes fanIn {
  from {
    opacity: 0;
    translate: 0 40px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}

.recap-new {
  position: absolute;
  top: -8px;
  left: 50%;
  translate: -50% 0;
  font-family: "Space Mono", monospace;
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: #08080a;
  background: var(--green);
  padding: 2px 5px;
  border-radius: 2px;
  box-shadow: 0 0 10px rgba(60, 249, 138, 0.6);
}

.recap-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
}

.recap-close {
  background: none;
  border: none;
  font-family: "Space Mono", monospace;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.2rem;
  color: #626773;
  cursor: pointer;
  padding: 0.4rem;
}
.recap-close:hover {
  color: #ffffff;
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

@media (prefers-reduced-motion: reduce) {
  .booster-scene,
  .card-3d-inner--charging,
  .deck-stage--rise {
    animation: none !important;
  }
}
</style>
