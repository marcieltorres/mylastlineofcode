import { afterEach, describe, expect, it, vi } from "vitest";

const handler = vi.fn(async (request: Request) => new Response(`${request.method} handled`));

vi.mock("@/auth/server", () => ({ getAuth: vi.fn(() => ({ handler })) }));

describe("/api/auth/[...all]", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("does not create the auth instance at import time", async () => {
    const { getAuth } = await import("@/auth/server");
    await import("./route");

    expect(getAuth).not.toHaveBeenCalled();
  });

  it.each(["GET", "POST"] as const)("delegates %s to the auth handler", async (method) => {
    const route = await import("./route");
    const request = new Request("http://localhost:3000/api/auth/ok", { method });

    const response = await route[method](request);

    expect(await response.text()).toBe(`${method} handled`);
    expect(handler).toHaveBeenCalledWith(request);
  });
});
