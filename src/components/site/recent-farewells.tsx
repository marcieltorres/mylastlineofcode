import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";

import { buttonVariants } from "@/components/ui/button";
import { examples } from "@/content/site";
import { listFarewells, type FarewellEntry } from "@/farewells/queries";

import { FarewellCard } from "./farewell-card";
import { FarewellGrid, farewellListClass } from "./farewell-grid";

export function ExampleFarewells() {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-muted-foreground">{examples.disclaimer}</p>
      <ul className={farewellListClass}>
        {examples.farewells.map((farewell) => (
          <li key={farewell.handle}>
            <FarewellCard farewell={farewell} />
          </li>
        ))}
      </ul>
    </div>
  );
}

async function loadRecentFarewells(): Promise<FarewellEntry[]> {
  try {
    return await listFarewells({ limit: 6 });
  } catch (error) {
    unstable_rethrow(error);
    console.error(
      "Could not load recent farewells; showing the examples instead.",
      error instanceof Error ? error.message : String(error),
    );
    return [];
  }
}

export async function RecentFarewells() {
  await connection();
  const entries = await loadRecentFarewells();
  if (entries.length === 0) return <ExampleFarewells />;

  return (
    <div className="flex flex-col items-start gap-6">
      <FarewellGrid entries={entries} />
      <Link href="/wall" className={buttonVariants({ variant: "outline" })}>
        {examples.seeAll}
        <ArrowRight />
      </Link>
    </div>
  );
}
