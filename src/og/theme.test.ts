import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { ogColors, oklchToHex, ogTokens } from "./theme";

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");
const darkBlock = css.slice(css.indexOf("@media (prefers-color-scheme: dark)"));

describe("ogTokens", () => {
  it.each(Object.entries(ogTokens))(
    "matches the dark --%s token in globals.css",
    (token, value) => {
      expect(darkBlock).toContain(`--${token}: ${value};`);
    },
  );
});

describe("oklchToHex", () => {
  it("converts white, black and pure red", () => {
    expect(oklchToHex("oklch(1 0 0)")).toBe("#ffffff");
    expect(oklchToHex("oklch(0 0 0)")).toBe("#000000");
    expect(oklchToHex("oklch(0.628 0.2577 29.23)")).toBe("#ff0000");
  });

  it("clamps colors outside the sRGB gamut", () => {
    expect(oklchToHex("oklch(0.9 0.4 150)")).toMatch(/^#[0-9a-f]{6}$/);
  });

  it("rejects colors it cannot convert", () => {
    expect(() => oklchToHex("oklch(1 0 0 / 10%)")).toThrow("Unsupported color");
  });

  it("converts every token to hex", () => {
    expect(Object.values(ogColors).every((color) => /^#[0-9a-f]{6}$/.test(color))).toBe(true);
    expect(ogColors.background).toBe(oklchToHex(ogTokens.background));
  });
});
