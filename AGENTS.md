# Sabadingo Inbox

The single entry point for AI agents and other contributors. `CLAUDE.md` only points here.

## What it is

A free and open source desktop email client, local only, with a web demo that runs the same interface on made-up mail.

Read [docs/product.md](docs/product.md) for the scope, [docs/architecture.md](docs/architecture.md) for the layers and [docs/threat-model.md](docs/threat-model.md) before touching anything that handles mail content, credentials or the network.

## Language

Everything is in English: code, comments, commits, pull requests, changelog and docs. The interface is in English and Spanish.

## Commands

- Install: `npm ci`
- Run: `npm run dev` (app) or `npm run dev:web` (demo)
- Build: `npm run build`
- Test: `npm test` (unit tests, then browser tests on the built demo, so build first)

## Security rules

- The renderer never gets Node, Electron or credentials. It reaches the main process only through the typed bridge in `src/core/bridge.ts`.
- Mail content is hostile: render it only through `MessageBody`.
- No telemetry, no server of our own, no secrets in files or logs.
- Before adding a dependency, check that its license is compatible with AGPL-3.0-or-later and that it is maintained.
- Demo and test data is made up: fictional people and companies, on reserved domains.

## Commits

`type(scope): summary`, imperative, 72 characters at most. The pull request title follows the same format: it becomes the commit on `main`.

- Types: `feat`, `fix`, `perf`, `refactor`, `test`, `docs`, `chore`.
- The scope is mandatory (except in the initial commit), single, kebab-case, from this closed list: `ci`, `deps`, `agents`, `app`, `ui`, `core`, `imap`, `smtp`, `store`, `demo`, `docs`.
- No AI attribution trailers or chat links in commits or pull requests.

## Before finishing

- Build and test with the commands above, and say what was not checked.
- Add a line under "Unreleased" in `CHANGELOG.md` if people will notice the change.
- Update the docs the change affects. Record lasting decisions in `docs/decisions/`.
