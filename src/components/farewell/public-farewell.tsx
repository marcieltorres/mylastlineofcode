import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { ExternalLink } from "@/components/site/external-link";
import { FarewellCard } from "@/components/site/farewell-card";
import { GitHubIcon } from "@/components/site/github-icon";
import { buttonVariants } from "@/components/ui/button";
import { farewellPage, site } from "@/content/site";
import { isGitHubLogin } from "@/farewells/login";
import { getFarewellByLogin } from "@/farewells/queries";

import { CardActions } from "./card-actions";
import { ShareLinks } from "./share-links";

export async function PublicFarewell({ params }: { params: Promise<{ login: string }> }) {
  const { login } = await params;
  if (!isGitHubLogin(login)) notFound();

  await connection();
  const entry = await getFarewellByLogin(login);
  if (!entry) notFound();

  const url = `${site.url}/u/${encodeURIComponent(entry.login)}`;
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col items-start gap-3">
        <h1 className="font-heading text-3xl font-bold tracking-tight wrap-anywhere sm:text-4xl">
          {farewellPage.title(entry.login)}
        </h1>
        <ExternalLink
          href={`https://github.com/${encodeURIComponent(entry.login)}`}
          className={buttonVariants({ variant: "outline", size: "sm", className: "max-w-full" })}
        >
          <GitHubIcon className="size-4" />
          <span className="truncate">{farewellPage.githubProfile(entry.login)}</span>
        </ExternalLink>
      </header>
      <FarewellCard farewell={entry.farewell} />
      <section aria-labelledby="share" className="flex flex-col gap-3">
        <h2 id="share" className="font-heading font-bold">
          {farewellPage.shareTitle}
        </h2>
        <ShareLinks url={url} text={farewellPage.shareText(entry.login)} />
      </section>
      <Suspense fallback={null}>
        <CardActions ownerId={entry.userId} />
      </Suspense>
    </div>
  );
}
