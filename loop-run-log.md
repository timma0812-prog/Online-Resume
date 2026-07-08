# Loop 运行日志 — AI HR 线上简历

每次运行追加一条记录。清理 30 天以前的记录。

## 格式

```json
{
  "run_id": "2026-06-09T08:15:00Z",
  "pattern": "daily-triage",
  "duration_s": 45,
  "items_found": 4,
  "actions_taken": 1,
  "escalations": 0,
  "tokens_estimate": 52000,
  "outcome": "report-only | fix-proposed | escalated | no-op"
}
```

## 最近运行

<!-- Loop 会在此行下方追加记录 -->

```json
{
  "run_id": "2026-07-07T15:35:00+08:00",
  "pattern": "daily-triage",
  "duration_s": 300,
  "items_found": 1,
  "actions_taken": 4,
  "escalations": 0,
  "tokens_estimate": 60000,
  "outcome": "report-only"
}
```

```json
{
  "run_id": "2026-07-08T13:45:00+08:00",
  "pattern": "scaffold",
  "duration_s": 600,
  "items_found": 1,
  "actions_taken": 3,
  "escalations": 0,
  "tokens_estimate": 70000,
  "outcome": "fix-proposed",
  "notes": "创建 Vite/React/TypeScript/GSAP 脚手架；修复 Vitest 与 Vite 版本类型冲突；build 当前等待 src/main.tsx。"
}
```

```json
{
  "run_id": "2026-07-08T13:50:00+08:00",
  "pattern": "data-model",
  "duration_s": 420,
  "items_found": 0,
  "actions_taken": 2,
  "escalations": 0,
  "tokens_estimate": 52000,
  "outcome": "fix-proposed",
  "notes": "先写数据测试并确认缺少 resume.ts 时失败；随后实现结构化数据模型，npm test 与 npm run lint 通过。"
}
```
