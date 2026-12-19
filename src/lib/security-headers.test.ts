import { describe, expect, it } from "vitest";

import { buildContentSecurityPolicy, buildSecurityHeaders } from "./security-headers";

function header(isDev: boolean, key: string) {
  return buildSecurityHeaders(isDev).find((h) => h.key === key)?.value;
}

describe("buildContentSecurityPolicy", () => {
  it("builds a strict production policy", () => {
    expect(buildContentSecurityPolicy(false)).toBe(
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://avatars.githubusercontent.com; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests",
    );
  });

  it("allows eval and skips the https upgrade in development", () => {
    const csp = buildContentSecurityPolicy(true);
    expect(csp).toContain("script-src 'self' 'unsafe-inline' 'unsafe-eval'");
    expect(csp).not.toContain("upgrade-insecure-requests");
  });

  it("never allows eval in production", () => {
    expect(buildContentSecurityPolicy(false)).not.toContain("'unsafe-eval'");
  });
});

describe("buildSecurityHeaders", () => {
  it.each([true, false])("sets every hardening header (dev: %s)", (isDev) => {
    expect(header(isDev, "Content-Security-Policy")).toBe(buildContentSecurityPolicy(isDev));
    expect(header(isDev, "X-Frame-Options")).toBe("DENY");
    expect(header(isDev, "X-Content-Type-Options")).toBe("nosniff");
    expect(header(isDev, "Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(header(isDev, "Permissions-Policy")).toContain("camera=()");
    expect(header(isDev, "Permissions-Policy")).toContain("microphone=()");
    expect(header(isDev, "Permissions-Policy")).toContain("geolocation=()");
  });
});
