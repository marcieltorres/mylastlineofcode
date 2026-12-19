import type { Metadata } from "next";

import { CodeComment } from "@/components/site/code-comment";
import { manifesto } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: manifesto.title,
  description: manifesto.stagesTitle,
  path: "/manifesto",
});

export default function ManifestoPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 py-12 sm:px-6 sm:py-20">
      <header className="flex flex-col gap-6">
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
          {manifesto.title}
        </h1>
        {manifesto.intro.map((paragraph) => (
          <p key={paragraph} className="text-lg text-muted-foreground">
            {paragraph}
          </p>
        ))}
      </header>

      <section aria-labelledby="stages" className="flex flex-col gap-6">
        <h2 id="stages" className="font-heading text-2xl font-bold">
          {manifesto.stagesTitle}
        </h2>
        <ol className="flex flex-col gap-4">
          {manifesto.stages.map((stage, index) => (
            <li key={stage.name} className="flex flex-col gap-1 rounded-lg border bg-card p-5">
              <span className="font-mono text-sm text-primary">
                {index + 1}. {stage.name}
              </span>
              <p className="font-mono text-card-foreground">&quot;{stage.quote}&quot;</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="ape-coding" className="flex flex-col gap-3">
        <h2 id="ape-coding" className="font-heading text-2xl font-bold">
          {manifesto.apeCoding.title}
        </h2>
        <p className="text-muted-foreground">{manifesto.apeCoding.text}</p>
      </section>

      <section className="flex flex-col gap-4">
        {manifesto.closing.map((paragraph) => (
          <p key={paragraph} className="text-lg">
            {paragraph}
          </p>
        ))}
      </section>

      <CodeComment className="text-xs">{manifesto.disclaimer}</CodeComment>
    </main>
  );
}
