<template>
  <!-- Dos de carte pleine page (Figma « Dos de carte · pleine page »), gabarit 315 × 440 -->
  <div class="sc-back" role="img" aria-label="Dos de carte Mundus Minor, Saison 01">
    <div class="sc-back__elytre" />
    <svg class="sc-back__svg" viewBox="0 0 315 440" aria-hidden="true">
      <!-- Bande latérale et règle -->
      <rect x="0" y="0" width="52" height="440" :fill="GREEN" fill-opacity="0.1" />
      <path d="M52 0V440" :stroke="GREEN" stroke-width="1.2" />
      <path d="M56 0V440" :stroke="GREEN" stroke-opacity="0.35" />
      <path
        v-for="t in rulerTicks"
        :key="`r${t.y}`"
        :d="`M52 ${t.y}H${t.long ? 64 : 58}`"
        :stroke="GREEN"
        :stroke-opacity="t.long ? 0.8 : 0.4"
      />

      <!-- Viseur -->
      <rect x="8" y="10" width="36" height="36" rx="4" fill="none" :stroke="GREEN" />
      <circle cx="26" cy="28" r="9" fill="none" :stroke="GREEN" />
      <path d="M26 15V41M13 28H39" :stroke="GREEN" stroke-opacity="0.6" />

      <!-- Code-barres -->
      <g :fill="GREEN" fill-opacity="0.8">
        <rect v-for="b in barcode" :key="`b${b[0]}`" :x="b[0]" y="404" :width="b[1]" height="24" />
      </g>

      <!-- Nom du jeu, vertical -->
      <text
        class="sc-back__brand"
        transform="translate(26 222) rotate(-90)"
        text-anchor="middle"
        dominant-baseline="central"
      >MUNDUS MINOR</text>

      <!-- Accolades -->
      <path d="M66 10H170L178 18H306" fill="none" :stroke="GREEN" stroke-opacity="0.6" />
      <path d="M66 430H200L208 422H306" fill="none" :stroke="GREEN" stroke-opacity="0.6" />

      <!-- Cercle gradué -->
      <circle cx="190" cy="220" r="104" fill="rgba(0,0,0,0.25)" :stroke="GREEN" stroke-opacity="0.55" />
      <path
        v-for="t in circleTicks"
        :key="`c${t.a}`"
        :d="t.d"
        :stroke="GREEN"
        :stroke-opacity="t.long ? 0.9 : 0.45"
      />
      <path d="M66 220H82" :stroke="GREEN" stroke-opacity="0.7" stroke-dasharray="0.56 2.2" />
      <circle cx="86" cy="220" r="2.4" fill="none" :stroke="GREEN" />

      <!-- Textes -->
      <text x="190" y="222" text-anchor="middle" dominant-baseline="central" class="sc-back__s01">S01</text>
      <text x="190" y="254" text-anchor="middle" class="sc-back__mono sc-back__tiny">ENCYCLOPÉDIE ENTOMOLOGIQUE</text>
      <text x="70" y="33" class="sc-back__mono sc-back__label">S01 // SPÉCIMEN INCONNU</text>
      <text x="70" y="415" class="sc-back__mono sc-back__label">100 ESPÈCES</text>
    </svg>
  </div>
</template>

<script setup>
const GREEN = "#3CF98A";

const rulerTicks = Array.from({ length: 73 }, (_, i) => {
  const y = 4 + i * 6;
  return { y, long: i % 6 === 0 };
});
const barcode = [
  [8, 2], [13.8, 1], [20.6, 1], [26.4, 1], [31.2, 2], [39, 1], [43.8, 2],
];
// Graduations à l'extérieur du cercle, plus longues tous les 30°
const circleTicks = Array.from({ length: 72 }, (_, i) => {
  const a = i * 5;
  const long = a % 30 === 0;
  const rad = (a * Math.PI) / 180;
  const p = (r) =>
    `${(190 + r * Math.cos(rad)).toFixed(1)} ${(220 + r * Math.sin(rad)).toFixed(1)}`;
  return { a, long, d: `M${p(long ? 96 : 100)}L${p(104)}` };
});
</script>

<style scoped>
.sc-back {
  --green: #3cf98a;
  position: relative;
  width: 100%;
  aspect-ratio: 315 / 440;
  border-radius: 4.44% / 3.18%;
  overflow: hidden;
  isolation: isolate;
  background: #050806;
  border: 1px solid var(--green);
  box-shadow: 0 0 22px rgba(60, 249, 138, 0.35);
  user-select: none;
}

/* L'élytre de la couverture du booster, assombrie, à droite de la bande */
.sc-back__elytre {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 17.78%;
  right: 0;
  background: url("/boosters/s01-elytre.webp") center / cover no-repeat;
  opacity: 0.5;
  filter: saturate(0.9);
}
.sc-back__elytre::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 52% 50%, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.7) 100%);
}

.sc-back__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.sc-back__brand {
  font-family: "Syne", sans-serif;
  font-weight: 800;
  font-size: 19px;
  letter-spacing: 0.08em;
  fill: #dfffe9;
  filter: drop-shadow(0 0 4px rgba(60, 249, 138, 0.8));
}

.sc-back__s01 {
  font-family: "Syne", sans-serif;
  font-weight: 800;
  font-size: 46px;
  fill: none;
  stroke: var(--green);
  stroke-width: 1;
}

.sc-back__mono {
  font-family: "Space Mono", monospace;
  font-weight: 700;
  fill: var(--green);
}
.sc-back__label {
  font-size: 6px;
  letter-spacing: 0.3em;
  fill-opacity: 0.85;
}
.sc-back__tiny {
  font-size: 5.5px;
  letter-spacing: 0.25em;
}
</style>
