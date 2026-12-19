import { betterAuth, type BetterAuthOptions } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { oAuthProxy } from "better-auth/plugins/oauth-proxy";
import { headers } from "next/headers";

import { site } from "@/content/site";
import { getDb } from "@/db";
import * as schema from "@/db/schema";

import { devLogin } from "./dev-login";
import { getAuthEnv, type AuthEnv } from "./env";

export const trustedOrigins = [
  "http://localhost:3000",
  site.url,
  // Preview deployment URLs: one 9-character hash, no extra subdomains.
  "https://mylastlineofcode-?????????-torres-2a54.vercel.app",
];

export function createAuthOptions(env: AuthEnv) {
  return {
    database: drizzleAdapter(getDb(), { provider: "pg", schema }),
    secret: env.secret,
    baseURL: env.baseURL,
    trustedOrigins,
    // The GitHub token is never used after sign-in, so it is stored encrypted.
    account: { encryptOAuthTokens: true },
    // Collect as little personal data as possible: sessions store no IP address. This also
    // turns off Better Auth's per-IP rate limit (it skips requests without an IP).
    advanced: { ipAddress: { disableIpTracking: true } },
    socialProviders: env.github && {
      github: {
        ...env.github,
        // `user.name` holds the GitHub login (the public @handle), refreshed on every sign-in
        // so renames on GitHub are picked up.
        mapProfileToUser: (profile) => ({ name: profile.login }),
        overrideUserInfoOnSignIn: true,
      },
    },
    plugins: [
      ...(env.oauthProxySecret
        ? [oAuthProxy({ productionURL: site.url, secret: env.oauthProxySecret })]
        : []),
      ...(env.devLogin ? [devLogin()] : []),
      nextCookies(),
    ],
  } satisfies BetterAuthOptions;
}

function createAuth() {
  return betterAuth(createAuthOptions(getAuthEnv()));
}

let auth: ReturnType<typeof createAuth> | undefined;

/** Returns the shared Better Auth instance, created lazily on first use (like `getDb`). */
export function getAuth() {
  auth ??= createAuth();
  return auth;
}

/** Reads the current session in server components, route handlers and server actions. */
export async function getSession() {
  return getAuth().api.getSession({ headers: await headers() });
}
