import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { farewellForm } from "@/content/site";

import { RemoveFarewellForm } from "./remove-farewell-form";

const mocks = vi.hoisted(() => ({ removeFarewell: vi.fn() }));

vi.mock("@/farewells/actions", () => ({ removeFarewell: mocks.removeFarewell }));

describe("RemoveFarewellForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("removes the card and shows the error when it fails", async () => {
    mocks.removeFarewell.mockResolvedValue({ message: farewellForm.errors.removeFailed });
    render(<RemoveFarewellForm />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: farewellForm.remove }));
    });

    expect(mocks.removeFarewell).toHaveBeenCalled();
    expect(await screen.findByRole("alert")).toHaveTextContent(farewellForm.errors.removeFailed);
  });

  it("disables the button while removing", async () => {
    mocks.removeFarewell.mockReturnValue(new Promise(() => {}));
    render(<RemoveFarewellForm />);

    fireEvent.click(screen.getByRole("button", { name: farewellForm.remove }));

    expect(await screen.findByRole("button", { name: farewellForm.removing })).toBeDisabled();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
