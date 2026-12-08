import { neon } from "@neondatabase/serverless";

// Connexion à la base Postgres Neon (variable DATABASE_URL : .env en local, Netlify en ligne)
let sql = null;
let schemaReady = null;

export function useDb() {
  if (!sql) {
    if (!process.env.DATABASE_URL) {
      throw createError({
        statusCode: 500,
        statusMessage: "DATABASE_URL manquante : base de données non configurée.",
      });
    }
    sql = neon(process.env.DATABASE_URL);
  }
  return sql;
}

// Crée les tables si besoin (une fois par démarrage du serveur)
export function ensureSchema() {
  if (!schemaReady) {
    const db = useDb();
    schemaReady = db
      .transaction([
        db`CREATE TABLE IF NOT EXISTS players (
          id uuid PRIMARY KEY,
          created_at timestamptz NOT NULL DEFAULT now()
        )`,
        db`CREATE TABLE IF NOT EXISTS collection (
          player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,
          card_id text NOT NULL,
          quantity integer NOT NULL DEFAULT 0,
          unlocked_at timestamptz,
          PRIMARY KEY (player_id, card_id)
        )`,
        db`CREATE TABLE IF NOT EXISTS player_state (
          player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,
          key text NOT NULL,
          value text,
          PRIMARY KEY (player_id, key)
        )`,
      ])
      .catch((err) => {
        schemaReady = null;
        throw err;
      });
  }
  return schemaReady;
}

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Identifiant du joueur anonyme, envoyé par l'app dans l'en-tête x-player-id.
// Crée le joueur s'il n'existe pas encore.
export async function usePlayer(event) {
  const id = getHeader(event, "x-player-id");
  if (!id || !UUID_RE.test(id)) {
    throw createError({ statusCode: 400, statusMessage: "Joueur inconnu." });
  }
  await ensureSchema();
  const db = useDb();
  await db`INSERT INTO players (id) VALUES (${id}) ON CONFLICT (id) DO NOTHING`;
  return { db, playerId: id };
}

// Lit tout l'état d'un joueur sous forme { clé: valeur }
export async function getPlayerState(db, playerId) {
  const rows =
    await db`SELECT key, value FROM player_state WHERE player_id = ${playerId}`;
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}
