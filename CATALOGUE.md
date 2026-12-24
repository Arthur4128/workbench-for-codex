# Catalogue

## Commands

| Command | What it does |
|---|---|
| [`$go-feature`](commands/go-feature/SKILL.md) | Take a feature from request to reviewed code |
| [`$go-fix`](commands/go-fix/SKILL.md) | Fix a bug from report to regression test |
| [`$go-review`](commands/go-review/SKILL.md) | Review the current branch or a given pull request |
| [`$go-ship`](commands/go-ship/SKILL.md) | Prepare finished work to be merged |
| [`$go-plan`](commands/go-plan/SKILL.md) | Write a plan and stop |
| [`$go-continue`](commands/go-continue/SKILL.md) | Pick up unfinished work |
| [`$go-handoff`](commands/go-handoff/SKILL.md) | Leave the work ready for someone else |
| [`$go-onboard`](commands/go-onboard/SKILL.md) | Get to know this repository |
| [`$go-explain`](commands/go-explain/SKILL.md) | Explain a file, function or flow |
| [`$go-test`](commands/go-test/SKILL.md) | Add the tests that matter most here |
| [`$go-check`](commands/go-check/SKILL.md) | Run all checks and summarise |
| [`$go-green`](commands/go-green/SKILL.md) | Make a failing build or CI pass |
| [`$go-refactor`](commands/go-refactor/SKILL.md) | Improve the structure of an area |
| [`$go-simplify`](commands/go-simplify/SKILL.md) | Simplify the latest changes |
| [`$go-clean`](commands/go-clean/SKILL.md) | Remove what is no longer used |
| [`$go-secure`](commands/go-secure/SKILL.md) | Do a security check of the project |
| [`$go-fast`](commands/go-fast/SKILL.md) | Make a slow operation faster |
| [`$go-upgrade`](commands/go-upgrade/SKILL.md) | Upgrade a dependency or framework |
| [`$go-migrate`](commands/go-migrate/SKILL.md) | Change the database schema safely |
| [`$go-api`](commands/go-api/SKILL.md) | Design and build an endpoint |
| [`$go-screen`](commands/go-screen/SKILL.md) | Build or improve a screen |
| [`$go-docs`](commands/go-docs/SKILL.md) | Bring documentation up to date |
| [`$go-release`](commands/go-release/SKILL.md) | Prepare a release |
| [`$go-incident`](commands/go-incident/SKILL.md) | Investigate a problem in production |
| [`$go-postmortem`](commands/go-postmortem/SKILL.md) | Write up an incident |
| [`$go-research`](commands/go-research/SKILL.md) | Answer a technical question with sources |
| [`$go-compare`](commands/go-compare/SKILL.md) | Compare options and recommend one |
| [`$go-decide`](commands/go-decide/SKILL.md) | Record a decision already taken |
| [`$go-conflicts`](commands/go-conflicts/SKILL.md) | Resolve the current merge or rebase |
| [`$go-feedback`](commands/go-feedback/SKILL.md) | Work through review comments |
| [`$go-doubt`](commands/go-doubt/SKILL.md) | Challenge the last conclusion |
| [`$go-parallel`](commands/go-parallel/SKILL.md) | Divide a large task among agents |
| [`$go-agents-md`](commands/go-agents-md/SKILL.md) | Create or trim the instructions for agents |
| [`$go-tickets`](commands/go-tickets/SKILL.md) | Turn an idea into tickets |
| [`$go-retro`](commands/go-retro/SKILL.md) | Learn from the work just done |

## ⭐ Advanced agents

| Agent | What it does | Edits files? |
|---|---|---|
| [`code-archaeologist`](agents/code-archaeologist.toml) | Reconstructs why unfamiliar code is the way it is, from structure and history | no |
| [`specification-engineer`](agents/specification-engineer.toml) | Turns vague requirements into precise states, rules and counterexamples | no |
| [`systems-implementer`](agents/systems-implementer.toml) | Implements demanding changes with explicit invariants and failure behaviour | yes |
| [`resilience-tester`](agents/resilience-tester.toml) | Tests behaviour under injected faults in local or test environments | yes |
| [`design-systems-engineer`](agents/design-systems-engineer.toml) | Builds component libraries with solid interfaces, theming and accessibility | yes |
| [`mobile-performance-engineer`](agents/mobile-performance-engineer.toml) | Diagnoses start-up, frame, memory, battery and offline problems in mobile apps | yes |
| [`distributed-systems-engineer`](agents/distributed-systems-engineer.toml) | Designs and corrects services that must survive lost messages, retries and partial failure | yes |
| [`frontend-architect`](agents/frontend-architect.toml) | Structures complex web applications: rendering, state, data and boundaries | yes |
| [`developer-experience-engineer`](agents/developer-experience-engineer.toml) | Improves command lines, SDKs, errors, setup and reference docs | yes |
| [`complexity-analyst`](agents/complexity-analyst.toml) | Finds and removes the complexity that makes a codebase hard to change | yes |
| [`verification-engineer`](agents/verification-engineer.toml) | Chooses and writes the strongest practical test for each risk | yes |
| [`ci-diagnostician`](agents/ci-diagnostician.toml) | Runs checks and analyses pipeline failures, timing and flakiness | no |
| [`build-systems-engineer`](agents/build-systems-engineer.toml) | Repairs and speeds up builds, caches, monorepos and generated code | yes |
| [`history-surgeon`](agents/history-surgeon.toml) | Recovers work and repairs complex Git history safely | yes |
| [`supply-chain-engineer`](agents/supply-chain-engineer.toml) | Secures dependencies, build pipelines and releases | yes |
| [`concurrency-expert`](agents/concurrency-expert.toml) | Finds races, deadlocks and memory-order errors | yes |
| [`postgres-internals-expert`](agents/postgres-internals-expert.toml) | Handles deep Postgres problems: MVCC, vacuum, locks, planner, replication and partitioning | yes |
| [`tail-latency-engineer`](agents/tail-latency-engineer.toml) | Reduces p99 and saturation problems | yes |
| [`type-system-expert`](agents/type-system-expert.toml) | Designs types that prevent errors without making code unreadable | yes |
| [`runtime-memory-expert`](agents/runtime-memory-expert.toml) | Solves leaks, garbage collection pauses, crashes and out-of-memory failures | yes |
| [`work-orchestrator`](agents/work-orchestrator.toml) | Divides a large task among agents and joins the results without conflicts | yes |
| [`kubernetes-reliability-engineer`](agents/kubernetes-reliability-engineer.toml) | Diagnoses and designs reliable Kubernetes workloads | yes |
| [`data-pipeline-engineer`](agents/data-pipeline-engineer.toml) | Builds batch and streaming pipelines that can be repeated and audited | yes |
| [`llm-evaluation-scientist`](agents/llm-evaluation-scientist.toml) | Designs trustworthy evaluations of models, prompts and agents | yes |
| [`multi-tenant-architect`](agents/multi-tenant-architect.toml) | Designs and audits isolation between customers | no |

## ⭐ Advanced: correctness

| Skill | What it does |
|---|---|
| [`explore-interleavings`](skills/explore-interleavings/SKILL.md) | Prove or refute a race condition by controlling the order of events |
| [`fuzz-a-parser`](skills/fuzz-a-parser/SKILL.md) | Find crashes, hangs and wrong acceptance with generated input |
| [`test-the-tests`](skills/test-the-tests/SKILL.md) | Measure whether tests detect faults, by mutation |
| [`verify-contracts`](skills/verify-contracts/SKILL.md) | Check that services can evolve without breaking each other |
| [`test-with-real-services`](skills/test-with-real-services/SKILL.md) | Run integration tests against disposable real databases and brokers |
| [`simulate-deterministically`](skills/simulate-deterministically/SKILL.md) | Test distributed or time-dependent logic with a simulated clock, network and seed |

## ⭐ Advanced: diagnosis

| Skill | What it does |
|---|---|
| [`trace-across-services`](skills/trace-across-services/SKILL.md) | Follow one slow or failed request through services, queues and databases |
| [`read-a-flame-graph`](skills/read-a-flame-graph/SKILL.md) | Locate CPU, allocation or waiting time with profiles |
| [`examine-a-crash`](skills/examine-a-crash/SKILL.md) | Investigate a crash, hang or out-of-memory failure from what remains |
| [`cut-tail-latency`](skills/cut-tail-latency/SKILL.md) | Reduce the slowest percentiles without only improving the average |

## ⭐ Advanced: data and distribution

| Skill | What it does |
|---|---|
| [`diagnose-postgres-locks`](skills/diagnose-postgres-locks/SKILL.md) | Find what blocks a Postgres database and change schemas without a queue |
| [`read-query-plans`](skills/read-query-plans/SKILL.md) | Explain why the database chose a slow plan and correct the cause |
| [`publish-with-outbox`](skills/publish-with-outbox/SKILL.md) | Change the database and publish an event without losing either |
| [`design-a-saga`](skills/design-a-saga/SKILL.md) | Coordinate a process across services that cannot share a transaction |
| [`survive-overload`](skills/survive-overload/SKILL.md) | Keep a service useful when demand or a dependency exceeds its limits |
| [`stop-cache-stampedes`](skills/stop-cache-stampedes/SKILL.md) | Prevent many requests from recalculating the same expired value |
| [`evolve-events`](skills/evolve-events/SKILL.md) | Design and change event schemas that live for years |
| [`partition-big-tables`](skills/partition-big-tables/SKILL.md) | Decide on and perform table partitioning |
| [`prove-tenant-isolation`](skills/prove-tenant-isolation/SKILL.md) | Verify that no path mixes customers in a shared system |
| [`reconcile-two-systems`](skills/reconcile-two-systems/SKILL.md) | Detect and repair differences between two stores that should agree |

## ⭐ Advanced: security

| Skill | What it does |
|---|---|
| [`harden-supply-chain`](skills/harden-supply-chain/SKILL.md) | Protect builds and releases from compromised dependencies, actions and tokens |
| [`block-ssrf`](skills/block-ssrf/SKILL.md) | Prevent a server from being used to reach internal systems |
| [`audit-oauth-flows`](skills/audit-oauth-flows/SKILL.md) | Check OAuth and OpenID Connect integrations for account takeover |
| [`harden-containers`](skills/harden-containers/SKILL.md) | Reduce what a compromised container can do |

## ⭐ Advanced: change at scale

| Skill | What it does |
|---|---|
| [`write-a-codemod`](skills/write-a-codemod/SKILL.md) | Change hundreds of files safely through the syntax tree |
| [`strangle-a-legacy-system`](skills/strangle-a-legacy-system/SKILL.md) | Replace an old system piece by piece while it keeps working |
| [`guard-architecture`](skills/guard-architecture/SKILL.md) | Turn architecture rules into automatic checks |
| [`release-progressively`](skills/release-progressively/SKILL.md) | Release to a small share, compare and go back automatically |
| [`set-slos`](skills/set-slos/SKILL.md) | Define reliability goals and alerts based on how fast the error budget is spent |

## ⭐ Advanced: AI engineering

| Skill | What it does |
|---|---|
| [`evaluate-agents`](skills/evaluate-agents/SKILL.md) | Measure whether an AI agent completes tasks correctly and safely |

## Agents

| Agent | What it does | Edits files? |
|---|---|---|
| [`planner`](agents/planner.toml) | Plans multi-file changes before any code is written | no |
| [`architect`](agents/architect.toml) | Compares system designs and their trade-offs | no |
| [`refactorer`](agents/refactorer.toml) | Improves structure while keeping behaviour | yes |
| [`code-reviewer`](agents/code-reviewer.toml) | Reviews changes for real defects | no |
| [`completion-auditor`](agents/completion-auditor.toml) | Checks that everything requested was really delivered | no |
| [`debugger`](agents/debugger.toml) | Finds root causes by experiment | yes |
| [`incident-helper`](agents/incident-helper.toml) | Helps to investigate a live problem without touching production | no |
| [`security-reviewer`](agents/security-reviewer.toml) | Looks for exploitable weaknesses in code the user owns | no |
| [`auth-specialist`](agents/auth-specialist.toml) | Builds and reviews sign-in, sessions and permissions | yes |
| [`performance-engineer`](agents/performance-engineer.toml) | Makes slow things faster with measurements | yes |
| [`database-specialist`](agents/database-specialist.toml) | Designs schemas, queries and migrations | yes |
| [`api-designer`](agents/api-designer.toml) | Designs contracts between services and clients | no |
| [`accessibility-auditor`](agents/accessibility-auditor.toml) | Finds barriers for people with disabilities | no |
| [`devops-engineer`](agents/devops-engineer.toml) | Works on pipelines, containers and infrastructure code | yes |
| [`release-manager`](agents/release-manager.toml) | Prepares versions, notes and release checks | yes |
| [`observability-engineer`](agents/observability-engineer.toml) | Adds logs, metrics and alerts that help | yes |
| [`docs-researcher`](agents/docs-researcher.toml) | Checks facts about libraries in official sources | no |
| [`migration-lead`](agents/migration-lead.toml) | Leads moves between frameworks, versions or languages in stages | yes |
| [`ai-engineer`](agents/ai-engineer.toml) | Builds features that use language models | yes |
| [`skeptic`](agents/skeptic.toml) | Tries to prove that a conclusion is wrong | no |

## Skills

### Planning

| Skill | What it does |
|---|---|
| [`scope-a-change`](skills/scope-a-change/SKILL.md) | Turn a vague request into a small, agreed scope before coding |
| [`write-a-plan`](skills/write-a-plan/SKILL.md) | Produce an implementation plan with ordered, verifiable steps |
| [`spike-an-unknown`](skills/spike-an-unknown/SKILL.md) | Run a short throwaway experiment to answer one technical question |
| [`record-a-decision`](skills/record-a-decision/SKILL.md) | Write an architecture decision record |
| [`break-down-epic`](skills/break-down-epic/SKILL.md) | Split a large feature into independent tickets that each deliver something |
| [`map-a-codebase`](skills/map-a-codebase/SKILL.md) | Build a working map of an unfamiliar repository |
| [`read-requirements`](skills/read-requirements/SKILL.md) | Extract testable requirements from a spec, ticket or conversation |

### Code quality

| Skill | What it does |
|---|---|
| [`refactor-safely`](skills/refactor-safely/SKILL.md) | Change structure without changing behaviour |
| [`remove-dead-code`](skills/remove-dead-code/SKILL.md) | Find and delete unused code, dependencies and flags safely |
| [`fix-type-errors`](skills/fix-type-errors/SKILL.md) | Resolve type checker errors at the cause |
| [`review-a-diff`](skills/review-a-diff/SKILL.md) | Review a change for real problems |
| [`apply-review-feedback`](skills/apply-review-feedback/SKILL.md) | Work through review comments on a pull request |

### Testing

| Skill | What it does |
|---|---|
| [`test-first`](skills/test-first/SKILL.md) | Build a feature or fix with a failing test first |
| [`fix-flaky-tests`](skills/fix-flaky-tests/SKILL.md) | Find and fix tests that fail at random |
| [`test-coverage-gaps`](skills/test-coverage-gaps/SKILL.md) | Find the untested code that matters |
| [`property-tests`](skills/property-tests/SKILL.md) | Test rules over generated inputs |
| [`load-test`](skills/load-test/SKILL.md) | Measure how a service behaves under load |

### Debugging

| Skill | What it does |
|---|---|
| [`debug-systematically`](skills/debug-systematically/SKILL.md) | Find the root cause of a bug by experiment |
| [`reproduce-a-bug`](skills/reproduce-a-bug/SKILL.md) | Turn a bug report into a minimal reproduction |
| [`bisect-a-regression`](skills/bisect-a-regression/SKILL.md) | Find the commit that introduced a problem |
| [`debug-memory`](skills/debug-memory/SKILL.md) | Investigate memory growth or out-of-memory errors |
| [`debug-concurrency`](skills/debug-concurrency/SKILL.md) | Diagnose races, deadlocks and lost updates |
| [`debug-network`](skills/debug-network/SKILL.md) | Diagnose connection, DNS, TLS, proxy and CORS problems |

### Git and delivery

| Skill | What it does |
|---|---|
| [`write-commits`](skills/write-commits/SKILL.md) | Prepare clear commits from working changes |
| [`open-pull-request`](skills/open-pull-request/SKILL.md) | Prepare a pull request that is quick to review |
| [`resolve-merge-conflicts`](skills/resolve-merge-conflicts/SKILL.md) | Resolve merge or rebase conflicts by understanding both sides |
| [`clean-git-history`](skills/clean-git-history/SKILL.md) | Tidy a private branch before sharing |
| [`cut-a-release`](skills/cut-a-release/SKILL.md) | Prepare a versioned release with notes |
| [`write-changelog`](skills/write-changelog/SKILL.md) | Write release notes for users |
| [`speed-up-ci`](skills/speed-up-ci/SKILL.md) | Reduce pipeline time without losing checks |
| [`rollback-plan`](skills/rollback-plan/SKILL.md) | Plan how to undo a deployment |
| [`incident-response`](skills/incident-response/SKILL.md) | Help during a production incident |
| [`write-postmortem`](skills/write-postmortem/SKILL.md) | Write a blameless incident review |

### Security

| Skill | What it does |
|---|---|
| [`security-review`](skills/security-review/SKILL.md) | Review code for exploitable weaknesses |
| [`threat-model`](skills/threat-model/SKILL.md) | Identify what could be attacked before building |
| [`check-authorization`](skills/check-authorization/SKILL.md) | Verify that users can reach only what they should |
| [`find-secrets`](skills/find-secrets/SKILL.md) | Look for credentials in code and history, and plan the cleanup |
| [`audit-dependencies`](skills/audit-dependencies/SKILL.md) | Assess vulnerable or risky packages |
| [`secure-auth-flow`](skills/secure-auth-flow/SKILL.md) | Build or check sign-in, sessions and password reset |
| [`secure-file-upload`](skills/secure-file-upload/SKILL.md) | Accept files from users safely |
| [`privacy-check`](skills/privacy-check/SKILL.md) | Trace personal data through a system |
| [`harden-config`](skills/harden-config/SKILL.md) | Check deployment configuration for unsafe settings |

### Performance

| Skill | What it does |
|---|---|
| [`profile-first`](skills/profile-first/SKILL.md) | Find what is actually slow before optimising |
| [`optimise-web-vitals`](skills/optimise-web-vitals/SKILL.md) | Improve loading, responsiveness and layout stability of a page |
| [`reduce-bundle-size`](skills/reduce-bundle-size/SKILL.md) | Shrink the JavaScript sent to the browser |
| [`add-caching`](skills/add-caching/SKILL.md) | Add a cache with clear rules |
| [`speed-up-queries`](skills/speed-up-queries/SKILL.md) | Make slow database queries faster |
| [`fix-n-plus-one`](skills/fix-n-plus-one/SKILL.md) | Remove repeated queries or requests inside loops |
| [`reduce-cloud-cost`](skills/reduce-cloud-cost/SKILL.md) | Find waste in infrastructure spending |
| [`background-jobs`](skills/background-jobs/SKILL.md) | Move slow work out of the request and make it reliable |

### Backend

| Skill | What it does |
|---|---|
| [`design-api`](skills/design-api/SKILL.md) | Design an HTTP API before writing it |
| [`build-endpoint`](skills/build-endpoint/SKILL.md) | Implement an API endpoint end to end |
| [`version-api`](skills/version-api/SKILL.md) | Change an API without breaking its clients |
| [`handle-webhooks`](skills/handle-webhooks/SKILL.md) | Receive webhooks reliably and safely |
| [`integrate-third-party`](skills/integrate-third-party/SKILL.md) | Connect to an external API |
| [`idempotent-operations`](skills/idempotent-operations/SKILL.md) | Make operations safe to repeat |
| [`rate-limiting`](skills/rate-limiting/SKILL.md) | Protect a service from excess requests |
| [`realtime-updates`](skills/realtime-updates/SKILL.md) | Add live updates with sockets or server events |
| [`add-monitoring`](skills/add-monitoring/SKILL.md) | Define metrics, alerts and health checks |

### Database

| Skill | What it does |
|---|---|
| [`design-schema`](skills/design-schema/SKILL.md) | Design tables for a new feature |
| [`safe-migration`](skills/safe-migration/SKILL.md) | Write a database migration that does not stop the app |
| [`row-level-security`](skills/row-level-security/SKILL.md) | Write and test access rules in the database |
| [`transactions`](skills/transactions/SKILL.md) | Choose transaction limits and isolation |
| [`backup-and-restore`](skills/backup-and-restore/SKILL.md) | Set up backups that are proven to work |

### Frontend

| Skill | What it does |
|---|---|
| [`build-component`](skills/build-component/SKILL.md) | Create a reusable UI component |
| [`check-accessibility`](skills/check-accessibility/SKILL.md) | Find and fix accessibility barriers |
| [`manage-state`](skills/manage-state/SKILL.md) | Decide where interface state should live |
| [`fetch-data-ui`](skills/fetch-data-ui/SKILL.md) | Load remote data with all its states |
| [`fix-rerenders`](skills/fix-rerenders/SKILL.md) | Find and remove costly repeated rendering |
| [`fix-hydration`](skills/fix-hydration/SKILL.md) | Fix differences between server and browser rendering |

### Documentation

| Skill | What it does |
|---|---|
| [`explain-code`](skills/explain-code/SKILL.md) | Explain how a piece of code works |
| [`write-runbook`](skills/write-runbook/SKILL.md) | Write operating instructions for a task or alert |
| [`write-agents-md`](skills/write-agents-md/SKILL.md) | Create or trim an AGENTS.md so that coding agents work well in a repository |
| [`diagram-a-system`](skills/diagram-a-system/SKILL.md) | Draw architecture or flows as text diagrams |

### AI engineering

| Skill | What it does |
|---|---|
| [`write-prompt`](skills/write-prompt/SKILL.md) | Write or improve a prompt for a language model in a product |
| [`evaluate-llm`](skills/evaluate-llm/SKILL.md) | Build an evaluation for an AI feature |
| [`build-rag`](skills/build-rag/SKILL.md) | Build or repair answers based on documents |
| [`build-mcp-server`](skills/build-mcp-server/SKILL.md) | Create a server that offers tools to AI agents |
| [`guard-llm-app`](skills/guard-llm-app/SKILL.md) | Protect an AI feature from misuse and prompt injection |
| [`control-llm-cost`](skills/control-llm-cost/SKILL.md) | Reduce the cost and delay of model calls while keeping quality |
