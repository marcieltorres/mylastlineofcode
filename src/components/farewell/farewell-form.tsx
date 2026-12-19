"use client";

import { useActionState, useState } from "react";

import { CodeLine } from "@/components/site/code-line";
import { FarewellCard } from "@/components/site/farewell-card";
import { scrollRowClass } from "@/components/site/scroll-row";
import { Button } from "@/components/ui/button";
import {
  editors,
  FIRST_YEAR,
  languages,
  lines,
  periods,
  places,
  reasons,
  type CatalogOption,
} from "@/content/farewell-options";
import { farewellForm } from "@/content/site";
import { saveFarewell, type FarewellActionState } from "@/farewells/actions";
import type { FarewellField } from "@/farewells/validation";
import { toDraftView, type FarewellChoices } from "@/farewells/view";
import { cn } from "@/lib/utils";

type Choices = Record<FarewellField, string>;

const initialState: FarewellActionState = {};

const formId = "farewell-form";

const focusRing =
  "has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50";

const chipClass = cn(
  "inline-flex cursor-pointer items-center rounded-lg border px-3 py-2.5 text-sm sm:py-1.5 transition-colors hover:bg-muted has-checked:border-primary has-checked:bg-primary/10 has-checked:font-medium has-checked:text-foreground has-checked:ring-1 has-checked:ring-primary",
  focusRing,
);

const lineChoiceClass = cn(
  "flex h-full cursor-pointer flex-col gap-2 rounded-lg border p-2 transition-colors hover:bg-muted has-checked:border-primary has-checked:ring-2 has-checked:ring-primary",
  focusRing,
);

function toChoices(initial: FarewellChoices | null): Choices {
  return {
    lineId: initial?.lineId ?? "",
    year: initial ? String(initial.year) : "",
    period: initial?.period ?? "",
    placeId: initial?.placeId ?? "",
    editorId: initial?.editorId ?? "",
    reasonId: initial?.reasonId ?? "",
  };
}

function yearsUntil(currentYear: number) {
  return Array.from({ length: currentYear - FIRST_YEAR + 1 }, (_, index) => currentYear - index);
}

function errorId(field: FarewellField) {
  return `${field}-error`;
}

function FieldError({ field, message }: { field: FarewellField; message?: string }) {
  if (!message) return null;
  return (
    <p id={errorId(field)} className="text-sm text-destructive">
      {message}
    </p>
  );
}

type ChoiceGroupProps = {
  field: FarewellField;
  legend: string;
  options: CatalogOption[];
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

function ChoiceGroup({ field, legend, options, value, error, onChange }: ChoiceGroupProps) {
  return (
    <fieldset aria-describedby={error ? errorId(field) : undefined} className="flex flex-col gap-3">
      <legend className="mb-3 font-heading font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.id} className={chipClass}>
            <input
              type="radio"
              name={field}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
      <FieldError field={field} message={error} />
    </fieldset>
  );
}

type FarewellFormProps = {
  login: string;
  initial: FarewellChoices | null;
  currentYear: number;
};

export function FarewellForm({ login, initial, currentYear }: FarewellFormProps) {
  const [state, formAction, pending] = useActionState(saveFarewell, initialState);
  const [choices, setChoices] = useState(() => toChoices(initial));
  const [language, setLanguage] = useState<string | null>(null);
  const years = yearsUntil(currentYear);
  const errors = state.errors ?? {};
  const preview = toDraftView(choices, login);

  function choose(field: FarewellField) {
    return (value: string) => setChoices((current) => ({ ...current, [field]: value }));
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-x-10">
      <form id={formId} action={formAction} className="flex flex-col gap-8">
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <p>{farewellForm.comingSoon}</p>
          <p>{farewellForm.disclaimer}</p>
        </div>

        <fieldset
          aria-describedby={errors.lineId ? errorId("lineId") : undefined}
          className="flex flex-col gap-3"
        >
          <legend className="mb-3 font-heading font-bold">{farewellForm.line.legend}</legend>
          <div role="group" aria-label={farewellForm.line.filterLabel} className={scrollRowClass}>
            {[null, ...languages].map((option) => (
              <Button
                key={option ?? "all"}
                type="button"
                size="sm"
                variant={language === option ? "secondary" : "ghost"}
                aria-pressed={language === option}
                onClick={() => setLanguage(option)}
              >
                {option ?? farewellForm.line.allLanguages}
              </Button>
            ))}
          </div>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {lines.map((line) => (
              <li key={line.id} hidden={language !== null && line.language !== language}>
                <label className={lineChoiceClass}>
                  <input
                    type="radio"
                    name="lineId"
                    value={line.id}
                    checked={choices.lineId === line.id}
                    onChange={() => choose("lineId")(line.id)}
                    className="sr-only"
                  />
                  <span className="font-mono text-xs text-muted-foreground">{line.language}</span>
                  <CodeLine as="span" segments={line.segments} />
                </label>
              </li>
            ))}
          </ul>
          <FieldError field="lineId" message={errors.lineId} />
        </fieldset>

        <div className="flex flex-col gap-3">
          <label htmlFor="year" className="font-heading font-bold">
            {farewellForm.year.label}
          </label>
          <select
            id="year"
            name="year"
            value={choices.year}
            onChange={(event) => choose("year")(event.target.value)}
            aria-invalid={errors.year ? true : undefined}
            aria-describedby={errors.year ? errorId("year") : undefined}
            className="h-10 w-fit rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive sm:h-9 sm:text-sm"
          >
            <option value="">{farewellForm.year.placeholder}</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          <FieldError field="year" message={errors.year} />
        </div>

        <ChoiceGroup
          field="period"
          legend={farewellForm.period.legend}
          options={periods}
          value={choices.period}
          error={errors.period}
          onChange={choose("period")}
        />
        <ChoiceGroup
          field="placeId"
          legend={farewellForm.place.legend}
          options={places}
          value={choices.placeId}
          error={errors.placeId}
          onChange={choose("placeId")}
        />
        <ChoiceGroup
          field="editorId"
          legend={farewellForm.editor.legend}
          options={editors}
          value={choices.editorId}
          error={errors.editorId}
          onChange={choose("editorId")}
        />
        <ChoiceGroup
          field="reasonId"
          legend={farewellForm.reason.legend}
          options={reasons}
          value={choices.reasonId}
          error={errors.reasonId}
          onChange={choose("reasonId")}
        />
      </form>

      {/* On small screens the preview sits between the fields and the submit button, as a last check. */}
      <section
        aria-labelledby="farewell-preview"
        className="flex flex-col gap-3 lg:sticky lg:top-20 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start"
      >
        <h2 id="farewell-preview" className="font-heading font-bold">
          {farewellForm.preview.title}
        </h2>
        <FarewellCard farewell={preview} />
      </section>

      <div className="flex flex-col gap-3 lg:col-start-1">
        {state.message && (
          <p role="alert" className="text-sm text-destructive">
            {state.message}
          </p>
        )}
        <Button
          type="submit"
          form={formId}
          size="lg"
          disabled={pending}
          className="w-full sm:w-fit"
        >
          {pending ? farewellForm.submitting : farewellForm.submit}
        </Button>
      </div>
    </div>
  );
}
