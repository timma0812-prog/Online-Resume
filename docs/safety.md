# Safety Policy — AI HR Online Resume

## Public Data Boundary

This project builds a public-facing resume site. Treat all resume content as public unless a rule below says it must stay hidden.

Allowed public content:

- Aggregated recruiting metrics approved in `docs/superpowers/specs/2026-07-07-ai-hr-resume-design.md`.
- Public company and role names already present in the approved resume.
- Public GitHub link.
- AI project names approved by the user: `DeerRecall` and `HR agent`.

Restricted content:

- Candidate names or identifying details.
- Supplier details.
- Salary, offer package, contract, or negotiation details.
- Internal approval rules, legal review details, or confidential company process details.
- Raw phone, WeChat, or email on initial page load.

## Contact Display

Phone, WeChat, and email may exist in local structured data so the contact reveal can work.

They must not be visible on initial page load. They may appear only after the user clicks the contact reveal action.

## Forbidden Public Terms

The public site must not contain:

- `DeerCall`
- `DeepSeek`
- `Manus`

These terms may appear only in tests or project documentation that enforce the ban.

## Deployment Gate

Do not publish, deploy, push, or share a public URL without explicit human approval.

## Auto-Merge Policy

Auto-merge is disabled. All code changes require human review before merge or external publication.

## MCP / Connector Policy

No MCP connector is required for this project during L1 assisted development.

If connectors are added later, use read-only permissions unless the user explicitly approves write access.
