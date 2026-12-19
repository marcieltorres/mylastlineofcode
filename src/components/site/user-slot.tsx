import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";

import { isAuthConfigured, isDevLoginEnabled, isGitHubConfigured } from "@/auth/env";
import { getAuth, getSession } from "@/auth/server";

import { SignInButton } from "./sign-in-button";
import { UserMenu } from "./user-menu";

async function readSession() {
  // Configuration errors throw here, outside the fallback, so a broken deploy fails loudly.
  getAuth();
  try {
    return await getSession();
  } catch (error) {
    unstable_rethrow(error);
    // Message only: driver errors can carry connection details.
    console.error(
      "Could not read the session; showing the sign-in button instead.",
      error instanceof Error ? error.message : String(error),
    );
    return null;
  }
}

/** Header slot: sign-in when signed out, the account menu when signed in, nothing without auth. */
export async function UserSlot() {
  // Decide per request, so a build without auth secrets does not bake the slot in as empty.
  await connection();
  if (!isAuthConfigured()) return null;

  const session = await readSession();
  if (session) {
    return <UserMenu user={{ name: session.user.name, image: session.user.image }} />;
  }
  return <SignInButton github={isGitHubConfigured()} devLogin={isDevLoginEnabled()} />;
}

/** Same footprint as the sign-in button, so the header does not jump while the slot streams in. */
export function UserSlotFallback() {
  return <div aria-hidden="true" className="h-8 w-44 rounded-lg bg-muted/50" />;
}
