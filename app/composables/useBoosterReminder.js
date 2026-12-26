// Notification « nouveaux boosters » (app iOS / Android seulement).
// Notifications locales : le téléphone les programme lui-même, sans serveur ni
// donnée envoyée. Elles sont reprogrammées à chaque ouverture de l'app, et
// s'arrêtent d'elles-mêmes après REMINDER_DAYS jours sans y revenir.
import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import { Preferences } from "@capacitor/preferences";

const PREF_KEY = "booster-reminder";
const CHANNEL_ID = "boosters";
const FIRST_ID = 1001;
const TEST_ID = 1999;
const REMINDER_DAYS = 3;

// État partagé par tous les boutons de l'app
const enabled = ref(false);
const blocked = ref(false); // refusées dans les réglages du téléphone
const busy = ref(false);

const buildNotification = (id, at) => ({
  id,
  title: "Tes boosters sont arrivés",
  body: "5 nouveaux boosters t'attendent dans Mundus Minor.",
  channelId: CHANNEL_ID,
  // Pas d'alarme exacte : inutile ici, et Android ouvrirait un écran de réglages
  isExactNotification: false,
  schedule: { at, allowWhileIdle: true },
});

const schedule = async (notifications) => {
  // Canal Android : sans lui, la notification ne s'affiche pas
  if (Capacitor.getPlatform() === "android") {
    await LocalNotifications.createChannel({
      id: CHANNEL_ID,
      name: "Nouveaux boosters",
      description: "Quand les boosters du jour sont arrivés",
    });
  }
  await LocalNotifications.schedule({ notifications });
};

// Mêmes identifiants à chaque fois : les rappels déjà programmés sont remplacés
const scheduleReminders = () =>
  schedule(reminderDates(REMINDER_DAYS).map((at, i) => buildNotification(FIRST_ID + i, at)));

const cancelReminders = () =>
  LocalNotifications.cancel({
    notifications: Array.from({ length: REMINDER_DAYS }, (_, i) => ({ id: FIRST_ID + i })),
  });

const askPermission = async () => {
  let { display } = await LocalNotifications.checkPermissions();
  if (display.startsWith("prompt")) {
    ({ display } = await LocalNotifications.requestPermissions());
  }
  return display === "granted";
};

// Au démarrage et à chaque retour dans l'app : relit le choix du joueur et
// repousse les rappels (ne demande jamais la permission).
export async function syncBoosterReminder() {
  if (!isNativeApp() || busy.value) return;
  const { value } = await Preferences.get({ key: PREF_KEY });
  const { display } = await LocalNotifications.checkPermissions();
  blocked.value = display === "denied";
  enabled.value = value === "on" && display === "granted";
  if (!enabled.value) return;
  // Le joueur est là : on retire les rappels restés à l'écran, puis on repousse les suivants
  await LocalNotifications.removeAllDeliveredNotifications();
  await scheduleReminders();
}

export function useBoosterReminder() {
  const toggle = async () => {
    if (busy.value) return;
    busy.value = true;
    try {
      if (enabled.value) {
        await cancelReminders();
        await Preferences.set({ key: PREF_KEY, value: "off" });
        enabled.value = false;
        return;
      }
      const granted = await askPermission();
      blocked.value = !granted;
      if (!granted) return;
      await scheduleReminders();
      await Preferences.set({ key: PREF_KEY, value: "on" });
      enabled.value = true;
    } catch (e) {
      console.warn("[Notifications] Réglage impossible :", e);
    } finally {
      busy.value = false;
    }
  };

  // Mode dev : la même notification, dans 10 secondes
  const sendTest = async () => {
    if (!(await askPermission())) throw new Error("Notifications refusées.");
    await schedule([buildNotification(TEST_ID, new Date(Date.now() + 10_000))]);
  };

  return { available: isNativeApp(), enabled, blocked, busy, toggle, sendTest };
}
