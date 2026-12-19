import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { farewellForm } from "@/content/site";

import { RemoveFarewellForm } from "./remove-farewell-form";

const mocks = vi.hoisted(() => ({ removeFarewell: vi.fn() }));

vi.mock("@/farewells/actions", () => ({ removeFarewell: mocks.removeFarewell }));

const copy = farewellForm.removeConfirm;

async function askToRemove() {
  fireEvent.click(screen.getByRole("button", { name: farewellForm.remove }));
  return screen.findByRole("alertdialog", { name: copy.title });
}

describe("RemoveFarewellForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("asks for confirmation in a dialog before removing", async () => {
    render(<RemoveFarewellForm />);

    expect(await askToRemove()).toHaveTextContent(copy.description);
    expect(mocks.removeFarewell).not.toHaveBeenCalled();
  });

  it("keeps the card when the user backs out", async () => {
    render(<RemoveFarewellForm />);

    await askToRemove();
    fireEvent.click(screen.getByRole("button", { name: copy.cancel }));

    expect(mocks.removeFarewell).not.toHaveBeenCalled();
  });

  it("removes the card once confirmed and shows the error when it fails", async () => {
    mocks.removeFarewell.mockResolvedValue({ message: farewellForm.errors.removeFailed });
    render(<RemoveFarewellForm />);

    await askToRemove();
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: copy.confirm }));
    });

    expect(mocks.removeFarewell).toHaveBeenCalled();
    expect(await screen.findByRole("alert")).toHaveTextContent(farewellForm.errors.removeFailed);
  });

  it("disables both buttons while removing", async () => {
    mocks.removeFarewell.mockReturnValue(new Promise(() => {}));
    render(<RemoveFarewellForm />);

    await askToRemove();
    fireEvent.click(screen.getByRole("button", { name: copy.confirm }));

    expect(await screen.findByRole("button", { name: farewellForm.removing })).toBeDisabled();
    expect(screen.getByRole("button", { name: copy.cancel })).toBeDisabled();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
