<template>
  <div
    class="sc-card"
    :class="`sc-card--${rarityKey}`"
    :style="rootStyle"
    role="img"
    :aria-label="`${card.name}, ${rarityLabel}`"
  >
    <!-- Couche 1 : fond quadrillé, fixe -->
    <svg class="sc-layer sc-layer--fond" viewBox="0 0 315 440" aria-hidden="true">
      <g :stroke="color" stroke-opacity="0.05">
        <path v-for="x in gridX" :key="`gx${x}`" :d="`M${x} 0V440`" />
        <path v-for="y in gridY" :key="`gy${y}`" :d="`M56 ${y}H315`" />
      </g>
    </svg>

    <!-- Couche 2 : cadre, ornements et textes, fixes -->
    <svg class="sc-layer sc-layer--cadre" viewBox="0 0 315 440" aria-hidden="true">
      <!-- Bande latérale et règle -->
      <rect x="0" y="0" width="52" height="440" :fill="color" fill-opacity="0.08" />
      <path d="M52 0V440" :stroke="color" stroke-width="1.2" />
      <path d="M56 0V440" :stroke="color" stroke-opacity="0.35" />
      <path
        v-for="t in rulerTicks"
        :key="`r${t.y}`"
        :d="`M52 ${t.y}H${t.long ? 64 : 58}`"
        :stroke="color"
        :stroke-opacity="t.long ? 0.8 : 0.4"
      />

      <!-- Viseur en haut de la bande -->
      <rect x="8" y="10" width="36" height="36" rx="4" fill="none" :stroke="color" />
      <circle cx="26" cy="28" r="9" fill="none" :stroke="color" />
      <path d="M26 15V41M13 28H39" :stroke="color" stroke-opacity="0.6" />

      <!-- Code-barres en bas de la bande -->
      <g :fill="color" fill-opacity="0.8">
        <rect v-for="b in barcode" :key="`b${b[0]}`" :x="b[0]" y="404" :width="b[1]" height="24" />
      </g>

      <!-- Nom vertical, réduit pour tenir dans la bande -->
      <text
        ref="nameEl"
        class="sc-name"
        transform="translate(26 220) rotate(-90)"
        text-anchor="middle"
        dominant-baseline="central"
        :font-size="nameFontSize"
        :fill="color"
      >{{ nameUpper }}</text>

      <!-- Accolades haut et bas -->
      <path d="M66 10H170L178 18H306" fill="none" :stroke="color" stroke-opacity="0.6" />
      <path d="M66 428H200L208 420H306" fill="none" :stroke="color" stroke-opacity="0.6" />

      <!-- Cercle de mesure gradué -->
      <circle cx="190" cy="198" r="110" fill="none" :stroke="color" stroke-opacity="0.4" />
      <circle
        cx="190" cy="198" r="94" fill="none" :stroke="color" stroke-opacity="0.15"
        stroke-dasharray="0.66 3.28"
      />
      <path
        v-for="t in circleTicks"
        :key="`c${t.a}`"
        :d="t.d"
        :stroke="color"
        :stroke-opacity="t.long ? 0.8 : 0.3"
      />
      <path d="M190 80V92M190 304V316M296 198H308" :stroke="color" stroke-opacity="0.9" />

      <!-- Liaison pointillée entre la règle et le cercle -->
      <path d="M66 198H76" :stroke="color" stroke-opacity="0.6" stroke-dasharray="0.56 2.2" />
      <circle cx="80" cy="198" r="2.4" fill="none" :stroke="color" />

      <!-- En-tête -->
      <text x="70" y="32.5" class="sc-mono sc-mono--bold sc-label" :fill="color">S01 // SPÉCIMEN</text>
      <text x="306" y="60" text-anchor="end" class="sc-number" fill="none" :stroke="color">{{ number }}</text>

      <!-- Échelle à la taille réelle (« — mm » tant que la taille de l'espèce est inconnue) -->
      <template v-if="scale">
        <path
          :d="`M71 52H${71 + scale.px}M71 48V56M${71 + scale.px / 2} 50V54M${71 + scale.px} 48V56`"
          :stroke="color"
          stroke-opacity="0.9"
        />
        <text :x="76 + scale.px" y="54" class="sc-mono sc-small" :fill="color">{{ scale.unit }} mm</text>
      </template>

      <!-- Nom scientifique -->
      <text x="66" y="340" class="sc-mono sc-sci">{{ card.scientific_name }}</text>

      <!-- Cartouche taille / habitat -->
      <rect
        x="66" y="352" width="206" height="40" rx="3"
        fill="#000" fill-opacity="0.5" :stroke="color" stroke-opacity="0.6"
      />
      <text x="74" y="364.5" class="sc-mono sc-mono--bold sc-label" :fill="color">TAILLE</text>
      <text x="266" y="364.5" text-anchor="end" class="sc-mono sc-value">{{ sizeLabel }}</text>
      <text x="74" y="381.5" class="sc-mono sc-mono--bold sc-label" :fill="color">HABITAT</text>
      <text x="266" y="381.5" text-anchor="end" class="sc-mono sc-value">{{ habitatLabel }}</text>

      <!-- Jauge de rareté -->
      <rect
        v-for="(y, i) in [398, 385, 372, 359]"
        :key="`g${y}`"
        x="284" :y="y" width="18" height="8"
        :fill="color"
        :fill-opacity="i < rarityLevel ? 1 : 0.12"
        :stroke="color"
        stroke-opacity="0.6"
      />

      <text x="70" y="414.5" class="sc-mono sc-mono--bold sc-rarity" :fill="color">{{ rarityLabel }}</text>
    </svg>

    <!-- Couche 3 : l'insecte, qui flotte au-dessus de la carte (parallaxe ×1,2) -->
    <div class="sc-layer sc-layer--insecte">
      <img
        v-if="card.image_url"
        :src="card.image_url"
        :alt="`Gravure de ${card.name}`"
        class="sc-insect"
        draggable="false"
        @error="imageFailed = true"
        v-show="!imageFailed"
      />
    </div>

    <!-- Reflet : la lumière glisse sur la carte quand elle s'incline -->
    <div class="sc-glare" aria-hidden="true" />
  </div>
</template>

<script setup>
const props = defineProps({
  card: { type: Object, required: true },
  // Inclinaison de -1 à 1 sur chaque axe (souris ou gyroscope)
  tilt: { type: Object, default: () => ({ x: 0, y: 0 }) },
});

const imageFailed = ref(false);
watch(
  () => props.card.image_url,
  () => (imageFailed.value = false),
);

const RARITIES = {
  common: { label: "COMMUNE", color: "#A0A6B0", level: 1 },
  rare: { label: "RARE", color: "#4FA3FF", level: 2 },
  epic: { label: "ÉPIQUE", color: "#A774FF", level: 3 },
  legendary: { label: "LÉGENDAIRE", color: "#E6C17B", level: 4 },
};

const rarityKey = computed(() =>
  RARITIES[props.card.rarity] ? props.card.rarity : "common",
);
const color = computed(() => RARITIES[rarityKey.value].color);
const rarityLabel = computed(() => RARITIES[rarityKey.value].label);
const rarityLevel = computed(() => RARITIES[rarityKey.value].level);

const number = computed(() => String(props.card.id || "").replace(/^.*-/, ""));
const nameUpper = computed(() => String(props.card.name || "").toUpperCase());

// Le nom vertical doit tenir dans 312 unités de la bande.
// On part d'une estimation (Syne ExtraBold en capitales ≈ 1,15 em par
// caractère), puis on mesure le texte réel une fois la police chargée.
const nameEl = ref(null);
const MAX_NAME = 312;
const MAX_FS = 18.2;
const nameFontSize = ref(MAX_FS);
const estimateName = () => {
  const len = Math.max(nameUpper.value.length, 1);
  nameFontSize.value = +Math.min(MAX_FS, MAX_NAME / (len * 1.15)).toFixed(1);
};
const fitName = async () => {
  estimateName();
  if (typeof document === "undefined") return;
  await document.fonts?.ready;
  await nextTick();
  const el = nameEl.value;
  if (!el?.getComputedTextLength) return;
  nameFontSize.value = MAX_FS;
  await nextTick();
  const len = el.getComputedTextLength();
  if (len > MAX_NAME) {
    nameFontSize.value = +((MAX_FS * MAX_NAME) / len).toFixed(1);
  }
};
estimateName();
onMounted(fitName);
watch(nameUpper, fitName);

// Taille réelle : champs optionnels size_min / size_max (mm).
const sizeLabel = computed(() => {
  const { size_min: a, size_max: b } = props.card;
  if (!a && !b) return "—";
  const fr = (n) => String(n).replace(".", ",");
  if (a && b && a !== b) return `${fr(a)} – ${fr(b)} mm`;
  return `${fr(a || b)} mm`;
});
const habitatLabel = computed(() => props.card.habitat || "—");

// Règle de l'échelle : la gravure occupe toute la hauteur de la zone
// d'illustration (226 unités) et le corps de l'insecte en occupe la part
// body_ratio, mesurée sur chaque gravure (0,62 en moyenne si inconnue).
// La taille réelle retenue est le milieu de la plage de l'espèce.
// On choisit l'unité qui donne une barre la plus proche de 50 unités.
const ILLUSTRATION_H = 226;
const scale = computed(() => {
  const { size_min: a, size_max: b, body_ratio: r } = props.card;
  const mm = a && b ? (a + b) / 2 : a || b;
  // Sans taille connue : la règle garde sa place et sa longueur type,
  // mais n'affiche pas de valeur (on n'invente pas une échelle fausse).
  if (!mm) return { unit: "—", px: 50 };
  const pxPerMm = ((r || 0.62) * ILLUSTRATION_H) / mm;
  const units = [0.5, 1, 2, 3, 5, 10, 20, 30, 50, 100];
  let best = units[0];
  for (const u of units) {
    if (Math.abs(u * pxPerMm - 50) < Math.abs(best * pxPerMm - 50)) best = u;
  }
  return { unit: String(best).replace(".", ","), px: Math.round(best * pxPerMm) };
});

const gridX = Array.from({ length: 16 }, (_, i) => 64 + i * 16);
const gridY = Array.from({ length: 28 }, (_, i) => i * 16);
const rulerTicks = Array.from({ length: 72 }, (_, i) => {
  const y = 6 + i * 6;
  return { y, long: (y - 18) % 36 === 0 };
});
const barcode = [
  [8, 2], [13.8, 1], [20.6, 1], [26.4, 1], [31.2, 2], [39, 1], [43.8, 2],
];
const circleTicks = Array.from({ length: 120 }, (_, i) => {
  const a = i * 3;
  const long = a % 30 === 0;
  const r1 = long ? 102 : 106;
  const rad = (a * Math.PI) / 180;
  const p = (r) => `${(190 + r * Math.cos(rad)).toFixed(1)} ${(198 + r * Math.sin(rad)).toFixed(1)}`;
  return { a, long, d: `M${p(r1)}L${p(110)}` };
});

// Parallaxe : seul l'insecte se décale ; la position sert aussi au reflet.
const rootStyle = computed(() => ({
  "--sc-color": color.value,
  "--sc-px": (props.tilt?.x || 0).toFixed(3),
  "--sc-py": (props.tilt?.y || 0).toFixed(3),
}));
</script>

<style scoped>
.sc-card {
  --sc-shift: 2.4%;
  position: relative;
  width: 100%;
  aspect-ratio: 315 / 440;
  border-radius: 4.44% / 3.18%;
  overflow: hidden;
  isolation: isolate;
  background: radial-gradient(circle at 50% 50%, #121317 0%, #040405 100%);
  border: 1px solid var(--sc-color);
  box-shadow: 0 0 24px color-mix(in srgb, var(--sc-color) 45%, transparent);
  user-select: none;
}

.sc-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* Fond et cadre sont imprimés sur la carte : ils restent fixes.
   Seul l'insecte est surélevé et se décale quand la carte s'incline. */

.sc-layer--insecte {
  pointer-events: none;
  /* Gravures sur fond noir : le noir disparaît, l'insecte flotte */
  mix-blend-mode: lighten;
  transition: transform 0.12s ease-out;
  transform: translate(
    calc(var(--sc-px) * 1.2 * var(--sc-shift)),
    calc(var(--sc-py) * 1.2 * var(--sc-shift))
  );
}

.sc-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: screen;
  background: radial-gradient(
    circle at calc(50% + var(--sc-px) * 45%) calc(50% + var(--sc-py) * 45%),
    rgba(255, 255, 255, 0.16) 0%,
    rgba(255, 255, 255, 0.05) 30%,
    transparent 60%
  );
  transition: background 0.12s ease-out;
}

/* Zone de l'illustration dans le gabarit 315 × 440 : 87, 85, 206 × 226 */
.sc-insect {
  position: absolute;
  left: 27.62%;
  top: 19.32%;
  width: 65.4%;
  height: 51.36%;
  object-fit: contain;
}

.sc-name {
  font-family: "Syne", sans-serif;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.sc-number {
  font-family: "Syne", sans-serif;
  font-weight: 800;
  font-size: 40px;
}

.sc-mono {
  font-family: "Space Mono", monospace;
}
.sc-mono--bold {
  font-weight: 700;
}
.sc-label {
  font-size: 6px;
  letter-spacing: 0.3em;
}
.sc-small {
  font-size: 6px;
  letter-spacing: 0.1em;
}
.sc-sci {
  font-size: 8px;
  fill: #bfbfcc;
}
.sc-value {
  font-size: 7px;
  fill: #fff;
}
.sc-rarity {
  font-size: 8px;
  letter-spacing: 0.4em;
}

@media (prefers-reduced-motion: reduce) {
  .sc-layer--insecte {
    transform: none !important;
  }
}
</style>
