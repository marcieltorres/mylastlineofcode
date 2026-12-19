import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { editors, lines, places, reasons } from "@/content/farewell-options";
import { farewellForm } from "@/content/site";

import { FarewellEditor } from "./farewell-editor";

const view = (params: Record<string, string> = {}) =>
  FarewellEditor({ searchParams: Promise.resolve(params) });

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
vi.mock("./share-links", () => ({
  ShareLinks: ({ url }: { url: string }) => <p>share {url}</p>,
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
    render(await view());

    expect(screen.getByRole("heading", { name: farewellForm.signedOut.title })).toBeInTheDocument();
    expect(screen.getByText(farewellForm.signedOut.unavailable)).toBeInTheDocument();
    expect(screen.queryByText(/sign-in github=/)).not.toBeInTheDocument();
    expect(mocks.getSession).not.toHaveBeenCalled();
  });

  it("invites signed-out visitors to sign in", async () => {
    mocks.getSession.mockResolvedValue(null);
    render(await view());

    expect(screen.getByRole("heading", { name: farewellForm.signedOut.title })).toBeInTheDocument();
    expect(screen.getByText("sign-in github=false devLogin=true")).toBeInTheDocument();
    expect(mocks.getFarewellByUserId).not.toHaveBeenCalled();
  });

  it("shows an empty form without remove for a new farewell", async () => {
    mocks.getSession.mockResolvedValue({ user: { id: "user-1", name: "octocat" } });
    mocks.getFarewellByUserId.mockResolvedValue(null);
    render(await view());

    expect(mocks.getFarewellByUserId).toHaveBeenCalledWith("user-1");
    expect(screen.getByText(`form octocat empty ${new Date().getFullYear()}`)).toBeInTheDocument();
    expect(screen.queryByText("remove")).not.toBeInTheDocument();
  });

  describe("with a card", () => {
    beforeEach(() => {
      mocks.getSession.mockResolvedValue({ user: { id: "user-1", name: "octocat" } });
      mocks.getFarewellByUserId.mockResolvedValue({
        lineId: lines[0]!.id,
        year: 2023,
        period: "mid",
        placeId: places[0]!.id,
        editorId: editors[0]!.id,
        reasonId: reasons[0]!.id,
      });
    });

    it("redirects to the card page", async () => {
      await expect(view()).rejects.toMatchObject({
        digest: expect.stringContaining(";/u/octocat;"),
      });
    });

    it("opens the prefilled form in edit mode, with a way back to the card", async () => {
      render(await view({ edit: "" }));

      expect(
        screen.getByRole("heading", { level: 1, name: farewellForm.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(new RegExp(`^form octocat ${lines[0]!.id}`))).toBeInTheDocument();
      expect(screen.getByRole("link", { name: farewellForm.own.cancel })).toHaveAttribute(
        "href",
        "/u/octocat",
      );
      expect(screen.queryByText("remove")).not.toBeInTheDocument();
    });
  });

  it("falls back to the prefilled form when the card left the catalog", async () => {
    mocks.getSession.mockResolvedValue({ user: { id: "user-1", name: "octocat" } });
    mocks.getFarewellByUserId.mockResolvedValue({ lineId: "py-except-pass" });
    render(await view());

    expect(screen.getByText(/^form octocat py-except-pass/)).toBeInTheDocument();
    expect(screen.getByText("remove")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: farewellForm.own.cancel })).not.toBeInTheDocument();
  });

  it("shows a notice instead of a blank form when the card cannot be loaded", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.getSession.mockResolvedValue({ user: { id: "user-1", name: "octocat" } });
    mocks.getFarewellByUserId.mockRejectedValue(new Error("database is down"));
    render(await view());

    expect(screen.getByRole("alert")).toHaveTextContent(farewellForm.loadFailed);
    expect(screen.queryByText(/^form/)).not.toBeInTheDocument();
    expect(consoleError).toHaveBeenCalledWith(expect.any(String), "database is down");

    mocks.getFarewellByUserId.mockRejectedValue("offline");
    await view();
    expect(consoleError).toHaveBeenLastCalledWith(expect.any(String), "offline");
    consoleError.mockRestore();
  });

  it("rethrows Next.js internal errors while loading the card", async () => {
    const redirect = Object.assign(new Error("NEXT_REDIRECT"), {
      digest: "NEXT_REDIRECT;replace;/;307;",
    });
    mocks.getSession.mockResolvedValue({ user: { id: "user-1", name: "octocat" } });
    mocks.getFarewellByUserId.mockRejectedValue(redirect);

    await expect(view()).rejects.toBe(redirect);
  });
});
