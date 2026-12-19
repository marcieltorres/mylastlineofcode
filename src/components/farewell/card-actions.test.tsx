import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { farewellForm, farewellPage } from "@/content/site";

import { CardActions } from "./card-actions";

const mocks = vi.hoisted(() => ({ readSession: vi.fn() }));

vi.mock("@/auth/session", () => ({ readSession: mocks.readSession }));
vi.mock("./remove-farewell-form", () => ({ RemoveFarewellForm: () => <p>remove</p> }));

function expectWriteYours() {
  expect(screen.getByRole("link", { name: farewellPage.writeYours })).toHaveAttribute(
    "href",
    "/farewell",
  );
  expect(screen.queryByRole("link", { name: farewellForm.own.edit })).not.toBeInTheDocument();
}

describe("CardActions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("BETTER_AUTH_SECRET", "s");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("offers edit and remove to the owner", async () => {
    mocks.readSession.mockResolvedValue({ user: { id: "user-1", name: "octocat" } });
    render(await CardActions({ ownerId: "user-1" }));

    expect(screen.getByRole("link", { name: farewellForm.own.edit })).toHaveAttribute(
      "href",
      "/farewell?edit",
    );
    expect(screen.getByText("remove")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: farewellPage.writeYours })).not.toBeInTheDocument();
  });

  it("invites other users to write theirs, even with the same login", async () => {
    mocks.readSession.mockResolvedValue({ user: { id: "user-2", name: "octocat" } });
    render(await CardActions({ ownerId: "user-1" }));

    expectWriteYours();
  });

  it("invites signed-out visitors to write theirs", async () => {
    mocks.readSession.mockResolvedValue(null);
    render(await CardActions({ ownerId: "user-1" }));

    expectWriteYours();
  });

  it("does not read the session when auth is not configured", async () => {
    vi.stubEnv("BETTER_AUTH_SECRET", "");
    render(await CardActions({ ownerId: "user-1" }));

    expectWriteYours();
    expect(mocks.readSession).not.toHaveBeenCalled();
  });
});
