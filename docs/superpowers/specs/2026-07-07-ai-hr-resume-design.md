# AI HR Online Resume Design

Date: 2026-07-07
Owner: Ma Yiming
Project type: Public web resume
Primary audience: HR screeners, interviewers, AI/HR/recruiting hiring managers

## Goal

Build a public web resume that positions Ma Yiming as an AI-native Recruiting Lead with strong recruiting delivery capability.

The page must make a reviewer understand three things quickly:

1. This candidate is an AI-type HR and recruiting lead, not only an AI tool user.
2. The candidate has measurable delivery results in AI, R&D, and overseas team hiring.
3. The candidate can turn HR work into data-driven, automated, agent-assisted workflows.

## Non-goals

- Do not expose private candidate, supplier, salary, contract, or internal company details.
- Do not make the page look like a product landing page at the expense of resume readability.
- Do not make a full bilingual site. Use Chinese as the main language with selected English module titles.
- Do not over-emphasize AI tools over recruiting results.

## Visual Direction

Use a hybrid direction:

- Hero: "AI Recruiting Command Center" style. Dark, technical, dashboard-like, high first-impression impact.
- Body: "Executive Portfolio" style. Light, structured, readable, credible for HR screening.

The first screen should feel AI-native and data-rich. The rest of the page should read like a senior, public-facing resume with clear sections, restrained typography, and verifiable business outcomes.

## Hero Content

Primary title:

```text
马一鸣 · AI-native Recruiting Lead
```

Chinese subtitle:

```text
AI 型招聘负责人｜技术招聘、海外团队、招聘自动化强交付
```

Value statement:

```text
把 AI 嵌入招聘漏斗、候选人评估、Offer 流程与入职自动化，在 AI / 研发 / 海外岗位中完成可量化交付。
```

Hero metrics:

- 77: 近两段入职交付
- 57: ForentX 入职
- 14 天: ForentX 平均招聘周期
- 70%: ForentX HR 工作流提效
- 95%: ForentX Offer 到入职转化

## Page Structure

1. Hero / Command Center
   - Identity, positioning, delivery metrics, primary actions.
   - Actions: 联系我, 查看 GitHub, 下载 PDF 简历, 查看 AI 项目.

2. Recruiting Delivery Dashboard
   - Compare ForentX and Beijing Jianzhi Robotics.
   - Use funnel, KPI cards, and short callouts.

3. Case Study: ForentX / 一起住好房
   - Time range: 2025.07-2026.07.
   - Scope: AI agent team, PM, R&D, new media operations, overseas team.
   - Key roles: AI agent application engineer, AI product manager, FDE, frontend/backend engineer, overseas sales.
   - Channels: Boss, JobsDB, referrals, GitHub, Douyin, Xiaohongshu.
   - Results:
     - 381 total sourced/touched candidates.
     - 280 effective resumes, where "effective resume" equals initial screening pass.
     - 261 interviews.
     - 60 offers.
     - 57 onboarded.
     - 14-day average hiring cycle.
     - 70% manual time reduction / efficiency improvement.
   - AI involvement:
     - Resume search.
     - Contact extraction.
     - Resume analysis.
     - Interview analysis.
     - Onboarding automation.
     - Recruiting decision support.

4. AI Projects
   - DeerRecall: AI recruiting workbench / talent recall and resume analysis.
   - HR agent: Offer workflow, approval fields, email templates, AI assistant modules.
   - Show these as real project names.
   - Do not use "DeerCall" anywhere in the public page.

5. Case Study: Beijing Jianzhi Robotics
   - Time range: 2024.12-2025.07.
   - Scope: algorithm engineers, data annotation, data calibration, hardware engineers.
   - Channels: Boss, Maimai, Liepin.
   - Results:
     - 579 total sourced/touched candidates.
     - 357 effective resumes.
     - 150 interviews.
     - 31 offers.
     - 20 onboarded.
     - 21-day average hiring cycle.
     - Approx. 5% effective-resume-to-onboarding conversion, calculated as 20 / 357.
     - 30% manual time reduction / efficiency improvement.
   - AI/data involvement:
     - Resume recognition.
     - Resume screening.

6. AI Toolchain
   - Use this as a support module, not the main story.
   - Tools to show: Codex, Claude Code, ChatGPT, Gemini, OpenClaw.
   - Positioning:
     - Vibe Coding.
     - Agent workflow.
     - Data thinking.
     - HR automation.
   - "200M+ tokens/day" may appear as a small supporting label, not a hero metric.

7. Experience Timeline
   - Focus on ForentX and Beijing Jianzhi Robotics first.
   - Include earlier experience only in condensed timeline form.
   - Keep Kuaishou Kling AI as a relevant AI/product signal, not a competing main story.

8. Education and Background
   - Peking University, Guanghua School of Management, Marketing.
   - University of Queensland, BEL Faculty, Professional Accounting.
   - Overseas background shown moderately through education and overseas recruiting case content.

9. Contact
   - Buttonized public-contact pattern.
   - Default page does not expose phone, WeChat, or email as raw visible text.
   - Contact button reveals email, phone, and WeChat with copy actions.
   - GitHub button links to: https://github.com/timma0812-prog
   - PDF resume download action should be included if a public-safe PDF is available.

## Chart and Data Requirements

Charts should be visually clear and explain their denominator.

Recommended charts:

- ForentX funnel: 381 -> 280 -> 261 -> 60 -> 57.
- Beijing Jianzhi funnel: 579 -> 357 -> 150 -> 31 -> 20.
- Case comparison cards:
  - Candidate pool.
  - Effective resumes.
  - Interviews.
  - Offers.
  - Onboards.
  - Average hiring cycle.
  - Efficiency lift.
- AI workflow coverage map:
  - Search -> Extract -> Analyze -> Interview -> Offer -> Onboard -> Decision support.
- Channel matrix:
  - Boss, JobsDB, referral, GitHub, Douyin, Xiaohongshu, Maimai, Liepin.

Data口径:

- ForentX total conversion: 57 / 381 ~= 15.0%.
- ForentX offer-to-onboard conversion: 57 / 60 = 95.0%.
- ForentX effective resume rate: 280 / 381 ~= 73.5%.
- Beijing Jianzhi effective-resume-to-onboard conversion: 20 / 357 ~= 5.6%, display as approx. 5%.
- Beijing Jianzhi effective resume rate: 357 / 579 ~= 61.7%.

## Interaction Requirements

- Contact reveal with copy buttons.
- Smooth section navigation.
- GitHub external link.
- PDF download action, if file is included in the project.
- Charts should be static SVG/CSS or lightweight React components. No heavy chart library unless it materially improves quality.
- The page should work as a static or single-page app and be easy to deploy.

## Technical Direction

Preferred implementation:

- Create an isolated project under the workspace, e.g. `ai-hr-resume/`.
- Use a modern frontend stack already practical for this workspace:
  - Next.js or Vite + React.
  - TypeScript.
  - Componentized sections.
  - CSS modules or a single clean stylesheet, depending on scaffold.
- Keep data in a structured local module such as `src/data/resume.ts`.
- Build charts from structured data rather than hardcoded visual labels.
- Verify with local dev server and browser screenshots on desktop and mobile.

## Loop Engineering Usage

Use `cobusgreyling/loop-engineering` as the project execution system, not as a UI framework.

Target readiness level for this project: L1/L2 assisted development.

Planned loop artifacts in the project root:

- `STATE.md`: durable project memory and current status.
- `LOOP.md`: loop purpose, scope, cadence, human gates, verification.
- `loop-constraints.md`: binding constraints.
- `loop-budget.md`: token/time budget and kill switch.
- `loop-run-log.md`: append-only execution log.

Initial scaffold command:

```bash
npx @cobusgreyling/loop-init . --pattern daily-triage --tool codex
```

Recommended constraints:

- No auto-merge.
- No external publish/deploy without human approval.
- Do not expose private contact data directly on page load.
- Do not edit unrelated workspace projects.
- Do not include candidate, supplier, salary, contract, or confidential internal details.
- Run build/lint and visual browser verification before claiming completion.
- Max three fix attempts per issue before escalating.

Loop run log should record:

- Design/spec creation.
- Project scaffold.
- Implementation pass.
- Verification pass.
- Any issues found and resolved.

## Testing and Verification

Minimum verification before handoff:

- Package install succeeds.
- Build succeeds.
- Lint or typecheck succeeds if configured.
- Desktop browser screenshot reviewed.
- Mobile browser screenshot reviewed.
- Contact reveal and copy interactions work.
- All chart numbers match the approved data.
- No raw phone, WeChat, or email is visible before clicking contact.
- No "DeerCall" text appears.
- No DeepSeek or Manus appears in AI Toolchain.

## Open Items Before Implementation

- Whether a public-safe PDF resume should be generated or the existing PDF should be linked/downloaded.
- Whether the project should deploy to a public host later.
- Exact final contact reveal text can be copied from the original resume unless user requests masking.
