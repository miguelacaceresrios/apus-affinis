<p align="center">
  <img src="images/icon.png" width="80" alt="Apus affinis">
</p>

<h1 align="center">Apus affinis</h1>

<p align="center">
  <b>Your repositories push themselves.</b><br>
  Stop typing for a while and your work is committed and pushed — with a check that keeps secrets out.
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=miguelacaceresr.apus-affinis"><img src="https://img.shields.io/visual-studio-marketplace/v/miguelacaceresr.apus-affinis?label=Marketplace" alt="Marketplace"></a>
  <a href="https://github.com/miguelacaceresrios/apus-affinis/actions/workflows/ci.yml"><img src="https://github.com/miguelacaceresrios/apus-affinis/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/miguelacaceresrios/apus-affinis/releases/latest"><img src="https://img.shields.io/github/v/release/miguelacaceresrios/apus-affinis" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/miguelacaceresrios/apus-affinis" alt="License"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#what-you-see">What you see</a> ·
  <a href="#check-before-push">Check before push</a> ·
  <a href="#settings">Settings</a> ·
  <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="images/screenshots/view.png" width="900" alt="The Apus view: portfolio is watched, with 2 changes and the next auto-commit in 4:55; api is held back by a .env file and a token in src/config.ts; notes has no URL yet.">
</p>

## Quick start

1. **Install** Apus affinis from the [Marketplace](https://marketplace.visualstudio.com/items?itemName=miguelacaceresr.apus-affinis) — or `code --install-extension miguelacaceresr.apus-affinis`.
2. **Get apus.** The first time, click **Download apus**: it fetches the right binary for your system.
3. **Watch a repository.** Open it and click **Watch** when apus offers it — or the 👁 next to it in the Apus view.

That's it. Keep working; when the repository has been quiet for 2 minutes, apus runs `add`, `commit` and `push`.

> [!TIP]
> Want to push right now? <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>P</kbd> (<kbd>⌘</kbd>+<kbd>⌥</kbd>+<kbd>P</kbd> on macOS).

## What you see

The **status bar** follows the repository of the active editor. Hover for details, click for the menu.

| Status bar | Meaning |
|---|---|
| `10:48` | Up to date — last push at 10:48. |
| `3 · in 1:40` | 3 changes waiting; auto-commit in 1:40. |
| ⏸ `2` | Paused, with 2 changes. |
| ⟳ | Pushing. |
| 🛡 on yellow | **Held back** — something that shouldn't go up is about to. |
| ☁ `in 4:10` | Offline — the commit is saved here; retrying in 4:10. |
| 🔌 | No URL to push to yet. |
| ⚠ on yellow | Something needs your attention. |

The **Apus view** in the activity bar shows every repository as a card — folder, URL, branch, countdown and recent auto-commits — with one-click actions. Click the folder or the URL to change it.

## Why you'll like it

- 🛡 **Nothing sensitive goes up by accident.** `.env` files, keys, tokens and huge files are stopped before the push.
- ☁ **Offline is not an error.** Commits stay on your machine and apus retries on its own (1, 2, 5, then every 10 minutes).
- 📝 **Useful commit messages.** `chore: update app.ts, README.md +2`, with every file listed in the body.
- 🔧 **Errors come with the fix.** No URL, repository not found, remote ahead: the notification offers the way out.
- 🧭 **Guided setup.** Adding a folder detects whether it's a plain folder, a subfolder or holds several repositories.
- 🌍 **English and Spanish**, following VS Code's language. Multi-root and nested repositories work too.

## Check before push

A secret that reaches GitHub has to be treated as leaked. So before every push, the extension looks at exactly what would leave your machine — new lines, untracked files and unpushed commits — and holds back:

| What | Examples |
|---|---|
| Environment files | `.env`, `.env.local`, `prod.env` (not `.env.example`) |
| Keys and credentials | `id_rsa`, `*.p12`, `*.pfx`, `.netrc`, `.git-credentials`, `credentials.json`, `*.tfstate` |
| Secrets inside a file | private keys; GitHub, GitLab, npm, Slack, AWS, Google, OpenAI, Anthropic and Stripe keys; URLs with a password |
| Big files | Over 50 MB (`apus.maxFileSize`). GitHub rejects anything over 100 MB. |

An **auto-commit** pushes nothing while one is there. A **push by hand** asks first. **Review Held Files…** offers a fix for each:

<p align="center">
  <img src="images/screenshots/held-back.png" width="900" alt="Review Held Files: a .env file, with buttons to add it to .gitignore or let it through, and a GitHub token on line 1 of src/config.ts.">
</p>

- **Add to .gitignore** — for a file git doesn't track yet.
- **Stop tracking it** — keeps it on disk and adds it to `.gitignore`.
- **Not a secret: let it through** — for a false positive; undo it with **Review Files Let Through…**.

<details>
<summary><b>Limits of the check</b></summary>

<br>

Placeholders like `your-token-here` or `${DB_PASSWORD}` don't count, and a secret already in the last commit isn't reported again on every change.

It recognizes the formats above, not every possible password. It can't take back a secret that was already pushed: rotate that secret. If the secret is in a commit you haven't pushed, `.gitignore` can't remove it: undo the commit (`git reset --soft`) and commit again without it. Pushing from apus's own window doesn't run this check yet. Keep GitHub's secret scanning and push protection on as well — details in [SECURITY.md](SECURITY.md).

</details>

## Settings

Most people only touch these three:

| Setting | Default | What it does |
|---|---|---|
| `apus.autoStart` | `false` | Watch every repository as soon as it opens. |
| `apus.watchInterval` | `120` | Seconds of quiet before auto-committing. |
| `apus.notifications` | `all` | `all`, `errors` or `off`. |

<details>
<summary><b>All settings</b></summary>

<br>

| Setting | Default | What it does |
|---|---|---|
| `apus.minInterval` | `300` | Minimum seconds between two auto-commits of the same repository. |
| `apus.ignorePatterns` | `[]` | Globs whose changes don't **trigger** an auto-commit, like `*.log`. They still go in if something else triggers it — use `.gitignore` to keep files out. |
| `apus.messageTemplate` | `chore: update {files}` | Commit subject. `{files}`: up to three file names; `{date}`: date and time. |
| `apus.checkBeforePush` | `true` | Check what is about to be pushed. 🔒 |
| `apus.maxFileSize` | `50` | Largest file, in MB, that can be pushed. 🔒 |
| `apus.logSize` | `20` | How many auto-commits to list. |
| `apus.addToLibrary` | `true` | Add the repositories you open to the apus library (apus 2.4+). 🔒 |
| `apus.path` | *(empty)* | Path to the apus binary. Empty: search the `PATH`. 🔒 |

🔒 User settings only: a repository's `.vscode/settings.json` can't change it, so a repository you clone can't turn off the check or point apus somewhere else.

</details>

<details>
<summary><b>Commands</b></summary>

<br>

All under **Apus** in the Command Palette, and most one click away in the view or the menu.

<p align="center">
  <img src="images/screenshots/menu.png" width="900" alt="The menu of a repository: push now, pause, auto-commits, change folder, change URL, open in browser, remove from Apus, add folder, rules, log and get started.">
</p>

| Command | What it does |
|---|---|
| Push Now | add + commit + push right away, with the same check. <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>P</kbd>. |
| Watch or Pause a Repository | Turns auto-commit on or off for one repository. |
| Add Folder… | Adds a project folder; a plain folder can be initialized. |
| Change Folder… | Points a repository to another folder, keeping it watched. |
| Connect or Change URL… | Sets where a repository pushes to. |
| Review Held Files… | What stopped the last push, with a fix for each. |
| Review Files Let Through… | Findings you marked as not secret. |
| Auto-commits | The latest auto-commits; pick one to open it on GitHub. |
| Remove from Apus | Takes a repository off the list. |
| Rules | The `apus.*` settings. |
| Show Log | What apus did, with tokens masked. |

</details>

<details>
<summary><b>How it works</b></summary>

<br>

The extension doesn't reimplement git:

1. **Detects** changes through VS Code's Git extension, so `.gitignore` is respected.
2. **Waits** until the repository has been quiet for `apus.watchInterval` seconds. Every save restarts the wait.
3. **Checks** what the push would send, and stops if something shouldn't go up.
4. **Pushes** with `apus --json --message "…"`, spawned without a shell, with stdin closed and `GIT_TERMINAL_PROMPT=0`, so it never hangs on a password.
5. **Marks** each commit with the trailer `Apus-Auto: true`:

   ```bash
   git log --grep='^Apus-Auto: true$'
   ```

It keeps no state files of its own: everything it shows is read from git.

</details>

<details>
<summary><b>Safety</b></summary>

<br>

- **Watching is off by default**, and belongs to a repository, not a folder: a different clone in the same folder isn't watched.
- **No auto-commit** during conflicts or with a detached `HEAD`.
- **Two windows never push at once** — a lock lives in `.git/apus.lock`.
- **Nested repositories get a warning**: git would push them as an empty pointer.
- **Credentials stay hidden** in URLs, the log and notifications.
- **Background pushes never ask for credentials**; a push by hand sorts it out.
- **Signed commits:** if GPG would ask for a passphrase, the auto-commit waits for a push by hand.
- **Untrusted workspaces:** the extension doesn't run.

</details>

## Requirements

- [apus](https://github.com/miguelacaceresrios/Apus) 2.1 or later (2.2+ recommended, 2.4+ for the library). The extension offers to download it.
- VS Code's built-in Git extension.

On Windows the binary must be `apus.exe`, not `apusw.exe` (the windowed build).

## Contributing

```bash
npm install
npm test          # unit tests + translation coverage
npm run compile   # typecheck + bundle
```

Press **F5** to run the extension from source. The full layout and scripts are in [CONTRIBUTING.md](CONTRIBUTING.md).

---

<p align="center"><i>Apus affinis</i> is the little swift, a relative of <i>Apus</i>. · <a href="LICENSE">MIT</a></p>
