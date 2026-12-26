// Arrivée des boosters du jour. Le serveur compte les jours en UTC
// (server/api/booster.js) : les 5 boosters reviennent à minuit UTC,
// soit 1 h du matin en Belgique l'hiver et 2 h l'été.
export function nextBoosterReset(now = new Date()) {
  const reset = new Date(now);
  reset.setUTCHours(24, 0, 0, 0);
  return reset;
}

// Heure du rappel, à l'heure du téléphone : on ne réveille personne la nuit.
export const REMINDER_HOUR = 9;

// Les `count` prochains matins où des boosters neufs attendent le joueur :
// le premier 9 h qui suit la prochaine arrivée, puis les jours suivants.
export function reminderDates(count, now = new Date()) {
  const reset = nextBoosterReset(now);
  const first = new Date(reset);
  first.setHours(REMINDER_HOUR, 0, 0, 0);
  if (first < reset) first.setDate(first.getDate() + 1);
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(first);
    date.setDate(first.getDate() + i);
    return date;
  });
}
