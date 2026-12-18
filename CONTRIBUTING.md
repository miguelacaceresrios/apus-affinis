# Contributing

Thanks for taking the time. Bug reports, ideas and pull requests are all welcome, in English or Spanish.

- **Found a bug?** Open an issue with the *Bug report* form. The version, your OS and what the **apus** output channel says (**Apus: Show Log**) save a lot of back and forth.
- **Found a security problem?** Don't open an issue: follow [SECURITY.md](SECURITY.md).
- **Want to change something bigger** than a fix? Open an issue first, so we can agree on the approach before you spend time on it.

## Setting up

You need Node.js 22, git, and VS Code 1.90 or later. apus is optional for most work; the integration tests push for real only when `APUS_EXE` points to it.

```bash
npm install
npm test
```

Press **F5** to open a VS Code window with the extension loaded from source. The rest of the scripts, and a map of the source, are in [Project layout](#project-layout).

## Project layout

```
apus-affinis/
├── src/
│   ├── extension.ts        activation: wires the pieces together
│   ├── commands.ts
│   ├── config.ts           validated apus.* settings
│   ├── apusBinary.ts       where apus is, and what to do when it isn't
│   ├── core/               no VS Code imports, unit tested
│   │   ├── apus.ts         running apus and reading its output
│   │   ├── binary.ts       finding the binary
│   │   ├── git.ts          auto-commits, last push, remotes, init
│   │   ├── glob.ts         apus.ignorePatterns, without regular expressions
│   │   ├── inspect.ts      what a folder is before adding it
│   │   ├── lock.ts         cross-process lock
│   │   ├── process.ts      shell-free processes
│   │   ├── remote.ts       validating, showing and redacting URLs
│   │   ├── safety.ts       the check before push
│   │   ├── scheduler.ts    when to push
│   │   ├── stores.ts       watched repositories, added folders, findings let through
│   │   └── time.ts         localized times and countdowns
│   ├── git/api.ts          VS Code's Git extension API
│   ├── repos/              one controller per repository, and the registry
│   └── ui/                 status bar, view, menu, folder, URL and review flows, notifications
├── l10n/                   runtime translations
├── package.nls*.json       manifest translations
├── media/walkthrough/      theme-aware illustrations for the guide
├── images/                 Marketplace icon, activity bar icon, icon font
├── scripts/
│   ├── icons.mjs           builds the icons from the apus shape
│   └── integration.mjs     runs test/integration in your VS Code
└── test/
    ├── unit/               node:test, with real git in temp folders
    └── integration/        inside VS Code, with the Git extension and apus
```

```bash
npm install
npm test               # core unit tests + translation coverage
npm run test:coverage  # the same, with coverage of src/core (fails under 90% of lines)
npm run test:integration  # inside a separate VS Code it downloads (set APUS_EXE to push for real)
npm run lint           # ESLint, with type-aware rules
npm run format         # Prettier (format:check in CI)
npm run compile        # typecheck + esbuild bundle into dist/
npm run l10n           # re-export strings after adding a message
npm run icons          # rebuild activity.svg and apus-icons.woff
npm run install-ext    # package the .vsix and install it into VS Code
```

Press **F5** to open a VS Code window with the extension loaded from source.

The unit tests never contain a real-looking secret: the fake tokens in `test/unit/safety.test.ts` are assembled at runtime, so neither the check nor GitHub's push protection trips on this repository.

## Before opening a pull request

CI runs all of this on Linux, Windows and macOS, so running it locally first saves a round trip:

```bash
npm run check          # types
npm run lint
npm run format:check   # or npm run format to fix it
npm run test:coverage  # fails under 90% of lines in src/core
```

And check that:

- **New behavior has a test.** Logic that doesn't need VS Code goes in `src/core/`, which must not import `vscode`, with unit tests in `test/unit/`. Flows that do need it can get a step in `test/integration/`.
- **Every text the user sees is translated.** Write it in English through `vscode.l10n.t(...)`, run `npm run l10n`, and add the Spanish translation to `l10n/bundle.l10n.es.json`. A unit test fails if one is missing. Texts in `package.json` go in `package.nls.json` and `package.nls.es.json`.
- **`CHANGELOG.md` says what changed** for users, under `## Unreleased` at the top (add the heading if the last release took it).
- **No real-looking secrets in tests.** Build fake tokens from pieces at runtime, like `test/unit/safety.test.ts` does, so neither the check before push nor GitHub's push protection trips on the repository.

## Conventions

- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `ci:`, `build:`, `style:`. The description can be in English or Spanish.
- Code comments are in Spanish, like the rest of the codebase. Comments in English are fine too: explain *why*, not *what*.
- Prettier decides the formatting. Commits that only reformat go in `.git-blame-ignore-revs`.

## Releases

Maintainers only: move the `## Unreleased` notes under `## X.Y.Z - YYYY-MM-DD`, bump `version` in `package.json`, and push to `main`. When `main` gets a version with no tag yet, the release workflow tags it, runs the tests, attaches the `.vsix` to a GitHub Release with those notes, and publishes to the Marketplace and Open VSX when their tokens are set.

## License

By contributing you agree that your contributions are licensed under the [MIT License](LICENSE).
