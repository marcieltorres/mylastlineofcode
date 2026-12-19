import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { examples } from "@/content/site";

import { FarewellGrid, FarewellsSkeleton } from "./farewell-grid";

describe("FarewellGrid", () => {
  it("links each card to its public page, encoding the login", () => {
    render(
      <FarewellGrid
        entries={[
          {
            id: "card-1",
            userId: "user-1",
            login: "octocat",
            farewell: { ...examples.farewells[0]!, handle: "@octocat" },
          },
          {
            id: "card-2",
            userId: "user-2",
            login: "odd/login",
            farewell: { ...examples.farewells[1]!, handle: "@odd/login" },
          },
        ]}
      />,
    );

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByRole("link", { name: examples.viewFarewell("octocat") })).toHaveAttribute(
      "href",
      "/u/octocat",
    );
    expect(screen.getByRole("link", { name: examples.viewFarewell("odd/login") })).toHaveAttribute(
      "href",
      "/u/odd%2Flogin",
    );
  });
});

describe("FarewellsSkeleton", () => {
  it("renders hidden card-sized placeholders", () => {
    const { container } = render(<FarewellsSkeleton />);

    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect(container.firstChild?.childNodes).toHaveLength(3);
  });
});
