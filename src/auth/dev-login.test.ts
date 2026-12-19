import { betterAuth } from "better-auth";
import { memoryAdapter } from "better-auth/adapters/memory";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DEV_USER, devLogin } from "./dev-login";

type Row = Record<string, unknown>;

function createTestAuth() {
  const db = { user: [] as Row[], session: [] as Row[], account: [], verification: [] };
  const auth = betterAuth({
    database: memoryAdapter(db),
    secret: "test-secret-with-enough-entropy-0123456789",
    baseURL: "http://localhost:3000",
    plugins: [devLogin()],
    logger: { disabled: true },
    // Better Auth skips the origin check under test by default; keep it on like in production.
    advanced: { disableOriginCheck: false },
  });
  const signIn = (
    origin = "http://localhost:3000",
    extraHeaders: Record<string, string> = { cookie: "a=b" },
    url = "http://localhost:3000/api/auth/dev/sign-in",
  ) =>
    auth.handler(
      new Request(url, {
        method: "POST",
        headers: { ...(origin && { origin }), "content-type": "application/json", ...extraHeaders },
        body: "{}",
      }),
    );
  return { auth, db, signIn };
}

describe("devLogin", () => {
  beforeEach(() => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("VERCEL_ENV", "");
    vi.stubEnv("GITHUB_CLIENT_ID", "");
    vi.stubEnv("GITHUB_CLIENT_SECRET", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("creates the dev user on first sign-in and reuses it afterwards", async () => {
    const { db, signIn } = createTestAuth();

    expect((await signIn()).status).toBe(200);
    expect((await signIn()).status).toBe(200);

    expect(db.user).toHaveLength(1);
    expect(db.user[0]).toMatchObject({ ...DEV_USER, emailVerified: true });
    expect(db.session).toHaveLength(2);
    expect(db.session.every((session) => session.userId === db.user[0]?.id)).toBe(true);
  });

  it("sets the session cookie and returns ok", async () => {
    const { signIn } = createTestAuth();

    const response = await signIn();

    expect(await response.json()).toEqual({ ok: true });
    expect(response.headers.get("set-cookie")).toContain("better-auth.session_token=");
  });

  it("rejects requests from untrusted origins", async () => {
    const { db, signIn } = createTestAuth();

    expect((await signIn("https://evil.example")).status).toBe(403);
    expect(db.session).toHaveLength(0);
  });

  it("rejects cookie-less cross-site requests (Fetch Metadata)", async () => {
    const { db, signIn } = createTestAuth();

    const response = await signIn("https://evil.example", {
      "sec-fetch-site": "cross-site",
      "sec-fetch-mode": "cors",
      "sec-fetch-dest": "empty",
    });

    expect(response.status).toBe(403);
    expect(db.session).toHaveLength(0);
  });

  it.each(["http://192.168.0.10:3000", "https://dev.ngrok.example"])(
    "responds 404 when the request does not target localhost (%s)",
    async (base) => {
      const { db, signIn } = createTestAuth();

      // A bare request (like curl) carries no origin, cookie or Fetch Metadata headers.
      const response = await signIn("", {}, `${base}/api/auth/dev/sign-in`);

      expect(response.status).toBe(404);
      expect(db.session).toHaveLength(0);
    },
  );

  it("responds 404 when called without a request", async () => {
    const { auth, db } = createTestAuth();

    await expect(auth.api.devSignIn({})).rejects.toMatchObject({ status: "NOT_FOUND" });
    expect(db.session).toHaveLength(0);
  });

  it.each([
    { VERCEL_ENV: "preview" },
    { VERCEL_ENV: "production" },
    { NODE_ENV: "production" },
    { NODE_ENV: "test" },
    { GITHUB_CLIENT_ID: "client-id", GITHUB_CLIENT_SECRET: "client-secret" },
  ])("responds 404 and creates nothing when the dev login is disabled (%o)", async (env) => {
    for (const [key, value] of Object.entries(env)) vi.stubEnv(key, value);
    const { db, signIn } = createTestAuth();

    const response = await signIn();

    expect(response.status).toBe(404);
    expect(response.headers.get("set-cookie")).toBeNull();
    expect(db.user).toHaveLength(0);
    expect(db.session).toHaveLength(0);
  });
});
