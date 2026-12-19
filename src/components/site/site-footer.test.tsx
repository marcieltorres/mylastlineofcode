import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { footer, links } from "@/content/site";

import { SiteFooter } from "./site-footer";

describe("SiteFooter", () => {
  it("links to the project documents on GitHub", () => {
    render(<SiteFooter />);

    const nav = within(screen.getByRole("navigation", { name: "Project" }));
    expect(nav.getByRole("link", { name: "Contributing" })).toHaveAttribute(
      "href",
      links.contributing,
    );
    expect(nav.getByRole("link", { name: "Code of Conduct" })).toHaveAttribute(
      "href",
      links.codeOfConduct,
    );
    for (const link of nav.getAllByRole("link")) {
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("states that the site was written by AI and is satire", () => {
    render(<SiteFooter />);

    expect(screen.getByText(`// ${footer.madeByAi}`)).toBeInTheDocument();
    expect(screen.getByText(footer.satire)).toBeInTheDocument();
  });
});
