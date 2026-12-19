import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import DesignPage from "./page";

describe("DesignPage", () => {
  it("renders every section", () => {
    render(<DesignPage />);

    for (const section of ["Colors", "Syntax", "Typography", "Buttons", "Badges", "Card"]) {
      expect(screen.getByRole("heading", { level: 2, name: section })).toBeInTheDocument();
    }
  });

  it("renders all button variants", () => {
    render(<DesignPage />);

    for (const variant of ["default", "secondary", "outline", "ghost", "destructive", "link"]) {
      expect(screen.getByRole("button", { name: variant })).toBeInTheDocument();
    }
  });

  it("renders the example farewell card", () => {
    render(<DesignPage />);

    expect(screen.getByText("@regex_reluctant")).toBeInTheDocument();
    expect(screen.getByText("Reason: Copilot suggested it and I accepted")).toBeInTheDocument();
  });
});
