import Database from "better-sqlite3";
import { join } from "path";

export default defineNitroPlugin(() => {
  // Crée ou ouvre le fichier scarab.db à la racine du projet
  const dbPath = join(process.cwd(), "scarab.db");
  const db = new Database(dbPath);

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
  if (count.total < 12) {
    db.prepare("DELETE FROM cards").run();

    const insertCard = db.prepare(`
      INSERT INTO cards (id, season, name, scientific_name, rarity, image_url, description)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    // COMMUNE (60% de chance)
    insertCard.run(
      "S01-001",
      1,
      "Carabe Doré",
      "Carabus auratus",
      "common",
      "",
      "Surnommé la jardinière, ce carabe brille d'un vert métallique somptueux.",
    );
    insertCard.run(
      "S01-002",
      1,
      "Gendarme",
      "Pyrrhocoris apterus",
      "common",
      "",
      "Inoffensif et très grégaire, il arbore un motif rouge et noir évoquant un masque africain.",
    );
    insertCard.run(
      "S01-003",
      1,
      "Cétoine Dorée",
      "Cetonia aurata",
      "common",
      "",
      "Un magnifique hanneton vert étincelant qui adore se lover au cœur des roses.",
    );
    insertCard.run(
      "S01-004",
      1,
      "Nécrophore Enterreur",
      "Nicrophorus vespillo",
      "common",
      "",
      "Un fossoyeur de la nature aux motifs orange vif, essentiel à l'écosystème.",
    );

    // RARE (25% de chance)
    insertCard.run(
      "S01-005",
      1,
      "Clairon des Ruches",
      "Trichodes alvearius",
      "rare",
      "",
      "Arbore des bandes rouges et bleues métalliques. Un prédateur redoutable de larves.",
    );
    insertCard.run(
      "S01-006",
      1,
      "Hanneton Commun",
      "Melolontha melolontha",
      "rare",
      "",
      "Grand coléoptère aux antennes en forme d'éventail, célèbre pour ses vols bruyants au crépuscule.",
    );
    insertCard.run(
      "S01-007",
      1,
      "Cicindèle Champêtre",
      "Cicindela campestris",
      "rare",
      "",
      "Un chasseur d'une rapidité fulgurante doté de grands yeux et de redoutables mandibules.",
    );

    // ÉPIQUE (12% de chance)
    insertCard.run(
      "S01-008",
      1,
      "Scarabée Rhinocéros",
      "Oryctes nasicornis",
      "epic",
      "",
      "Arborant une corne digne des plus grandes bêtes mythologiques.",
    );
    insertCard.run(
      "S01-009",
      1,
      "Carabe Intriqué",
      "Carabus intricatus",
      "epic",
      "",
      "Un carabe forestier rare aux reflets bleu nuit profonds et violacés.",
    );
    insertCard.run(
      "S01-010",
      1,
      "Bostryche Typographe",
      "Ips typographus",
      "epic",
      "",
      "Un minuscule ingénieur forestier dont les galeries sous l'écorce dessinent de véritables cartes.",
    );

    // LÉGENDAIRE (3% de chance)
    insertCard.run(
      "S01-011",
      1,
      "Lucane Cerf-Volant",
      "Lucanus cervus",
      "legendary",
      "",
      "Le roi de nos forêts. Ses mandibules impressionnantes rappellent les bois d'un cerf.",
    );
    insertCard.run(
      "S01-012",
      1,
      "Rosalie des Alpes",
      "Rosalia alpina",
      "legendary",
      "",
      "Un joyau d'un bleu azur mat orné de taches noires veloutées. Extrêmement rare.",
    );

    console.log("[SQLite] Catalogue de 12 cartes initialisé.");
  }
});
