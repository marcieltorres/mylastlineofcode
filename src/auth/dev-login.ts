import type { BetterAuthPlugin } from "better-auth";
import { APIError, createAuthEndpoint, formCsrfMiddleware } from "better-auth/api";
import { setSessionCookie } from "better-auth/cookies";

import { isDevLoginEnabled } from "./env";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

export const DEV_USER = { name: "dev_user", email: "dev_user@localhost.test" } as const;

/**
 * Local-only sign-in as a fixed, fictional user, so contributors can sign in without a GitHub
 * OAuth App. Registered only when `isDevLoginEnabled` holds; the handler checks it again and
 * also refuses requests that do not target localhost (e.g. `pnpm dev` exposed through a tunnel).
 */
export function devLogin() {
  return {
    id: "dev-login",
    endpoints: {
      devSignIn: createAuthEndpoint(
        "/dev/sign-in",
        { method: "POST", use: [formCsrfMiddleware] },
        async (ctx) => {
          const host = ctx.request && new URL(ctx.request.url).hostname;
          if (!isDevLoginEnabled(process.env) || !host || !LOCAL_HOSTS.has(host)) {
            throw new APIError("NOT_FOUND");
          }

          const { internalAdapter } = ctx.context;
          const user =
            (await internalAdapter.findUserByEmail(DEV_USER.email))?.user ??
            (await internalAdapter.createUser(
              { ...DEV_USER, emailVerified: true },
              { method: "dev-login" },
            ));
          const session = await internalAdapter.createSession(user.id);
          await setSessionCookie(ctx, { session, user });

          return ctx.json({ ok: true });
        },
      ),
    },
  } satisfies BetterAuthPlugin;
}
