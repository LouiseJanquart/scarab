// Démarrage dans l'app des stores (iOS / Android) :
// - identifiant du joueur anonyme recopié dans le stockage natif (Preferences),
//   qu'iOS ne vide pas comme il peut vider le stockage d'une page web ;
// - rappels « nouveaux boosters » reprogrammés à chaque ouverture ;
// - écran de lancement retiré une fois l'app affichée (barres système : capacitor.config.ts).
import { Preferences } from "@capacitor/preferences";
import { LocalNotifications } from "@capacitor/local-notifications";
import { SplashScreen } from "@capacitor/splash-screen";
import { PLAYER_KEY } from "~/composables/useApi";

export default defineNuxtPlugin({
  name: "native",
  parallel: false,
  async setup(nuxtApp) {
    if (!isNativeApp()) return;

    const hideSplash = () => SplashScreen.hide().catch(() => {});
    nuxtApp.hook("app:mounted", hideSplash);
    setTimeout(hideSplash, 4000); // filet de sécurité

    // Rappels : au démarrage, puis à chaque retour dans l'app
    const syncReminder = () =>
      syncBoosterReminder().catch((e) => console.warn("[Notifications]", e));
    syncReminder();
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") syncReminder();
    });
    // Toucher la notification ouvre l'écran des boosters
    LocalNotifications.addListener("localNotificationActionPerformed", () => navigateTo("/"));

    // Le stockage natif fait foi ; à défaut, on y recopie l'identifiant existant.
    try {
      const { value: saved } = await Preferences.get({ key: PLAYER_KEY });
      if (saved) localStorage.setItem(PLAYER_KEY, saved);
      else await Preferences.set({ key: PLAYER_KEY, value: usePlayerId() });
    } catch {
      /* stockage natif indisponible : on garde celui de la page */
    }
  },
});
