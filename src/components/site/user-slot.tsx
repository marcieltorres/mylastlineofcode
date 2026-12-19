import { connection } from "next/server";

import { isAuthConfigured, isDevLoginEnabled, isGitHubConfigured } from "@/auth/env";
import { readSession } from "@/auth/session";

import { SignInButton } from "./sign-in-button";
import { UserMenu } from "./user-menu";

/** Header slot: sign-in when signed out, the account menu when signed in, nothing without auth. */
export async function UserSlot() {
  // Decide per request, so a build without auth secrets does not bake the slot in as empty.
  await connection();
  if (!isAuthConfigured()) return null;

  const session = await readSession();
  if (session) {
    return <UserMenu user={{ name: session.user.name, image: session.user.image }} />;
  }
  return <SignInButton compact github={isGitHubConfigured()} devLogin={isDevLoginEnabled()} />;
}

/** Same footprint as the sign-in button, so the header does not jump while the slot streams in. */
export function UserSlotFallback() {
  return <div aria-hidden="true" className="h-10 w-24 rounded-lg bg-muted/50 sm:h-8 sm:w-44" />;
}
