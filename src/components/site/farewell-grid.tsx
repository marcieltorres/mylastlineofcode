import Link from "next/link";

import { examples } from "@/content/site";
import type { FarewellEntry } from "@/farewells/queries";

import { FarewellCard } from "./farewell-card";

export const farewellListClass = "grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

export function FarewellGrid({ entries }: { entries: FarewellEntry[] }) {
  return (
    <ul className={farewellListClass}>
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

export function FarewellsSkeleton() {
  return (
    <div aria-hidden="true" className={farewellListClass}>
      {[0, 1, 2].map((index) => (
        <div key={index} className="h-56 rounded-xl bg-muted/50" />
      ))}
    </div>
  );
}
