import { ogImage } from "@/content/site";
import { isGitHubLogin } from "@/farewells/login";
import { getFarewellByLogin } from "@/farewells/queries";
import { FarewellOgImage, SiteOgImage } from "@/og/images";
import { ogContentType, ogSize, renderOgImage } from "@/og/render";

export const alt = ogImage.cardAlt;
export const size = ogSize;
export const contentType = ogContentType;

/**
 * Preview of the card. The read is cached under the `farewells` tag, so saving or removing a card
 * refreshes it. Invalid logins and missing cards fall back to the site image instead of failing.
 */
export default async function Image({ params }: { params: Promise<{ login: string }> }) {
  const { login } = await params;
  const entry = isGitHubLogin(login) ? await getFarewellByLogin(login) : null;
  return renderOgImage(
    entry ? <FarewellOgImage login={entry.login} farewell={entry.farewell} /> : <SiteOgImage />,
  );
}
