import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { FarewellCard } from "@/components/site/farewell-card";
import { buttonVariants } from "@/components/ui/button";
import { farewellPage, site } from "@/content/site";
import { isGitHubLogin } from "@/farewells/login";
import { getFarewellByLogin } from "@/farewells/queries";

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
      <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
        {farewellPage.title(entry.login)}
      </h1>
      <FarewellCard farewell={entry.farewell} />
      <section aria-labelledby="share" className="flex flex-col gap-3">
        <h2 id="share" className="font-heading font-bold">
          {farewellPage.shareTitle}
        </h2>
        <ShareLinks url={url} text={farewellPage.shareText(entry.login)} />
      </section>
      <Link
        href="/farewell"
        className={buttonVariants({ variant: "link", className: "w-fit px-0" })}
      >
        {farewellPage.writeYours}
      </Link>
    </div>
  );
}
