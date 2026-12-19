import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { Farewell } from "@/content/site";

import { FarewellCard } from "./farewell-card";

const farewell: Farewell = {
  handle: "@test_dev",
  language: "Go",
  when: "June 2023",
  where: "Train, no signal",
  editor: "GoLand",
  line: [{ kind: "keyword", text: "defer" }],
  reason: "Friday deadline",
  note: "Deferred forever.",
};

describe("FarewellCard", () => {
  it("renders all the farewell details", () => {
    render(<FarewellCard farewell={farewell} />);

    expect(screen.getByText("@test_dev")).toBeInTheDocument();
    expect(screen.getByText("Go")).toBeInTheDocument();
    expect(screen.getByText("June 2023 · Train, no signal")).toBeInTheDocument();
    expect(screen.getByText("defer")).toBeInTheDocument();
    expect(screen.getByText("GoLand")).toBeInTheDocument();
    expect(screen.getByText("Friday deadline")).toBeInTheDocument();
    expect(screen.getByText('"Deferred forever."')).toBeInTheDocument();
  });

  it("omits the footer without a note", () => {
    const { container } = render(<FarewellCard farewell={{ ...farewell, note: undefined }} />);

    expect(screen.getByText("@test_dev")).toBeInTheDocument();
    expect(screen.queryByText(/Deferred forever/)).not.toBeInTheDocument();
    expect(container.querySelector('[data-slot="card-footer"]')).toBeNull();
  });
});
