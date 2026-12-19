import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { notFound } from "@/content/site";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center sm:px-6 sm:py-24">
      <p className="font-mono text-sm text-primary">{notFound.code}</p>
      <h1 className="font-heading text-3xl font-bold">{notFound.title}</h1>
      <p className="text-muted-foreground">{notFound.description}</p>
      <Link href="/" className={buttonVariants({ variant: "outline" })}>
        {notFound.cta}
      </Link>
    </main>
  );
}
