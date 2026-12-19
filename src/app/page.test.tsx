import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "./page";

describe("Home", () => {
  it("renders the project name", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { level: 1, name: "MyLastLineOfCode" })).toBeInTheDocument();
  });

  it("announces that the wall is coming soon", () => {
    render(<Home />);

    expect(screen.getByText("Coming soon")).toBeInTheDocument();
  });
});
