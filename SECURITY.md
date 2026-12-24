# Security

**What this project does on your computer:** copies text files and small Node.js scripts to `~/.agents/skills` and `~/.codex`. The hooks read what Codex sends them and files of the project. Nothing is sent to the internet, and the installer downloads nothing.

**What it does not do:** the hooks are a safety net, not a sandbox. An unusual command can get past them. Read the scripts in `hooks/` before approving them, and keep Codex's own permissions on.

**Reporting a weakness:** open an [issue](https://github.com/Arthur4128/workbench-for-codex/issues) saying only that you found a security problem and in which file. Leave out details that would help an attacker, and a private way to talk will be arranged.

Only the latest version receives corrections.
