<p align="center">
  <img src="images/banner.png" width="900" alt="Apus affinis">
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=miguelacaceresr.apus-affinis"><img src="https://img.shields.io/visual-studio-marketplace/v/miguelacaceresr.apus-affinis?label=Marketplace" alt="Marketplace"></a>
  <a href="https://github.com/miguelacaceresrios/apus-affinis/actions/workflows/ci.yml"><img src="https://github.com/miguelacaceresrios/apus-affinis/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/miguelacaceresrios/apus-affinis" alt="License"></a>
</p>

<p align="center"><a href="README.es.md">Leer en español</a></p>

Apus affinis commits and pushes your repositories on its own. When a repository you watch has been quiet for a while, it runs `add`, `commit` and `push`, but first it checks that no secrets are about to go up.

<p align="center">
  <img src="images/screenshots/view.png" width="900" alt="The Apus view with three repositories: one watched with a countdown, one held back by a .env file, and one without a URL.">
</p>

## Install

1. Install **Apus affinis** from the [Marketplace](https://marketplace.visualstudio.com/items?itemName=miguelacaceresr.apus-affinis).
2. Click **Download apus** when the extension asks for it.
3. Open a git repository and click **Watch**.

## Use

| To | Do |
|---|---|
| Push on its own | Watch the repository. It pushes after 2 minutes without changes. |
| Push now | <kbd>Shift</kbd>+<kbd>Alt</kbd>+<kbd>P</kbd> (<kbd>Cmd</kbd>+<kbd>Alt</kbd>+<kbd>P</kbd> on macOS). |
| Stop for a while | Click the status bar item and choose **Pause**. |
| Change the folder or URL | Click it in the Apus view. |
| See what it did | **Apus: Show Log** in the Command Palette. |

The status bar shows the repository of the active editor: the time of the last push, the changes waiting and the countdown to the next one. If it turns yellow, something needs your attention. Click it for the menu.

## Check before push

Before every push, apus looks at what is about to leave your machine and holds back:

- `.env` files, private keys and credential files;
- tokens and API keys written inside a file;
- files larger than 50 MB.

An automatic push stops and tells you what it found. Open **Review Held Files…** to add the file to `.gitignore`, stop tracking it, or let it through if it is not a secret. More in [SECURITY.md](SECURITY.md).

## Settings

| Setting | Default | |
|---|---|---|
| `apus.autoStart` | `false` | Watch every repository as soon as it opens. |
| `apus.watchInterval` | `120` | Seconds without changes before pushing. |
| `apus.notifications` | `all` | `all`, `errors` or `off`. |
| `apus.ignorePatterns` | `[]` | Changes that should not start a push, like `*.log`. |

The rest are under **Apus: Rules**.

## Requirements

- [apus](https://github.com/miguelacaceresrios/Apus) 2.1 or later. The extension downloads it for you.
- The Git extension built into VS Code.

## More

- [Changelog](CHANGELOG.md)
- [Security](SECURITY.md)
- [Contributing](CONTRIBUTING.md)

[MIT](LICENSE)
