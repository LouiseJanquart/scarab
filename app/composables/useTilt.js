// Inclinaison normalisée (-1 à 1) qui suit la souris ou le gyroscope.
// Sert à la parallaxe de la carte (fiche détail). Sur iOS 13+, la permission
// du gyroscope ne peut être demandée qu'après un geste : appeler requestGyro().
export function useTilt() {
  const tilt = ref({ x: 0, y: 0 });
  const clamp = (v) => Math.max(-1, Math.min(1, v));

  const onMouseMove = (e) => {
    tilt.value = {
      x: clamp((e.clientX - window.innerWidth / 2) / (window.innerWidth / 2)),
      y: clamp((e.clientY - window.innerHeight / 2) / (window.innerHeight / 2)),
    };
  };

  const onOrientation = (e) => {
    const beta = (e.beta ?? 45) - 45;
    const gamma = e.gamma ?? 0;
    tilt.value = { x: clamp(gamma / 25), y: clamp(beta / 25) };
  };

  let gyroOn = false;
  const startGyro = () => {
    if (gyroOn) return;
    gyroOn = true;
    window.addEventListener("deviceorientation", onOrientation, { passive: true });
  };

  const requestGyro = async () => {
    if (gyroOn || typeof DeviceOrientationEvent === "undefined") return;
    if (typeof DeviceOrientationEvent.requestPermission === "function") {
      try {
        if ((await DeviceOrientationEvent.requestPermission()) === "granted") startGyro();
      } catch {
        /* refusé : on garde la souris ou rien */
      }
    }
  };

  onMounted(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }
    if (
      "DeviceOrientationEvent" in window &&
      typeof DeviceOrientationEvent.requestPermission !== "function"
    ) {
      startGyro();
    }
  });

  onUnmounted(() => {
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("deviceorientation", onOrientation);
  });

  return { tilt, requestGyro };
}
