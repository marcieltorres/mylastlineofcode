"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import { authClient } from "@/auth/client";
import { Button } from "@/components/ui/button";
import { auth } from "@/content/site";
import { cn } from "@/lib/utils";

import { GitHubIcon } from "./github-icon";

type SignInButtonProps = {
  github: boolean;
  devLogin: boolean;
  /** Header mode: short label on small screens, no dev sign-in there, error below the button. */
  compact?: boolean;
};

export function SignInButton({ github, devLogin, compact = false }: SignInButtonProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [requesting, setRequesting] = useState(false);
  const [refreshing, startRefresh] = useTransition();
  const [failed, setFailed] = useState(false);
  const pending = requesting || refreshing;

  useEffect(() => {
    // Coming back from GitHub with the browser's Back button restores the page from the
    // back/forward cache with the buttons still disabled.
    const reset = (event: PageTransitionEvent) => event.persisted && setRequesting(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function run(action: () => Promise<{ error: unknown }>) {
    setRequesting(true);
    setFailed(false);
    const { error } = await action().catch((caught: unknown) => ({ error: caught }));
    if (error) {
      setFailed(true);
      setRequesting(false);
    }
    return !error;
  }

  async function signInWithGitHub() {
    // On success the browser navigates to GitHub, so the buttons stay disabled.
    await run(() => authClient.signIn.social({ provider: "github", callbackURL: pathname }));
  }

  async function signInAsDevUser() {
    if (await run(() => authClient.$fetch("/dev/sign-in", { method: "POST" }))) {
      startRefresh(() => {
        setRequesting(false);
        router.refresh();
      });
    }
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-1", compact && "relative flex-nowrap")}>
      {failed && (
        <p
          role="alert"
          className={cn(
            "text-xs text-destructive",
            compact &&
              "absolute top-full right-0 mt-2 w-max max-w-64 rounded-md bg-popover p-2 shadow-md ring-1 ring-foreground/10",
          )}
        >
          {auth.signInError}
        </p>
      )}
      {devLogin && (
        <Button
          variant="ghost"
          disabled={pending}
          onClick={signInAsDevUser}
          className={cn(compact && "hidden sm:inline-flex")}
        >
          {auth.signInDev}
        </Button>
      )}
      {github && (
        <Button
          variant="outline"
          disabled={pending}
          onClick={signInWithGitHub}
          aria-label={auth.signIn}
        >
          <GitHubIcon className="size-4" />
          {compact ? (
            <>
              <span className="sm:hidden">{auth.signInShort}</span>
              <span className="hidden sm:inline">{auth.signIn}</span>
            </>
          ) : (
            auth.signIn
          )}
        </Button>
      )}
    </div>
  );
}
