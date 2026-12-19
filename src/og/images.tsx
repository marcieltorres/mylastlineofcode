import type { ReactNode } from "react";

import type { CodeSegment, Farewell, TokenKind } from "@/content/site";
import { farewellPage, hero, ogImage, site } from "@/content/site";

import { ogColors } from "./theme";

/*
 * Markup for `ImageResponse` (Satori): inline styles only, flex layout, no CSS variables or
 * classes. Text is rendered as text nodes, so catalog lines are never parsed as markup.
 */

export const MONO = "Geist Mono";

const tokenColor: Record<TokenKind, string> = {
  keyword: ogColors["syntax-keyword"],
  string: ogColors["syntax-string"],
  function: ogColors["syntax-function"],
  number: ogColors["syntax-number"],
  comment: ogColors["syntax-comment"],
  plain: ogColors["card-foreground"],
};

const domain = new URL(site.url).host;

function Frame({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "48px 64px",
        gap: 28,
        backgroundColor: ogColors.background,
        color: ogColors.foreground,
        fontSize: 26,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: MONO, fontWeight: 700, color: ogColors.primary }}>
          {`> ${site.name}`}
        </span>
        <span style={{ color: ogColors["muted-foreground"] }}>{domain}</span>
      </div>
      {children}
    </div>
  );
}

function CodeBlock({ segments, fontSize }: { segments: CodeSegment[]; fontSize: number }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        padding: "18px 24px",
        borderRadius: 12,
        backgroundColor: ogColors.muted,
        fontFamily: MONO,
        fontSize,
        lineHeight: 1.4,
        whiteSpace: "pre-wrap",
        wordBreak: "break-all",
      }}
    >
      {segments.map((segment, index) => (
        <span key={index} data-token={segment.kind} style={{ color: tokenColor[segment.kind] }}>
          {segment.text}
        </span>
      ))}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", gap: 14, alignItems: "baseline" }}>
      <span
        style={{
          fontFamily: MONO,
          fontSize: 18,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: ogColors.foreground,
        }}
      >
        {label}
      </span>
      <span style={{ color: ogColors["muted-foreground"] }}>{value}</span>
    </div>
  );
}

/** Shared preview of a farewell card at `/u/<login>`. */
export function FarewellOgImage({ login, farewell }: { login: string; farewell: Farewell }) {
  return (
    <Frame>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
          gap: 28,
        }}
      >
        <span
          style={{
            fontFamily: MONO,
            fontWeight: 700,
            fontSize: 52,
            lineHeight: 1.15,
            letterSpacing: -1,
            wordBreak: "break-all",
          }}
        >
          {farewellPage.title(login)}
        </span>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            padding: 32,
            borderRadius: 20,
            backgroundColor: ogColors.card,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: ogColors["muted-foreground"] }}>
              {`${farewell.when} · ${farewell.where}`}
            </span>
            <span
              style={{
                padding: "4px 14px",
                borderRadius: 999,
                backgroundColor: ogColors.secondary,
                fontSize: 20,
              }}
            >
              {farewell.language}
            </span>
          </div>
          <CodeBlock segments={farewell.line} fontSize={26} />
          <Detail label={ogImage.editor} value={farewell.editor} />
          <Detail label={ogImage.reason} value={farewell.reason} />
        </div>
      </div>
    </Frame>
  );
}

/** Default preview for every other page. */
export function SiteOgImage() {
  return (
    <Frame>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
        <span style={{ color: ogColors["muted-foreground"], fontSize: 30 }}>{hero.eyebrow}</span>
        <span
          style={{
            marginTop: 12,
            marginBottom: 36,
            fontFamily: MONO,
            fontWeight: 700,
            fontSize: 88,
            letterSpacing: -3,
          }}
        >
          {hero.title}
        </span>
        <CodeBlock segments={[{ kind: "comment", text: `// ${hero.quote}` }]} fontSize={32} />
      </div>
      <span style={{ color: ogColors["muted-foreground"], fontSize: 26, lineHeight: 1.4 }}>
        {site.description}
      </span>
    </Frame>
  );
}
