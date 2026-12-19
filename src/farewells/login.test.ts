import { describe, expect, it } from "vitest";

import { isGitHubLogin } from "./login";

describe("isGitHubLogin", () => {
  it.each(["octocat", "Octo-Cat", "a", "dev_user", "a1-b2-c3", "x".repeat(39)])(
    "accepts %j",
    (login) => {
      expect(isGitHubLogin(login)).toBe(true);
    },
  );

  it.each([
    "",
    "-octocat",
    "octocat-",
    "octo--cat",
    "_octocat",
    "x".repeat(40),
    "octo cat",
    "octo/cat",
    "../admin",
    "@octocat",
    "octocat%00",
  ])("rejects %j", (login) => {
    expect(isGitHubLogin(login)).toBe(false);
  });
});
