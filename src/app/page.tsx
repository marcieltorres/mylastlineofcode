import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";

import { CodeComment } from "@/components/site/code-comment";
import { ExternalLink } from "@/components/site/external-link";
import { FarewellCard } from "@/components/site/farewell-card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  closingCta,
  examples,
  faq,
  hero,
  howItWorks,
  links,
  manifestoTeaser,
  site,
} from "@/content/site";

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
      {children}
    </h2>
  );
}

function StarOnGitHub({ size = "lg" }: { size?: "lg" | "default" }) {
  return (
    <ExternalLink href={links.repo} className={buttonVariants({ size })}>
      <Star />
      {hero.primaryCta}
    </ExternalLink>
  );
}

export default function Home() {
  return (
    <main>
      <section className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-6 pt-20 pb-16 text-center sm:pt-28">
        <Badge variant="outline" className="font-mono tracking-widest uppercase">
          {hero.comingSoon}
        </Badge>
        <p className="font-mono text-sm text-muted-foreground">{hero.eyebrow}</p>
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-6xl">
          {hero.title}
          <span aria-hidden="true" className="text-primary motion-safe:animate-pulse">
            _
          </span>
        </h1>
        <CodeComment className="text-sm">{hero.quote}</CodeComment>
        <p className="max-w-2xl text-lg text-muted-foreground">{hero.subtitle}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <StarOnGitHub />
          <Link href="/manifesto" className={buttonVariants({ variant: "outline", size: "lg" })}>
            {hero.secondaryCta}
            <ArrowRight />
          </Link>
        </div>
        <p className="font-mono text-xs text-muted-foreground">{site.hashtag}</p>
      </section>

      <section
        aria-labelledby="how-it-works"
        className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-16"
      >
        <SectionTitle id="how-it-works">{howItWorks.title}</SectionTitle>
        <ol className="grid gap-6 sm:grid-cols-3">
          {howItWorks.steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-2 rounded-lg border p-5">
              <span className="font-mono text-sm text-primary">0{index + 1}.</span>
              <h3 className="font-heading font-bold">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="recent-farewells"
        className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-16"
      >
        <div className="flex flex-col gap-2">
          <SectionTitle id="recent-farewells">{examples.title}</SectionTitle>
          <p className="text-sm text-muted-foreground">{examples.disclaimer}</p>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {examples.farewells.map((farewell) => (
            <li key={farewell.handle}>
              <FarewellCard farewell={farewell} />
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="manifesto-teaser"
        className="mx-auto flex w-full max-w-5xl flex-col items-start gap-4 px-6 py-16"
      >
        <SectionTitle id="manifesto-teaser">{manifestoTeaser.title}</SectionTitle>
        <p className="max-w-2xl text-muted-foreground">{manifestoTeaser.description}</p>
        <Link href="/manifesto" className={buttonVariants({ variant: "outline" })}>
          {manifestoTeaser.cta}
          <ArrowRight />
        </Link>
      </section>

      <section
        aria-labelledby="faq"
        className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-16"
      >
        <SectionTitle id="faq">{faq.title}</SectionTitle>
        <dl className="grid gap-6 sm:grid-cols-2">
          {faq.items.map((item) => (
            <div key={item.question} className="flex flex-col gap-2">
              <dt className="font-heading font-bold">{item.question}</dt>
              <dd className="text-sm text-muted-foreground">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="closing"
        className="mx-auto mb-16 flex w-full max-w-5xl flex-col items-center gap-4 px-6 py-16 text-center"
      >
        <SectionTitle id="closing">{closingCta.title}</SectionTitle>
        <p className="max-w-xl text-muted-foreground">{closingCta.description}</p>
        <StarOnGitHub size="default" />
      </section>
    </main>
  );
}
