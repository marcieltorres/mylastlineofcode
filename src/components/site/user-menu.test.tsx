import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { auth } from "@/content/site";

import { initials, UserMenu } from "./user-menu";

const mocks = vi.hoisted(() => ({ signOut: vi.fn(), refresh: vi.fn() }));

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: mocks.refresh }) }));
vi.mock("@/auth/client", () => ({ authClient: { signOut: mocks.signOut } }));

describe("initials", () => {
  it.each([
    ["dev_user", "DU"],
    ["Ada Lovelace Byron", "AL"],
    ["octocat", "O"],
    ["", ""],
  ])("%s -> %s", (name, expected) => {
    expect(initials(name)).toBe(expected);
  });
});

describe("UserMenu", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows initials when there is no avatar image", () => {
    render(<UserMenu user={{ name: "dev_user", image: null }} />);

    expect(screen.getByRole("button", { name: auth.menuLabel })).toHaveTextContent("DU");
  });

  it("renders the trigger with an avatar image", () => {
    render(<UserMenu user={{ name: "octocat", image: "https://example.test/a.png" }} />);

    expect(screen.getByRole("button", { name: auth.menuLabel })).toBeInTheDocument();
  });

  it("shows the name and signs out, then refreshes the page", async () => {
    mocks.signOut.mockResolvedValue({ data: { success: true }, error: null });
    render(<UserMenu user={{ name: "dev_user" }} />);

    fireEvent.click(screen.getByRole("button", { name: auth.menuLabel }));
    expect(await screen.findByText("dev_user")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: auth.yourFarewell })).toHaveAttribute(
      "href",
      "/farewell",
    );
    fireEvent.click(screen.getByRole("menuitem", { name: auth.signOut }));

    await waitFor(() => expect(mocks.refresh).toHaveBeenCalled());
    expect(mocks.signOut).toHaveBeenCalled();
  });

  it.each([
    [
      "returns an error",
      () => mocks.signOut.mockResolvedValue({ data: null, error: { status: 500 } }),
    ],
    ["throws", () => mocks.signOut.mockRejectedValue(new Error("offline"))],
  ])("shows an error and does not refresh when sign-out %s", async (_, arrange) => {
    arrange();
    render(<UserMenu user={{ name: "dev_user" }} />);

    fireEvent.click(screen.getByRole("button", { name: auth.menuLabel }));
    fireEvent.click(await screen.findByRole("menuitem", { name: auth.signOut }));

    expect(await screen.findByRole("alert")).toHaveTextContent(auth.signOutError);
    expect(mocks.refresh).not.toHaveBeenCalled();
  });
});
