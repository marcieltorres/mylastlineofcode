import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";

import { getDatabaseUrl } from "./env";
import * as schema from "./schema";

export type Database = NeonHttpDatabase<typeof schema>;

let database: Database | undefined;

/** Returns the shared Drizzle client, created lazily on first use. */
export function getDb(): Database {
  database ??= drizzle(getDatabaseUrl(), { schema });
  return database;
}
