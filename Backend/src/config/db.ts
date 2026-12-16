import { Pool } from "pg";
import { env } from "./env.js";

let pool: Pool | null = null;

export function getPool(): Pool | null {
  if (!env.databaseUrl) {
    return null;
  }
  if (!pool) {
    pool = new Pool({
      connectionString: env.databaseUrl,
      ssl:
        env.nodeEnv === "production" ? { rejectUnauthorized: false } : undefined,
      max: 10,
      idleTimeoutMillis: 30000,
    });
  }
  return pool;
}

export async function initDatabase(): Promise<void> {
  const pgPool = getPool();
  if (!pgPool) {
    console.log(
      "[db] DATABASE_URL not set — using local file-backed store (Backend/data/reports.json)"
    );
    return;
  }

  await pgPool.query(`
    CREATE TABLE IF NOT EXISTS reports (
      slug TEXT PRIMARY KEY,
      email TEXT,
      company_name TEXT,
      role TEXT,
      spend_band TEXT,
      alert_only BOOLEAN NOT NULL DEFAULT FALSE,
      workload_json JSONB NOT NULL,
      report_json JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pgPool.query(`
    CREATE TABLE IF NOT EXISTS llm_daily_spend (
      spend_date TEXT PRIMARY KEY,
      usd_spent DOUBLE PRECISION NOT NULL DEFAULT 0,
      request_count INTEGER NOT NULL DEFAULT 0
    );
  `);

  console.log("[db] PostgreSQL schema verified");
}
