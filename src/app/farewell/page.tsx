import type { Metadata } from "next";
import { Suspense } from "react";

import { FarewellEditor } from "@/components/farewell/farewell-editor";
import { farewellForm } from "@/content/site";

export const metadata: Metadata = {
  title: farewellForm.title,
  description: farewellForm.intro,
  robots: { index: false, follow: false },
};

export default function FarewellPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
      <header className="flex flex-col gap-3">
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          {farewellForm.title}
        </h1>
        <p className="max-w-2xl text-muted-foreground">{farewellForm.intro}</p>
      </header>
      <Suspense fallback={<div aria-hidden="true" className="h-96 rounded-xl bg-muted/50" />}>
        <FarewellEditor />
      </Suspense>
    </main>
  );
}
