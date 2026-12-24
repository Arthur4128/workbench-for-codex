# Writing skills, commands and agents

## A skill

`skills/<name>/SKILL.md`, with the same name in the folder and in the file:

```
---
name: read-query-plans
description: "What it does. Use when ..."
---
```

- The description decides if Codex finds it. Say what it does and when to use it, in fewer than 300 characters.
- Five or six steps, in the order of the work. Each says something that a good programmer would not do automatically.
- **Trap:** the mistake that people really make.
- **Hand over:** the evidence that the work is right.
- Fit in one page. If code helps, it must be small, and it needs a test in `tests/examples.test.mjs` or `tests/sql.test.mjs`.

## A command

`commands/go-<name>/SKILL.md` joins existing skills and agents, says when it is done, and has `agents/openai.yaml` with `allow_implicit_invocation: false`, so that it only starts when called.

## An agent

`agents/<name>.toml` with `name`, `description`, `model_reasoning_effort` and `developer_instructions`. The instructions have these parts: Look first, Work, The mistake you exist to catch, Return, Pass on, Limits.

## A hook

A script in `hooks/` that reads JSON and answers with JSON. It must be fast, work offline, never repeat a secret, and let ordinary work through. Test both what it stops and what it allows.
