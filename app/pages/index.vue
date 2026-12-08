<template>
  <div class="booster-page">
    <!-- En-tête : titre et boosters disponibles -->
    <header class="page-header">
      <h1 class="large-title">MUNDUS MINOR</h1>
      <p v-if="remaining > 0 || isTearing" class="remaining-label">
        {{ free }} / {{ max }} DISPONIBLE{{ free > 1 ? "S" : "" }}<template v-if="bonus > 0">
          · +{{ bonus }} EN RÉSERVE</template>
      </p>
    </header>

    <!-- SVG global : silhouette du paquet (coordonnées 176 × 300, ramenées à la
         boîte de l'élément). Bords crantés en haut et en bas, flancs légèrement
         bombés comme un vrai sachet. -->
    <svg width="0" height="0" style="position: absolute; overflow: hidden">
      <defs>
        <clipPath id="booster-teeth" clipPathUnits="objectBoundingBox">
          <path transform="scale(0.0056818 0.0033333)" d="M4,4 L7,0 L10,4 L13,0 L16,4 L19,0 L22,4 L25,0 L28,4 L31,0 L34,4 L37,0 L40,4 L43,0 L46,4 L49,0 L52,4 L55,0 L58,4 L61,0 L64,4 L67,0 L70,4 L73,0 L76,4 L79,0 L82,4 L85,0 L88,4 L91,0 L94,4 L97,0 L100,4 L103,0 L106,4 L109,0 L112,4 L115,0 L118,4 L121,0 L124,4 L127,0 L130,4 L133,0 L136,4 L139,0 L142,4 L145,0 L148,4 L151,0 L154,4 L157,0 L160,4 L163,0 L166,4 L169,0 L172,4 L172,14 C174.2,40 176,90 176,150 C176,210 174.2,260 172,286 L172,296 L169,300 L166,296 L163,300 L160,296 L157,300 L154,296 L151,300 L148,296 L145,300 L142,296 L139,300 L136,296 L133,300 L130,296 L127,300 L124,296 L121,300 L118,296 L115,300 L112,296 L109,300 L106,296 L103,300 L100,296 L97,300 L94,296 L91,300 L88,296 L85,300 L82,296 L79,300 L76,296 L73,300 L70,296 L67,300 L64,296 L61,300 L58,296 L55,300 L52,296 L49,300 L46,296 L43,300 L40,296 L37,300 L34,296 L31,300 L28,296 L25,300 L22,296 L19,300 L16,296 L13,300 L10,296 L7,300 L4,296 L4,286 C1.8,260 0,210 0,150 C0,90 1.8,40 4,14 Z" />
        </clipPath>
        <!-- Bande du haut, au-dessus de la ligne de déchirure -->
        <clipPath id="booster-teeth-top" clipPathUnits="objectBoundingBox">
          <path transform="scale(0.0056818 0.0033333)" d="M4,4 L7,0 L10,4 L13,0 L16,4 L19,0 L22,4 L25,0 L28,4 L31,0 L34,4 L37,0 L40,4 L43,0 L46,4 L49,0 L52,4 L55,0 L58,4 L61,0 L64,4 L67,0 L70,4 L73,0 L76,4 L79,0 L82,4 L85,0 L88,4 L91,0 L94,4 L97,0 L100,4 L103,0 L106,4 L109,0 L112,4 L115,0 L118,4 L121,0 L124,4 L127,0 L130,4 L133,0 L136,4 L139,0 L142,4 L145,0 L148,4 L151,0 L154,4 L157,0 L160,4 L163,0 L166,4 L169,0 L172,4 L172,14 C172.6,19 172.9,23 173.2,27 C160,25 148,30 134,26 C120,22 108,28 94,25 C80,22 66,29 52,25 C38,21 22,27 3.2,22 C3.4,19 3.6,17 4,14 Z" />
        </clipPath>
        <!-- Corps du paquet, sous la ligne de déchirure -->
        <clipPath id="booster-teeth-body" clipPathUnits="objectBoundingBox">
          <path transform="scale(0.0056818 0.0033333)" d="M3.2,22 C22,27 38,21 52,25 C66,29 80,22 94,25 C108,28 120,22 134,26 C148,30 160,25 173.2,27 C174.4,45 176,95 176,150 C176,210 174.2,260 172,286 L172,296 L169,300 L166,296 L163,300 L160,296 L157,300 L154,296 L151,300 L148,296 L145,300 L142,296 L139,300 L136,296 L133,300 L130,296 L127,300 L124,296 L121,300 L118,296 L115,300 L112,296 L109,300 L106,296 L103,300 L100,296 L97,300 L94,296 L91,300 L88,296 L85,300 L82,296 L79,300 L76,296 L73,300 L70,296 L67,300 L64,296 L61,300 L58,296 L55,300 L52,296 L49,300 L46,296 L43,300 L40,296 L37,300 L34,296 L31,300 L28,296 L25,300 L22,296 L19,300 L16,296 L13,300 L10,296 L7,300 L4,296 L4,286 C1.8,260 0,210 0,150 C0,90 1.6,50 3.2,22 Z" />
        </clipPath>
      </defs>
    </svg>

    <!-- Booster Saison 01 · élytre : on le déchire en glissant le doigt sur la
         bande du haut (ou d'un simple toucher), puis les cartes sortent du paquet -->
    <div
      class="booster-scene"
      :class="{
        'booster-scene--tearing': isTearing,
        'booster-scene--enter': boosterEntering,
        'booster-scene--press': isPressing,
      }"
      v-if="remaining > 0 && (!boosterCards.length || isTearing)"
      @pointerdown="onPackDown"
      @pointermove="onPackMove"
      @pointerup="onPackUp"
      @pointercancel="onPackCancel"
    >
      <div
        class="booster"
        :class="{ 'booster--leaving': packLeaving }"
        :style="[boosterTiltStyle, packShadowStyle]"
      >
        <!-- Les cartes, rangées dans le paquet, sortent par l'ouverture -->
        <div v-if="cardsEmerging" class="pack-cards">
          <div v-for="i in 3" :key="i" class="pack-card" :style="{ '--i': i }">
            <ScarabCardBack />
          </div>
        </div>

        <!-- Corps du paquet -->
        <div class="pack-piece pack-body">
          <div class="booster-inner booster-inner--body">
            <div class="booster-cover" />
            <div class="booster-volume" />
            <div class="booster-crimp booster-crimp--bottom" />
            <div class="booster-spec" :style="specStyle" />
            <div class="holo-layer" :style="holoStyle" />
            <div class="holo-glare" :style="holoStyle" />
          </div>
          <div class="booster-content">
            <span class="booster-brand">MUNDUS<br />MINOR</span>
            <span class="booster-season-label">SAISON 01 · 5 CARTES</span>
          </div>
          <!-- Lumière qui s'échappe du paquet ouvert -->
          <div v-if="cardsEmerging" class="pack-light" />
        </div>

        <!-- Bande du haut : se soulève en suivant le doigt, puis s'arrache -->
        <div
          class="pack-piece pack-top"
          :class="{ 'pack-top--off': stripOff }"
          :style="stripStyle"
        >
          <div class="booster-inner booster-inner--top">
            <div class="booster-cover" />
            <div class="booster-volume" />
            <div class="booster-crimp booster-crimp--top" />
            <div class="booster-spec" :style="specStyle" />
            <div class="holo-layer" :style="holoStyle" />
            <div class="holo-glare" :style="holoStyle" />
          </div>
        </div>

        <!-- Pointillés « déchirer ici », puis ligne néon qui avance avec la déchirure -->
        <div class="tear-perf" :class="{ 'tear-perf--hidden': tearProgress > 0 }" />
        <div
          class="tear-glow"
          :style="{ transform: `scaleX(${tearProgress})`, opacity: stripOff ? 0 : 1 }"
        />
      </div>
    </div>

    <p
      v-if="remaining > 0 && !boosterCards.length && !isTearing"
      class="tap-hint-booster"
    >
      GLISSER POUR DÉCHIRER →
    </p>

    <!-- Compte à rebours -->
    <div
      v-if="remaining === 0 && !boosterCards.length && !isTearing"
      class="timer-block"
    >
      <p class="timer-label">// PROCHAIN DROP DANS</p>
      <p class="timer-countdown">{{ countdown }}</p>
      <!-- Les gratuits du jour sont ouverts : proposition de boosters supplémentaires -->
      <button v-if="shop" class="extra-booster-btn" @click="openExtra">
        BOOSTER SUPPLÉMENTAIRE
      </button>
      <button
        v-if="isDev"
        class="cyber-button dev-reset-btn"
        @click="devResetBoosters"
      >
        ↺ RESET BOOSTERS
      </button>
    </div>

    <!-- Achat de boosters supplémentaires : pollen partout, euros hors Belgique
         (interrupteur PAID_BOOSTERS). Probabilités affichées avant l'achat. -->
    <BuySheet
      v-if="shop"
      :open="extra.open"
      kicker="// BOOSTERS SUPPLÉMENTAIRES"
      title="Booster Saison 01"
      subtitle="5 CARTES · LA 1RE EST RARE OU MIEUX"
      action-label="1 BOOSTER"
      :available="!!shop.payments.available"
      :simulated="shop.payments.provider === 'simulated'"
      :busy="extra.busy"
      :error="extra.error"
      :pollen-price="shop.pollen.boosterCost"
      :pollen-balance="shop.pollen.forBoosters"
      @close="extra.open = false"
      @confirm-pollen="buyExtra('booster', 'pollen')"
    >
      <template #details>
      <div class="odds">
        <p class="odds-title">// PROBABILITÉS PAR CARTE</p>
        <table class="odds-table">
          <thead>
            <tr><th></th><th>CARTE 1</th><th>CARTES 2 À 5</th></tr>
          </thead>
          <tbody>
            <tr v-for="r in ODDS_ROWS" :key="r.key" :class="`odds-${r.key}`">
              <td>{{ r.label }}</td>
              <td>{{ oddsOf("firstCard", r.key) }}</td>
              <td>{{ oddsOf("otherCards", r.key) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      </template>
      <template #after>
        <!-- Packs de pollen en euros : hors Belgique seulement (interrupteur PAID_POLLEN) -->
        <template v-if="shop.pollen.packs.length">
          <p class="odds-title packs-title">// RECHARGER EN POLLEN</p>
          <div class="packs">
            <button
              v-for="p in shop.pollen.packs"
              :key="p.id"
              class="pack-btn"
              :disabled="extra.busy || !shop.payments.available"
              @click="buyExtra(p.id, 'simulated')"
            >
              <span class="pack-amount">{{ p.pollen }}</span>
              <span class="pack-unit">POLLEN</span>
              <span class="pack-price">{{ formatPrice(p.price, shop.currency) }}</span>
            </button>
          </div>
        </template>
        <p v-else-if="shop.pollen.bought > 0" class="odds-dev odds-dev--info">
          // TON POLLEN ACHETÉ ({{ shop.pollen.bought }}) SERT AUX CARTES, PAS AUX BOOSTERS ICI
        </p>
        <p v-if="isDev && !shop.pollen.packs.length" class="odds-dev">
          // DEV : VENTE DE POLLEN MASQUÉE ({{ hiddenReason }})
        </p>
      </template>
    </BuySheet>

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
        <!-- Toucher n'importe où : on passe au booster suivant -->
        <div v-else class="recap" @click.stop="closeReveal">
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
            <button class="recap-next" @click.stop="closeReveal">
              {{ remaining > 0 ? "BOOSTER SUIVANT" : "FERMER" }}
            </button>
            <button class="recap-link" @click.stop="goToCollection">
              VOIR LA COLLECTION
            </button>
            <p class="recap-hint">ou touche n'importe où</p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
const api = useApi();
const remaining = ref(0);
const free = ref(0);
const bonus = ref(0);
const max = ref(5);

// ── Boosters supplémentaires ──
const shop = ref(null);
const payments = usePayments();
const extra = reactive({ open: false, busy: false, error: "" });
const ODDS_ROWS = [
  { key: "common", label: "COMMUNE" },
  { key: "rare", label: "RARE" },
  { key: "epic", label: "ÉPIQUE" },
  { key: "legendary", label: "LÉGENDAIRE" },
];
const oddsOf = (which, rarity) => {
  const row = shop.value?.odds?.[which]?.find((r) => r.rarity === rarity);
  return row ? `${String(row.percent).replace(".", ",")} %` : "—";
};
const hiddenReason = computed(
  () =>
    ({
      country: `PAYS ${shop.value?.country}`,
      "switch-off": "INTERRUPTEUR COUPÉ",
      "unknown-country": "PAYS INCONNU",
    })[shop.value?.packsHiddenReason] || "",
);
const fetchShop = async () => {
  try {
    shop.value = await api("/api/shop");
  } catch {
    shop.value = null;
  }
};
const openExtra = () => {
  extra.error = "";
  extra.open = true;
};
const buyExtra = async (productId, currency) => {
  extra.busy = true;
  extra.error = "";
  try {
    await payments.buy({ productId }, currency);
    await Promise.all([fetchStatus(), fetchShop()]);
    // Un pack de pollen acheté : on reste sur la feuille pour prendre le booster
    if (productId === "booster") extra.open = false;
  } catch (e) {
    extra.error = e?.statusMessage || e?.data?.statusMessage || "Achat impossible.";
  } finally {
    extra.busy = false;
  }
};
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
  free.value = res.free ?? res.remaining;
  bonus.value = res.bonus ?? 0;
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
  fetchShop();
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

// ── Ouverture du paquet ──
// tearProgress va de 0 (fermé) à 1 (bande arrachée). Il suit le doigt quand on
// glisse sur le paquet, ou s'anime tout seul après un simple toucher.
const tearProgress = ref(0);
const stripOff = ref(false);
const cardsEmerging = ref(false);
const packLeaving = ref(false);
let tearAnim = null;
let lastTick = 0;
let draw = null;

// Bande du haut : charnière côté droit, le bord gauche se soulève en premier
const stripStyle = computed(() => {
  if (stripOff.value) return {};
  const p = tearProgress.value;
  return {
    transform: `translate(${(p * 3).toFixed(2)}px, ${(-p * 6).toFixed(2)}px) rotate(${(p * 16).toFixed(2)}deg)`,
  };
});

// Reflet spéculaire qui glisse sur le plastique bombé selon l'inclinaison
const specStyle = computed(() => ({
  backgroundPosition: `${(50 - tiltY.value * 2.4).toFixed(1)}% ${(50 + tiltX.value * 2.4).toFixed(1)}%`,
}));

// Ombre portée qui part à l'opposé de l'inclinaison : le paquet a de l'épaisseur
const packShadowStyle = computed(() => ({
  filter: `drop-shadow(${(-tiltY.value * 0.7).toFixed(1)}px ${(14 + tiltX.value * 0.6).toFixed(1)}px 18px rgba(0, 0, 0, 0.75))`,
}));

const startDraw = () => {
  if (!draw) {
    draw = api("/api/booster", { method: "POST" }).then(
      (res) => ({ res }),
      (err) => ({ err }),
    );
  }
  return draw;
};

const askGyro = async () => {
  if (!gyroPermissionNeeded.value) return;
  gyroPermissionNeeded.value = false;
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
};

// Petites vibrations pendant la déchirure, comme le plastique qui cède
const setTear = (p) => {
  tearProgress.value = Math.max(0, Math.min(1, p));
  if (tearProgress.value - lastTick >= 0.14) {
    lastTick = tearProgress.value;
    vibrate(6);
  }
};

const animateTear = (to, ms) =>
  new Promise((resolve) => {
    cancelAnimationFrame(tearAnim);
    const from = tearProgress.value;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      setTear(from + (to - from) * e);
      if (k < 1) tearAnim = requestAnimationFrame(step);
      else resolve();
    };
    tearAnim = requestAnimationFrame(step);
  });

let pointerStartX = 0;
let pointerStartY = 0;
let pointerDown = false;
let dragging = false;
let packWidth = 240;

const canOpen = () =>
  !stripOff.value && !boosterCards.value.length && remaining.value > 0;

const onPackDown = (e) => {
  if (!canOpen()) return;
  askGyro();
  pointerDown = true;
  dragging = false;
  pointerStartX = e.clientX;
  pointerStartY = e.clientY;
  packWidth = e.currentTarget.getBoundingClientRect().width || 240;
  e.currentTarget.setPointerCapture?.(e.pointerId);
  isPressing.value = true;
  setTimeout(() => (isPressing.value = false), 120);
};

const onPackMove = (e) => {
  if (!pointerDown || !canOpen()) return;
  const dx = e.clientX - pointerStartX;
  const dy = e.clientY - pointerStartY;
  if (!dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
    dragging = true;
    isTearing.value = true;
    lastTick = 0;
    startDraw();
  }
  if (dragging) setTear(dx / (packWidth * 0.85));
};

const onPackUp = async () => {
  if (!pointerDown) return;
  pointerDown = false;
  if (!canOpen()) return;
  if (!dragging) {
    // Simple toucher : la déchirure se fait toute seule
    isTearing.value = true;
    lastTick = 0;
    startDraw();
    await animateTear(1, 520);
    return completeTear();
  }
  dragging = false;
  if (tearProgress.value >= 0.55) {
    await animateTear(1, 160);
    return completeTear();
  }
  // Pas assez loin : la bande se recolle
  await animateTear(0, 220);
  isTearing.value = false;
};

const onPackCancel = async () => {
  if (!pointerDown) return;
  pointerDown = false;
  dragging = false;
  if (stripOff.value) return;
  await animateTear(0, 220);
  isTearing.value = false;
};

const resetPack = () => {
  cancelAnimationFrame(tearAnim);
  tearProgress.value = 0;
  stripOff.value = false;
  cardsEmerging.value = false;
  packLeaving.value = false;
  isTearing.value = false;
  draw = null;
};

const completeTear = async () => {
  // La bande s'arrache et tombe
  stripOff.value = true;
  vibrate(25);

  const { res, err } = await startDraw();
  if (err || !res?.success) {
    alert(err?.statusMessage || "Erreur lors du drop");
    resetPack();
    return;
  }

  // Les cartes sortent du paquet, une lueur verte s'en échappe
  await wait(120);
  cardsEmerging.value = true;
  await wait(650);

  // Le paquet vide tombe, la pile prend le relais au centre
  packLeaving.value = true;
  boosterCards.value = res.booster;
  remaining.value = res.remaining;
  free.value = res.free ?? res.remaining;
  bonus.value = res.bonus ?? 0;
  currentCardIndex.value = 0;
  liveRotation.value = 180;
  phase.value = "down";
  insectShown.value = false;
  showRecap.value = false;
  overlayDimmed.value = true;
  deckRising.value = true;
  await wait(450);
  resetPack();
  await wait(50);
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
  // L'insecte décolle pendant que la face apparaît
  await wait(150);
  insectShown.value = true;
  await wait(300);
  phase.value = "up";
  if (rarity === "legendary") vibrate([60, 40, 120]);
  else if (rarity === "epic") vibrate([40, 30, 60]);
  else if (rarity === "rare") vibrate(25);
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
.page-header .large-title {
  font-size: clamp(1.3rem, 6.2vw, 2.1rem);
}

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

.extra-booster-btn {
  margin-top: 1.1rem;
  padding: 0.85rem 1.4rem;
  font-family: "Space Grotesk", sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.1rem;
  color: var(--green);
  background: rgba(60, 249, 138, 0.06);
  border: 1px solid var(--green);
  border-radius: 4px;
  box-shadow: 0 0 16px rgba(60, 249, 138, 0.2);
  cursor: pointer;
}

.odds {
  width: 100%;
  margin-top: 0.3rem;
}
.odds-title {
  margin: 0 0 0.4rem;
  font-family: "Space Mono", monospace;
  font-size: 0.55rem;
  letter-spacing: 0.15em;
  color: #626773;
}
.odds-table {
  width: 100%;
  border-collapse: collapse;
  font-family: "Space Mono", monospace;
  font-size: 0.62rem;
  color: #c4c7cd;
}
.odds-table th {
  font-weight: 400;
  font-size: 0.5rem;
  letter-spacing: 0.1em;
  color: #626773;
  text-align: right;
  padding: 0 0 0.3rem;
}
.odds-table td {
  padding: 0.28rem 0;
  border-top: 1px solid #1c1e23;
  text-align: right;
}
.odds-table td:first-child {
  text-align: left;
  letter-spacing: 0.1em;
  font-weight: 700;
}
.odds-rare td:first-child { color: #4fa3ff; }
.odds-epic td:first-child { color: #a774ff; }
.odds-legendary td:first-child { color: #e6c17b; }

.packs-title {
  align-self: flex-start;
  margin-top: 0.4rem;
}
.packs {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.45rem;
}
.pack-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
  padding: 0.7rem 0.3rem;
  background: #111215;
  border: 1px solid #2a2d33;
  border-radius: 6px;
  cursor: pointer;
  color: #ffffff;
}
.pack-btn:disabled {
  opacity: 0.45;
}
.pack-amount {
  font-family: "Syne", sans-serif;
  font-weight: 800;
  font-size: 1.1rem;
  color: var(--green);
  text-shadow: 0 0 10px rgba(60, 249, 138, 0.4);
}
.pack-unit {
  font-family: "Space Mono", monospace;
  font-size: 0.5rem;
  letter-spacing: 0.15em;
  color: #626773;
}
.pack-price {
  margin-top: 0.3rem;
  font-family: "Space Grotesk", sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
}
.odds-dev--info {
  color: #8a8f99;
}
.odds-dev {
  margin: 0;
  font-family: "Space Mono", monospace;
  font-size: 0.52rem;
  letter-spacing: 0.1em;
  color: #f5b942;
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

/* ── Scène booster (flottement + lueur verte) ── */
.booster-scene {
  position: relative;
  z-index: 200;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  animation:
    float 4s ease-in-out infinite,
    boosterGlow 4s ease-in-out infinite;
  will-change: filter;
}

.booster-scene--tearing {
  animation-play-state: paused;
  cursor: grabbing;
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
    filter: drop-shadow(0 0 18px rgba(60, 249, 138, 0.22));
  }
  50% {
    filter: drop-shadow(0 0 30px rgba(60, 249, 138, 0.4));
  }
}

/* ── Paquet (240 × 400, comme la maquette) ── */
.booster {
  position: relative;
  width: min(240px, 62vw, 40dvh);
  aspect-ratio: 240 / 400;
  z-index: 5;
}

.pack-piece {
  position: absolute;
  inset: 0;
}

.booster-inner {
  position: absolute;
  inset: 0;
  clip-path: url(#booster-teeth);
}
.booster-inner--top {
  clip-path: url(#booster-teeth-top);
}
.booster-inner--body {
  clip-path: url(#booster-teeth-body);
}

/* Image de couverture : élytre irisée, légèrement grossie au centre (bombé) */
.booster-cover {
  position: absolute;
  inset: 0;
  background: #050806 url("/boosters/s01-elytre.webp") center / cover no-repeat;
}

/* Volume : flancs et sertissages dans l'ombre, centre gonflé vers la lumière,
   dégradé de lisibilité sous le logo */
.booster-volume {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.72) 0%,
      rgba(0, 0, 0, 0.28) 7%,
      rgba(0, 0, 0, 0) 22%,
      rgba(255, 255, 255, 0.05) 50%,
      rgba(0, 0, 0, 0) 78%,
      rgba(0, 0, 0, 0.28) 93%,
      rgba(0, 0, 0, 0.72) 100%
    ),
    linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.55) 3.5%,
      rgba(0, 0, 0, 0.15) 9%,
      rgba(0, 0, 0, 0) 16%,
      rgba(0, 0, 0, 0) 58%,
      rgba(0, 0, 0, 0.78) 86%,
      rgba(0, 0, 0, 0.7) 94%,
      rgba(0, 0, 0, 0.8) 96.5%
    );
  box-shadow:
    inset 0 18px 22px -14px rgba(0, 0, 0, 0.8),
    inset 0 -18px 22px -14px rgba(0, 0, 0, 0.8);
}

/* Sertissages : plastique écrasé et strié en haut et en bas */
.booster-crimp {
  position: absolute;
  left: 0;
  right: 0;
  height: 4.6%;
  pointer-events: none;
  background:
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.16) 0 1px,
      rgba(0, 0, 0, 0.25) 1px 3px
    ),
    linear-gradient(180deg, rgba(10, 30, 18, 0.55), rgba(10, 30, 18, 0.35));
}
.booster-crimp--top {
  top: 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.28);
}
.booster-crimp--bottom {
  bottom: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.22);
}

/* Reflet du plastique : une bande de lumière qui glisse avec l'inclinaison */
.booster-spec {
  position: absolute;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: screen;
  background-image:
    linear-gradient(
      105deg,
      transparent 38%,
      rgba(255, 255, 255, 0.06) 44%,
      rgba(255, 255, 255, 0.42) 49%,
      rgba(255, 255, 255, 0.1) 53%,
      transparent 60%
    ),
    radial-gradient(
      ellipse 45% 30% at 50% 50%,
      rgba(255, 255, 255, 0.16),
      transparent 70%
    );
  background-size:
    260% 100%,
    200% 200%;
  background-repeat: no-repeat;
  transition: background-position 0.12s ease-out;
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
  opacity: 0.14;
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
  opacity: 0.06;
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
  top: 71%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55em;
  pointer-events: none;
  font-size: min(10px, 2.6vw, 1.67dvh);
}

.booster-brand {
  font-family: "Syne", sans-serif;
  font-size: 2.35em;
  font-weight: 800;
  line-height: 1.05;
  color: #ffffff;
  letter-spacing: 0.06em;
  text-align: center;
  text-shadow: 0 0 14px rgba(60, 249, 138, 0.55);
}

.booster-season-label {
  font-family: "Space Mono", monospace;
  font-weight: 700;
  font-size: 0.85em;
  letter-spacing: 0.3em;
  color: var(--green);
}

/* ── Déchirure ── */

/* Pointillés « déchirer ici » le long de la ligne */
.tear-perf {
  position: absolute;
  left: 3%;
  right: 3%;
  top: 8.1%;
  border-top: 1px dashed rgba(255, 255, 255, 0.5);
  pointer-events: none;
  transition: opacity 0.15s ease;
}
.tear-perf--hidden {
  opacity: 0;
}

/* Ligne néon qui avance avec le doigt */
.tear-glow {
  position: absolute;
  left: 1.5%;
  top: 7.9%;
  height: 2px;
  width: 97%;
  background: var(--green);
  box-shadow:
    0 0 8px var(--green),
    0 0 18px rgba(60, 249, 138, 0.7);
  transform-origin: left center;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

/* La bande se soulève autour d'une charnière à droite */
.pack-top {
  transform-origin: 97% 8%;
  will-change: transform;
}

/* Puis elle s'arrache et tombe en tournant */
.pack-top--off {
  animation: stripOff 0.75s cubic-bezier(0.3, 0, 0.7, 1) forwards;
}

@keyframes stripOff {
  0% {
    transform: translate(3px, -6px) rotate(16deg);
    opacity: 1;
  }
  25% {
    transform: translate(40px, -34px) rotate(26deg);
    opacity: 1;
  }
  100% {
    transform: translate(150px, 260px) rotate(95deg);
    opacity: 0;
  }
}

/* Les cartes sortent par l'ouverture, derrière le corps du paquet */
.pack-cards {
  position: absolute;
  left: 7%;
  right: 7%;
  top: 11%;
  pointer-events: none;
}

.pack-card {
  position: absolute;
  inset: 0 0 auto 0;
  animation: cardEmerge 0.65s cubic-bezier(0.2, 0.8, 0.3, 1) both;
  animation-delay: calc((3 - var(--i)) * 60ms);
}
.pack-card:nth-child(1) {
  transform: translateY(0);
}

@keyframes cardEmerge {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(calc(-58% + (3 - var(--i)) * 5px));
  }
}

/* Lueur verte qui s'échappe du paquet ouvert */
.pack-light {
  position: absolute;
  left: -10%;
  right: -10%;
  top: -18%;
  height: 40%;
  pointer-events: none;
  background: radial-gradient(
    ellipse 50% 40% at 50% 60%,
    rgba(180, 255, 210, 0.55),
    rgba(60, 249, 138, 0.25) 45%,
    transparent 75%
  );
  mix-blend-mode: screen;
  animation: packLight 0.8s ease-out forwards;
}

@keyframes packLight {
  0% {
    opacity: 0;
  }
  30% {
    opacity: 1;
  }
  100% {
    opacity: 0.3;
  }
}

/* Le paquet vide tombe */
.booster--leaving .pack-body,
.booster--leaving .tear-glow {
  animation: packFall 0.45s cubic-bezier(0.5, 0, 0.9, 0.6) forwards;
}
.booster--leaving .pack-cards {
  animation: fadeOut 0.25s ease forwards;
}

@keyframes packFall {
  to {
    transform: translateY(65%) rotate(5deg);
    opacity: 0;
  }
}

@keyframes fadeOut {
  to {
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
    transform: translateY(-40px) scale(0.9);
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
/* Carte plate : chaque face garde son propre retournement (le dos est
   tourné de 180° dans un parent tourné de 180°). Sans 3D imbriquée, le
   navigateur juge alors le dos « de dos » et le masquait : la carte du
   dessus était invisible face cachée, surtout la dernière du booster. */
.card-tilt:not(.card-tilt--3d) .card-face {
  backface-visibility: visible;
  -webkit-backface-visibility: visible;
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

/* L'insecte est sur la carte dès le départ ; au flip il « décolle » d'un
   petit rebond. Pas de « forwards » : une animation figée sur sa fin garde
   l'insecte en calque animé, et sous l'inclinaison 3D Chrome dessine alors
   toute la carte en basse résolution (textes flous). */
.card-face--lifted :deep(.sc-insect) {
  animation: insectLift 0.45s cubic-bezier(0.34, 1.5, 0.64, 1);
}

@keyframes insectLift {
  0% {
    transform: scale(0.92);
  }
  60% {
    transform: scale(1.05);
  }
  100% {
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
  cursor: pointer;
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: calc(env(safe-area-inset-top, 0px) + 1.5rem) 1.5rem
    calc(env(safe-area-inset-bottom, 0px) + 49px + 2rem);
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
  gap: 0.7rem;
}

/* Action principale : grand bouton vert */
.recap-next {
  width: min(300px, 80vw);
  padding: 1.05rem 1.5rem;
  border: none;
  border-radius: 6px;
  background: var(--green);
  color: #06110a;
  font-family: "Space Grotesk", sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  cursor: pointer;
  box-shadow: 0 0 24px rgba(60, 249, 138, 0.45);
  transition:
    transform 0.12s ease,
    box-shadow 0.2s ease;
}
.recap-next:active {
  transform: scale(0.97);
}

.recap-link {
  width: min(300px, 80vw);
  padding: 0.85rem 1.5rem;
  border: 1px solid #3a3f47;
  border-radius: 6px;
  background: transparent;
  color: #e0e2e5;
  font-family: "Space Grotesk", sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  cursor: pointer;
}

.recap-hint {
  margin: 0;
  font-family: "Space Mono", monospace;
  font-size: 0.55rem;
  letter-spacing: 0.15em;
  color: #3a3f47;
  text-transform: uppercase;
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
