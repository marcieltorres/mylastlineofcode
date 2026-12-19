# MyLastLineOfCode

![Status: work in progress](https://img.shields.io/badge/status-work%20in%20progress-orange)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)

**Live at [mylastlineofcode.vercel.app](https://mylastlineofcode.vercel.app) | [Read the manifesto](https://mylastlineofcode.vercel.app/manifesto)**

> _"My hands have retired. So has my `reduce`."_

Share **when, where and what** was the last line of code you wrote by hand, before AI took over the keyboard.

MyLastLineOfCode is a tongue-in-cheek farewell wall: every dev signs in with GitHub and creates one **farewell card** with their last hand-written line, when and where it happened, the editor and the reason for retiring, all picked from a curated catalog (writing your own line is coming soon). Each card gets a shareable page and the latest ones show up on the home page. Think _retirement party_, not funeral.

#MyLastLineOfCode

## Disclaimer

This is a **satire / humor project**. It is not a statement against AI, nor a serious claim that developers have stopped writing code. It is a nostalgic, self-ironic joke about the transition to AI-assisted programming, made by developers, for developers.

Any example cards shown on the site are fictional. They do not represent or quote real people.

## Made by AI

Fittingly, this entire project was created and is maintained with AI. The author's hands are officially retired: they now only type prompts, approve pull requests and hold coffee.

Not a single line in this repository was written by hand. Yes, we see the irony.

## Technology and Resources

- [Node.js 26](https://nodejs.org/) - **pre-requisite**
- [pnpm](https://pnpm.io/) - **pre-requisite**
- [Docker](https://www.docker.com/get-started) + [Docker Compose](https://docs.docker.com/compose/) - **pre-requisite** (local Postgres)
- [Next.js](https://nextjs.org/) (App Router) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) ([Base UI](https://base-ui.com/) primitives)
- [PostgreSQL](https://www.postgresql.org/) - Docker locally, [Neon](https://neon.tech/) on preview and production
- [Drizzle ORM](https://orm.drizzle.team/) + [Drizzle Kit](https://orm.drizzle.team/docs/kit-overview) - schema, queries and migrations
- [Better Auth](https://www.better-auth.com/) - GitHub sign-in, sessions stored in Postgres
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/)
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/)
- [Vercel](https://vercel.com/) - hosting, deployed by GitHub Actions

## How to install, run and test

### Environment variables

Copy [.env.example](.env.example) to `.env.local` and fill it in. Never commit real values.

| Variable                                    | Description                                                                                                        | Required    |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ----------- |
| `DATABASE_URL`                              | Postgres connection string. Defaults to the local Docker database. Never point it at production.                   | Yes         |
| `BETTER_AUTH_SECRET`                        | Secret that signs sessions. Generate with `openssl rand -base64 32`.                                               | For sign-in |
| `BETTER_AUTH_URL`                           | Base URL of the app (`http://localhost:3000` locally). Derived from `VERCEL_URL` on previews.                      | For sign-in |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | GitHub OAuth App credentials. Optional locally (the GitHub provider is disabled without them), required on Vercel. | No          |
| `OAUTH_PROXY_SECRET`                        | Lets previews sign in through production's OAuth App. Production and Preview only, never local.                    | No          |

### Quick start

```sh
cp .env.example .env.local
openssl rand -base64 32   # paste the output into BETTER_AUTH_SECRET in .env.local
pnpm install
pnpm db:up        # local Postgres in Docker
pnpm db:migrate   # create the tables
pnpm dev          # http://localhost:3000
```

No external accounts are needed to run the project locally. Without `BETTER_AUTH_SECRET` the site still runs, just without the sign-in button.

### Local sign-in

With `BETTER_AUTH_SECRET` set and the Docker database migrated, click **Sign in as dev user** in the header. It signs you in as a fictional `dev_user`, no GitHub OAuth App needed. Then open `/farewell` to create your card; publishing takes you to its public page at `/u/dev_user` (where you can edit or remove it), and it shows up on the home page and on the full wall at `/wall`. This development sign-in only exists with `pnpm dev` (`NODE_ENV=development`), never on Vercel (previews or production), and disappears as soon as GitHub credentials are configured.

To test the real GitHub sign-in locally (optional):

1. Create a GitHub OAuth App (Settings, Developer settings, OAuth Apps, New OAuth App) with homepage `http://localhost:3000` and callback URL `http://localhost:3000/api/auth/callback/github`.
2. Generate a client secret and put the client ID and secret in `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` in `.env.local`.
3. Restart `pnpm dev` and click **Sign in with GitHub**. The dev sign-in is hidden while these are set.

### Commands

| Command       | Script               | Description                             |
| ------------- | -------------------- | --------------------------------------- |
| install       | `pnpm install`       | install dependencies                    |
| run           | `pnpm dev`           | run the dev server on `localhost:3000`  |
| lint          | `pnpm lint`          | static code analysis with ESLint        |
| lint/fix      | `pnpm lint:fix`      | fix ESLint issues                       |
| format        | `pnpm format`        | format files with Prettier              |
| format/check  | `pnpm format:check`  | check formatting                        |
| typecheck     | `pnpm typecheck`     | type-check with TypeScript              |
| tests         | `pnpm test`          | run the tests                           |
| test/coverage | `pnpm test:coverage` | run the tests with the coverage gate    |
| build         | `pnpm build`         | production build                        |
| db/up         | `pnpm db:up`         | start the local Postgres (Docker)       |
| db/down       | `pnpm db:down`       | stop the local Postgres                 |
| db/generate   | `pnpm db:generate`   | generate a migration from the schema    |
| db/migrate    | `pnpm db:migrate`    | apply pending migrations                |
| db/studio     | `pnpm db:studio`     | browse the database with Drizzle Studio |

## Deploy

Pending database migrations run before each deploy (preview: Neon `preview` branch, production: Neon `main` branch). The app is deployed to [Vercel](https://vercel.com/) by GitHub Actions, never by Vercel's Git integration (disabled in [vercel.json](vercel.json)). Both deploys only run after CI (dependency audit, lint, format, typecheck, migrations against a throwaway Postgres, tests and build) passes.

| Workflow                                                         | Trigger                           | Result                                                     |
| ---------------------------------------------------------------- | --------------------------------- | ---------------------------------------------------------- |
| [pull_request.yml](.github/workflows/pull_request.yml)           | pull request from this repository | preview deploy, URL commented on the PR                    |
| [deploy.yml](.github/workflows/deploy.yml)                       | push to `main`                    | production deploy                                          |
| [dependency_review.yml](.github/workflows/dependency_review.yml) | pull request                      | fails on new dependencies with high or critical advisories |

### Authentication

A single GitHub OAuth App (the production one) serves both Production and Preview. Its only callback URL is `https://mylastlineofcode.vercel.app/api/auth/callback/github`: no wildcard and no localhost (local development uses a separate dev app, see [Local sign-in](#local-sign-in)). Previews sign in through production with Better Auth's OAuth proxy: GitHub redirects to production, which forwards the result to the preview, and the user is created in the preview database.

Variables are set in the Vercel project settings as sensitive values, never in GitHub secrets:

| Variable                                    | Production                            | Preview                             |
| ------------------------------------------- | ------------------------------------- | ----------------------------------- |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | production OAuth App                  | same as Production                  |
| `OAUTH_PROXY_SECRET`                        | random value                          | **same** value as Production        |
| `BETTER_AUTH_SECRET`                        | random value                          | **different** random value          |
| `BETTER_AUTH_URL`                           | `https://mylastlineofcode.vercel.app` | not set (derived from `VERCEL_URL`) |

Generate random values with `openssl rand -base64 32`. The OAuth proxy only works when production runs the same `better-auth` version as the preview: a PR that adds or upgrades it cannot complete a preview sign-in until it is merged.

## Contributing

- [CONTRIBUTING.md](CONTRIBUTING.md): manifesto and coding style
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md): how we behave
- [AGENTS.md](AGENTS.md): instructions for AI coding agents
- [SECURITY.md](SECURITY.md): how to report vulnerabilities privately

## License

[MIT](LICENSE)
