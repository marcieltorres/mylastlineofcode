import { describe, expect, it } from "vitest";

import { authClient } from "./client";

describe("authClient", () => {
  it("exposes the auth actions used by the UI", () => {
    expect(authClient.signIn.social).toBeTypeOf("function");
    expect(authClient.signOut).toBeTypeOf("function");
    expect(authClient.$fetch).toBeTypeOf("function");
  });
});
