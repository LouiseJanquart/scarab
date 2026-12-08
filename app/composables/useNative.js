// App des stores (Capacitor, iOS et Android) ou site web ?
import { Capacitor } from "@capacitor/core";
import { Haptics, ImpactStyle } from "@capacitor/haptics";

export function isNativeApp() {
  return Capacitor.isNativePlatform();
}

// Vibration : moteur haptique natif dans l'app (iOS n'a pas navigator.vibrate),
// navigator.vibrate sur le web Android. `pattern` = durée en ms ou motif [ms, pause, ms…].
export function vibrate(pattern) {
  if (isNativeApp()) {
    const pulses = Array.isArray(pattern) ? pattern.filter((_, i) => i % 2 === 0) : [pattern];
    let delay = 0;
    pulses.forEach((ms, i) => {
      const style = ms >= 50 ? ImpactStyle.Heavy : ms >= 20 ? ImpactStyle.Medium : ImpactStyle.Light;
      setTimeout(() => Haptics.impact({ style }).catch(() => {}), delay);
      delay += ms + (Array.isArray(pattern) ? pattern[i * 2 + 1] || 0 : 0);
    });
    return;
  }
  if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(pattern);
}
