import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { examples } from "@/content/site";

import { ExampleFarewells, RecentFarewells, RecentFarewellsSkeleton } from "./recent-farewells";

const mocks = vi.hoisted(() => ({ listRecentFarewells: vi.fn() }));

vi.mock("@/farewells/queries", () => ({ listRecentFarewells: mocks.listRecentFarewells }));
vi.mock("next/server", () => ({ connection: vi.fn(async () => {}) }));

function expectExamples() {
  expect(screen.getByText(examples.disclaimer)).toBeInTheDocument();
  for (const farewell of examples.farewells) {
    expect(screen.getByText(farewell.handle)).toBeInTheDocument();
  }
}

describe("ExampleFarewells", () => {
  it("renders the fictional examples with the disclaimer", () => {
    render(<ExampleFarewells />);

    expectExamples();
  });
});

describe("RecentFarewellsSkeleton", () => {
  it("renders hidden card-sized placeholders", () => {
    const { container } = render(<RecentFarewellsSkeleton />);

    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect(container.firstChild?.childNodes).toHaveLength(3);
  });
});

describe("RecentFarewells", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("falls back to the examples when there are no cards yet", async () => {
    mocks.listRecentFarewells.mockResolvedValue([]);
    render(await RecentFarewells());

    expectExamples();
  });

  it("falls back to the examples and logs only the message on errors", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.listRecentFarewells.mockRejectedValue(new Error("database is down"));
    render(await RecentFarewells());

    expectExamples();
    expect(consoleError).toHaveBeenCalledWith(expect.any(String), "database is down");

    mocks.listRecentFarewells.mockRejectedValue("offline");
    await RecentFarewells();
    expect(consoleError).toHaveBeenLastCalledWith(expect.any(String), "offline");
    consoleError.mockRestore();
  });

  it("rethrows Next.js internal errors", async () => {
    const redirect = Object.assign(new Error("NEXT_REDIRECT"), {
      digest: "NEXT_REDIRECT;replace;/;307;",
    });
    mocks.listRecentFarewells.mockRejectedValue(redirect);

    await expect(RecentFarewells()).rejects.toBe(redirect);
  });

  it("shows real cards linking to their pages, without the fiction disclaimer", async () => {
    mocks.listRecentFarewells.mockResolvedValue([
      {
        id: "card-1",
        login: "octocat",
        farewell: { ...examples.farewells[0], handle: "@octocat" },
      },
    ]);
    render(await RecentFarewells());

    expect(screen.getByRole("link", { name: examples.viewFarewell("octocat") })).toHaveAttribute(
      "href",
      "/u/octocat",
    );
    expect(screen.getByText("@octocat")).toBeInTheDocument();
    expect(screen.queryByText(examples.disclaimer)).not.toBeInTheDocument();
  });
});
