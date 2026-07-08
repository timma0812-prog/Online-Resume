# Loop 预算 — AI HR 线上简历

> 主 loop：**Daily Triage**（由 loop-init 脚手架生成）

## 每日限制

| Loop | 每日最多运行次数 | 每日最大 token 数 | 每次运行最多 sub-agent 数 |
|------|--------------|----------------|--------------------------|
| Daily Triage | 2 | 100k | 0 (L1) / 3 (L2) |

## 超出预算时

1. 暂停调度器（`scheduler_delete` 或禁用自动化）。
2. 将事件追加到 `loop-run-log.md`。
3. 通知人工负责人（Slack / issue / `STATE.md` 高优先级区）。

## Kill switch

- 命令或 issue 标签：`loop-pause-all`
- 只有人工在 `STATE.md` 中清除该标记后才能恢复。

## 估算消耗

```bash
npx @cobusgreyling/loop-cost --pattern daily-triage
```
