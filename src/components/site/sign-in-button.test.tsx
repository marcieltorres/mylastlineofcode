import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { auth } from "@/content/site";

import { SignInButton } from "./sign-in-button";

const mocks = vi.hoisted(() => ({
  social: vi.fn(),
  fetch: vi.fn(),
  refresh: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/manifesto",
  useRouter: () => ({ refresh: mocks.refresh }),
}));
vi.mock("@/auth/client", () => ({
  authClient: { signIn: { social: mocks.social }, $fetch: mocks.fetch },
}));

describe("SignInButton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("signs in with GitHub and returns to the current page", async () => {
    mocks.social.mockReturnValue(new Promise(() => {}));
    render(<SignInButton github devLogin={false} />);

    fireEvent.click(screen.getByRole("button", { name: auth.signIn }));

    expect(mocks.social).toHaveBeenCalledWith({ provider: "github", callbackURL: "/manifesto" });
    await waitFor(() => expect(screen.getByRole("button", { name: auth.signIn })).toBeDisabled());
  });

  it("hides the dev sign-in unless the server enables it", () => {
    render(<SignInButton github devLogin={false} />);

    expect(screen.queryByRole("button", { name: auth.signInDev })).not.toBeInTheDocument();
  });

  it("hides the GitHub sign-in when GitHub is not configured", () => {
    render(<SignInButton github={false} devLogin />);

    expect(screen.queryByRole("button", { name: auth.signIn })).not.toBeInTheDocument();
  });

  it("re-enables the buttons when the page comes back from the back/forward cache", async () => {
    mocks.social.mockReturnValue(new Promise(() => {}));
    const { unmount } = render(<SignInButton github devLogin={false} />);
    const button = screen.getByRole("button", { name: auth.signIn });

    fireEvent.click(button);
    await waitFor(() => expect(button).toBeDisabled());
    act(() => {
      window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: false }));
    });
    expect(button).toBeDisabled();
    act(() => {
      window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
    });
    expect(button).toBeEnabled();
    unmount();
  });

  it("signs in as the dev user and refreshes the page", async () => {
    mocks.fetch.mockResolvedValue({ data: { ok: true }, error: null });
    render(<SignInButton github={false} devLogin />);

    fireEvent.click(screen.getByRole("button", { name: auth.signInDev }));

    await waitFor(() => expect(mocks.refresh).toHaveBeenCalled());
    expect(mocks.fetch).toHaveBeenCalledWith("/dev/sign-in", { method: "POST" });
    expect(screen.getByRole("button", { name: auth.signInDev })).toBeEnabled();
  });

  it("shows an error when the sign-in returns one", async () => {
    mocks.social.mockResolvedValue({ data: null, error: { status: 500 } });
    render(<SignInButton github devLogin={false} />);

    fireEvent.click(screen.getByRole("button", { name: auth.signIn }));

    expect(await screen.findByRole("alert")).toHaveTextContent(auth.signInError);
    expect(screen.getByRole("button", { name: auth.signIn })).toBeEnabled();
  });

  it("shows an error when the request throws", async () => {
    mocks.fetch.mockRejectedValue(new Error("offline"));
    render(<SignInButton github={false} devLogin />);

    fireEvent.click(screen.getByRole("button", { name: auth.signInDev }));

    expect(await screen.findByRole("alert")).toHaveTextContent(auth.signInError);
    expect(mocks.refresh).not.toHaveBeenCalled();
  });

  it("shows a short label on small screens in compact mode, keeping the full accessible name", async () => {
    mocks.social.mockResolvedValue({ data: null, error: { status: 500 } });
    render(<SignInButton compact github devLogin />);

    const button = screen.getByRole("button", { name: auth.signIn });
    expect(button).toHaveTextContent(auth.signInShort);
    expect(screen.getByText(auth.signInShort)).toHaveClass("sm:hidden");
    expect(screen.getByRole("button", { name: auth.signInDev })).toHaveClass("hidden");

    fireEvent.click(button);

    expect(await screen.findByRole("alert")).toHaveClass("absolute");
  });
});
