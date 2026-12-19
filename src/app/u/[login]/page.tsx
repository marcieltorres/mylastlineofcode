import type { Metadata } from "next";
import { Suspense } from "react";

import { PublicFarewell } from "@/components/farewell/public-farewell";
import { farewellPage, site } from "@/content/site";
import { isGitHubLogin } from "@/farewells/login";

export async function generateMetadata({ params }: PageProps<"/u/[login]">): Promise<Metadata> {
  const { login } = await params;
  if (!isGitHubLogin(login)) return {};
  const title = farewellPage.title(login);
  const description = farewellPage.description(login);
  const url = `/u/${login}`;
  // Metadata merges shallowly: without these, the card inherits the layout's
  // openGraph and twitter objects, so link previews show the home page.
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "profile", username: login, siteName: site.name, title, description, url },
    twitter: { card: "summary", title, description },
  };
}

export default function FarewellCardPage({ params }: PageProps<"/u/[login]">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col px-4 py-12 sm:px-6 sm:py-16">
      <Suspense fallback={<p className="text-sm text-muted-foreground">{farewellPage.loading}</p>}>
        <PublicFarewell params={params} />
      </Suspense>
    </main>
  );
}
