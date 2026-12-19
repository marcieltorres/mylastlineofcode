# AGENTS.md

Instructions for AI coding agents working in this repository. Keep changes small, follow the existing workflow, and prefer the repository's own docs over general assumptions.

## Project Overview

- MyLastLineOfCode: a humorous farewell wall where devs share the last line of code they wrote by hand before AI took over.
- Stack: Next.js 16 (App Router) + TypeScript, Tailwind CSS 4 + shadcn/ui, PostgreSQL with Drizzle ORM (Docker locally, Neon on preview/production), Better Auth (GitHub sign-in only), Vitest + Testing Library, pnpm, Node 26, hosted on Vercel.
- Planned: Shiki, i18n (EN + PT-BR).
- Application code lives in `src/`; tests sit next to the code as `*.test.ts(x)`.
- Tone: nostalgia and self-irony. Use _retirement / farewell / end of an era_ vocabulary; avoid death vocabulary (RIP, tombstone, funeral, mourning).

## Start Here

- `README.md`: project description and status.
- `CONTRIBUTING.md`: manifesto, workflow and coding style.
- `SECURITY.md`: private vulnerability reporting.

## Workflow

- Open or reference an issue before opening a pull request.
- Keep pull requests focused on one behavior, doc improvement, or maintenance task.
- Use Conventional Commits: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`.
- Update README or this file in the same PR when commands, setup, or workflow expectations change.

## Build, Test, And Run

Requires Node 26 (see `.nvmrc`) and pnpm (version pinned in `package.json` `packageManager`).

```sh
pnpm install         # install dependencies
pnpm dev             # run the dev server at http://localhost:3000
pnpm lint            # ESLint
pnpm format:check    # Prettier (use `pnpm format` to fix)
pnpm typecheck       # generate route types + tsc --noEmit
pnpm test            # Vitest (use `pnpm test:coverage` for the coverage gate)
pnpm build           # production build
```

CI (`.github/workflows/ci.yml`, reused by the other workflows) runs a production dependency audit, lint, format check, typecheck, tests with coverage and build. Run the same commands before pushing.

## Deploy

- Deploys run only through GitHub Actions: `pull_request.yml` (preview, PRs from this repository) and `deploy.yml` (production, push to `main`). Both depend on CI passing.
- Vercel's Git integration is disabled in `vercel.json`. Do not re-enable it.
- The Vercel CLI is not a project dependency: deploy jobs run it with `pnpm dlx vercel@<version>`, pinned in `VERCEL_CLI_VERSION` in each deploy workflow. To update it, change that value in both `pull_request.yml` and `deploy.yml`. Maintainers can use the same `pnpm dlx vercel@<version>` locally (e.g. `link`, `env`).
- Do not deploy manually or run the Vercel CLI with a personal token on behalf of the project.
- Vercel secrets live in the `preview` and `production` GitHub environments, never in repository-level secrets. Never use `pull_request_target`.
- Every `uses:` in `.github/workflows/` is pinned to a full commit SHA with the version tag as a trailing comment (`@<sha> # v7.0.1`). Dependabot (`.github/dependabot.yml`) updates them weekly; never switch back to a mutable tag.
- `pnpm-workspace.yaml` sets `minimumReleaseAge: 1440`, so pnpm only installs versions published at least one day ago.
- CI runs `pnpm audit --prod --audit-level=high` after install, and `dependency_review.yml` runs `actions/dependency-review-action` on pull requests, failing on new dependencies with high or critical advisories.

## Database

- Postgres with Drizzle ORM and the `postgres` (postgres.js) driver, so the same code runs against any Postgres. Client in `src/db/index.ts` (`getDb()`), tables in `src/db/schema.ts`, migrations in `drizzle/`.
- Local development uses Postgres 18 in Docker (`docker-compose.yml`, `pnpm db:up`), the default in `.env.example`. Contributors need no external accounts.
- Preview and production run on Neon (via the Vercel Marketplace).
- Neon branches: `main` is production, `preview` is shared by preview deploys (maintainers may also use it locally). Never point `.env.local` at production.
- Change the schema, then run `pnpm db:generate` and commit the generated migration. Never edit a migration that was already applied; create a new one.
- `ci.yml` validates migrations against a throwaway Postgres service on every PR, forks included. Migrations also run in `pull_request.yml` (against `preview`) and `deploy.yml` (against `main`) before the build, using the `DATABASE_URL` secret of each GitHub environment. Do not run migrations against production from a local machine.
- Tests must not depend on a real database.
- `vercel install` / `vercel link` may append `.env*` to `.gitignore`; revert it (it would ignore `.env.example`).

## Authentication

- Better Auth with GitHub as the only sign-in method (no email/password or other providers), sessions stored in Postgres. Server config in `src/auth/server.ts`, env validation in `src/auth/env.ts`, handler at `src/app/api/auth/[...all]/route.ts`.
- `user.name` is the GitHub login (the public @handle, used for display and `/@login` URLs), not the profile's display name. It is mapped in `mapProfileToUser` and refreshed on every sign-in (`overrideUserInfoOnSignIn`), so renames on GitHub are picked up at the next sign-in.
- OAuth tokens are stored encrypted (`account.encryptOAuthTokens`) and IP tracking is off (`advanced.ipAddress.disableIpTracking`), so sessions keep no IP address. In Better Auth this also disables its built-in rate limit; rate limiting belongs in the Vercel Firewall.
- Always go through `getAuth()` / `getSession()`; both are lazy, so builds and pages work without auth secrets.
- Validate the session on the server in every page, route or action that reads or changes user data. Never trust a `userId` sent by the client.
- Auth tables live in `src/db/auth-schema.ts`, generated by the Better Auth CLI. Never edit it by hand. Keep `better-auth` pinned to an exact version (previews and production must match for the OAuth proxy). To regenerate it after changing the auth config:
  1. Create a temporary `auth.cli.tmp.ts` at the repo root that exports `auth = betterAuth(createAuthOptions({ ... }))` (from `src/auth/server.ts`) with dummy values, including GitHub credentials.
  2. Run `DATABASE_URL=postgres://postgres:postgres@localhost:5432/mylastlineofcode pnpm dlx auth@<better-auth version> generate --config auth.cli.tmp.ts --output src/db/auth-schema.ts --yes`, then `pnpm format`.
  3. Delete `auth.cli.tmp.ts`, then run `pnpm db:generate --name <change>` and review the SQL.
- Previews sign in through production's GitHub OAuth App via the `oAuthProxy` plugin. `OAUTH_PROXY_SECRET` exists only in the Production and Preview environments on Vercel, never locally or in GitHub secrets.
- The UI reads the session on the server (`UserSlot` in the header, inside `<Suspense>`); the browser `authClient` (`src/auth/client.ts`) is only for actions (sign in, sign out), followed by `router.refresh()`.
- Development sign-in (`src/auth/dev-login.ts`, `POST /api/auth/dev/sign-in`) creates a session for a fixed fictional user without any credential. It must never be enabled outside `NODE_ENV=development` without `VERCEL_ENV` and without GitHub credentials (`isDevLoginEnabled` in `src/auth/env.ts`). The plugin is registered only then, and the handler checks again (and also requires a localhost request). It writes a `dev_user` to whatever `DATABASE_URL` points at, so use the local Docker database with it, not the Neon `preview` branch. Any change to this rule requires updating the mandatory tests in `env.test.ts`, `dev-login.test.ts` and `server.test.ts`.

## Coding Standards

- TypeScript with strict typing; avoid `any`.
- ESLint (`eslint-config-next`) and Prettier (with `prettier-plugin-tailwindcss`) are the source of truth for style.
- Follow `.editorconfig` (LF, UTF-8, 2-space indentation).
- Add or update tests with behavior changes. The coverage gate in `vitest.config.mts` requires 100%.
- No emoji in markdown files.

## UI And Design System

- Design system: [shadcn/ui](https://ui.shadcn.com/) (`base-nova` style, Base UI primitives), configured in `components.json`.
- Base components live in `src/components/ui` and are added with `pnpm dlx shadcn@latest add <component>`; run `pnpm format` afterwards. Edit them freely: they are our code.
- Theme tokens live in `src/app/globals.css` as CSS variables (light by default, dark via `prefers-color-scheme`). Always use tokens (`bg-background`, `text-muted-foreground`, `text-syntax-keyword`...), never raw colors.
- Visual direction: late-night terminal / code editor. Geist for body text, Geist Mono for headings (`font-heading`) and code.
- Text and background token pairs must meet WCAG AA contrast (4.5:1) in both modes.
- Compose classes with `cn` (re-exported from `@/lib/utils`).
- Mobile first: check every page at 320px and 375px with no horizontal scroll. Below `sm` the header shows `MobileNav` (a `Sheet`) instead of the inline nav, and buttons grow to touch size (they keep the compact density from `sm` up). Grids holding code lines need `grid-cols-1` (`minmax(0,1fr)`) so long lines scroll inside the card instead of widening the page.
- `/design` is the internal visual reference (not indexed). Update it when adding tokens or base components.
- All user-facing copy lives in `src/content/` (English for now, ready for i18n): `site.ts` for site copy, `farewell-options.ts` for the farewell catalog. Do not hardcode text in components.
- Farewell catalog ids are append-only: never remove or rename one, since cards store only the ids.
- The farewell wall domain lives in `src/farewells/`: `validation.ts` (catalog allowlist), `view.ts` (card view model, client-safe), `queries.ts` (server only; public reads use `'use cache'` with the `farewells` tag), `wall-params.ts` (allowlist for the `/wall` query string) and `actions.ts` (Server Actions that take the user from the session and call `updateTag`). UI: `/farewell` (form), `/wall` (every card, language filter and "Load more" via the query string) and `/u/<login>` (public card); cached reads must sit inside `<Suspense>` after `await connection()`.
- Link previews: shareable pages build their metadata with `pageMetadata()` (`src/lib/page-metadata.ts`), since Next.js merges `openGraph` and `twitter` shallowly. Open Graph images are generated with `opengraph-image.tsx` (`ImageResponse`): `src/app/opengraph-image.tsx` (site image, re-exported by pages with their own `openGraph`, like `/wall` and `/manifesto`) and `src/app/u/[login]/opengraph-image.tsx` (the card, falling back to the site image). Markup, fonts and colors live in `src/og/`: inline styles only, Geist TTFs in `assets/fonts/` (OFL), and dark theme colors in `src/og/theme.ts`, converted to hex and kept in sync with `globals.css` by its test. Update both when changing dark tokens.
- Example farewells and quotes must be fictional and clearly satirical: invented handles, never real people or real brand mascots.
- Site components live in `src/components/site`; external links use `ExternalLink` (`target="_blank"` + `rel="noopener noreferrer"`).

## Security Guardrails

- Do not commit real secrets, tokens, credentials, private keys, or `.env` files (`.env.local`, `.vercel/` are ignored; only an `.env.example` without values may be committed).
- User-generated content (code lines, notes) must be treated as untrusted input: validate and escape it.
- Collect as little personal data as possible (city at most for location, never addresses).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
