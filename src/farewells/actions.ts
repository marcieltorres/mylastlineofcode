"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { getSession } from "@/auth/server";
import { farewellForm } from "@/content/site";

import { deleteFarewell, FAREWELLS_TAG, upsertFarewell } from "./queries";
import { parseFarewellInput, type FarewellErrors } from "./validation";

export type FarewellActionState = { errors?: FarewellErrors; message?: string };

function logError(context: string, error: unknown) {
  console.error(context, error instanceof Error ? error.message : String(error));
}

export async function saveFarewell(
  _prevState: FarewellActionState,
  formData: FormData,
): Promise<FarewellActionState> {
  const session = await getSession();
  if (!session) return { message: farewellForm.errors.signedOut };

  const parsed = parseFarewellInput(formData, new Date().getFullYear());
  if (!parsed.ok) return { errors: parsed.errors };

  try {
    await upsertFarewell(session.user.id, parsed.data);
  } catch (error) {
    logError("Could not save the farewell.", error);
    return { message: farewellForm.errors.saveFailed };
  }

  updateTag(FAREWELLS_TAG);
  redirect(`/u/${encodeURIComponent(session.user.name)}`);
}

export async function removeFarewell(): Promise<FarewellActionState> {
  const session = await getSession();
  if (!session) return { message: farewellForm.errors.signedOut };

  try {
    await deleteFarewell(session.user.id);
  } catch (error) {
    logError("Could not remove the farewell.", error);
    return { message: farewellForm.errors.removeFailed };
  }

  updateTag(FAREWELLS_TAG);
  redirect("/farewell");
}
