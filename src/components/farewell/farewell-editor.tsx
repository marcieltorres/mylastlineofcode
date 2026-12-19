import Link from "next/link";
import { redirect, unstable_rethrow } from "next/navigation";
import { connection } from "next/server";

import { isAuthConfigured, isDevLoginEnabled, isGitHubConfigured } from "@/auth/env";
import { readSession } from "@/auth/session";
import { SignInButton } from "@/components/site/sign-in-button";
import { buttonVariants } from "@/components/ui/button";
import { farewellForm } from "@/content/site";
import { getFarewellByUserId } from "@/farewells/queries";
import { toFarewellView, type FarewellChoices } from "@/farewells/view";

import { FarewellForm } from "./farewell-form";
import { RemoveFarewellForm } from "./remove-farewell-form";

function FormHeader() {
  return (
    <header className="flex flex-col gap-3">
      <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
        {farewellForm.title}
      </h1>
      <p className="max-w-2xl text-muted-foreground">{farewellForm.intro}</p>
    </header>
  );
}

function SignInInvitation({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <FormHeader />
      <section
        aria-labelledby="sign-in-invitation"
        className="flex flex-col items-start gap-4 rounded-xl border p-4 sm:p-6"
      >
        <h2 id="sign-in-invitation" className="font-heading text-xl font-bold">
          {farewellForm.signedOut.title}
        </h2>
        <p className="text-muted-foreground">{farewellForm.signedOut.description}</p>
        {children}
      </section>
    </>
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

export async function FarewellEditor({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const editing = (await searchParams).edit !== undefined;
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

  const login = session.user.name;
  const cardPath = `/u/${encodeURIComponent(login)}`;
  const hasCard = choices !== null && toFarewellView(choices, login) !== null;
  if (hasCard && !editing) redirect(cardPath);

  return (
    <div className="flex flex-col gap-10">
      <FormHeader />
      <FarewellForm login={login} initial={choices} currentYear={new Date().getFullYear()} />
      {hasCard && (
        <Link
          href={cardPath}
          className={buttonVariants({ variant: "outline", className: "w-fit" })}
        >
          {farewellForm.own.cancel}
        </Link>
      )}
      {choices && !hasCard && <RemoveFarewellForm />}
    </div>
  );
}
