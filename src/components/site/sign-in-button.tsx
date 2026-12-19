"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import { authClient } from "@/auth/client";
import { Button } from "@/components/ui/button";
import { auth } from "@/content/site";

import { GitHubIcon } from "./github-icon";

export function SignInButton({ github, devLogin }: { github: boolean; devLogin: boolean }) {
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
    <div className="flex items-center gap-1">
      {failed && (
        <p role="alert" className="text-xs text-destructive">
          {auth.signInError}
        </p>
      )}
      {devLogin && (
        <Button variant="ghost" disabled={pending} onClick={signInAsDevUser}>
          {auth.signInDev}
        </Button>
      )}
      {github && (
        <Button variant="outline" disabled={pending} onClick={signInWithGitHub}>
          <GitHubIcon className="size-4" />
          {auth.signIn}
        </Button>
      )}
    </div>
  );
}
