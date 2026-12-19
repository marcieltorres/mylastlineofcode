import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { examples, farewellPage, hero, ogImage, site, type Farewell } from "@/content/site";

import { FarewellOgImage, SiteOgImage } from "./images";
import { ogColors } from "./theme";

const farewell = examples.farewells[0] as Farewell;

describe("FarewellOgImage", () => {
  it("shows the title, the code line and the card details", () => {
    const { container } = render(<FarewellOgImage login="octocat" farewell={farewell} />);

    expect(screen.getByText(farewellPage.title("octocat"))).toBeInTheDocument();
    expect(screen.getByText(`${farewell.when} · ${farewell.where}`)).toBeInTheDocument();
    expect(screen.getByText(farewell.language)).toBeInTheDocument();
    expect(screen.getByText(ogImage.editor)).toBeInTheDocument();
    expect(screen.getByText(farewell.editor)).toBeInTheDocument();
    expect(screen.getByText(ogImage.reason)).toBeInTheDocument();
    expect(screen.getByText(farewell.reason)).toBeInTheDocument();
    expect(screen.getByText(`> ${site.name}`)).toBeInTheDocument();
    expect(screen.getByText(new URL(site.url).host)).toBeInTheDocument();

    const tokens = [...container.querySelectorAll("[data-token]")];
    expect(tokens.map((token) => token.textContent).join("")).toBe(
      farewell.line.map((segment) => segment.text).join(""),
    );
  });

  it("colors each token with the dark syntax colors", () => {
    const line: Farewell["line"] = [
      { kind: "keyword", text: "return" },
      { kind: "plain", text: " " },
      { kind: "string", text: '"a"' },
      { kind: "function", text: "f" },
      { kind: "number", text: "1" },
      { kind: "comment", text: "// x" },
    ];
    const { container } = render(
      <FarewellOgImage login="octocat" farewell={{ ...farewell, line }} />,
    );

    const color = (kind: string) =>
      (container.querySelector(`[data-token="${kind}"]`) as HTMLElement).style.color;
    const expected = (hex: string) => {
      const probe = document.createElement("span");
      probe.style.color = hex;
      return probe.style.color;
    };
    expect(color("keyword")).toBe(expected(ogColors["syntax-keyword"]));
    expect(color("plain")).toBe(expected(ogColors["card-foreground"]));
    expect(color("string")).toBe(expected(ogColors["syntax-string"]));
    expect(color("function")).toBe(expected(ogColors["syntax-function"]));
    expect(color("number")).toBe(expected(ogColors["syntax-number"]));
    expect(color("comment")).toBe(expected(ogColors["syntax-comment"]));
  });

  it("renders code as text, never as markup", () => {
    const line: Farewell["line"] = [{ kind: "plain", text: "<b>not bold</b>" }];
    const { container } = render(
      <FarewellOgImage login="octocat" farewell={{ ...farewell, line }} />,
    );

    expect(container.querySelector("b")).toBeNull();
    expect(screen.getByText("<b>not bold</b>")).toBeInTheDocument();
  });
});

describe("SiteOgImage", () => {
  it("shows the site name, the quote and the description", () => {
    render(<SiteOgImage />);

    expect(screen.getByText(hero.eyebrow)).toBeInTheDocument();
    expect(screen.getByText(hero.title)).toBeInTheDocument();
    expect(screen.getByText(`// ${hero.quote}`)).toBeInTheDocument();
    expect(screen.getByText(site.description)).toBeInTheDocument();
  });
});
