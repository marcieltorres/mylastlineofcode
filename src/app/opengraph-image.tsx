import { ogImage } from "@/content/site";
import { SiteOgImage } from "@/og/images";
import { ogContentType, ogSize, renderOgImage } from "@/og/render";

export const alt = ogImage.siteAlt;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage(<SiteOgImage />);
}
