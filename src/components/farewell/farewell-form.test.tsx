import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { editors, FIRST_YEAR, lines, lineText, places, reasons } from "@/content/farewell-options";
import { farewellForm } from "@/content/site";

import { FarewellForm } from "./farewell-form";

const mocks = vi.hoisted(() => ({ saveFarewell: vi.fn() }));

vi.mock("@/farewells/actions", () => ({ saveFarewell: mocks.saveFarewell }));

function first<T>(items: readonly T[]): T {
  const [item] = items;
  if (item === undefined) throw new Error("empty catalog list");
  return item;
}

const line = first(lines);
const place = first(places);
const editor = first(editors);
const reason = first(reasons);

const initial = {
  lineId: "py-except-pass",
  year: 2023,
  period: "mid",
  placeId: "home-office",
  editorId: "vim",
  reasonId: "friday-deadline",
};

function preview() {
  return screen.getByRole("region", { name: farewellForm.preview.title });
}

function choose(legend: string, label: string) {
  const group = screen.getByRole("group", { name: legend });
  fireEvent.click(within(group).getByRole("radio", { name: label }));
}

describe("FarewellForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows the notices and a placeholder preview before any choice", () => {
    render(<FarewellForm login="octocat" initial={null} currentYear={2026} />);

    expect(screen.getByText(farewellForm.comingSoon)).toBeInTheDocument();
    expect(screen.getByText(farewellForm.disclaimer)).toBeInTheDocument();
    const card = preview();
    expect(within(card).getByText("@octocat")).toBeInTheDocument();
    expect(within(card).getByText(farewellForm.preview.placeholders.line)).toBeInTheDocument();
  });

  it("places the preview between the fields and the submit button", () => {
    const { container } = render(
      <FarewellForm login="octocat" initial={null} currentYear={2026} />,
    );

    const form = container.querySelector("form");
    const submit = screen.getByRole("button", { name: farewellForm.submit });
    expect(form).not.toBeNull();
    expect(form).not.toContainElement(submit);
    expect(submit).toHaveAttribute("form", form?.id);
    expect(preview().compareDocumentPosition(submit)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it("shows the line in the preview before the other choices", () => {
    render(<FarewellForm login="octocat" initial={null} currentYear={2026} />);

    fireEvent.click(screen.getByRole("radio", { name: (name) => name.endsWith(lineText(line)) }));

    const card = preview();
    expect(within(card).getByText(line.language)).toBeInTheDocument();
    expect(
      within(card).queryByText(farewellForm.preview.placeholders.line),
    ).not.toBeInTheDocument();
    expect(within(card).getByText(farewellForm.preview.placeholders.reason)).toBeInTheDocument();
  });

  it("updates the live preview as the user picks", () => {
    render(<FarewellForm login="octocat" initial={null} currentYear={2026} />);

    fireEvent.click(screen.getByRole("radio", { name: (name) => name.endsWith(lineText(line)) }));
    fireEvent.change(screen.getByLabelText(farewellForm.year.label), {
      target: { value: String(FIRST_YEAR) },
    });
    choose(farewellForm.period.legend, "Late");
    choose(farewellForm.place.legend, place.label);
    choose(farewellForm.editor.legend, editor.label);
    choose(farewellForm.reason.legend, reason.label);

    const card = preview();
    expect(within(card).getByText("@octocat")).toBeInTheDocument();
    expect(within(card).getByText(line.language)).toBeInTheDocument();
    expect(within(card).getByText(`Late ${FIRST_YEAR} · ${place.label}`)).toBeInTheDocument();
    expect(within(card).getByText(editor.label)).toBeInTheDocument();
    expect(within(card).getByText(reason.label)).toBeInTheDocument();
  });

  it("prefills the form and the preview from an existing card", () => {
    render(<FarewellForm login="octocat" initial={initial} currentYear={2026} />);

    expect(screen.getByLabelText(farewellForm.year.label)).toHaveValue("2023");
    expect(screen.getByRole("radio", { name: "Vim" })).toBeChecked();
    expect(within(preview()).getByText("Mid 2023 · Home office")).toBeInTheDocument();
  });

  it("offers every year from the first one to the server's current year", () => {
    render(<FarewellForm login="octocat" initial={null} currentYear={2026} />);

    const years = within(screen.getByLabelText(farewellForm.year.label)).getAllByRole("option");
    expect(years[0]).toHaveTextContent(farewellForm.year.placeholder);
    expect(years[1]).toHaveTextContent("2026");
    expect(years.at(-1)).toHaveTextContent(String(FIRST_YEAR));
  });

  it("filters the lines by language", () => {
    render(<FarewellForm login="octocat" initial={null} currentYear={2026} />);
    const filters = screen.getByRole("group", { name: farewellForm.line.filterLabel });
    const python = lines.filter((line) => line.language === "Python");

    fireEvent.click(within(filters).getByRole("button", { name: "Python" }));

    expect(within(filters).getByRole("button", { name: "Python" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getAllByRole("radio", { name: /^Python/ })).toHaveLength(python.length);
    expect(screen.queryByRole("radio", { name: /^JavaScript/ })).not.toBeInTheDocument();

    fireEvent.click(within(filters).getByRole("button", { name: farewellForm.line.allLanguages }));
    expect(screen.getAllByRole("radio", { name: /^JavaScript/ }).length).toBeGreaterThan(0);
  });

  it("sends only the catalog fields and shows field and general errors", async () => {
    mocks.saveFarewell.mockResolvedValue({
      errors: { lineId: farewellForm.errors.lineId },
      message: farewellForm.errors.saveFailed,
    });
    render(<FarewellForm login="octocat" initial={initial} currentYear={2026} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: farewellForm.submit }));
    });

    const formData = mocks.saveFarewell.mock.lastCall?.[1] as FormData;
    expect([...formData.keys()].sort()).toEqual(
      ["editorId", "lineId", "period", "placeId", "reasonId", "year"].sort(),
    );
    expect(formData.get("year")).toBe("2023");
    expect(await screen.findByRole("alert")).toHaveTextContent(farewellForm.errors.saveFailed);
    expect(
      screen.getByRole("group", { name: farewellForm.line.legend }),
    ).toHaveAccessibleDescription(farewellForm.errors.lineId);
    expect(screen.getByRole("radio", { name: "Vim" })).toBeChecked();
  });

  it("describes the year select and choice groups with their errors", async () => {
    mocks.saveFarewell.mockResolvedValue({
      errors: { year: farewellForm.errors.year, placeId: farewellForm.errors.placeId },
    });
    render(<FarewellForm login="octocat" initial={null} currentYear={2026} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: farewellForm.submit }));
    });

    expect(screen.getByLabelText(farewellForm.year.label)).toHaveAccessibleDescription(
      farewellForm.errors.year,
    );
    expect(screen.getByLabelText(farewellForm.year.label)).toHaveAttribute("aria-invalid", "true");
    expect(
      screen.getByRole("group", { name: farewellForm.place.legend }),
    ).toHaveAccessibleDescription(farewellForm.errors.placeId);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("disables the submit button while publishing", async () => {
    mocks.saveFarewell.mockReturnValue(new Promise(() => {}));
    render(<FarewellForm login="octocat" initial={initial} currentYear={2026} />);

    fireEvent.click(screen.getByRole("button", { name: farewellForm.submit }));

    expect(await screen.findByRole("button", { name: farewellForm.submitting })).toBeDisabled();
  });
});
