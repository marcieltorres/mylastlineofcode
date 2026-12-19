import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { farewellPage } from "@/content/site";

import FarewellCardPage, { generateMetadata } from "./page";

vi.mock("@/components/farewell/public-farewell", () => ({
  PublicFarewell: () => <p>public farewell</p>,
}));

const props = (login: string) => ({
  params: Promise.resolve({ login }),
  searchParams: Promise.resolve({}),
});

describe("FarewellCardPage", () => {
  it("renders the public farewell", () => {
    render(<FarewellCardPage {...props("octocat")} />);

    expect(screen.getByText("public farewell")).toBeInTheDocument();
  });

  it("titles the page after the login", async () => {
    expect(await generateMetadata(props("octocat"))).toEqual({
      title: farewellPage.title("octocat"),
      description: farewellPage.description("octocat"),
    });
  });

  it("adds no metadata for an invalid login", async () => {
    expect(await generateMetadata(props("not a login!"))).toEqual({});
  });
});
