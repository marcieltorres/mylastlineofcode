import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { examples, wall } from "@/content/site";
import type { FarewellEntry } from "@/farewells/queries";
import { WALL_MAX, type WallSearchParams } from "@/farewells/wall-params";

import { WallFarewells } from "./wall-farewells";

const mocks = vi.hoisted(() => ({ listFarewells: vi.fn() }));

vi.mock("@/farewells/queries", () => ({ listFarewells: mocks.listFarewells }));
vi.mock("next/server", () => ({ connection: vi.fn(async () => {}) }));

function entries(count: number): FarewellEntry[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `card-${index}`,
    userId: `user-${index}`,
    login: `dev${index}`,
    farewell: { ...examples.farewells[0]!, handle: `@dev${index}` },
  }));
}

async function renderWall(searchParams: WallSearchParams = {}) {
  render(await WallFarewells({ searchParams: Promise.resolve(searchParams) }));
}

function cardLinks() {
  return screen.queryAllByRole("link", { name: /^See @/ });
}

describe("WallFarewells", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("lists the cards with the language filter and asks for one extra card", async () => {
    mocks.listFarewells.mockResolvedValue(entries(3));
    await renderWall();

    expect(mocks.listFarewells).toHaveBeenCalledWith({ language: null, limit: 25 });
    expect(cardLinks()).toHaveLength(3);
    expect(screen.getByRole("navigation", { name: wall.filterLabel })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: wall.loadMore })).not.toBeInTheDocument();
  });

  it("shows Load more when there are more cards, keeping the language", async () => {
    mocks.listFarewells.mockResolvedValue(entries(49));
    await renderWall({ language: "Go", count: "48" });

    expect(mocks.listFarewells).toHaveBeenCalledWith({ language: "Go", limit: 49 });
    expect(cardLinks()).toHaveLength(48);
    expect(screen.getByRole("link", { name: wall.loadMore })).toHaveAttribute(
      "href",
      "/wall?language=Go&count=72",
    );
  });

  it("stops offering Load more at the max", async () => {
    mocks.listFarewells.mockResolvedValue(entries(WALL_MAX + 1));
    await renderWall({ count: String(WALL_MAX) });

    expect(cardLinks()).toHaveLength(WALL_MAX);
    expect(screen.queryByRole("link", { name: wall.loadMore })).not.toBeInTheDocument();
  });

  it("ignores forged params", async () => {
    mocks.listFarewells.mockResolvedValue([]);
    await renderWall({ language: "'; drop table farewell; --", count: "100000" });

    expect(mocks.listFarewells).toHaveBeenCalledWith({ language: null, limit: 25 });
  });

  it("invites the first farewell when the wall is empty", async () => {
    mocks.listFarewells.mockResolvedValue([]);
    await renderWall();

    expect(screen.getByRole("heading", { name: wall.empty.title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: wall.empty.cta })).toHaveAttribute("href", "/farewell");
  });

  it("links back to all languages when a language has no cards", async () => {
    mocks.listFarewells.mockResolvedValue([]);
    await renderWall({ language: "Rust" });

    expect(
      screen.getByRole("heading", { name: wall.emptyLanguage.title("Rust") }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: wall.emptyLanguage.cta })).toHaveAttribute(
      "href",
      "/wall",
    );
  });

  it("shows an error without the examples and logs only the message", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.listFarewells.mockRejectedValue(new Error("database is down"));
    await renderWall();

    expect(screen.getByRole("alert")).toHaveTextContent(wall.loadFailed);
    expect(screen.queryByText(examples.disclaimer)).not.toBeInTheDocument();
    expect(consoleError).toHaveBeenCalledWith(expect.any(String), "database is down");

    mocks.listFarewells.mockRejectedValue("offline");
    await WallFarewells({ searchParams: Promise.resolve({}) }).then((element) => render(element));
    expect(consoleError).toHaveBeenLastCalledWith(expect.any(String), "offline");
    consoleError.mockRestore();
  });

  it("rethrows Next.js internal errors", async () => {
    const redirect = Object.assign(new Error("NEXT_REDIRECT"), {
      digest: "NEXT_REDIRECT;replace;/;307;",
    });
    mocks.listFarewells.mockRejectedValue(redirect);

    await expect(renderWall()).rejects.toBe(redirect);
  });
});
