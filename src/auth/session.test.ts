import { beforeEach, describe, expect, it, vi } from "vitest";

import { readSession } from "./session";

const mocks = vi.hoisted(() => ({ getSession: vi.fn(), getAuth: vi.fn() }));

vi.mock("./server", () => ({ getAuth: mocks.getAuth, getSession: mocks.getSession }));

describe("readSession", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns the session", async () => {
    const session = { user: { id: "user-1" } };
    mocks.getSession.mockResolvedValue(session);

    expect(await readSession()).toBe(session);
  });

  it("lets configuration errors through", async () => {
    mocks.getAuth.mockImplementationOnce(() => {
      throw new Error("BETTER_AUTH_URL is required in production");
    });

    await expect(readSession()).rejects.toThrow("BETTER_AUTH_URL is required in production");
    expect(mocks.getSession).not.toHaveBeenCalled();
  });

  it("returns null and logs only the message when the session cannot be read", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.getSession.mockRejectedValue(new Error("database is down"));

    expect(await readSession()).toBeNull();
    expect(consoleError).toHaveBeenCalledWith(expect.any(String), "database is down");

    mocks.getSession.mockRejectedValue("offline");
    expect(await readSession()).toBeNull();
    expect(consoleError).toHaveBeenLastCalledWith(expect.any(String), "offline");
    consoleError.mockRestore();
  });

  it("rethrows Next.js internal errors", async () => {
    const redirect = Object.assign(new Error("NEXT_REDIRECT"), {
      digest: "NEXT_REDIRECT;replace;/;307;",
    });
    mocks.getSession.mockRejectedValue(redirect);

    await expect(readSession()).rejects.toBe(redirect);
  });
});
