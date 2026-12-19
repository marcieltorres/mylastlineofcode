import {
  findEditor,
  findLine,
  findPeriod,
  findPlace,
  findReason,
} from "@/content/farewell-options";
import { farewellForm, type Farewell } from "@/content/site";

import type { FarewellInput } from "./validation";

/** Choices as stored in the database, where `period` is plain text. */
export type FarewellChoices = Omit<FarewellInput, "period"> & { period: string };

/** Builds the card shown by `FarewellCard`, or `null` when an id is no longer in the catalog. */
export function toFarewellView(choices: FarewellChoices, login: string): Farewell | null {
  const line = findLine(choices.lineId);
  const period = findPeriod(choices.period);
  const place = findPlace(choices.placeId);
  const editor = findEditor(choices.editorId);
  const reason = findReason(choices.reasonId);
  if (!line || !period || !place || !editor || !reason) return null;

  return {
    handle: `@${login}`,
    language: line.language,
    when: `${period.label} ${choices.year}`,
    where: place.label,
    editor: editor.label,
    line: line.segments,
    reason: reason.label,
  };
}

export type DraftChoices = Record<keyof FarewellChoices, string>;

/** Live preview while the form is filled in: picked options show, missing ones get placeholders. */
export function toDraftView(choices: DraftChoices, login: string): Farewell {
  const placeholder = farewellForm.preview.placeholders;
  const line = findLine(choices.lineId);
  const period = findPeriod(choices.period);

  return {
    handle: `@${login}`,
    language: line?.language ?? placeholder.language,
    when: [period?.label, choices.year].filter(Boolean).join(" ") || placeholder.when,
    where: findPlace(choices.placeId)?.label ?? placeholder.where,
    editor: findEditor(choices.editorId)?.label ?? placeholder.editor,
    line: line?.segments ?? [{ kind: "comment", text: placeholder.line }],
    reason: findReason(choices.reasonId)?.label ?? placeholder.reason,
  };
}
