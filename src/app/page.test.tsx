import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { examples, faq, hero, howItWorks, links } from "@/content/site";

import Home from "./page";

vi.mock("@/components/site/farewell-grid", () => ({
  FarewellsSkeleton: () => <p>skeleton</p>,
}));
vi.mock("@/components/site/recent-farewells", () => ({
  RecentFarewells: () => <p>recent farewells</p>,
}));

describe("Home", () => {
  it("renders the hero with the project name", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { level: 1, name: /MyLastLineOfCode/ })).toBeInTheDocument();
  });

  it("points the write calls to action to the farewell form", () => {
    render(<Home />);

    const writeLinks = screen.getAllByRole("link", { name: hero.primaryCta });
    expect(writeLinks).toHaveLength(2);
    for (const link of writeLinks) {
      expect(link).toHaveAttribute("href", "/farewell");
    }
  });

  it("points the star calls to action to the GitHub repository", () => {
    render(<Home />);

    const starLinks = screen.getAllByRole("link", { name: hero.secondaryCta });
    expect(starLinks).toHaveLength(2);
    for (const link of starLinks) {
      expect(link).toHaveAttribute("href", links.repo);
    }
  });

  it("links to the manifesto", () => {
    render(<Home />);

    for (const link of screen.getAllByRole("link", { name: "Read the manifesto" })) {
      expect(link).toHaveAttribute("href", "/manifesto");
    }
  });

  it("renders every how it works step", () => {
    render(<Home />);

    const section = screen.getByRole("region", { name: howItWorks.title });
    expect(within(section).getAllByRole("listitem")).toHaveLength(howItWorks.steps.length);
  });

  it("renders the recent farewells section", () => {
    render(<Home />);

    const section = screen.getByRole("region", { name: examples.title });
    expect(within(section).getByText("recent farewells")).toBeInTheDocument();
  });

  it("renders the FAQ", () => {
    render(<Home />);

    for (const item of faq.items) {
      expect(screen.getByText(item.question)).toBeInTheDocument();
    }
  });
});
