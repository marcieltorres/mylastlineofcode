import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";
import type { ReactElement } from "react";

import { MONO } from "./images";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

/** Fonts for `ImageResponse` (it needs TTF data, and `next/font` files are woff2). */
async function loadFonts() {
  const [sans, mono, monoBold] = await Promise.all([
    font("Geist-Regular.ttf"),
    font("GeistMono-Regular.ttf"),
    font("GeistMono-Bold.ttf"),
  ]);
  return [
    { name: "Geist", data: sans, weight: 400 as const, style: "normal" as const },
    { name: MONO, data: mono, weight: 400 as const, style: "normal" as const },
    { name: MONO, data: monoBold, weight: 700 as const, style: "normal" as const },
  ];
}

export async function renderOgImage(element: ReactElement) {
  return new ImageResponse(element, { ...ogSize, fonts: await loadFonts() });
}
