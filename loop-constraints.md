# Loop Constraints

> Add rules below with `/constraints <rule>` in your agent.
> The `loop-constraints` skill reads this file at the start of every run.
> Constraints here are **binding** — the agent MUST follow them.

## Push & Merge
- Don't push before telling me
- Never auto-merge to main without human approval
- Always create a draft PR first; let me review before marking ready

## Paths
- Never edit .env, .env.*, auth/, payments/, secrets/, credentials/
- Never edit infrastructure configs without human approval
- Project docs and code must stay under `/Users/mayiming/Desktop/开发/线上简历`
- Do not create project docs or source code under `/Users/mayiming/Documents/Playground`
- The only approved external source reference is `/Users/mayiming/Desktop/Resume/最新/马一鸣 - 北京大学 - 昆士兰大学73.pdf`

## Code
- Always run tests before proposing a fix
- Never disable tests to make CI green
- Never refactor unrelated code — one fix per run
- Max 3 fix attempts per item; escalate after
- Enforce the attempt limit mechanically: log each try to `loop-ledger.json` and run `loop-context --check` before retrying (see the `loop-guard` skill)
- Build the public resume as a frontend project inside this repository only
- Keep resume data in structured local data files, not scattered hardcoded labels
- Do not add heavy charting dependencies unless a lightweight CSS/SVG implementation cannot meet the design
- Verify desktop and mobile rendering before claiming completion

## Resume Content Safety
- Do not expose phone, WeChat, or email as raw visible text on initial page load
- Contact details may appear only after an explicit contact reveal interaction
- Do not include candidate names, supplier details, salaries, contracts, or confidential internal company details
- Use `DeerRecall` and `HR agent` for ForentX projects
- Never show `DeerCall` in the public resume
- Do not include `DeepSeek` or `Manus` in AI Toolchain
- Chinese is the main language; English is used only for key titles and module labels

## Communication
- Always tell me what you're about to do before doing it
- Never close an issue or PR without my approval

## Budget
- If token spend hits 80% of daily cap, switch to report-only
- If loop-pause-all is active, exit immediately

---
<!-- Add your own rules below. Use plain English. The loop reads this verbatim. -->
