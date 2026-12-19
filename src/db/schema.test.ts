import { getTableConfig } from "drizzle-orm/pg-core";
import { describe, expect, it } from "vitest";

import { farewell, user } from "./schema";

describe("farewell table", () => {
  it("generates a UUID id and refreshes updatedAt on update", () => {
    expect(farewell.id.defaultFn?.()).toMatch(/^[0-9a-f-]{36}$/);
    expect(farewell.updatedAt.onUpdateFn?.()).toBeInstanceOf(Date);
  });

  it("belongs to a user, one card each, removed with the user", () => {
    const [foreignKey] = getTableConfig(farewell).foreignKeys;
    const reference = foreignKey?.reference();

    expect(reference?.foreignColumns).toEqual([user.id]);
    expect(foreignKey?.onDelete).toBe("cascade");
    expect(farewell.userId.isUnique).toBe(true);
  });
});
