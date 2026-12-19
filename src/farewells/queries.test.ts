import { PgDialect } from "drizzle-orm/pg-core";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { farewell, user } from "@/db/schema";

import {
  deleteFarewell,
  FAREWELLS_TAG,
  getFarewellByLogin,
  getFarewellByUserId,
  listFarewells,
  upsertFarewell,
} from "./queries";
import type { FarewellInput } from "./validation";

type Call = [method: string, args: unknown[]];

const mocks = vi.hoisted(() => ({
  calls: [] as [string, unknown[]][],
  result: undefined as unknown,
  cacheTag: vi.fn(),
}));

vi.mock("next/cache", () => ({ cacheTag: mocks.cacheTag }));
vi.mock("drizzle-orm", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  eq: (column: unknown, value: unknown) => ({ eq: [column, value] }),
  desc: (column: unknown) => ({ desc: column }),
  inArray: (column: unknown, values: unknown) => ({ inArray: [column, values] }),
}));
vi.mock("@/db", () => {
  const builder: object = new Proxy(
    {},
    {
      get(_, method) {
        if (method === "then") {
          return (resolve: (value: unknown) => void) => resolve(mocks.result);
        }
        return (...args: unknown[]) => {
          mocks.calls.push([String(method), args]);
          return builder;
        };
      },
    },
  );
  return { getDb: () => builder };
});

const choices: FarewellInput = {
  lineId: "git-push-force",
  year: 2024,
  period: "late",
  placeId: "bed-3am",
  editorId: "neovim",
  reasonId: "tab-key",
};

function calls(): Call[] {
  return mocks.calls;
}

describe("farewell queries", () => {
  beforeEach(() => {
    mocks.calls.length = 0;
    mocks.result = [];
    mocks.cacheTag.mockClear();
  });

  describe("getFarewellByUserId", () => {
    it("selects the choices of the given user", async () => {
      mocks.result = [choices];

      expect(await getFarewellByUserId("user-1")).toEqual(choices);
      expect(calls()).toEqual([
        [
          "select",
          [
            {
              lineId: farewell.lineId,
              year: farewell.year,
              period: farewell.period,
              placeId: farewell.placeId,
              editorId: farewell.editorId,
              reasonId: farewell.reasonId,
            },
          ],
        ],
        ["from", [farewell]],
        ["where", [{ eq: [farewell.userId, "user-1"] }]],
        ["limit", [1]],
      ]);
      expect(mocks.cacheTag).not.toHaveBeenCalled();
    });

    it("returns null without a card", async () => {
      expect(await getFarewellByUserId("user-1")).toBeNull();
    });
  });

  describe("getFarewellByLogin", () => {
    it("joins the user by login, prefers the latest card and tags the cache", async () => {
      mocks.result = [{ ...choices, id: "card-1", userId: "user-1", login: "octocat" }];

      expect(await getFarewellByLogin("OctoCat")).toEqual({
        id: "card-1",
        userId: "user-1",
        login: "octocat",
        farewell: expect.objectContaining({ handle: "@octocat", when: "Late 2024" }),
      });
      expect(mocks.cacheTag).toHaveBeenCalledWith(FAREWELLS_TAG);
      expect(calls()).toEqual([
        [
          "select",
          [
            expect.objectContaining({
              lineId: farewell.lineId,
              id: farewell.id,
              userId: farewell.userId,
              login: user.name,
            }),
          ],
        ],
        ["from", [farewell]],
        ["innerJoin", [user, { eq: [farewell.userId, user.id] }]],
        ["where", [expect.anything()]],
        ["orderBy", [{ desc: farewell.updatedAt }]],
        ["limit", [1]],
      ]);
    });

    it("compares the login case-insensitively with a bound parameter, not a pattern", async () => {
      await getFarewellByLogin("Dev_User");

      const where = calls().find(([method]) => method === "where");
      const query = new PgDialect().sqlToQuery(
        where?.[1][0] as Parameters<PgDialect["sqlToQuery"]>[0],
      );
      expect(query.sql).toBe('lower("user"."name") = lower($1)');
      expect(query.params).toEqual(["Dev_User"]);
    });

    it("returns null without a card or when its ids left the catalog", async () => {
      expect(await getFarewellByLogin("octocat")).toBeNull();

      mocks.result = [
        { ...choices, lineId: "retired-id", id: "card-1", userId: "user-1", login: "octocat" },
      ];
      expect(await getFarewellByLogin("octocat")).toBeNull();
    });
  });

  describe("listFarewells", () => {
    it("lists the newest cards, skipping retired ids, and tags the cache", async () => {
      mocks.result = [
        { ...choices, id: "card-1", userId: "u-card-1", login: "first" },
        { ...choices, placeId: "retired-id", id: "card-2", userId: "u-card-2", login: "broken" },
        { ...choices, id: "card-3", userId: "u-card-3", login: "second" },
      ];

      const entries = await listFarewells({ limit: 6 });

      expect(entries.map((entry) => [entry.id, entry.login])).toEqual([
        ["card-1", "first"],
        ["card-3", "second"],
      ]);
      expect(entries.at(-1)?.farewell.handle).toBe("@second");
      expect(mocks.cacheTag).toHaveBeenCalledWith(FAREWELLS_TAG);
      expect(calls()).toEqual([
        ["select", [expect.objectContaining({ lineId: farewell.lineId, login: user.name })]],
        ["from", [farewell]],
        ["innerJoin", [user, { eq: [farewell.userId, user.id] }]],
        ["where", [undefined]],
        ["orderBy", [{ desc: farewell.createdAt }, { desc: farewell.id }]],
        ["limit", [6]],
      ]);
    });

    it("filters by the catalog line ids of a language", async () => {
      await listFarewells({ language: "TypeScript", limit: 25 });

      expect(calls()).toContainEqual([
        "where",
        [{ inArray: [farewell.lineId, ["ts-as-any", "ts-ts-ignore"]] }],
      ]);
      expect(calls().at(-1)).toEqual(["limit", [25]]);
    });

    it("returns nothing for a language outside the catalog, before the cache and the database", async () => {
      expect(await listFarewells({ language: "COBOL", limit: 6 })).toEqual([]);
      expect(calls()).toEqual([]);
      expect(mocks.cacheTag).not.toHaveBeenCalled();
    });

    it("does not filter for a null language", async () => {
      await listFarewells({ language: null, limit: 6 });

      expect(calls()).toContainEqual(["where", [undefined]]);
    });
  });

  describe("upsertFarewell", () => {
    it("lets the schema's $onUpdate refresh updatedAt on conflict", () => {
      const sql = new PgDialect().buildUpdateSet(farewell, {});

      expect(new PgDialect().sqlToQuery(sql).sql).toBe('"updated_at" = $1');
    });

    it("inserts or updates the card keyed by user id", async () => {
      await upsertFarewell("user-1", choices);

      expect(calls()).toEqual([
        ["insert", [farewell]],
        ["values", [{ userId: "user-1", ...choices }]],
        ["onConflictDoUpdate", [{ target: farewell.userId, set: choices }]],
      ]);
    });
  });

  describe("deleteFarewell", () => {
    it("deletes only the given user's card", async () => {
      await deleteFarewell("user-1");

      expect(calls()).toEqual([
        ["delete", [farewell]],
        ["where", [{ eq: [farewell.userId, "user-1"] }]],
      ]);
    });
  });
});
