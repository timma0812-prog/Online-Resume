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
