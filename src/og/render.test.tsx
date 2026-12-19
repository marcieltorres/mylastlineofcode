import { beforeEach, describe, expect, it, vi } from "vitest";

const { readFile, ImageResponse } = vi.hoisted(() => ({
  readFile: vi.fn(async (path: string) => Buffer.from(path)),
  ImageResponse: vi.fn(function (
    this: Record<string, unknown>,
    element: unknown,
    options: unknown,
  ) {
    this.element = element;
    this.options = options;
  }),
}));

vi.mock("node:fs/promises", () => ({ readFile }));
vi.mock("next/og", () => ({ ImageResponse }));

import { ogContentType, ogSize, renderOgImage } from "./render";

describe("renderOgImage", () => {
  beforeEach(() => vi.clearAllMocks());

  it("renders the element at 1200x630 with Geist and Geist Mono", async () => {
    const element = <div>image</div>;
    const response = (await renderOgImage(element)) as unknown as {
      element: unknown;
      options: { width: number; height: number; fonts: { name: string; weight: number }[] };
    };

    expect(response.element).toBe(element);
    expect(response.options).toMatchObject(ogSize);
    expect(response.options.fonts.map(({ name, weight }) => `${name} ${weight}`)).toEqual([
      "Geist 400",
      "Geist Mono 400",
      "Geist Mono 700",
    ]);
    expect(readFile.mock.calls.map(([path]) => path)).toEqual([
      expect.stringMatching(/assets\/fonts\/Geist-Regular\.ttf$/),
      expect.stringMatching(/assets\/fonts\/GeistMono-Regular\.ttf$/),
      expect.stringMatching(/assets\/fonts\/GeistMono-Bold\.ttf$/),
    ]);
  });

  it("is a PNG of the Open Graph size", () => {
    expect(ogSize).toEqual({ width: 1200, height: 630 });
    expect(ogContentType).toBe("image/png");
  });
});
