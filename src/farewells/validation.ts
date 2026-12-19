import {
  findEditor,
  findLine,
  findPeriod,
  findPlace,
  findReason,
  FIRST_YEAR,
  type PeriodId,
} from "@/content/farewell-options";
import { farewellForm } from "@/content/site";

export type FarewellInput = {
  lineId: string;
  year: number;
  period: PeriodId;
  placeId: string;
  editorId: string;
  reasonId: string;
};

export type FarewellField = keyof FarewellInput;

export type FarewellErrors = Partial<Record<FarewellField, string>>;

export type FarewellParseResult =
  { ok: true; data: FarewellInput } | { ok: false; errors: FarewellErrors };

function readString(formData: FormData, field: FarewellField) {
  const value = formData.get(field);
  return typeof value === "string" ? value : "";
}

function parseYear(value: string, currentYear: number) {
  if (!/^\d{4}$/.test(value)) return undefined;
  const year = Number(value);
  return year >= FIRST_YEAR && year <= currentYear ? year : undefined;
}

/** Validates the farewell form against the catalog allowlist. Unknown fields are ignored. */
export function parseFarewellInput(formData: FormData, currentYear: number): FarewellParseResult {
  const errors: FarewellErrors = {};

  function pick<T>(field: FarewellField, find: (id: string) => T | undefined) {
    const found = find(readString(formData, field));
    if (found === undefined) errors[field] = farewellForm.errors[field];
    return found;
  }

  const line = pick("lineId", findLine);
  const year = pick("year", (value) => parseYear(value, currentYear));
  const period = pick("period", findPeriod);
  const place = pick("placeId", findPlace);
  const editor = pick("editorId", findEditor);
  const reason = pick("reasonId", findReason);

  if (!line || year === undefined || !period || !place || !editor || !reason) {
    return { ok: false, errors };
  }
  return {
    ok: true,
    data: {
      lineId: line.id,
      year,
      period: period.id,
      placeId: place.id,
      editorId: editor.id,
      reasonId: reason.id,
    },
  };
}
