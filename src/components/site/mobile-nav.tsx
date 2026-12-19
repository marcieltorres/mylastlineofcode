"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { links, mobileNav, nav } from "@/content/site";
import { cn } from "@/lib/utils";

import { ExternalLink } from "./external-link";
import { GitHubIcon } from "./github-icon";

const itemClass = buttonVariants({ variant: "ghost", className: "h-11 w-full justify-start" });

/**
 * The panel's links. Only rendered while the panel is open, so reading the pathname here
 * never blocks the header from being prerendered.
 */
function MobileNavLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
      {nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          aria-current={pathname === item.href ? "page" : undefined}
          className={cn(itemClass, "aria-[current=page]:bg-muted")}
        >
          {item.label}
        </Link>
      ))}
      <ExternalLink href={links.repo} onClick={onNavigate} className={itemClass}>
        <GitHubIcon className="size-4" />
        {mobileNav.repo}
      </ExternalLink>
    </nav>
  );
}

/** Navigation for small screens: a menu button that opens a side panel with every link. */
export function MobileNav({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={mobileNav.open}
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), className)}
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="right" closeLabel={mobileNav.close} className="w-72">
        <SheetHeader>
          <SheetTitle className="font-mono font-bold">{mobileNav.title}</SheetTitle>
          <SheetDescription>{mobileNav.description}</SheetDescription>
        </SheetHeader>
        <MobileNavLinks onNavigate={close} />
      </SheetContent>
    </Sheet>
  );
}
