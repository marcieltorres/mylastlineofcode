type Env = Record<string, string | undefined>;

export type AuthEnv = {
  secret: string;
  baseURL: string | undefined;
  github: { clientId: string; clientSecret: string } | undefined;
  oauthProxySecret: string | undefined;
  devLogin: boolean;
};

/** True when the auth secret exists, so the UI can hide sign-in instead of breaking the site. */
export function isAuthConfigured(env: Env = process.env): boolean {
  return Boolean(env.BETTER_AUTH_SECRET);
}

/** True when both GitHub OAuth credentials are set (the GitHub provider is registered). */
export function isGitHubConfigured(env: Env = process.env): boolean {
  return Boolean(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET);
}

/**
 * The development sign-in creates a session without any credential, so it is enabled only when
 * all three hold: `NODE_ENV=development`, not on Vercel (no `VERCEL_ENV`) and GitHub not configured.
 * Changing this rule requires updating the mandatory tests in `env.test.ts` and `server.test.ts`.
 */
export function isDevLoginEnabled(env: Env = process.env): boolean {
  return (
    env.NODE_ENV === "development" &&
    !env.VERCEL_ENV &&
    !env.GITHUB_CLIENT_ID &&
    !env.GITHUB_CLIENT_SECRET
  );
}

/**
 * Reads and validates the auth configuration, failing loudly when something required is missing.
 * GitHub credentials are optional in local development (the provider is simply not registered),
 * but required on Vercel (`VERCEL_ENV` set). The OAuth proxy is enabled only when its secret exists.
 */
export function getAuthEnv(env: Env = process.env): AuthEnv {
  const secret = env.BETTER_AUTH_SECRET;
  if (!secret) {
    throw new Error(
      "BETTER_AUTH_SECRET is not set. Generate one with `openssl rand -base64 32` and add it to .env.local.",
    );
  }

  const clientId = env.GITHUB_CLIENT_ID;
  const clientSecret = env.GITHUB_CLIENT_SECRET;
  const github = clientId && clientSecret ? { clientId, clientSecret } : undefined;
  if (!github && (clientId || clientSecret)) {
    throw new Error("Set both GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET, or neither.");
  }
  if (!github && env.VERCEL_ENV) {
    throw new Error("GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET are required on Vercel.");
  }

  if (env.VERCEL_ENV === "production" && !env.BETTER_AUTH_URL) {
    throw new Error("BETTER_AUTH_URL is required in production (the GitHub callback URL).");
  }

  return {
    secret,
    baseURL: env.BETTER_AUTH_URL || (env.VERCEL_URL ? `https://${env.VERCEL_URL}` : undefined),
    github,
    oauthProxySecret: env.OAUTH_PROXY_SECRET || undefined,
    devLogin: isDevLoginEnabled(env),
  };
}
