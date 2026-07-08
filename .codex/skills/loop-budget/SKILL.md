---
name: loop-budget
description: 检查每次 loop 运行前后的 token 预算和运行日志消耗。当超出预算或没有可执行工作时，执行提前退出。
---

# Loop 预算护栏

在每次 loop 迭代的**开始**和**结束**运行。

## 运行开始时

1. 读取 `loop-budget.md`，确认每日上限和 kill-switch 标记。
2. 读取 `loop-run-log.md` 中最近 24 小时的条目。
3. 汇总今天当前模式的 `tokens_estimate`。
4. 如果消耗 ≥ 该模式每日上限的 80%，进入**只报告模式**（不派生 sub-agent，不自动修复）。
5. 如果消耗 ≥ 100%，或 `loop-pause-all` 已设置，立即退出，并在 `STATE.md` 中写一行说明。
6. 如果观察列表或状态中没有可执行事项，在 <5k tokens 内退出（不要派生 sub-agent）。

## 运行结束时

向 `loop-run-log.md` 追加一个 JSON 对象：

```json
{
  "run_id": "<ISO8601>",
  "pattern": "<pattern-id>",
  "duration_s": <number>,
  "items_found": <number>,
  "actions_taken": <number>,
  "escalations": <number>,
  "tokens_estimate": <number>,
  "outcome": "no-op | report-only | fix-proposed | escalated"
}
```

## 规则

- 绝不超过 `loop-budget.md` 中的 `max sub-agent spawns/run`。
- 高频模式（CI Sweeper、PR Babysitter）在没有可执行事项时**必须**提前退出。
- 如果触发自我限流，在 `loop-budget.md` 的 **Alerts This Period** 下追加一行。
