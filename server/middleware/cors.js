// L'app des stores (Capacitor) charge ses pages depuis le téléphone et appelle
// l'API du site en ligne : on autorise ses origines, et seulement elles.
//   iOS : capacitor://localhost · Android : https://localhost
const APP_ORIGINS = ["capacitor://localhost", "https://localhost", "http://localhost"];

export default defineEventHandler((event) => {
  if (!event.path.startsWith("/api/")) return;
  const handled = handleCors(event, {
    origin: APP_ORIGINS,
    methods: ["GET", "POST", "OPTIONS"],
    allowHeaders: [
      "content-type",
      "x-player-id",
      "x-dev-key",
      "x-store-country",
      "x-dev-paid-boosters",
    ],
    maxAge: "86400",
  });
  if (handled) return null;
});
