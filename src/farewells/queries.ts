import { desc, eq, inArray, sql } from "drizzle-orm";
import { cacheTag } from "next/cache";

import { isLanguage, lineIdsByLanguage } from "@/content/farewell-options";
import type { Farewell } from "@/content/site";
import { getDb } from "@/db";
import { farewell, user } from "@/db/schema";

import type { FarewellInput } from "./validation";
import { toFarewellView, type FarewellChoices } from "./view";

export const FAREWELLS_TAG = "farewells";

export type FarewellEntry = { id: string; userId: string; login: string; farewell: Farewell };

const choiceColumns = {
  lineId: farewell.lineId,
  year: farewell.year,
  period: farewell.period,
  placeId: farewell.placeId,
  editorId: farewell.editorId,
  reasonId: farewell.reasonId,
};

const entryColumns = {
  ...choiceColumns,
  id: farewell.id,
  userId: farewell.userId,
  login: user.name,
};

function toEntry({
  id,
  userId,
  login,
  ...choices
}: FarewellChoices & { id: string; userId: string; login: string }) {
  const view = toFarewellView(choices, login);
  return view && { id, userId, login, farewell: view };
}

/** The signed-in user's choices, to prefill the form. Not cached. */
export async function getFarewellByUserId(userId: string): Promise<FarewellChoices | null> {
  const [row] = await getDb()
    .select(choiceColumns)
    .from(farewell)
    .where(eq(farewell.userId, userId))
    .limit(1);
  return row ?? null;
}

/**
 * Public card for `/u/[login]`, matched case-insensitively like GitHub logins (no `ilike`: `_` is a
 * wildcard there). If a login was reused after a rename, the latest card wins.
 */
export async function getFarewellByLogin(login: string): Promise<FarewellEntry | null> {
  "use cache";
  cacheTag(FAREWELLS_TAG);

  const [row] = await getDb()
    .select(entryColumns)
    .from(farewell)
    .innerJoin(user, eq(farewell.userId, user.id))
    .where(sql`lower(${user.name}) = lower(${login})`)
    .orderBy(desc(farewell.updatedAt))
    .limit(1);
  return row ? toEntry(row) : null;
}

/**
 * Newest cards first (the id breaks ties), optionally only lines of one catalog language. Any other
 * language returns nothing before reaching the cache or the database. Cards whose ids left the
 * catalog are skipped, so a page may hold fewer than `limit` cards.
 */
export async function listFarewells({
  language,
  limit,
}: {
  language?: string | null;
  limit: number;
}): Promise<FarewellEntry[]> {
  if (language && !isLanguage(language)) return [];
  return listFarewellsCached(language ?? null, limit);
}

async function listFarewellsCached(language: string | null, limit: number) {
  "use cache";
  cacheTag(FAREWELLS_TAG);

  const rows = await getDb()
    .select(entryColumns)
    .from(farewell)
    .innerJoin(user, eq(farewell.userId, user.id))
    .where(language ? inArray(farewell.lineId, lineIdsByLanguage(language)) : undefined)
    .orderBy(desc(farewell.createdAt), desc(farewell.id))
    .limit(limit);
  return rows.map(toEntry).filter((entry) => entry !== null);
}

/** Creates or replaces the user's single card in one atomic statement. */
export async function upsertFarewell(userId: string, data: FarewellInput) {
  await getDb()
    .insert(farewell)
    .values({ userId, ...data })
    .onConflictDoUpdate({ target: farewell.userId, set: data });
}

export async function deleteFarewell(userId: string) {
  await getDb().delete(farewell).where(eq(farewell.userId, userId));
}
