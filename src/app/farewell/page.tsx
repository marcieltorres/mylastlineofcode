import type { Metadata } from "next";
import { Suspense } from "react";

import { FarewellEditor } from "@/components/farewell/farewell-editor";
import { farewellForm } from "@/content/site";

export const metadata: Metadata = {
  title: farewellForm.title,
  description: farewellForm.intro,
  robots: { index: false, follow: false },
};

export default function FarewellPage({ searchParams }: PageProps<"/farewell">) {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
      <Suspense fallback={<div aria-hidden="true" className="h-96 rounded-xl bg-muted/50" />}>
        <FarewellEditor searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
