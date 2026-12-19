import { existsSync } from "node:fs";

import { defineConfig } from "drizzle-kit";

// Locally, read DATABASE_URL from .env.local. CI and Vercel provide it in the environment.
if (!process.env.DATABASE_URL && existsSync(".env.local")) {
  process.loadEnvFile(".env.local");
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
  strict: true,
  verbose: true,
});
