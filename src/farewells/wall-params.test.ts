import { describe, expect, it } from "vitest";

import { parseWallParams, WALL_MAX, WALL_PAGE_SIZE, wallHref } from "./wall-params";

describe("parseWallParams", () => {
  it("defaults to all languages and the first page", () => {
    expect(parseWallParams({})).toEqual({ language: null, count: WALL_PAGE_SIZE });
  });

  it("accepts a catalog language and a count in page-size steps up to the max", () => {
    expect(parseWallParams({ language: "C++", count: "48" })).toEqual({
      language: "C++",
      count: 48,
    });
    expect(parseWallParams({ count: String(WALL_MAX) }).count).toBe(WALL_MAX);
  });

  it.each(["COBOL", "javascript", "", "__proto__"])(
    "ignores the unknown language %j",
    (language) => {
      expect(parseWallParams({ language }).language).toBeNull();
    },
  );

  it("ignores repeated params", () => {
    expect(parseWallParams({ language: ["Go", "Rust"], count: ["48", "72"] })).toEqual({
      language: null,
      count: WALL_PAGE_SIZE,
    });
  });

  it.each([
    "",
    "abc",
    "24.5",
    "25",
    "0",
    "-24",
    String(WALL_MAX + WALL_PAGE_SIZE),
    "1e3",
    "Infinity",
  ])("falls back to the first page for count %j", (count) => {
    expect(parseWallParams({ count }).count).toBe(WALL_PAGE_SIZE);
  });
});

describe("wallHref", () => {
  it("leaves the defaults out", () => {
    expect(wallHref({})).toBe("/wall");
    expect(wallHref({ language: null, count: WALL_PAGE_SIZE })).toBe("/wall");
  });

  it("encodes the language and keeps it next to the count", () => {
    expect(wallHref({ language: "C++" })).toBe("/wall?language=C%2B%2B");
    expect(wallHref({ language: "Go", count: 48 })).toBe("/wall?language=Go&count=48");
    expect(wallHref({ count: 72 })).toBe("/wall?count=72");
  });
});
