import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { languages } from "@/content/farewell-options";
import { wall } from "@/content/site";

import { LanguageFilter } from "./language-filter";

function filter() {
  return within(screen.getByRole("navigation", { name: wall.filterLabel }));
}

describe("LanguageFilter", () => {
  it("links to every catalog language after the All chip", () => {
    render(<LanguageFilter active={null} />);

    const links = filter().getAllByRole("link");
    expect(links.map((link) => link.textContent)).toEqual([wall.allLanguages, ...languages]);
    expect(links[0]).toHaveAttribute("href", "/wall");
    expect(filter().getByRole("link", { name: "C++" })).toHaveAttribute(
      "href",
      "/wall?language=C%2B%2B",
    );
  });

  it("marks All as current without a language", () => {
    render(<LanguageFilter active={null} />);

    expect(filter().getByRole("link", { current: "page" })).toHaveTextContent(wall.allLanguages);
  });

  it("marks only the active language as current", () => {
    render(<LanguageFilter active="Go" />);

    expect(filter().getAllByRole("link", { current: "page" })).toEqual([
      filter().getByRole("link", { name: "Go" }),
    ]);
  });
});
