# Changelog

## 0.3.0

All 45 agents rewritten. Each one now says where to look first, how to work, which mistake to catch, what to return and which agent comes next.

- New: `completion-auditor`, which checks that everything requested was really delivered, and `work-orchestrator`, which divides large tasks.
- Removed: `flaky-hunter`, now part of `ci-diagnostician`, and `cryptography-reviewer`, now part of `security-reviewer`.

## 0.2.0

First public version: 45 agents, 110 skills, 35 commands, 6 hooks and an installer that can be undone.
