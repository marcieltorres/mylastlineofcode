import { beforeEach, describe, expect, it, vi } from "vitest";

import { examples, ogImage, type Farewell } from "@/content/site";
import { getFarewellByLogin } from "@/farewells/queries";
import { FarewellOgImage, SiteOgImage } from "@/og/images";
import { ogContentType, ogSize } from "@/og/render";

vi.mock("@/farewells/queries", () => ({ getFarewellByLogin: vi.fn() }));
vi.mock("@/og/render", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/og/render")>()),
  renderOgImage: vi.fn(async (element: unknown) => element),
}));

import Image, { alt, contentType, size } from "./opengraph-image";

const farewell = examples.farewells[0] as Farewell;
const params = (login: string) => ({ params: Promise.resolve({ login }) });

describe("farewell card Open Graph image", () => {
  beforeEach(() => vi.mocked(getFarewellByLogin).mockReset());

  it("renders the card under the stored login", async () => {
    vi.mocked(getFarewellByLogin).mockResolvedValue({
      id: "f1",
      userId: "u1",
      login: "OctoCat",
      farewell,
    });

    expect(await Image(params("octocat"))).toEqual(
      <FarewellOgImage login="OctoCat" farewell={farewell} />,
    );
    expect(getFarewellByLogin).toHaveBeenCalledWith("octocat");
  });

  it("falls back to the site image when there is no card", async () => {
    vi.mocked(getFarewellByLogin).mockResolvedValue(null);

    expect(await Image(params("octocat"))).toEqual(<SiteOgImage />);
  });

  it("falls back to the site image for an invalid login, without reading the database", async () => {
    expect(await Image(params("not a login!"))).toEqual(<SiteOgImage />);
    expect(getFarewellByLogin).not.toHaveBeenCalled();
  });

  it("describes the image", () => {
    expect({ alt, size, contentType }).toEqual({
      alt: ogImage.cardAlt,
      size: ogSize,
      contentType: ogContentType,
    });
  });
});
