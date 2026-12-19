"use client";

import { Check, Link as LinkIcon } from "lucide-react";
import { useState } from "react";

import { ExternalLink } from "@/components/site/external-link";
import { Button, buttonVariants } from "@/components/ui/button";
import { farewellPage } from "@/content/site";

type CopyStatus = "idle" | "copied" | "failed";

export function shareUrls(url: string, text: string) {
  const encodedUrl = encodeURIComponent(url);
  return {
    x: `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodedUrl}`,
    linkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
  };
}

export function ShareLinks({ url, text }: { url: string; text: string }) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const { x, linkedIn } = shareUrls(url, text);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={copyLink}>
          {status === "copied" ? <Check /> : <LinkIcon />}
          {status === "copied" ? farewellPage.copied : farewellPage.copyLink}
        </Button>
        <ExternalLink href={x} className={buttonVariants({ variant: "outline" })}>
          {farewellPage.shareOnX}
        </ExternalLink>
        <ExternalLink href={linkedIn} className={buttonVariants({ variant: "outline" })}>
          {farewellPage.shareOnLinkedIn}
        </ExternalLink>
      </div>
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {status === "failed" && farewellPage.copyFailed}
      </p>
    </div>
  );
}
