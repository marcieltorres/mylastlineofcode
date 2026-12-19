import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import { getDatabaseUrl } from "./env";
import * as schema from "./schema";

export type Database = PostgresJsDatabase<typeof schema>;

let database: Database | undefined;

/**
 * Returns the shared Drizzle client, created lazily on first use.
 * Works with any Postgres: local Docker in development, Neon in preview/production.
 */
export function getDb(): Database {
  database ??= drizzle(
    postgres(getDatabaseUrl(), {
      // Serverless functions should hold few connections; Neon's pooler (PgBouncer)
      // runs in transaction mode, which does not support prepared statements.
      max: 1,
      prepare: false,
    }),
    { schema },
  );
  return database;
}
