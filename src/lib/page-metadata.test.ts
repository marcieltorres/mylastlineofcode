import { describe, expect, it } from "vitest";

import { site } from "@/content/site";

import { pageMetadata } from "./page-metadata";

describe("pageMetadata", () => {
  it("gives the page its own canonical URL, Open Graph and Twitter tags", () => {
    expect(pageMetadata({ title: "Title", description: "Description", path: "/page" })).toEqual({
      title: "Title",
      description: "Description",
      alternates: { canonical: "/page" },
      openGraph: {
        type: "website",
        siteName: site.name,
        title: "Title",
        description: "Description",
        url: "/page",
      },
      twitter: { card: "summary_large_image", title: "Title", description: "Description" },
    });
  });

  it("merges extra Open Graph fields", () => {
    const metadata = pageMetadata({
      title: "Title",
      description: "Description",
      path: "/u/octocat",
      openGraph: { type: "profile", username: "octocat" },
    });

    expect(metadata.openGraph).toEqual({
      type: "profile",
      username: "octocat",
      siteName: site.name,
      title: "Title",
      description: "Description",
      url: "/u/octocat",
    });
  });
});
