# Contributing

Thanks for your interest. This is a small project with one maintainer, who reviews every proposal and is the only one who merges into `main`. Replies may take a few days.

## Issues

[Open an issue](https://github.com/alvaromoo/sabadingo-inbox/issues/new/choose) for a bug, an idea, a question or anything else. Take a quick look first to see whether someone has already raised it. Please don't attach private data or files you have no right to share.

Security problems go [somewhere else](SECURITY.md).

## Pull requests

1. For anything beyond a small fix, open an issue first, so you don't put work into something that may not fit.
2. Fork the repository and create a branch from `main`.
3. Make one change per pull request, with its tests.
4. Run the checks and open the pull request. It says what changes for the person using the project, and why.

The maintainer may ask for changes, adjust the proposal or turn it down, and will say why.

By sending a change you agree to publish it under the [license of the project](LICENSE), AGPL-3.0 or later. There is no contributor agreement: you keep the copyright of what you write.

## Working on the code

You need Node 22.12 or later. The browser tests need Chromium (`npx playwright install chromium`, once). The mail server for integration tests needs Docker (`docker compose up`).

```bash
npm ci
npm run build
npm test
```

## AI-assisted development

Most of the code is written by AI agents from the maintainer's requests. The maintainer decides what the project does, reviews every change and is the only one who merges. You're welcome to use AI tools too. The same rules apply, and you answer for what you send: read it and try it before opening a pull request.

## Conventions

- Code, comments, tests, docs, commits and pull requests are in English.
- The interface is in English and Spanish: add every new text in both.
- Comments explain why, not what.
- Pull requests are squashed, so the title is the commit on `main`: `type(scope): summary`, imperative, 72 characters at most. The types are `feat`, `fix`, `perf`, `refactor`, `test`, `docs` and `chore`; the scopes are listed in [AGENTS.md](AGENTS.md).
- A change that people will notice adds a line under "Unreleased" in the [changelog](CHANGELOG.md).
