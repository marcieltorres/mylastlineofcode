import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { farewellForm } from "@/content/site";

import { FarewellEditor } from "./farewell-editor";

const mocks = vi.hoisted(() => ({
  getSession: vi.fn(),
  getAuth: vi.fn(),
  getFarewellByUserId: vi.fn(),
}));

vi.mock("@/auth/server", () => ({ getAuth: mocks.getAuth, getSession: mocks.getSession }));
vi.mock("@/farewells/queries", () => ({ getFarewellByUserId: mocks.getFarewellByUserId }));
vi.mock("next/server", () => ({ connection: vi.fn(async () => {}) }));
vi.mock("@/components/site/sign-in-button", () => ({
  SignInButton: ({ github, devLogin }: { github: boolean; devLogin: boolean }) => (
    <p>
      sign-in github={String(github)} devLogin={String(devLogin)}
    </p>
  ),
}));
vi.mock("./farewell-form", () => ({
  FarewellForm: ({
    login,
    initial,
    currentYear,
  }: {
    login: string;
    initial: { lineId: string } | null;
    currentYear: number;
  }) => (
    <p>
      form {login} {initial?.lineId ?? "empty"} {currentYear}
    </p>
  ),
}));
vi.mock("./remove-farewell-form", () => ({ RemoveFarewellForm: () => <p>remove</p> }));

describe("FarewellEditor", () => {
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

  it("shows the invitation without sign-in when auth is not configured", async () => {
    vi.stubEnv("BETTER_AUTH_SECRET", "");
    render(await FarewellEditor());

    expect(screen.getByRole("heading", { name: farewellForm.signedOut.title })).toBeInTheDocument();
    expect(screen.getByText(farewellForm.signedOut.unavailable)).toBeInTheDocument();
    expect(screen.queryByText(/sign-in github=/)).not.toBeInTheDocument();
    expect(mocks.getSession).not.toHaveBeenCalled();
  });

  it("invites signed-out visitors to sign in", async () => {
    mocks.getSession.mockResolvedValue(null);
    render(await FarewellEditor());

    expect(screen.getByRole("heading", { name: farewellForm.signedOut.title })).toBeInTheDocument();
    expect(screen.getByText("sign-in github=false devLogin=true")).toBeInTheDocument();
    expect(mocks.getFarewellByUserId).not.toHaveBeenCalled();
  });

  it("shows an empty form without remove for a new farewell", async () => {
    mocks.getSession.mockResolvedValue({ user: { id: "user-1", name: "octocat" } });
    mocks.getFarewellByUserId.mockResolvedValue(null);
    render(await FarewellEditor());

    expect(mocks.getFarewellByUserId).toHaveBeenCalledWith("user-1");
    expect(screen.getByText(`form octocat empty ${new Date().getFullYear()}`)).toBeInTheDocument();
    expect(screen.queryByText("remove")).not.toBeInTheDocument();
  });

  it("prefills the form and offers remove when a card exists", async () => {
    mocks.getSession.mockResolvedValue({ user: { id: "user-1", name: "octocat" } });
    mocks.getFarewellByUserId.mockResolvedValue({ lineId: "py-except-pass" });
    render(await FarewellEditor());

    expect(screen.getByText(/^form octocat py-except-pass/)).toBeInTheDocument();
    expect(screen.getByText("remove")).toBeInTheDocument();
  });

  it("shows a notice instead of a blank form when the card cannot be loaded", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.getSession.mockResolvedValue({ user: { id: "user-1", name: "octocat" } });
    mocks.getFarewellByUserId.mockRejectedValue(new Error("database is down"));
    render(await FarewellEditor());

    expect(screen.getByRole("alert")).toHaveTextContent(farewellForm.loadFailed);
    expect(screen.queryByText(/^form/)).not.toBeInTheDocument();
    expect(consoleError).toHaveBeenCalledWith(expect.any(String), "database is down");

    mocks.getFarewellByUserId.mockRejectedValue("offline");
    await FarewellEditor();
    expect(consoleError).toHaveBeenLastCalledWith(expect.any(String), "offline");
    consoleError.mockRestore();
  });

  it("rethrows Next.js internal errors while loading the card", async () => {
    const redirect = Object.assign(new Error("NEXT_REDIRECT"), {
      digest: "NEXT_REDIRECT;replace;/;307;",
    });
    mocks.getSession.mockResolvedValue({ user: { id: "user-1", name: "octocat" } });
    mocks.getFarewellByUserId.mockRejectedValue(redirect);

    await expect(FarewellEditor()).rejects.toBe(redirect);
  });
});
