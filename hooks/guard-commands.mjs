// Stops shell commands that destroy work and are rarely meant.
// A safety net for honest mistakes, not a sandbox: a determined command can avoid it.
import { deny, readInput } from "./lib.mjs";

const HOME = String.raw`(?:~|\$HOME|\$\{HOME\}|\$env:USERPROFILE|%USERPROFILE%)`;
const ROOTS = String.raw`(?:/|/\*|${HOME}[\\/]?\*?|[A-Za-z]:[\\/]?\*?|\.git[\\/]?)`;
const END = String.raw`(?=["']?(?:\s|$|[;&|]))`;
const RULES = [
  [new RegExp(String.raw`\brm(?=[^;&|]*\s(?:-\w*[rR]|--recursive))[^;&|]*?\s["']?${ROOTS}${END}`), "this deletes a home, a disk root or the Git history"],
  [new RegExp(String.raw`\b(?:Remove-Item|rd|rmdir)\b(?=[^;&|]*(?:-r|/s))[^;&|]*?\s["']?${ROOTS}${END}`, "i"), "this deletes a home, a disk root or the Git history"],
  [/\bgit\s+(?:-[Cc]\s+\S+\s+|-\S+\s+)*push\b(?=[^;&|]*(?:\s--force(?!-with-lease|-if-includes)\b|\s-\w*f\w*\b|\s\+\S))/, "a forced push can erase other people's commits. Use --force-with-lease after the user agrees"],
  [/\bgit\s+(?:-[Cc]\s+\S+\s+|-\S+\s+)*reset\b[^;&|]*\s--hard\b/, "this discards uncommitted work. Commit or stash first"],
  [/\bgit\s+(?:-[Cc]\s+\S+\s+|-\S+\s+)*clean\b(?=[^;&|]*\s(?:-\w*f|--force))(?![^;&|]*\s(?:-\w*n|--dry-run))/, "this deletes untracked files for ever. Run it with -n and show the list"],
  [/\bgit\s+(?:-[Cc]\s+\S+\s+|-\S+\s+)*(?:checkout|restore)\s+(?:--\s+)?\.(?=\s|$|[;&|])/, "this discards every uncommitted change"],
  [/\bdrop\s+(?:database|schema)\b/i, "this deletes a whole database"],
  [/\b(?:mkfs(?:\.\w+)?|diskpart)\b|\bformat(?:\.com)?\s+[A-Za-z]:/i, "this erases a disk"],
  [/\bterraform\s+(?:-\S+\s+)*(?:destroy|apply\b[^;&|]*-(?:auto-approve|destroy))\b/, "this changes real infrastructure without review"],
  [/\bgit\s+(?:-[Cc]\s+\S+\s+|-\S+\s+)*(?:commit|push)\b[^;&|]*\s--no-verify\b/, "this skips the project's checks. Fix what they report"],
];

const input = await readInput();
// Messages such as `git commit -m "..."` may mention these commands without running them.
const command = String(input.tool_input?.command ?? "").replace(/(\s(?:-\w*m|--message)[\s=]*)("(?:[^"\\]|\\.)*"|'[^']*')/g, '$1""');
const hit = RULES.find(([pattern]) => pattern.test(command));
if (hit) deny(`Stopped: ${hit[1]}. If the user really wants this, ask them to run it themselves.`);
