import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { isAuthConfigured } from "@/auth/env";
import { readSession } from "@/auth/session";
import { buttonVariants } from "@/components/ui/button";
import { farewellForm, farewellPage } from "@/content/site";

import { RemoveFarewellForm } from "./remove-farewell-form";

function WriteYours() {
  return (
    <Link href="/farewell" className={buttonVariants({ size: "lg", className: "w-full sm:w-fit" })}>
      {farewellPage.writeYours}
      <ArrowRight />
    </Link>
  );
}

/** Edit and remove for the card's owner; an invitation to write one for everyone else. */
export async function CardActions({ ownerId }: { ownerId: string }) {
  if (!isAuthConfigured()) return <WriteYours />;

  const session = await readSession();
  if (session?.user.id !== ownerId) return <WriteYours />;

  return (
    <div className="flex flex-wrap items-start gap-2">
      <Link href="/farewell?edit" className={buttonVariants()}>
        {farewellForm.own.edit}
      </Link>
      <RemoveFarewellForm />
    </div>
  );
}
