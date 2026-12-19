import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { UserSlot, UserSlotFallback } from "./user-slot";

const mocks = vi.hoisted(() => ({ getSession: vi.fn(), getAuth: vi.fn() }));

vi.mock("@/auth/server", () => ({ getAuth: mocks.getAuth, getSession: mocks.getSession }));
vi.mock("next/server", () => ({ connection: vi.fn(async () => {}) }));
vi.mock("./sign-in-button", () => ({
  SignInButton: ({ github, devLogin }: { github: boolean; devLogin: boolean }) => (
    <p>
      sign-in github={String(github)} devLogin={String(devLogin)}
    </p>
  ),
}));
vi.mock("./user-menu", () => ({
  UserMenu: ({ user }: { user: { name: string; image?: string | null } }) => (
    <p>
      menu {user.name} {String(user.image)}
    </p>
  ),
}));

describe("UserSlot", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("BETTER_AUTH_SECRET", "s");
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("VERCEL_ENV", "");
    vi.stubEnv("GITHUB_CLIENT_ID", "");
    vi.stubEnv("GITHUB_CLIENT_SECRET", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("renders nothing when auth is not configured", async () => {
    vi.stubEnv("BETTER_AUTH_SECRET", "");

    expect(await UserSlot()).toBeNull();
    expect(mocks.getSession).not.toHaveBeenCalled();
  });

  it("renders the sign-in button without a session", async () => {
    mocks.getSession.mockResolvedValue(null);
    render(await UserSlot());

    expect(screen.getByText("sign-in github=false devLogin=true")).toBeInTheDocument();
  });

  it("offers GitHub and hides the dev sign-in when GitHub is configured", async () => {
    vi.stubEnv("GITHUB_CLIENT_ID", "client-id");
    vi.stubEnv("GITHUB_CLIENT_SECRET", "client-secret");
    mocks.getSession.mockResolvedValue(null);
    render(await UserSlot());

    expect(screen.getByText("sign-in github=true devLogin=false")).toBeInTheDocument();
  });

  it("lets configuration errors through instead of falling back", async () => {
    mocks.getAuth.mockImplementationOnce(() => {
      throw new Error("BETTER_AUTH_URL is required in production");
    });

    await expect(UserSlot()).rejects.toThrow("BETTER_AUTH_URL is required in production");
    expect(mocks.getSession).not.toHaveBeenCalled();
  });

  it("renders the account menu with a session", async () => {
    mocks.getSession.mockResolvedValue({
      user: { name: "octocat", image: "https://a.test/i.png" },
    });
    render(await UserSlot());

    expect(screen.getByText("menu octocat https://a.test/i.png")).toBeInTheDocument();
  });

  it("falls back to the sign-in button when the session cannot be read", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.getSession.mockRejectedValue(new Error("database is down"));
    render(await UserSlot());

    expect(screen.getByText("sign-in github=false devLogin=true")).toBeInTheDocument();
    expect(consoleError).toHaveBeenCalledWith(expect.any(String), "database is down");

    mocks.getSession.mockRejectedValue("offline");
    render(await UserSlot());
    expect(consoleError).toHaveBeenLastCalledWith(expect.any(String), "offline");
    consoleError.mockRestore();
  });

  it("rethrows Next.js internal errors", async () => {
    const redirect = Object.assign(new Error("NEXT_REDIRECT"), {
      digest: "NEXT_REDIRECT;replace;/;307;",
    });
    mocks.getSession.mockRejectedValue(redirect);

    await expect(UserSlot()).rejects.toBe(redirect);
  });
});

describe("UserSlotFallback", () => {
  it("renders a hidden placeholder", () => {
    const { container } = render(<UserSlotFallback />);

    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });
});
