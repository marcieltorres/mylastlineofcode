import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { links } from "@/content/site";

import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("renders the main navigation", () => {
    render(<SiteHeader />);

    const nav = within(screen.getByRole("navigation", { name: "Main" }));
    expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(nav.getByRole("link", { name: "Manifesto" })).toHaveAttribute("href", "/manifesto");
  });

  it("links to the GitHub repository in a new tab", () => {
    render(<SiteHeader />);

    const github = screen.getByRole("link", { name: "GitHub repository" });
    expect(github).toHaveAttribute("href", links.repo);
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", "noopener noreferrer");
  });
});
