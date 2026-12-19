import type { Metadata } from "next";
import { Suspense } from "react";

import { WallFarewells } from "@/components/farewell/wall-farewells";
import { FarewellsSkeleton } from "@/components/site/farewell-grid";
import { wall } from "@/content/site";

export const metadata: Metadata = {
  title: wall.title,
  description: wall.description,
  alternates: { canonical: "/wall" },
};

export default function WallPage({ searchParams }: PageProps<"/wall">) {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
      <header className="flex flex-col gap-4">
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">{wall.title}</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">{wall.intro}</p>
      </header>
      <Suspense fallback={<FarewellsSkeleton />}>
        <WallFarewells searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
