# MyLastLineOfCode

![Status: work in progress](https://img.shields.io/badge/status-work%20in%20progress-orange)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)

**Live at [mylastlineofcode.vercel.app](https://mylastlineofcode.vercel.app)**

> _"My hands have retired. So has my `reduce`."_

Share **when, where and what** was the last line of code you wrote by hand, before AI took over the keyboard.

MyLastLineOfCode is a tongue-in-cheek farewell wall: every dev creates a **farewell card** with their last hand-written line, the date, the place, the editor, the reason for retiring and a goodbye note. Think _retirement party_, not funeral.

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
- [Next.js](https://nextjs.org/) (App Router) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/)
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/)
- [Vercel](https://vercel.com/) for hosting

## How to install, run and test

| Command       | Script               | Description                            |
| ------------- | -------------------- | -------------------------------------- |
| install       | `pnpm install`       | install dependencies                   |
| run           | `pnpm dev`           | run the dev server on `localhost:3000` |
| lint          | `pnpm lint`          | static code analysis with ESLint       |
| lint/fix      | `pnpm lint:fix`      | fix ESLint issues                      |
| format        | `pnpm format`        | format files with Prettier             |
| format/check  | `pnpm format:check`  | check formatting                       |
| typecheck     | `pnpm typecheck`     | type-check with TypeScript             |
| tests         | `pnpm test`          | run the tests                          |
| test/coverage | `pnpm test:coverage` | run the tests with the coverage gate   |
| build         | `pnpm build`         | production build                       |

## Deploy

The app is deployed to [Vercel](https://vercel.com/) by GitHub Actions, never by Vercel's Git integration (disabled in [vercel.json](vercel.json)). Both deploys only run after CI (lint, format, typecheck, tests and build) passes.

| Workflow                                               | Trigger                           | Result                                  |
| ------------------------------------------------------ | --------------------------------- | --------------------------------------- |
| [pull_request.yml](.github/workflows/pull_request.yml) | pull request from this repository | preview deploy, URL commented on the PR |
| [deploy.yml](.github/workflows/deploy.yml)             | push to `main`                    | production deploy                       |

Required secrets, set in the `preview` and `production` GitHub environments (`production` only accepts deploys from `main`):

| Secret              | Description                                             |
| ------------------- | ------------------------------------------------------- |
| `VERCEL_TOKEN`      | Vercel access token                                     |
| `VERCEL_ORG_ID`     | `orgId` from `.vercel/project.json` (`vercel link`)     |
| `VERCEL_PROJECT_ID` | `projectId` from `.vercel/project.json` (`vercel link`) |

## Contributing

- [CONTRIBUTING.md](CONTRIBUTING.md): manifesto and coding style
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md): how we behave
- [AGENTS.md](AGENTS.md): instructions for AI coding agents
- [SECURITY.md](SECURITY.md): how to report vulnerabilities privately

## License

[MIT](LICENSE)
