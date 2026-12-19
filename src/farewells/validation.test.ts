import { describe, expect, it } from "vitest";

import { farewellForm } from "@/content/site";

import { parseFarewellInput } from "./validation";

const valid = {
  lineId: "js-console-log-here",
  year: "2023",
  period: "mid",
  placeId: "home-office",
  editorId: "vscode",
  reasonId: "friday-deadline",
};

function form(values: Record<string, string>) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) formData.set(key, value);
  return formData;
}

describe("parseFarewellInput", () => {
  it("accepts catalog ids and a year in range", () => {
    expect(parseFarewellInput(form(valid), 2026)).toEqual({
      ok: true,
      data: { ...valid, year: 2023 },
    });
  });

  it("ignores extra fields such as a forged userId", () => {
    const result = parseFarewellInput(form({ ...valid, userId: "someone-else", note: "hi" }), 2026);

    expect(result).toEqual({ ok: true, data: { ...valid, year: 2023 } });
  });

  it("accepts the first year and the current year", () => {
    expect(parseFarewellInput(form({ ...valid, year: "2020" }), 2026).ok).toBe(true);
    expect(parseFarewellInput(form({ ...valid, year: "2026" }), 2026).ok).toBe(true);
  });

  it.each(["lineId", "period", "placeId", "editorId", "reasonId"] as const)(
    "rejects an unknown or missing %s",
    (field) => {
      const unknown = parseFarewellInput(form({ ...valid, [field]: "not-in-catalog" }), 2026);
      const rest = Object.entries(valid).filter(([key]) => key !== field);
      const missing = parseFarewellInput(form(Object.fromEntries(rest)), 2026);

      for (const result of [unknown, missing]) {
        expect(result).toEqual({ ok: false, errors: { [field]: farewellForm.errors[field] } });
      }
    },
  );

  it("rejects inherited object keys as ids", () => {
    expect(parseFarewellInput(form({ ...valid, lineId: "__proto__" }), 2026).ok).toBe(false);
  });

  it.each(["2019", "2027", "2023.5", "2e3", " 2023", "", "abcd", "02023"])(
    "rejects the year %j",
    (year) => {
      expect(parseFarewellInput(form({ ...valid, year }), 2026)).toEqual({
        ok: false,
        errors: { year: farewellForm.errors.year },
      });
    },
  );

  it("rejects non-string values such as files", () => {
    const formData = form(valid);
    formData.set("lineId", new Blob(["js-console-log-here"]));

    expect(parseFarewellInput(formData, 2026)).toEqual({
      ok: false,
      errors: { lineId: farewellForm.errors.lineId },
    });
  });

  it("reports every invalid field at once", () => {
    const result = parseFarewellInput(new FormData(), 2026);

    expect(result).toEqual({
      ok: false,
      errors: {
        lineId: farewellForm.errors.lineId,
        year: farewellForm.errors.year,
        period: farewellForm.errors.period,
        placeId: farewellForm.errors.placeId,
        editorId: farewellForm.errors.editorId,
        reasonId: farewellForm.errors.reasonId,
      },
    });
  });
});
