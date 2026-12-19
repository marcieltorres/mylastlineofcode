"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { farewellForm } from "@/content/site";
import { removeFarewell, type FarewellActionState } from "@/farewells/actions";

const initialState: FarewellActionState = {};

export function RemoveFarewellForm() {
  const [state, formAction, pending] = useActionState(removeFarewell, initialState);

  return (
    <form action={formAction} className="flex flex-col items-start gap-2">
      <Button type="submit" variant="destructive" disabled={pending}>
        {pending ? farewellForm.removing : farewellForm.remove}
      </Button>
      {state.message && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}
    </form>
  );
}
