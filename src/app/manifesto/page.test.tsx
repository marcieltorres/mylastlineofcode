import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { manifesto } from "@/content/site";

import ManifestoPage, { metadata } from "./page";

describe("ManifestoPage", () => {
  it("renders the title and the satire disclaimer", () => {
    render(<ManifestoPage />);

    expect(screen.getByRole("heading", { level: 1, name: manifesto.title })).toBeInTheDocument();
    expect(screen.getByText(`// ${manifesto.disclaimer}`)).toBeInTheDocument();
  });

  it("renders the five stages in order", () => {
    render(<ManifestoPage />);

    const stages = within(screen.getByRole("region", { name: manifesto.stagesTitle })).getAllByRole(
      "listitem",
    );
    expect(stages.map((stage) => stage.textContent)).toEqual(
      manifesto.stages.map((stage, index) => `${index + 1}. ${stage.name}"${stage.quote}"`),
    );
  });

  it("explains ape coding", () => {
    render(<ManifestoPage />);

    expect(
      screen.getByRole("heading", { level: 2, name: manifesto.apeCoding.title }),
    ).toBeInTheDocument();
  });

  it("has its own canonical URL and link preview", () => {
    expect(metadata).toMatchObject({
      title: manifesto.title,
      description: manifesto.stagesTitle,
      alternates: { canonical: "/manifesto" },
      openGraph: { title: manifesto.title, description: manifesto.stagesTitle, url: "/manifesto" },
      twitter: { title: manifesto.title, description: manifesto.stagesTitle },
    });
  });
});
