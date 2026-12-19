import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { farewellPage, site } from "@/content/site";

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

  it("titles the page and its link previews after the login, with the card URL", async () => {
    const title = farewellPage.title("octocat");
    const description = farewellPage.description("octocat");

    expect(await generateMetadata(props("octocat"))).toEqual({
      title,
      description,
      alternates: { canonical: "/u/octocat" },
      openGraph: {
        type: "profile",
        username: "octocat",
        siteName: site.name,
        title,
        description,
        url: "/u/octocat",
      },
      twitter: { card: "summary", title, description },
    });
  });

  it("adds no metadata for an invalid login", async () => {
    expect(await generateMetadata(props("not a login!"))).toEqual({});
  });
});
