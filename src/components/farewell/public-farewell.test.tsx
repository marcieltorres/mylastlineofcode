import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { examples, farewellPage, site } from "@/content/site";

import { PublicFarewell } from "./public-farewell";

const mocks = vi.hoisted(() => ({
  getFarewellByLogin: vi.fn(),
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

vi.mock("@/farewells/queries", () => ({ getFarewellByLogin: mocks.getFarewellByLogin }));
vi.mock("next/navigation", () => ({ notFound: mocks.notFound }));
vi.mock("next/server", () => ({ connection: vi.fn(async () => {}) }));
vi.mock("./card-actions", () => ({
  CardActions: ({ ownerId }: { ownerId: string }) => <p>card actions {ownerId}</p>,
}));
vi.mock("./share-links", () => ({
  ShareLinks: ({ url, text }: { url: string; text: string }) => (
    <p>
      share {url} | {text}
    </p>
  ),
}));

const params = (login: string) => Promise.resolve({ login });

describe("PublicFarewell", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns not found for an invalid login without querying", async () => {
    await expect(PublicFarewell({ params: params("not a login!") })).rejects.toThrow(
      "NEXT_NOT_FOUND",
    );
    expect(mocks.getFarewellByLogin).not.toHaveBeenCalled();
  });

  it("returns not found when the login has no card", async () => {
    mocks.getFarewellByLogin.mockResolvedValue(null);

    await expect(PublicFarewell({ params: params("octocat") })).rejects.toThrow("NEXT_NOT_FOUND");
    expect(mocks.getFarewellByLogin).toHaveBeenCalledWith("octocat");
  });

  it("renders the card with absolute share links", async () => {
    const farewell = { ...examples.farewells[0], handle: "@octocat" };
    mocks.getFarewellByLogin.mockResolvedValue({
      id: "card-1",
      userId: "user-1",
      login: "octocat",
      farewell,
    });
    render(await PublicFarewell({ params: params("octocat") }));

    expect(
      screen.getByRole("heading", { level: 1, name: farewellPage.title("octocat") }),
    ).toBeInTheDocument();
    expect(screen.getByText("@octocat")).toBeInTheDocument();
    expect(
      screen.getByText(`share ${site.url}/u/octocat | ${farewellPage.shareText("octocat")}`),
    ).toBeInTheDocument();
    expect(screen.getByText("card actions user-1")).toBeInTheDocument();
    const profile = screen.getByRole("link", { name: farewellPage.githubProfile("octocat") });
    expect(profile).toHaveAttribute("href", "https://github.com/octocat");
    expect(profile).toHaveAttribute("target", "_blank");
  });
});
