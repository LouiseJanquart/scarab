import Database from "better-sqlite3";
import { join } from "path";

export default defineEventHandler(() => {
  const dbPath = join(process.cwd(), "scarab.db");
  const db = new Database(dbPath);

  // ON RENVOIE LA COLLECTION ACTUELLE REELLE DU JOUEUR (Gestion des doubles)
  // On fait une jointure SQL pour lier la collection aux détails des cartes
  const playerCollection = db
    .prepare(
      `
    SELECT c.*, uc.quantity 
    FROM user_collection uc
    JOIN cards c ON uc.card_id = c.id
  `,
    )
    .all();

  return {
    success: true,
    cards: playerCollection,
  };
});
