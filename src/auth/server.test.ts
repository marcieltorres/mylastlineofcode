import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { AuthEnv } from "./env";

const requestHeaders = vi.hoisted(() => new Headers({ cookie: "a=b" }));

vi.mock("@/db", () => ({ getDb: vi.fn(() => ({})) }));
vi.mock("next/headers", () => ({ headers: vi.fn(async () => requestHeaders) }));

const env: AuthEnv = {
  secret: "test-secret-with-enough-entropy-0123456789",
  baseURL: "http://localhost:3000",
  github: { clientId: "client-id", clientSecret: "client-secret" },
  oauthProxySecret: undefined,
  devLogin: false,
};

describe("createAuthOptions", () => {
  it("adds only nextCookies without the proxy secret", async () => {
    const { createAuthOptions } = await import("./server");

    expect(createAuthOptions(env).plugins.map((plugin) => plugin.id)).toEqual(["next-cookies"]);
  });

  it("adds the OAuth proxy before nextCookies when the secret is set", async () => {
    const { createAuthOptions } = await import("./server");

    const plugins = createAuthOptions({ ...env, oauthProxySecret: "proxy" }).plugins;

    expect(plugins.map((plugin) => plugin.id)).toEqual(["oauth-proxy", "next-cookies"]);
    expect(plugins[0]).toMatchObject({
      options: { productionURL: "https://mylastlineofcode.vercel.app", secret: "proxy" },
    });
  });

  it("adds the dev login before nextCookies when enabled", async () => {
    const { createAuthOptions } = await import("./server");

    const plugins = createAuthOptions({ ...env, github: undefined, devLogin: true }).plugins;

    expect(plugins.map((plugin) => plugin.id)).toEqual(["dev-login", "next-cookies"]);
  });

  it("trusts only localhost, production and our preview deployments", async () => {
    const { createAuthOptions } = await import("./server");

    expect(createAuthOptions(env).trustedOrigins).toEqual([
      "http://localhost:3000",
      "https://mylastlineofcode.vercel.app",
      "https://mylastlineofcode-?????????-torres-2a54.vercel.app",
    ]);
  });

  it("encrypts the stored OAuth tokens", async () => {
    const { createAuthOptions } = await import("./server");

    expect(createAuthOptions(env).account).toEqual({ encryptOAuthTokens: true });
  });

  it("does not track the client IP address", async () => {
    const { createAuthOptions } = await import("./server");

    expect(createAuthOptions(env).advanced).toEqual({ ipAddress: { disableIpTracking: true } });
  });

  it("registers GitHub with the configured credentials", async () => {
    const { createAuthOptions } = await import("./server");

    expect(createAuthOptions(env).socialProviders?.github).toMatchObject({
      clientId: "client-id",
      clientSecret: "client-secret",
      overrideUserInfoOnSignIn: true,
    });
  });

  it("stores the GitHub login as the user name, even when the profile has a name", async () => {
    const { createAuthOptions } = await import("./server");
    const github = createAuthOptions(env).socialProviders?.github;

    const mapped = await github?.mapProfileToUser?.({
      login: "regex_reluctant",
      name: "Regex Reluctant",
    } as Parameters<NonNullable<NonNullable<typeof github>["mapProfileToUser"]>>[0]);

    expect(mapped).toEqual({ name: "regex_reluctant" });
  });

  it("registers no social provider without GitHub credentials", async () => {
    const { createAuthOptions } = await import("./server");

    expect(createAuthOptions({ ...env, github: undefined }).socialProviders).toBeUndefined();
  });
});

describe("getAuth", () => {
  beforeEach(() => {
    vi.stubEnv("BETTER_AUTH_SECRET", env.secret);
    vi.stubEnv("BETTER_AUTH_URL", "http://localhost:3000");
    vi.stubEnv("VERCEL_ENV", "");
    vi.stubEnv("GITHUB_CLIENT_ID", "");
    vi.stubEnv("GITHUB_CLIENT_SECRET", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("creates the instance once and reuses it", async () => {
    const { getAuth } = await import("./server");

    expect(getAuth()).toBe(getAuth());
  });

  it("fails on first use when the secret is missing", async () => {
    vi.stubEnv("BETTER_AUTH_SECRET", "");
    const { getAuth } = await import("./server");

    expect(() => getAuth()).toThrow("BETTER_AUTH_SECRET is not set");
  });

  const githubVars = { GITHUB_CLIENT_ID: "client-id", GITHUB_CLIENT_SECRET: "client-secret" };

  // Vercel requires GitHub credentials, so the Vercel rows check the wiring end to end;
  // VERCEL_ENV alone is isolated in `env.test.ts` and `dev-login.test.ts`.
  it.each([
    ["Vercel preview (wiring)", { VERCEL_ENV: "preview", NODE_ENV: "production", ...githubVars }],
    [
      "Vercel production (wiring)",
      { VERCEL_ENV: "production", NODE_ENV: "production", ...githubVars },
    ],
    ["only NODE_ENV=production", { NODE_ENV: "production" }],
    ["only GitHub configured", { NODE_ENV: "development", ...githubVars }],
  ])(
    "does not register the dev login with %s (mandatory)",
    async (_, vars: Record<string, string>) => {
      for (const [key, value] of Object.entries(vars)) vi.stubEnv(key, value);
      const { getAuth } = await import("./server");

      expect(getAuth().options.plugins.map((plugin) => plugin.id)).not.toContain("dev-login");
      const response = await getAuth().handler(
        new Request("http://localhost:3000/api/auth/dev/sign-in", {
          method: "POST",
          headers: { origin: "http://localhost:3000", "content-type": "application/json" },
          body: "{}",
        }),
      );
      expect(response.status).toBe(404);
    },
  );

  it("registers the dev login in local development without GitHub", async () => {
    vi.stubEnv("NODE_ENV", "development");
    const { getAuth } = await import("./server");

    expect(getAuth().options.plugins.map((plugin) => plugin.id)).toEqual([
      "dev-login",
      "next-cookies",
    ]);
  });

  it("reads the session from the request headers", async () => {
    const { getAuth, getSession } = await import("./server");
    const getSessionApi = vi.spyOn(getAuth().api, "getSession").mockResolvedValue(null);

    await expect(getSession()).resolves.toBeNull();
    expect(getSessionApi).toHaveBeenCalledWith({ headers: requestHeaders });
  });
});
