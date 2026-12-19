import { describe, expect, it } from "vitest";

import { getDatabaseUrl } from "./env";

describe("getDatabaseUrl", () => {
  it("returns the connection string when it is set", () => {
    expect(getDatabaseUrl({ DATABASE_URL: "postgres://user:pass@host/db" })).toBe(
      "postgres://user:pass@host/db",
    );
  });

  it("throws a helpful error when it is missing", () => {
    expect(() => getDatabaseUrl({})).toThrow("DATABASE_URL is not set");
  });
});
