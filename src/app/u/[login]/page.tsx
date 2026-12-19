import type { Metadata } from "next";
import { Suspense } from "react";

import { PublicFarewell } from "@/components/farewell/public-farewell";
import { farewellPage } from "@/content/site";
import { isGitHubLogin } from "@/farewells/login";
import { pageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({ params }: PageProps<"/u/[login]">): Promise<Metadata> {
  const { login } = await params;
  if (!isGitHubLogin(login)) return {};
  return pageMetadata({
    title: farewellPage.title(login),
    description: farewellPage.description(login),
    path: `/u/${login}`,
    openGraph: { type: "profile", username: login },
  });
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
