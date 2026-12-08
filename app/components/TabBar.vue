<template>
  <nav class="tab-bar">
    <NuxtLink to="/" class="tab-item" :class="{ active: route.path === '/' }">
      <!-- Sparkle / Booster icon -->
      <svg
        class="tab-icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 3L13.8 10.2L21 12L13.8 13.8L12 21L10.2 13.8L3 12L10.2 10.2L12 3Z"
          fill="currentColor"
        />
      </svg>
      <span class="tab-label">Boosters</span>
    </NuxtLink>

    <NuxtLink
      to="/collection"
      class="tab-item"
      :class="{ active: route.path.startsWith('/collection') }"
    >
      <!-- Grid 2x2 / Collection icon -->
      <svg
        class="tab-icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="3"
          y="3"
          width="7.5"
          height="7.5"
          rx="1.5"
          fill="currentColor"
        />
        <rect
          x="13.5"
          y="3"
          width="7.5"
          height="7.5"
          rx="1.5"
          fill="currentColor"
        />
        <rect
          x="3"
          y="13.5"
          width="7.5"
          height="7.5"
          rx="1.5"
          fill="currentColor"
        />
        <rect
          x="13.5"
          y="13.5"
          width="7.5"
          height="7.5"
          rx="1.5"
          fill="currentColor"
        />
      </svg>
      <span class="tab-label">Collection</span>
    </NuxtLink>

    <NuxtLink
      to="/stats"
      class="tab-item"
      :class="{ active: route.path === '/stats' }"
    >
      <!-- Bar chart icon -->
      <svg
        class="tab-icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="3" y="12" width="4" height="9" rx="1" fill="currentColor" />
        <rect x="10" y="7" width="4" height="14" rx="1" fill="currentColor" />
        <rect x="17" y="3" width="4" height="18" rx="1" fill="currentColor" />
      </svg>
      <span class="tab-label">Stats</span>
    </NuxtLink>
  </nav>
</template>

<script setup>
const route = useRoute();
</script>

<style scoped>
.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  /* 49px de tab bar HIG + home indicator */
  height: calc(49px + env(safe-area-inset-bottom, 0px));
  /* Les items sont alignés en haut de la barre, la safe area est sous eux */
  padding-top: 8px;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  /* Safe area latérale (landscape) */
  padding-left: env(safe-area-inset-left, 0px);
  padding-right: env(safe-area-inset-right, 0px);
  background: rgba(10, 10, 12, 0.88);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-top: 0.5px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: flex-start;
  z-index: 200;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  text-decoration: none;
  color: #3a3f47;
  transition: color 0.15s ease;
  -webkit-tap-highlight-color: transparent;
}

.tab-item.active {
  color: #ffffff;
}

.tab-icon {
  width: 22px;
  height: 22px;
}

.tab-label {
  font-family: "Space Grotesk", sans-serif;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.02em;
}
</style>
