import { describe, expect, it } from "vitest";

import { findLine } from "@/content/farewell-options";
import { farewellForm } from "@/content/site";

import { toDraftView, toFarewellView, type FarewellChoices } from "./view";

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

describe("toDraftView", () => {
  const empty = { lineId: "", year: "", period: "", placeId: "", editorId: "", reasonId: "" };
  const placeholder = farewellForm.preview.placeholders;

  it("uses placeholders for everything not picked yet", () => {
    expect(toDraftView(empty, "octocat")).toEqual({
      handle: "@octocat",
      language: placeholder.language,
      when: placeholder.when,
      where: placeholder.where,
      editor: placeholder.editor,
      line: [{ kind: "comment", text: placeholder.line }],
      reason: placeholder.reason,
    });
  });

  it("shows each pick as soon as it is made", () => {
    expect(toDraftView({ ...empty, lineId: "py-except-pass" }, "octocat")).toMatchObject({
      language: "Python",
      line: findLine("py-except-pass")!.segments,
      when: placeholder.when,
    });
    expect(toDraftView({ ...empty, year: "2023" }, "octocat").when).toBe("2023");
    expect(toDraftView({ ...empty, period: "mid" }, "octocat").when).toBe("Mid");
  });

  it("matches the final card once everything is picked", () => {
    expect(toDraftView({ ...choices, year: "2023" }, "octocat")).toEqual(
      toFarewellView(choices, "octocat"),
    );
  });
});
