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

  it("trusts only localhost, production and our preview deployments", async () => {
    const { createAuthOptions } = await import("./server");

    expect(createAuthOptions(env).trustedOrigins).toEqual([
      "http://localhost:3000",
      "https://mylastlineofcode.vercel.app",
      "https://mylastlineofcode-?????????-torres-2a54.vercel.app",
    ]);
  });

  it("registers GitHub with the configured credentials", async () => {
    const { createAuthOptions } = await import("./server");

    expect(createAuthOptions(env).socialProviders?.github).toEqual({
      clientId: "client-id",
      clientSecret: "client-secret",
    });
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

  it("reads the session from the request headers", async () => {
    const { getAuth, getSession } = await import("./server");
    const getSessionApi = vi.spyOn(getAuth().api, "getSession").mockResolvedValue(null);

    await expect(getSession()).resolves.toBeNull();
    expect(getSessionApi).toHaveBeenCalledWith({ headers: requestHeaders });
  });
});
