import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";

import { examples } from "@/content/site";
import { listRecentFarewells, type FarewellEntry } from "@/farewells/queries";

import { FarewellCard } from "./farewell-card";

const listClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

export function ExampleFarewells() {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-muted-foreground">{examples.disclaimer}</p>
      <ul className={listClass}>
        {examples.farewells.map((farewell) => (
          <li key={farewell.handle}>
            <FarewellCard farewell={farewell} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RecentFarewellsSkeleton() {
  return (
    <div aria-hidden="true" className={listClass}>
      {[0, 1, 2].map((index) => (
        <div key={index} className="h-56 rounded-xl bg-muted/50" />
      ))}
    </div>
  );
}

async function loadRecentFarewells(): Promise<FarewellEntry[]> {
  try {
    return await listRecentFarewells();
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
    <ul className={listClass}>
      {entries.map(({ id, login, farewell }) => (
        <li key={id}>
          <Link
            href={`/u/${encodeURIComponent(login)}`}
            aria-label={examples.viewFarewell(login)}
            className="block h-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <FarewellCard farewell={farewell} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
