type Env = Record<string, string | undefined>;

export type AuthEnv = {
  secret: string;
  baseURL: string | undefined;
  github: { clientId: string; clientSecret: string } | undefined;
  oauthProxySecret: string | undefined;
};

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
  };
}
