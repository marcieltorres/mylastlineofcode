import { describe, expect, it } from "vitest";

import { findLine } from "@/content/farewell-options";

import { toFarewellView, type FarewellChoices } from "./view";

const choices: FarewellChoices = {
  lineId: "py-except-pass",
  year: 2023,
  period: "mid",
  placeId: "coworking",
  editorId: "pycharm",
  reasonId: "friday-deadline",
};

describe("toFarewellView", () => {
  it("builds the card with labels, the handle and the period", () => {
    expect(toFarewellView(choices, "friday_deployer")).toEqual({
      handle: "@friday_deployer",
      language: "Python",
      when: "Mid 2023",
      where: "Coworking space",
      editor: "PyCharm",
      line: findLine("py-except-pass")!.segments,
      reason: "Friday deadline",
    });
  });

  it("has no note", () => {
    expect(toFarewellView(choices, "octocat")).not.toHaveProperty("note");
  });

  it.each(["lineId", "period", "placeId", "editorId", "reasonId"] as const)(
    "returns null when %s is no longer in the catalog",
    (field) => {
      expect(toFarewellView({ ...choices, [field]: "retired-id" }, "octocat")).toBeNull();
    },
  );
});
