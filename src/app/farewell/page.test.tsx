import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { farewellForm } from "@/content/site";

import FarewellPage, { metadata } from "./page";

vi.mock("@/components/farewell/farewell-editor", () => ({ FarewellEditor: () => <p>editor</p> }));

describe("FarewellPage", () => {
  it("renders the editor", () => {
    render(<FarewellPage searchParams={Promise.resolve({})} params={Promise.resolve({})} />);

    expect(screen.getByText("editor")).toBeInTheDocument();
  });

  it("uses the form copy as metadata", () => {
    expect(metadata.title).toBe(farewellForm.title);
  });

  it("is not indexed", () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });
});
