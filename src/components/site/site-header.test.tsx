import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { links } from "@/content/site";

import { SiteHeader } from "./site-header";

vi.mock("./user-slot", () => ({
  UserSlot: () => <p>user slot</p>,
  UserSlotFallback: () => null,
}));

describe("SiteHeader", () => {
  it("renders the main navigation", () => {
    render(<SiteHeader />);

    const nav = within(screen.getByRole("navigation", { name: "Main" }));
    expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(nav.getByRole("link", { name: "Wall" })).toHaveAttribute("href", "/wall");
    expect(nav.getByRole("link", { name: "Manifesto" })).toHaveAttribute("href", "/manifesto");
  });

  it("links to the GitHub repository in a new tab", () => {
    render(<SiteHeader />);

    const github = screen.getByRole("link", { name: "GitHub repository" });
    expect(github).toHaveAttribute("href", links.repo);
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders the user slot", () => {
    render(<SiteHeader />);

    expect(screen.getByText("user slot")).toBeInTheDocument();
  });
});
