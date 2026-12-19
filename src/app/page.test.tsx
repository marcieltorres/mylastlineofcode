import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { examples, faq, howItWorks, links } from "@/content/site";

import Home from "./page";

describe("Home", () => {
  it("renders the hero with the project name and the coming soon notice", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { level: 1, name: /MyLastLineOfCode/ })).toBeInTheDocument();
    expect(screen.getByText("Farewell form coming soon")).toBeInTheDocument();
  });

  it("points the star calls to action to the GitHub repository", () => {
    render(<Home />);

    const starLinks = screen.getAllByRole("link", { name: "Star on GitHub" });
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

  it("renders the fictional example farewells with a disclaimer", () => {
    render(<Home />);

    const section = screen.getByRole("region", { name: examples.title });
    expect(within(section).getByText(examples.disclaimer)).toBeInTheDocument();
    for (const farewell of examples.farewells) {
      expect(within(section).getByText(farewell.handle)).toBeInTheDocument();
    }
  });

  it("renders the FAQ", () => {
    render(<Home />);

    for (const item of faq.items) {
      expect(screen.getByText(item.question)).toBeInTheDocument();
    }
  });
});
