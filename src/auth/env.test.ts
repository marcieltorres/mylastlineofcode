import { describe, expect, it } from "vitest";

import { getAuthEnv } from "./env";

const github = { GITHUB_CLIENT_ID: "client-id", GITHUB_CLIENT_SECRET: "client-secret" };

describe("getAuthEnv", () => {
  it("requires BETTER_AUTH_SECRET", () => {
    expect(() => getAuthEnv({})).toThrow("BETTER_AUTH_SECRET is not set");
  });

  it("runs locally without GitHub credentials or the proxy", () => {
    expect(getAuthEnv({ BETTER_AUTH_SECRET: "s" })).toEqual({
      secret: "s",
      baseURL: undefined,
      github: undefined,
      oauthProxySecret: undefined,
    });
  });

  it("returns the GitHub credentials and the proxy secret when set", () => {
    expect(
      getAuthEnv({ BETTER_AUTH_SECRET: "s", OAUTH_PROXY_SECRET: "proxy", ...github }),
    ).toMatchObject({
      github: { clientId: "client-id", clientSecret: "client-secret" },
      oauthProxySecret: "proxy",
    });
  });

  it.each([{ GITHUB_CLIENT_ID: "client-id" }, { GITHUB_CLIENT_SECRET: "client-secret" }])(
    "rejects partial GitHub credentials (%o)",
    (partial) => {
      expect(() => getAuthEnv({ BETTER_AUTH_SECRET: "s", ...partial })).toThrow(
        "Set both GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET, or neither.",
      );
    },
  );

  it("requires GitHub credentials on Vercel", () => {
    expect(() => getAuthEnv({ BETTER_AUTH_SECRET: "s", VERCEL_ENV: "preview" })).toThrow(
      "required on Vercel",
    );
  });

  it("requires BETTER_AUTH_URL in production", () => {
    expect(() =>
      getAuthEnv({ BETTER_AUTH_SECRET: "s", VERCEL_ENV: "production", ...github }),
    ).toThrow("BETTER_AUTH_URL is required in production");
  });

  it("prefers BETTER_AUTH_URL as the base URL", () => {
    expect(
      getAuthEnv({
        BETTER_AUTH_SECRET: "s",
        BETTER_AUTH_URL: "https://mylastlineofcode.vercel.app",
        VERCEL_URL: "preview.vercel.app",
      }).baseURL,
    ).toBe("https://mylastlineofcode.vercel.app");
  });

  it("derives the base URL from VERCEL_URL on previews", () => {
    expect(
      getAuthEnv({
        BETTER_AUTH_SECRET: "s",
        VERCEL_ENV: "preview",
        VERCEL_URL: "preview.vercel.app",
        ...github,
      }).baseURL,
    ).toBe("https://preview.vercel.app");
  });
});
