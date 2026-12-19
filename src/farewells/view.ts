import {
  findEditor,
  findLine,
  findPeriod,
  findPlace,
  findReason,
} from "@/content/farewell-options";
import type { Farewell } from "@/content/site";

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
