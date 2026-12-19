# AGENTS.md

Instructions for AI coding agents working in this repository. Keep changes small, follow the existing workflow, and prefer the repository's own docs over general assumptions.

## Project Overview

- MyLastLineOfCode: a humorous farewell wall where devs share the last line of code they wrote by hand before AI took over.
- Planned stack: Next.js (App Router) + TypeScript, Tailwind CSS, Supabase (Postgres + GitHub OAuth), Shiki, hosted on Vercel.
- Tone: nostalgia and self-irony. Use *retirement / farewell / end of an era* vocabulary; avoid death vocabulary (RIP, tombstone, funeral, mourning).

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

Not available yet: the application, tooling and CI will be added in the next pull request. Update this section when they land.

## Coding Standards

- TypeScript with strict typing; avoid `any`.
- Follow `.editorconfig` (LF, UTF-8, 2-space indentation).
- Add or update tests with behavior changes.

## Security Guardrails

- Do not commit real secrets, tokens, credentials, private keys, or `.env` values.
- User-generated content (code lines, notes) must be treated as untrusted input: validate and escape it.
- Collect as little personal data as possible (city at most for location, never addresses).
