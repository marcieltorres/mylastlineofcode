import { beforeEach, describe, expect, it, vi } from "vitest";

import { farewellForm } from "@/content/site";

import { removeFarewell, saveFarewell } from "./actions";

const mocks = vi.hoisted(() => ({
  getSession: vi.fn(),
  upsertFarewell: vi.fn(),
  deleteFarewell: vi.fn(),
  updateTag: vi.fn(),
  redirect: vi.fn((url: string) => {
    throw Object.assign(new Error("NEXT_REDIRECT"), { url });
  }),
}));

vi.mock("@/auth/server", () => ({ getSession: mocks.getSession }));
vi.mock("next/cache", () => ({ updateTag: mocks.updateTag }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("./queries", () => ({
  FAREWELLS_TAG: "farewells",
  upsertFarewell: mocks.upsertFarewell,
  deleteFarewell: mocks.deleteFarewell,
}));

const session = { user: { id: "session-user", name: "octocat" } };

const valid = {
  lineId: "css-important",
  year: "2022",
  period: "early",
  placeId: "office",
  editorId: "vim",
  reasonId: "lazy-regex",
};

function form(values: Record<string, string>) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) formData.set(key, value);
  return formData;
}

describe("saveFarewell", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getSession.mockResolvedValue(session);
    mocks.upsertFarewell.mockResolvedValue(undefined);
  });

  it("writes nothing without a session", async () => {
    mocks.getSession.mockResolvedValue(null);

    expect(await saveFarewell({}, form(valid))).toEqual({
      message: farewellForm.errors.signedOut,
    });
    expect(mocks.upsertFarewell).not.toHaveBeenCalled();
    expect(mocks.updateTag).not.toHaveBeenCalled();
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("returns the validation errors and writes nothing", async () => {
    expect(await saveFarewell({}, form({ ...valid, lineId: "nope", year: "1999" }))).toEqual({
      errors: { lineId: farewellForm.errors.lineId, year: farewellForm.errors.year },
    });
    expect(mocks.upsertFarewell).not.toHaveBeenCalled();
  });

  it("rejects a year after the current one", async () => {
    const nextYear = String(new Date().getFullYear() + 1);

    expect(await saveFarewell({}, form({ ...valid, year: nextYear }))).toEqual({
      errors: { year: farewellForm.errors.year },
    });
  });

  it("saves for the session user, ignoring a userId sent in the form", async () => {
    await expect(saveFarewell({}, form({ ...valid, userId: "victim" }))).rejects.toThrow(
      "NEXT_REDIRECT",
    );

    expect(mocks.upsertFarewell).toHaveBeenCalledExactlyOnceWith("session-user", {
      ...valid,
      year: 2022,
    });
  });

  it("refreshes the cache and redirects to the public card", async () => {
    await expect(saveFarewell({}, form(valid))).rejects.toMatchObject({ url: "/u/octocat" });

    expect(mocks.updateTag).toHaveBeenCalledWith("farewells");
    const [tagOrder = Infinity] = mocks.updateTag.mock.invocationCallOrder;
    const [redirectOrder = -Infinity] = mocks.redirect.mock.invocationCallOrder;
    expect(tagOrder).toBeLessThan(redirectOrder);
  });

  it("logs only the message and returns an error when saving fails", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.upsertFarewell.mockRejectedValueOnce(new Error("connection refused"));

    expect(await saveFarewell({}, form(valid))).toEqual({
      message: farewellForm.errors.saveFailed,
    });
    expect(consoleError).toHaveBeenCalledWith(expect.any(String), "connection refused");

    mocks.upsertFarewell.mockRejectedValueOnce("offline");
    await saveFarewell({}, form(valid));
    expect(consoleError).toHaveBeenLastCalledWith(expect.any(String), "offline");

    expect(mocks.updateTag).not.toHaveBeenCalled();
    expect(mocks.redirect).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });
});

describe("removeFarewell", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getSession.mockResolvedValue(session);
    mocks.deleteFarewell.mockResolvedValue(undefined);
  });

  it("deletes nothing without a session", async () => {
    mocks.getSession.mockResolvedValue(null);

    expect(await removeFarewell()).toEqual({ message: farewellForm.errors.signedOut });
    expect(mocks.deleteFarewell).not.toHaveBeenCalled();
  });

  it("deletes the session user's card, refreshes the cache and redirects", async () => {
    await expect(removeFarewell()).rejects.toMatchObject({ url: "/farewell" });

    expect(mocks.deleteFarewell).toHaveBeenCalledExactlyOnceWith("session-user");
    expect(mocks.updateTag).toHaveBeenCalledWith("farewells");
  });

  it("logs only the message and returns an error when deleting fails", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.deleteFarewell.mockRejectedValueOnce(new Error("connection refused"));

    expect(await removeFarewell()).toEqual({ message: farewellForm.errors.removeFailed });
    expect(consoleError).toHaveBeenCalledWith(expect.any(String), "connection refused");
    expect(mocks.updateTag).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });
});
