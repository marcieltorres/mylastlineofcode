import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CodeLine } from "./code-line";

describe("CodeLine", () => {
  it("renders each segment with its syntax token", () => {
    render(
      <CodeLine
        segments={[
          { kind: "keyword", text: "return" },
          { kind: "plain", text: " " },
          { kind: "number", text: "42" },
          { kind: "comment", text: "// sure" },
        ]}
      />,
    );

    expect(screen.getByText("return")).toHaveClass("text-syntax-keyword");
    expect(screen.getByText("42")).toHaveClass("text-syntax-number");
    expect(screen.getByText("// sure")).toHaveAttribute("data-token", "comment");
  });
});

describe("CodeLine as a span", () => {
  it("renders inside a span, so it can sit in a label", () => {
    const { container } = render(<CodeLine as="span" segments={[{ kind: "plain", text: "x" }]} />);

    expect(container.firstChild?.nodeName).toBe("SPAN");
  });
});
