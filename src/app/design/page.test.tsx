import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import DesignPage from "./page";

describe("DesignPage", () => {
  it("renders every section", () => {
    render(<DesignPage />);

    for (const section of [
      "Colors",
      "Syntax",
      "Typography",
      "Buttons",
      "Button sizes",
      "Badges",
      "Avatar",
      "Dropdown menu",
      "Alert dialog",
      "Sheet",
      "Card",
    ]) {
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

  it("renders avatars with initials", () => {
    render(<DesignPage />);

    expect(screen.getAllByText("RR")).toHaveLength(3);
  });

  it("opens the example dropdown menu", async () => {
    render(<DesignPage />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    expect(await screen.findByRole("menuitem", { name: "Retire gracefully" })).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Visit the farewell" })).toHaveAttribute(
      "href",
      "#",
    );
    expect(
      screen.getByText("@regex_reluctant", { selector: "[data-slot=dropdown-menu-label]" }),
    ).toBeInTheDocument();
  });

  it("opens the example alert dialog", async () => {
    render(<DesignPage />);

    fireEvent.click(screen.getByRole("button", { name: "Retire the line" }));

    expect(
      await screen.findByRole("alertdialog", { name: "Retire this line for good?" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retire it" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Keep it" }));
  });

  it("opens and closes the example sheet", async () => {
    render(<DesignPage />);

    fireEvent.click(screen.getByRole("button", { name: "Open sheet" }));

    const dialog = await screen.findByRole("dialog", { name: "The side panel" });
    expect(dialog).toHaveTextContent("Used by the mobile menu in the header.");
    expect(screen.getByRole("button", { name: "Close sheet" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Back to the editor" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});
