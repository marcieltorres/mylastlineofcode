import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { links, mobileNav } from "@/content/site";

import { MobileNav } from "./mobile-nav";

vi.mock("next/navigation", () => ({
  usePathname: () => "/wall",
}));

function openMenu() {
  render(<MobileNav className="sm:hidden" />);
  const trigger = screen.getByRole("button", { name: mobileNav.open });
  fireEvent.click(trigger);
  return trigger;
}

describe("MobileNav", () => {
  it("renders a menu button that is hidden on larger screens", () => {
    render(<MobileNav className="sm:hidden" />);

    expect(screen.getByRole("button", { name: mobileNav.open })).toHaveClass("sm:hidden");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens a panel with every page and the repository link", async () => {
    openMenu();

    const dialog = await screen.findByRole("dialog", { name: mobileNav.title });
    const nav = within(within(dialog).getByRole("navigation", { name: "Mobile" }));
    expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(nav.getByRole("link", { name: "Manifesto" })).toHaveAttribute("href", "/manifesto");

    const repo = nav.getByRole("link", { name: mobileNav.repo });
    expect(repo).toHaveAttribute("href", links.repo);
    expect(repo).toHaveAttribute("target", "_blank");
  });

  it("marks the current page", async () => {
    openMenu();

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("link", { name: "Wall" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(dialog).getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
  });

  it("closes the panel when a link is chosen", async () => {
    openMenu();

    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("link", { name: "Home" }));

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("closes the panel when the repository link is chosen", async () => {
    openMenu();

    const dialog = await screen.findByRole("dialog");
    fireEvent.click(within(dialog).getByRole("link", { name: mobileNav.repo }));

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("has a labelled close button", async () => {
    openMenu();

    fireEvent.click(
      within(await screen.findByRole("dialog")).getByRole("button", { name: mobileNav.close }),
    );

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});
