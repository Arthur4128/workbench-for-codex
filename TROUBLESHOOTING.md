# Troubleshooting

**The skills do not appear.** Restart Codex. Check that they are in `~/.agents/skills`. Type `$go-plan` or open `/skills`.

**The agents do not appear.** Check `~/.codex/agents`, or the folder in `CODEX_HOME`. Ask by name: "use the skeptic agent".

**The hooks do not run.** Codex needs your approval first: open `/hooks` in the CLI. `node` must be found by the terminal.

**A hook stopped a command I really want.** Run it yourself in a terminal. The hooks only affect Codex.

**The installer skipped files.** You already had files with those names, or changed them. It never replaces them.

**`hooks.json is not valid JSON`.** The installer changed nothing. Correct that file and run it again.

**Too many skills.** Delete the folders you do not use from `~/.agents/skills`.

**Remove everything.** `node install.mjs --uninstall`

Still stuck? [Open an issue](https://github.com/Arthur4128/workbench-for-codex/issues) without passwords, keys or customer data.
