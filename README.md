<p align="center">
  <img src="assets/hero.svg" alt="Workbench for Codex: 45 agents, 110 skills, 35 commands and 6 hooks" width="100%" />
</p>

<p align="center"><strong>Language:</strong> <a href="README.md">English</a> | <a href="docs/pt-BR/README.md">Português (Brasil)</a></p>

<p align="center">
  <a href="https://github.com/Arthur4128/workbench-for-codex/actions/workflows/ci.yml"><img src="https://github.com/Arthur4128/workbench-for-codex/actions/workflows/ci.yml/badge.svg" alt="Tests" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license" /></a>
  <a href="https://github.com/Arthur4128/workbench-for-codex/stargazers"><img src="https://img.shields.io/github/stars/Arthur4128/workbench-for-codex?style=flat" alt="GitHub stars" /></a>
</p>

# Workbench for Codex

**45 agents, 110 skills, 35 commands and 6 hooks for [OpenAI Codex](https://developers.openai.com/codex).**

Codex already writes code. This gives it working habits: agree on the scope, prove the cause, test the change, doubt the result, and stop before doing damage.

**Only want one thing?** Take a single folder, such as [`skills/test-the-tests`](skills/test-the-tests), and copy it to `~/.agents/skills`. No installer needed.

[Install](#-install) · [Start using](#-start-using) · [What's inside](#-whats-inside) · [Catalogue](CATALOGUE.md) · [Troubleshooting](TROUBLESHOOTING.md)

## 🚀 Install

You need Codex, [Git](https://git-scm.com) and [Node.js](https://nodejs.org) 20 or newer.

```
git clone https://github.com/Arthur4128/workbench-for-codex.git
cd workbench-for-codex
node install.mjs --dry-run
node install.mjs
```

The dry run only shows what would happen. Afterwards restart Codex. It asks you to review the hooks before it uses them; read them, they are short.

| Option | |
|---|---|
| `--no-hooks` | Only agents, skills and commands |
| `--uninstall` | Removes what it installed. Files you changed stay |

Skills go to `~/.agents/skills`; agents and hooks go to `~/.codex` (or `CODEX_HOME`). To take only what you like, copy single folders by hand.

## 💬 Start using

```
$go-onboard
$go-fix The total is wrong when the cart has a discount
$go-review
Ask the skeptic agent if this is really fixed
```

More in [examples](examples/README.md).

## 📦 What's inside

```
workbench-for-codex/
├── agents/       45 specialists, one TOML file each
├── skills/       110 ways of working, one folder each
├── commands/     35 complete jobs, called with $go-...
├── hooks/        6 small automatic checks
├── docs/         guides and translation
├── examples/     requests to copy
├── tests/        run the hooks, the installer and the code in the skills
├── install.mjs   installs and uninstalls
└── CATALOGUE.md  everything, with one line each
```

## 🧠 Key concepts

| | What it is | How it starts |
|---|---|---|
| 🧑‍🔧 **Agent** | A specialist that works apart. It knows where to look first, which mistake to catch, what to return and who comes next. **25 are advanced** | "Ask the skeptic agent..." |
| 📚 **Skill** | How to do one kind of work: steps, the usual trap, what to hand over. **30 are advanced, with example code** | Codex chooses it, or you type `$name` |
| ⌨️ **Command** | A complete job that joins skills and agents | You type `$go-fix` |
| 🪝 **Hook** | A check that runs by itself | After you approve it |

## ⭐ The advanced part

| Problem | Skill |
|---|---|
| It fails once in a thousand runs | `explore-interleavings` |
| Tests pass and bugs still escape | `test-the-tests` |
| p99 is terrible and the average looks fine | `cut-tail-latency` |
| The database freezes during a migration | `diagnose-postgres-locks` |
| Events get lost or arrive twice | `publish-with-outbox` |
| One slow service brings down the rest | `survive-overload` |
| Is the new AI agent really better? | `evaluate-agents` |

**The examples are not decoration.** The tests take the JavaScript and SQL out of the skills, run them, and try to break them: a crash at every step of a saga, a thousand simultaneous requests, private addresses in disguise. Shell, YAML and text examples are not run.

## 🪝 Hooks

| Hook | When | What it does |
|---|---|---|
| `session-context` | Start | Tells Codex the branch, pending files and the project's scripts |
| `guard-commands` | Before a command | Stops things like `rm -rf ~`, `git reset --hard`, forced push, `DROP DATABASE` |
| `guard-secrets` | Before an edit | Stops known kinds of keys from being written into a file |
| `protect-files` | Before an edit | Protects `.env` and lock files |
| `check-edits` | After an edit | Reports broken JSON and conflict markers |
| `before-finish` | End | Looks once for `debugger`, `test.only` and unresolved conflicts |

They run on your computer and send nothing. They are a **safety net for mistakes, not a sandbox**: a command written in an unusual way can get past them. Keep Codex's own permissions on.

## ✨ Why use it

- **Made for Codex, not translated to it.** Native agent files, and commands as skills called by name, since OpenAI has deprecated the old custom prompts.
- **Short.** Most skills have about 150 words, and the advanced ones stay on one page. Long instructions cost context and get ignored.
- **It looks for its own mistakes.** The `skeptic` agent exists only to prove a conclusion wrong.
- **It respects your setup.** The installer never replaces your files, and it can be undone.

## 📖 Guides

| Guide | For |
|---|---|
| [Catalogue](CATALOGUE.md) | Finding the right skill, agent or command |
| [Examples](examples/README.md) | Requests to copy |
| [Writing skills](docs/WRITING-SKILLS.md) | Creating your own |
| [Troubleshooting](TROUBLESHOOTING.md) | When something does not appear or is blocked |
| [Changelog](CHANGELOG.md) | What changed |

## ⚠️ What has been tested

- **Yes:** the hooks with simulated Codex messages, the installer on temporary folders, the code examples, and the format of every file. Run `npm install` and `npm test` (Node.js 24 or newer).
- **Not yet:** a real session inside Codex, and a comparison of results with and without the workbench. We make no promise of better scores. [Reports are welcome](https://github.com/Arthur4128/workbench-for-codex/issues).
- 145 skills is a lot. Codex limits how much of the skill list it reads at the start and may shorten it. If you notice that, delete the folders you do not use.

## 🧪 Running tests

```
npm install
npm test
```

## 🤝 Contributing

Ideas, corrections and reports of failure are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

The most useful thing you can send is a real session: what you asked, what Codex did, and what went wrong. If the workbench saved you time, a star helps other people find it.

## 📄 License

[MIT](LICENSE). Made by [Arthur4128](https://github.com/Arthur4128). Not affiliated with OpenAI.
