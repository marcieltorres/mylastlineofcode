/**
 * Dark theme tokens for generated images. `ImageResponse` cannot read the CSS variables in
 * `globals.css` and does not parse `oklch()`, so the values are copied here (kept in sync by
 * `theme.test.ts`) and converted to hex.
 */
export const ogTokens = {
  background: "oklch(0.17 0.015 255)",
  foreground: "oklch(0.93 0.01 255)",
  card: "oklch(0.21 0.015 255)",
  "card-foreground": "oklch(0.93 0.01 255)",
  primary: "oklch(0.82 0.17 150)",
  secondary: "oklch(0.27 0.015 255)",
  muted: "oklch(0.25 0.015 255)",
  "muted-foreground": "oklch(0.72 0.02 255)",
  "syntax-keyword": "oklch(0.76 0.15 320)",
  "syntax-string": "oklch(0.85 0.13 85)",
  "syntax-function": "oklch(0.8 0.11 230)",
  "syntax-number": "oklch(0.8 0.13 50)",
  "syntax-comment": "oklch(0.66 0.02 255)",
} as const;

export type OgToken = keyof typeof ogTokens;

const OKLCH = /^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)$/;

function toSrgbChannel(linear: number) {
  const value = linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055;
  const byte = Math.round(Math.min(1, Math.max(0, value)) * 255);
  return byte.toString(16).padStart(2, "0");
}

/** Converts an opaque `oklch(L C H)` color to `#rrggbb`, clamping out-of-gamut values. */
export function oklchToHex(color: string) {
  const match = OKLCH.exec(color);
  if (!match) throw new Error(`Unsupported color: ${color}`);
  const [lightness, chroma, hue] = [match[1], match[2], match[3]].map(Number) as [
    number,
    number,
    number,
  ];
  const radians = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(radians);
  const b = chroma * Math.sin(radians);

  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return `#${[
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
    .map(toSrgbChannel)
    .join("")}`;
}

export const ogColors = Object.fromEntries(
  Object.entries(ogTokens).map(([token, value]) => [token, oklchToHex(value)]),
) as Record<OgToken, string>;
