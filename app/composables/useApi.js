// Appels à l'API avec l'identifiant du joueur anonyme.
// L'identifiant est créé au premier lancement et gardé dans le téléphone.
const PLAYER_KEY = "scarab-player-id";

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
  return (url, opts = {}) =>
    $fetch(url, {
      ...opts,
      headers: { ...(opts.headers || {}), "x-player-id": usePlayerId() },
    });
}
