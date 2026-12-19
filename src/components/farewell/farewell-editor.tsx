import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";

import { isAuthConfigured, isDevLoginEnabled, isGitHubConfigured } from "@/auth/env";
import { readSession } from "@/auth/session";
import { SignInButton } from "@/components/site/sign-in-button";
import { farewellForm } from "@/content/site";
import { getFarewellByUserId } from "@/farewells/queries";
import type { FarewellChoices } from "@/farewells/view";

import { FarewellForm } from "./farewell-form";
import { RemoveFarewellForm } from "./remove-farewell-form";

function SignInInvitation({ children }: { children?: React.ReactNode }) {
  return (
    <section
      aria-labelledby="sign-in-invitation"
      className="flex flex-col items-start gap-4 rounded-xl border p-6"
    >
      <h2 id="sign-in-invitation" className="font-heading text-xl font-bold">
        {farewellForm.signedOut.title}
      </h2>
      <p className="text-muted-foreground">{farewellForm.signedOut.description}</p>
      {children}
    </section>
  );
}

const loadFailed = Symbol("loadFailed");

async function loadChoices(userId: string): Promise<FarewellChoices | null | typeof loadFailed> {
  try {
    return await getFarewellByUserId(userId);
  } catch (error) {
    unstable_rethrow(error);
    console.error(
      "Could not load the farewell for the form.",
      error instanceof Error ? error.message : String(error),
    );
    return loadFailed;
  }
}

export async function FarewellEditor() {
  await connection();
  if (!isAuthConfigured()) {
    return (
      <SignInInvitation>
        <p className="text-sm text-muted-foreground">{farewellForm.signedOut.unavailable}</p>
      </SignInInvitation>
    );
  }

  const session = await readSession();
  if (!session) {
    return (
      <SignInInvitation>
        <SignInButton github={isGitHubConfigured()} devLogin={isDevLoginEnabled()} />
      </SignInInvitation>
    );
  }

  const choices = await loadChoices(session.user.id);
  if (choices === loadFailed) {
    return (
      <p role="alert" className="rounded-xl border p-6 text-sm text-destructive">
        {farewellForm.loadFailed}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      <FarewellForm
        login={session.user.name}
        initial={choices}
        currentYear={new Date().getFullYear()}
      />
      {choices && <RemoveFarewellForm />}
    </div>
  );
}
