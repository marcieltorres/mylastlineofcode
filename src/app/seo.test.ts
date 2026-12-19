import { describe, expect, it } from "vitest";

import robots from "./robots";
import sitemap from "./sitemap";

describe("robots", () => {
  it("hides the internal design page and points to the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/", disallow: "/design" },
      sitemap: "https://mylastlineofcode.vercel.app/sitemap.xml",
    });
  });
});

describe("sitemap", () => {
  it("lists the public pages", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      "https://mylastlineofcode.vercel.app/",
      "https://mylastlineofcode.vercel.app/wall",
      "https://mylastlineofcode.vercel.app/manifesto",
    ]);
  });
});
