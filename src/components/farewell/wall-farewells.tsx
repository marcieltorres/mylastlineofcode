import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";

import { FarewellGrid } from "@/components/site/farewell-grid";
import { buttonVariants } from "@/components/ui/button";
import { wall } from "@/content/site";
import { listFarewells, type FarewellEntry } from "@/farewells/queries";
import {
  parseWallParams,
  WALL_MAX,
  WALL_PAGE_SIZE,
  wallHref,
  type WallSearchParams,
} from "@/farewells/wall-params";

import { LanguageFilter } from "./language-filter";

async function loadWall(language: string | null, limit: number): Promise<FarewellEntry[] | null> {
  try {
    return await listFarewells({ language, limit });
  } catch (error) {
    unstable_rethrow(error);
    console.error(
      "Could not load the farewell wall.",
      error instanceof Error ? error.message : String(error),
    );
    return null;
  }
}

function EmptyState({
  title,
  description,
  cta,
  href,
}: {
  title: string;
  description: string;
  cta: string;
  href: string;
}) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-xl border p-4 sm:p-6">
      <h2 className="font-heading font-bold">{title}</h2>
      <p className="text-sm text-muted-foreground">{description}</p>
      <Link href={href} className={buttonVariants({ variant: "outline" })}>
        {cta}
      </Link>
    </div>
  );
}

function WallContent({
  language,
  count,
  entries,
}: {
  language: string | null;
  count: number;
  entries: FarewellEntry[] | null;
}) {
  if (entries === null) {
    return (
      <p role="alert" className="rounded-xl border p-6 text-sm text-destructive">
        {wall.loadFailed}
      </p>
    );
  }

  if (entries.length === 0) {
    return language ? (
      <EmptyState
        title={wall.emptyLanguage.title(language)}
        description={wall.emptyLanguage.description}
        cta={wall.emptyLanguage.cta}
        href={wallHref({})}
      />
    ) : (
      <EmptyState
        title={wall.empty.title}
        description={wall.empty.description}
        cta={wall.empty.cta}
        href="/farewell"
      />
    );
  }

  const hasMore = entries.length > count && count < WALL_MAX;
  return (
    <div className="flex flex-col items-center gap-8">
      <FarewellGrid entries={entries.slice(0, count)} />
      {hasMore && (
        <Link
          href={wallHref({ language, count: count + WALL_PAGE_SIZE })}
          scroll={false}
          className={buttonVariants({ variant: "outline" })}
        >
          {wall.loadMore}
        </Link>
      )}
    </div>
  );
}

export async function WallFarewells({ searchParams }: { searchParams: Promise<WallSearchParams> }) {
  const { language, count } = parseWallParams(await searchParams);
  await connection();
  const entries = await loadWall(language, count + 1);

  return (
    <div className="flex flex-col gap-8">
      <LanguageFilter active={language} />
      <WallContent language={language} count={count} entries={entries} />
    </div>
  );
}
