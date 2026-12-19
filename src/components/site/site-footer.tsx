import { footer, site } from "@/content/site";

import { CodeComment } from "./code-comment";
import { ExternalLink } from "./external-link";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:flex-row sm:justify-between sm:px-6">
        <div className="flex max-w-sm flex-col gap-2">
          <p className="font-mono text-sm font-bold">{site.name}</p>
          <CodeComment className="text-xs">{footer.madeByAi}</CodeComment>
          <p className="text-xs text-muted-foreground">{footer.satire}</p>
        </div>
        <nav aria-label="Project">
          <h2 className="mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            {footer.projectTitle}
          </h2>
          <ul className="flex flex-col gap-2 text-sm">
            {footer.projectLinks.map((link) => (
              <li key={link.href}>
                <ExternalLink href={link.href} className="hover:text-primary hover:underline">
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
