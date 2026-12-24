// Stops a patch that would write a credential into a file. Never repeats the value.
import { deny, readInput, readPatch } from "./lib.mjs";

const PATTERNS = [
  ["a private key", /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/],
  ["an AWS key", /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ["a GitHub token", /\bgh[pousr]_[A-Za-z0-9]{36,}\b|\bgithub_pat_\w{50,}\b/],
  ["an API key", /\bsk-(?:[a-z]+-)*[A-Za-z0-9_-]{32,}/],
  ["a Slack token", /\bxox[abprs]-[A-Za-z0-9-]{20,}/],
  ["a Stripe live key", /\b[rs]k_live_[A-Za-z0-9]{20,}/],
  ["a Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/],
];

const input = await readInput();
for (const file of readPatch(input.tool_input?.command ?? "")) {
  const found = PATTERNS.find(([, pattern]) => file.added.some((line) => pattern.test(line)));
  if (found) {
    deny(`${file.path} would contain what looks like ${found[0]}. Read it from the environment or a secret store. If it is real and was shared, tell the user to revoke it.`);
    break;
  }
}
