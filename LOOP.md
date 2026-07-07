# Loop Configuration — AI HR Online Resume

## Purpose

Use loop-engineering as the execution guardrail for building Ma Yiming's public AI HR online resume.

The loop keeps durable project memory, constraints, budget, and verification records so the implementation does not drift from the approved resume positioning.

## Scope

Project root:

```text
/Users/mayiming/Desktop/开发/线上简历
```

All project documentation and code must live under this folder.

Allowed source reference outside the project:

```text
/Users/mayiming/Desktop/Resume/最新/马一鸣 - 北京大学 - 昆士兰大学73.pdf
```

Do not create project code or project docs in `/Users/mayiming/Documents/Playground`.

## Active Loop

| Pattern | Cadence | Status | Prompt |
|---------|---------|--------|--------|
| Daily Triage | Manual / on demand | L1 report-only during build | `Run $loop-triage. Read STATE.md and loop-constraints.md. Update STATE.md. Do not auto-fix.` |

This project is not approved for unattended automation. Use loop-engineering here as an assisted development discipline.

## Human Gates

Human approval is required before:

- Publishing or deploying the site externally.
- Exposing full phone, WeChat, or email on page load.
- Changing approved positioning away from "AI-native Recruiting Lead / AI 型招聘负责人".
- Adding company-sensitive data, salary data, candidate data, supplier data, contract details, or internal confidential details.
- Marking a PR ready, merging, pushing, or deleting project files.

## Worktrees

Use this project root as the working tree unless a future task explicitly needs isolation.

For any L2 assisted fix loop:

- One issue per branch/worktree.
- Max three fix attempts per issue.
- A verifier pass must run before claiming completion.

## MCP / Connectors

MCP connectors are not required for this project during L1 assisted development.

If connectors are added later, use read-only permissions by default. Any write-capable connector requires human approval before use.

## Verification

Before handoff:

- Package install succeeds.
- Lint/typecheck succeeds if configured.
- Production build succeeds.
- Desktop screenshot reviewed.
- Mobile screenshot reviewed.
- Contact reveal works and raw contact details are hidden before click.
- Charts match approved data in the design spec.
- Page contains no `DeerCall`, `DeepSeek`, or `Manus`.

## Budget

- Max sub-agent spawns per manual run: 3.
- Switch to report-only if the implementation is blocked or if three consecutive fixes fail.
- Record meaningful runs in `loop-run-log.md`.

## Primary Artifacts

- Design spec: `docs/superpowers/specs/2026-07-07-ai-hr-resume-design.md`
- Implementation plan: `docs/superpowers/plans/2026-07-07-ai-hr-resume-implementation.md`
- State: `STATE.md`
- Constraints: `loop-constraints.md`
- Run log: `loop-run-log.md`
