import { isLanguage } from "@/content/farewell-options";

export const WALL_PAGE_SIZE = 24;
export const WALL_MAX = 240;

export type WallSearchParams = Record<string, string | string[] | undefined>;

export type WallParams = { language: string | null; count: number };

function single(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

/**
 * Accepts only catalog languages and counts in fixed steps, so forged query strings fall back to
 * the defaults instead of reaching the query or growing the cache.
 */
export function parseWallParams(searchParams: WallSearchParams): WallParams {
  const language = single(searchParams.language);
  const count = Number(single(searchParams.count));
  const validCount =
    Number.isInteger(count) &&
    count % WALL_PAGE_SIZE === 0 &&
    count >= WALL_PAGE_SIZE &&
    count <= WALL_MAX;

  return {
    language: language !== undefined && isLanguage(language) ? language : null,
    count: validCount ? count : WALL_PAGE_SIZE,
  };
}

/** Builds a `/wall` URL, leaving the defaults out so the canonical URL stays `/wall`. */
export function wallHref({ language, count = WALL_PAGE_SIZE }: Partial<WallParams>) {
  const query = new URLSearchParams();
  if (language) query.set("language", language);
  if (count !== WALL_PAGE_SIZE) query.set("count", String(count));
  const search = query.toString();
  return search ? `/wall?${search}` : "/wall";
}
