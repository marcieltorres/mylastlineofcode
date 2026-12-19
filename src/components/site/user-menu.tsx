"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { authClient } from "@/auth/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { auth } from "@/content/site";

export type MenuUser = { name: string; image?: string | null };

export function initials(name: string) {
  return name
    .split(/[\s_.-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
}

export function UserMenu({ user }: { user: MenuUser }) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const [refreshing, startRefresh] = useTransition();
  const [failed, setFailed] = useState(false);

  async function signOut() {
    setSigningOut(true);
    setFailed(false);
    const { error } = await authClient.signOut().catch((caught: unknown) => ({ error: caught }));
    setSigningOut(false);
    if (error) {
      setFailed(true);
      return;
    }
    startRefresh(() => router.refresh());
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={auth.menuLabel}
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        <Avatar size="sm">
          {user.image && <AvatarImage src={user.image} alt="" />}
          <AvatarFallback>{initials(user.name)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="truncate">{user.name}</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLinkItem closeOnClick render={<Link href="/farewell" />}>
          {auth.yourFarewell}
        </DropdownMenuLinkItem>
        <DropdownMenuItem
          closeOnClick={false}
          disabled={signingOut || refreshing}
          onClick={signOut}
        >
          {auth.signOut}
        </DropdownMenuItem>
        {failed && (
          <p role="alert" className="px-1.5 py-1 text-xs text-destructive">
            {auth.signOutError}
          </p>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
