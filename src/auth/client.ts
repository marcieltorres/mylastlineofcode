import { createAuthClient } from "better-auth/react";

/** Browser client for auth actions only; the session itself is read on the server. */
export const authClient = createAuthClient();
