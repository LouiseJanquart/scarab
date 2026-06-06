export default defineEventHandler(() => {
  const db = useNitroApp().db;

  // ON RENVOIE LA COLLECTION ACTUELLE REELLE DU JOUEUR (Gestion des doubles)
  // On fait une jointure SQL pour lier la collection aux détails des cartes
  const playerCollection = db
    .prepare(
      `
    SELECT c.*, uc.quantity 
    FROM user_collection uc
    JOIN cards c ON uc.card_id = c.id
    ORDER BY c.id ASC
  `,
    )
    .all();

  return {
    success: true,
    cards: playerCollection,
  };
});
