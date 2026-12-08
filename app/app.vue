<template>
  <div class="app-shell">
    <div class="page-content">
      <NuxtPage />
    </div>
    <TabBar />
    <DevPanel />
  </div>
</template>

<script setup>
useHead({
  meta: [
    {
      name: "viewport",
      content: "width=device-width, initial-scale=1, viewport-fit=cover",
    },
    { name: "apple-mobile-web-app-capable", content: "yes" },
    {
      name: "apple-mobile-web-app-status-bar-style",
      content: "black-translucent",
    },
    { name: "apple-mobile-web-app-title", content: "Scarab" },
    { name: "theme-color", content: "#08080a" },
  ],
  link: [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@700;800&display=swap",
    },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@48,300,0,0",
    },
    { rel: "apple-touch-icon", href: "/icon-180.png" },
  ],
});
</script>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  background-color: #08080a;
  color: #e0e2e5;
  font-family: "Space Grotesk", sans-serif;
  -webkit-font-smoothing: antialiased;
  overscroll-behavior: none;
}

.app-shell {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

.page-content {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  /* Tab bar HIG (49px) + home indicator */
  padding-bottom: calc(49px + env(safe-area-inset-bottom, 0px));
}

/* --- Bouton style Tech Minimaliste (partagé) --- */
.cyber-button {
  background-color: transparent;
  color: #ffffff;
  border: 1px solid #3a3f47;
  padding: 0.8rem 1.5rem;
  font-family: "Space Grotesk", sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.1rem;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s ease;
}
.cyber-button:hover:not(:disabled) {
  background-color: #ffffff;
  color: #08080a;
  border-color: #ffffff;
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.1);
}
.cyber-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* --- Cartes (partagées entre pages et overlays) --- */
.deck-container {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
}
.scarab-card {
  width: 124px;
  height: 172px;
  background-color: #111215;
  border-radius: 10px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.8rem 0.5rem;
  box-sizing: border-box;
}
.card-id {
  position: absolute;
  top: 8px;
  left: 8px;
  font-size: 0.55rem;
  color: #4a4e57;
}
.card-count {
  position: absolute;
  top: 8px;
  right: 8px;
  font-size: 0.65rem;
  font-weight: 700;
  color: #ffffff;
  background-color: #22252a;
  padding: 1px 4px;
  border-radius: 3px;
}
.image-area {
  width: 100%;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.beetle-icon {
  font-size: 2.2rem;
}
.card-info {
  text-align: center;
  width: 100%;
  margin-top: 0.6rem;
}
.card-name {
  font-size: 0.85rem;
  font-weight: 700;
  margin: 0;
  color: #ffffff;
}
.scientific-name {
  font-size: 0.6rem;
  color: #626773;
  margin: 3px 0 0 0;
  font-style: italic;
}
.rarity-badge {
  position: absolute;
  bottom: 8px;
  font-size: 0.5rem;
  letter-spacing: 0.1rem;
  color: #4a4e57;
  font-weight: 700;
}
.scarab-card.epic .rarity-badge {
  color: #7b61a3;
}
.scarab-card.legendary .card-name {
  color: #e6c17b;
}
.scarab-card.legendary .rarity-badge {
  color: #e6c17b;
}
</style>
