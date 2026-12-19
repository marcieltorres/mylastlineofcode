import { describe, expect, it } from "vitest";

import {
  editors,
  findEditor,
  findLine,
  findPeriod,
  findPlace,
  findReason,
  FIRST_YEAR,
  isLanguage,
  languages,
  lineIdsByLanguage,
  lines,
  lineText,
  MAX_LINE_LENGTH,
  periods,
  places,
  reasons,
} from "./farewell-options";

const lists = { lines, periods, places, editors, reasons };

describe("farewell options", () => {
  it.each(Object.entries(lists))("%s is not empty and has unique ids", (_, items) => {
    const ids = items.map((item) => item.id);

    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("offers 30 to 40 lines", () => {
    expect(lines.length).toBeGreaterThanOrEqual(30);
    expect(lines.length).toBeLessThanOrEqual(40);
  });

  it.each(lines.map((line) => [line.id, line] as const))(
    "line %s has a language, non-empty segments and fits on one short line",
    (_, line) => {
      expect(line.language).not.toBe("");
      expect(line.segments.length).toBeGreaterThan(0);
      expect(line.segments.every((segment) => segment.text.length > 0)).toBe(true);
      expect(lineText(line)).not.toContain("\n");
      expect(lineText(line).length).toBeLessThanOrEqual(MAX_LINE_LENGTH);
    },
  );

  it.each(Object.entries({ periods, places, editors, reasons }))(
    "%s have non-empty labels",
    (_, items) => {
      expect(items.every((item) => item.label.length > 0)).toBe(true);
    },
  );

  it("uses early, mid and late periods", () => {
    expect(periods.map((period) => period.id)).toEqual(["early", "mid", "late"]);
  });

  it("starts the year range in 2020", () => {
    expect(FIRST_YEAR).toBe(2020);
  });

  it("finds options by id and returns undefined for unknown ids", () => {
    for (const line of lines) expect(findLine(line.id)).toBe(line);
    for (const place of places) expect(findPlace(place.id)).toBe(place);
    for (const editor of editors) expect(findEditor(editor.id)).toBe(editor);
    for (const reason of reasons) expect(findReason(reason.id)).toBe(reason);
    expect(findPeriod("mid")).toEqual({ id: "mid", label: "Mid" });

    expect(findLine("missing")).toBeUndefined();
    expect(findPeriod("someday")).toBeUndefined();
    expect(findPlace("__proto__")).toBeUndefined();
  });

  it("joins the segments into the plain line text", () => {
    expect(lineText(findLine("js-console-log-here")!)).toBe('console.log("here");');
  });

  it("lists each language once, in catalog order", () => {
    expect(new Set(languages).size).toBe(languages.length);
    expect(languages.slice(0, 3)).toEqual(["JavaScript", "TypeScript", "Python"]);
    expect(languages).toEqual(
      lines.map((line) => line.language).filter((l, i, all) => all.indexOf(l) === i),
    );
  });

  it("recognizes only catalog languages", () => {
    for (const language of languages) expect(isLanguage(language)).toBe(true);
    expect(isLanguage("javascript")).toBe(false);
    expect(isLanguage("COBOL")).toBe(false);
    expect(isLanguage("")).toBe(false);
  });

  it("maps every line to exactly one language", () => {
    const ids = languages.flatMap(lineIdsByLanguage);

    expect(ids.toSorted()).toEqual(lines.map((line) => line.id).toSorted());
    expect(lineIdsByLanguage("TypeScript")).toEqual(["ts-as-any", "ts-ts-ignore"]);
    expect(lineIdsByLanguage("COBOL")).toEqual([]);
  });
});
