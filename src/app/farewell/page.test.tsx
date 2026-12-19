import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { farewellForm } from "@/content/site";

import FarewellPage, { metadata } from "./page";

vi.mock("@/components/farewell/farewell-editor", () => ({ FarewellEditor: () => <p>editor</p> }));

describe("FarewellPage", () => {
  it("renders the title and the editor", () => {
    render(<FarewellPage />);

    expect(screen.getByRole("heading", { level: 1, name: farewellForm.title })).toBeInTheDocument();
    expect(screen.getByText("editor")).toBeInTheDocument();
  });

  it("is not indexed", () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });
});
