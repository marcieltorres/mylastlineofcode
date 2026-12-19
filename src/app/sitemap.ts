import type { MetadataRoute } from "next";

import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/manifesto"].map((path) => ({ url: new URL(path, site.url).toString() }));
}
