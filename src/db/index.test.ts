import { afterEach, describe, expect, it, vi } from "vitest";

describe("getDb", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("creates the client once and reuses it", async () => {
    vi.stubEnv("DATABASE_URL", "postgres://user:pass@localhost/db");
    const { getDb } = await import("./index");

    expect(getDb()).toBe(getDb());
  });

  it("fails when DATABASE_URL is missing", async () => {
    vi.stubEnv("DATABASE_URL", "");
    const { getDb } = await import("./index");

    expect(() => getDb()).toThrow("DATABASE_URL is not set");
  });
});
