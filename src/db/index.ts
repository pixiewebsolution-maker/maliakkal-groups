import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as { pgPool?: Pool };

function createPool() {
  // No error here when DATABASE_URL is missing: the Docker build loads this file without a
  // database. A pool doesn't connect until the first query, and src/instrumentation.ts warns
  // at start-up if DATABASE_URL isn't set.
  const connectionString = process.env.DATABASE_URL || undefined;
  return new Pool({
    connectionString,
    max: Number(process.env.DATABASE_POOL_SIZE ?? 10),
    // DigitalOcean managed databases require TLS; set DATABASE_SSL=true there.
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: process.env.DATABASE_SSL_STRICT === "true" } : undefined,
  });
}

// Reuse one pool across hot reloads in development.
const pool = globalForDb.pgPool ?? createPool();
if (process.env.NODE_ENV !== "production") globalForDb.pgPool = pool;

export const db = drizzle({ client: pool, schema });
export { pool, schema };
