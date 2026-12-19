import { unstable_rethrow } from "next/navigation";

import { getAuth, getSession } from "./server";

/**
 * Reads the session for UI that can fall back to a signed-out view. Configuration errors throw
 * (outside the fallback) so a broken deploy fails loudly; read errors log the message and return null.
 */
export async function readSession() {
  getAuth();
  try {
    return await getSession();
  } catch (error) {
    unstable_rethrow(error);
    // Message only: driver errors can carry connection details.
    console.error(
      "Could not read the session; showing the signed-out view instead.",
      error instanceof Error ? error.message : String(error),
    );
    return null;
  }
}
