import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { wall } from "@/content/site";

import WallPage, { metadata } from "./page";

vi.mock("@/components/farewell/wall-farewells", () => ({
  WallFarewells: () => <p>wall farewells</p>,
}));

describe("WallPage", () => {
  it("renders the title, the intro and the wall", () => {
    render(<WallPage params={Promise.resolve({})} searchParams={Promise.resolve({})} />);

    expect(screen.getByRole("heading", { level: 1, name: wall.title })).toBeInTheDocument();
    expect(screen.getByText(wall.intro)).toBeInTheDocument();
    expect(screen.getByText("wall farewells")).toBeInTheDocument();
  });

  it("is indexable, with a title, a description and a canonical URL without filters", () => {
    expect(metadata).toMatchObject({
      title: wall.title,
      description: wall.description,
      alternates: { canonical: "/wall" },
      openGraph: { title: wall.title, description: wall.description, url: "/wall" },
      twitter: { title: wall.title, description: wall.description },
    });
  });
});
