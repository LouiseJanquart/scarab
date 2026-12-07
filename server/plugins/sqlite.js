import Database from "better-sqlite3";
import { join } from "path";
import { CATALOG } from "../utils/catalog";
import { CARD_IMAGES, cardImageUrl } from "../utils/images";

export default defineNitroPlugin((nitroApp) => {
  // Crée ou ouvre le fichier scarab.db à la racine du projet
  const dbPath = join(process.cwd(), "scarab.db");
  const db = new Database(dbPath);

  // Partage la connexion avec toutes les APIs via nitroApp
  nitroApp.db = db;

  console.log(`[SQLite] Base de données connectée à l'emplacement : ${dbPath}`);

  // 1. Table des cartes (Le catalogue complet)
  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS cards (
        id TEXT PRIMARY KEY,
        season INTEGER NOT NULL,
        name TEXT NOT NULL,
        scientific_name TEXT,
        rarity TEXT NOT NULL,
        image_url TEXT NOT NULL,
        description TEXT NOT NULL
    )
  `,
  ).run();

  // 2. Table de la collection du joueur (Ce qu'il a looté)
  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS user_collection (
        card_id TEXT PRIMARY KEY,
        quantity INTEGER DEFAULT 0,
        unlocked_at TEXT,
        FOREIGN KEY(card_id) REFERENCES cards(id)
    )
  `,
  ).run();

  // 3. Table de l'état du joueur (Ex: date du dernier booster ouvert)
  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS user_state (
        key TEXT PRIMARY KEY,
        value TEXT
    )
  `,
  ).run();

  console.log("[SQLite] Structure des tables initialisée avec succès.");

  // 4. Seeding du catalogue de cartes (si vide ou incomplet)
  const count = db.prepare("SELECT COUNT(*) as total FROM cards").get();
  if (count.total < 100) {
    db.prepare("DELETE FROM cards").run();

    const insertCard = db.prepare(`
      INSERT INTO cards (id, season, name, scientific_name, rarity, image_url, description)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const seedAll = db.transaction(() => {
      for (const [id, name, scientific_name, rarity, description] of CATALOG) {
        insertCard.run(id, 1, name, scientific_name, rarity, "", description);
      }
    });

    seedAll();
    console.log(`[SQLite] Catalogue de ${CATALOG.length} cartes initialisé.`);
  }

  // 5. Images des cartes : on (re)pose l'URL des gravures disponibles
  const setImage = db.prepare("UPDATE cards SET image_url = ? WHERE id = ?");
  db.transaction(() => {
    for (const id of CARD_IMAGES) setImage.run(cardImageUrl(id), id);
  })();
});
