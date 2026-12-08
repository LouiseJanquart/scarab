// Appels à l'API avec l'identifiant du joueur anonyme.
// L'identifiant est créé au premier lancement et gardé dans le téléphone.
export const PLAYER_KEY = "scarab-player-id";

function newId() {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
  // Repli pour les navigateurs sans randomUUID
  return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
    (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16),
  );
}

export function usePlayerId() {
  let id = localStorage.getItem(PLAYER_KEY);
  if (!id) {
    id = newId();
    localStorage.setItem(PLAYER_KEY, id);
  }
  return id;
}

export function useApi() {
  // Dans l'app des stores, les pages sont dans le téléphone : l'API est celle du site en ligne.
  const { apiBase } = useRuntimeConfig().public;
  return (url, opts = {}) =>
    $fetch(url, {
      ...opts,
      ...(apiBase ? { baseURL: apiBase } : {}),
      headers: {
        ...(opts.headers || {}),
        "x-player-id": usePlayerId(),
        ...(useDevKey() ? { "x-dev-key": useDevKey() } : {}),
        "x-store-country": useStoreCountry(),
        ...(useDevPaidBoosters() ? { "x-dev-paid-boosters": "on" } : {}),
      },
    });
}

// Mode dev en ligne : ouvrir l'app avec ?dev=CLÉ garde la clé dans le navigateur
// et affiche le panneau dev. Le serveur vérifie la clé (variable DEV_KEY).
const DEV_KEY = "scarab-dev-key";

export function useDevKey() {
  if (typeof window === "undefined") return null;
  const fromUrl = new URLSearchParams(window.location.search).get("dev");
  if (fromUrl === "off") localStorage.removeItem(DEV_KEY);
  else if (fromUrl) localStorage.setItem(DEV_KEY, fromUrl);
  return localStorage.getItem(DEV_KEY);
}

export function useDevMode() {
  const {
    public: { isDev },
  } = useRuntimeConfig();
  return isDev || !!useDevKey();
}
