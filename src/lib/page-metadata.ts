import type { Metadata } from "next";

import { site } from "@/content/site";

type PageMetadataInput = {
  title: string;
  description: string;
  /** Path of the page, used as the canonical URL and `og:url`. */
  path: string;
  /** Extra Open Graph fields, such as `type: "profile"`. */
  openGraph?: Metadata["openGraph"];
};

/**
 * Metadata for a shareable page. Next.js merges metadata shallowly, so a page
 * that sets only `title` and `description` inherits the layout's `openGraph`
 * and `twitter` objects, and link previews show the home page instead.
 */
export function pageMetadata({ title, description, path, openGraph }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: path,
      ...openGraph,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
