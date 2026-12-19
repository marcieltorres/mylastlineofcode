# Contributing [![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](CODE_OF_CONDUCT.md)

Welcome! Please read our manifesto and coding style carefully before contributing.

# Manifesto

- [KISS](https://deviq.com/keep-it-simple/) - Keep it simple, stupid.
- [DRY](https://deviq.com/don-t-repeat-yourself/) - Don't repeat yourself.
- Readability counts: code is read far more often than it is written (ironic, we know).
- Explicit is better than implicit: prefer clear types and names over clever tricks.
- Errors should never pass silently.

# Workflow

1. Open (or reference) an issue before opening a pull request.
2. Keep pull requests small and focused on a single change.
3. Use [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`.
4. Update the docs in the same PR when commands, setup or workflow change.

# Coding Style

The project is written in TypeScript (strict mode).

| Tool                                                                            | Description                                                                    |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [ESLint](https://eslint.org/) + `eslint-config-next`                            | linting, including Core Web Vitals rules                                       |
| [Prettier](https://prettier.io/) + `prettier-plugin-tailwindcss`                | formatting and Tailwind class ordering                                         |
| [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) | tests, with a 100% coverage gate                                               |
| [shadcn/ui](https://ui.shadcn.com/)                                             | design system: base components in `src/components/ui`, tokens in `globals.css` |
| [Drizzle ORM](https://orm.drizzle.team/) + Drizzle Kit                          | database schema in `src/db/schema.ts`, migrations generated into `drizzle/`    |
| [Docker Compose](https://docs.docker.com/compose/)                              | local PostgreSQL (`pnpm db:up`), no external accounts needed                   |
| [.editorconfig](.editorconfig)                                                  | line endings, charset and indentation                                          |

Before opening a pull request, run `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test:coverage` and `pnpm build`.

If you changed the database schema, run `pnpm db:generate`, commit the generated migration and check it with `pnpm db:migrate` against your local database. See the [README](README.md#how-to-install-run-and-test) for the local setup.
