import Link from "next/link";

import { scrollRowClass } from "@/components/site/scroll-row";
import { buttonVariants } from "@/components/ui/button";
import { languages } from "@/content/farewell-options";
import { wall } from "@/content/site";
import { wallHref } from "@/farewells/wall-params";

export function LanguageFilter({ active }: { active: string | null }) {
  return (
    <nav aria-label={wall.filterLabel}>
      <ul className={scrollRowClass}>
        {[null, ...languages].map((language) => {
          const current = language === active;
          return (
            <li key={language ?? "all"} className="shrink-0">
              <Link
                href={wallHref({ language })}
                aria-current={current ? "page" : undefined}
                className={buttonVariants({ size: "sm", variant: current ? "secondary" : "ghost" })}
              >
                {language ?? wall.allLanguages}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
