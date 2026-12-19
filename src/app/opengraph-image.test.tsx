import { describe, expect, it, vi } from "vitest";

import { ogImage } from "@/content/site";
import { SiteOgImage } from "@/og/images";
import { ogContentType, ogSize } from "@/og/render";

vi.mock("@/og/render", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/og/render")>()),
  renderOgImage: vi.fn(async (element: unknown) => element),
}));

import Image, { alt, contentType, size } from "./opengraph-image";
import * as manifestoImage from "./manifesto/opengraph-image";
import * as wallImage from "./wall/opengraph-image";

describe("site Open Graph image", () => {
  it("renders the site image", async () => {
    expect(await Image()).toEqual(<SiteOgImage />);
    expect({ alt, size, contentType }).toEqual({
      alt: ogImage.siteAlt,
      size: ogSize,
      contentType: ogContentType,
    });
  });

  it.each([
    ["/wall", wallImage],
    ["/manifesto", manifestoImage],
  ])("is reused by %s, whose own openGraph replaces the layout's", (_, page) => {
    expect(page.default).toBe(Image);
    expect(page.alt).toBe(alt);
    expect(page.size).toBe(size);
    expect(page.contentType).toBe(contentType);
  });
});
