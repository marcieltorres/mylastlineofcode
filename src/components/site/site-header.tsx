import Link from "next/link";
import { Suspense } from "react";

import { buttonVariants } from "@/components/ui/button";
import { links, nav, site } from "@/content/site";

import { ExternalLink } from "./external-link";
import { GitHubIcon } from "./github-icon";
import { UserSlot, UserSlotFallback } from "./user-slot";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-6">
        <Link href="/" className="font-mono text-sm font-bold">
          {site.name}
          <span aria-hidden="true" className="ml-0.5 text-primary motion-safe:animate-pulse">
            _
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={buttonVariants({ variant: "ghost" })}>
              {item.label}
            </Link>
          ))}
          <ExternalLink
            href={links.repo}
            aria-label="GitHub repository"
            className={buttonVariants({ variant: "ghost", size: "icon" })}
          >
            <GitHubIcon className="size-4" />
          </ExternalLink>
          <Suspense fallback={<UserSlotFallback />}>
            <UserSlot />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
