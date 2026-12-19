import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { farewellPage } from "@/content/site";

import { ShareLinks, shareUrls } from "./share-links";

const url = "https://example.test/u/octocat";
const text = "@octocat's last line & more #tag";

function stubClipboard(writeText: () => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
}

describe("shareUrls", () => {
  it("encodes the url and text into the share intents", () => {
    const { x, linkedIn } = shareUrls(url, text);

    expect(x).toBe(
      `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    );
    expect(linkedIn).toBe(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    );
  });
});

describe("ShareLinks", () => {
  afterEach(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true });
  });

  it("opens the share intents in a new tab", () => {
    render(<ShareLinks url={url} text={text} />);

    const x = screen.getByRole("link", { name: farewellPage.shareOnX });
    expect(x).toHaveAttribute("href", shareUrls(url, text).x);
    expect(x).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: farewellPage.shareOnLinkedIn })).toHaveAttribute(
      "href",
      shareUrls(url, text).linkedIn,
    );
  });

  it("copies the link and confirms it", async () => {
    const writeText = vi.fn(async () => {});
    stubClipboard(writeText);
    render(<ShareLinks url={url} text={text} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: farewellPage.copyLink }));
    });

    expect(writeText).toHaveBeenCalledWith(url);
    expect(screen.getByRole("button", { name: farewellPage.copied })).toBeInTheDocument();
  });

  it("tells the user when copying fails", async () => {
    stubClipboard(async () => {
      throw new Error("denied");
    });
    render(<ShareLinks url={url} text={text} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: farewellPage.copyLink }));
    });

    expect(screen.getByText(farewellPage.copyFailed)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: farewellPage.copyLink })).toBeInTheDocument();
  });

  it("treats a missing clipboard as a failure", async () => {
    render(<ShareLinks url={url} text={text} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: farewellPage.copyLink }));
    });

    expect(screen.getByText(farewellPage.copyFailed)).toBeInTheDocument();
  });
});
