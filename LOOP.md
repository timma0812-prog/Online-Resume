# Loop 配置 — AI HR 线上简历

## 目的

使用 loop-engineering 作为执行护栏，构建马一鸣的公开版 AI HR 线上简历。

这个 loop 会保存持久化的项目记忆、约束、预算和验证记录，避免实现过程偏离已经确认的简历定位。

## 范围

项目根目录：

```text
/Users/mayiming/Desktop/开发/线上简历
```

所有项目文档和代码都必须放在这个文件夹下。

项目外唯一允许引用的源文件：

```text
/Users/mayiming/Desktop/Resume/最新/马一鸣 - 北京大学 - 昆士兰大学73.pdf
```

不要在 `/Users/mayiming/Documents/Playground` 中创建项目代码或项目文档。

## 当前 Loop

| 模式 | 频率 | 状态 | 提示词 |
|---------|---------|--------|--------|
| Daily Triage | 手动 / 按需 | 构建期间 L1 只报告 | `运行 $loop-triage。读取 STATE.md 和 loop-constraints.md。更新 STATE.md。不要自动修复。` |

本项目未批准无人值守自动化。这里使用 loop-engineering 是为了保持辅助开发纪律。

## 人工 Gate

以下动作需要人工批准：

- 对外发布或部署网站。
- 在页面初始加载时暴露完整手机号、微信或邮箱。
- 将已确认定位从 “AI-native Recruiting Lead / AI 型招聘负责人” 改成其他方向。
- 添加公司敏感数据、薪资数据、候选人数据、供应商数据、合同细节或内部机密细节。
- 将 PR 标记为 ready、合并、推送，或删除项目文件。

## Worktree

除非未来任务明确需要隔离，否则使用当前项目根目录作为工作树。

对于任何 L2 辅助修复 loop：

- 每个分支或 worktree 只处理一个问题。
- 每个问题最多尝试修复三次。
- 在声称完成前必须通过验证者检查。

## MCP / 连接器

本项目在 L1 辅助开发阶段不需要 MCP 连接器。

如果后续添加连接器，默认使用只读权限。任何具备写入能力的连接器都必须先获得人工批准。

## 验证

交付前必须满足：

- 依赖安装成功。
- 如果配置了 lint 或 typecheck，则必须通过。
- 生产构建成功。
- 桌面端截图已检查。
- 移动端截图已检查。
- 联系方式展开功能可用，并且点击前原始联系方式处于隐藏状态。
- 图表与设计规格中的已批准数据一致。
- 页面不包含 `DeerCall`、`DeepSeek` 或 `Manus`。

## 预算（Budget / token caps / kill switch）

- 每次手动运行最多派生 3 个 sub-agent。
- token caps 由 `loop-budget.md` 管理。
- kill switch 使用 `loop-pause-all`。
- 如果实现被阻塞，或连续三次修复失败，切换为只报告模式。
- 有意义的运行记录写入 `loop-run-log.md`。

## 主要产物

- 设计规格：`docs/superpowers/specs/2026-07-07-ai-hr-resume-design.md`
- 实现计划：`docs/superpowers/plans/2026-07-07-ai-hr-resume-implementation.md`
- 状态：`STATE.md`
- 约束：`loop-constraints.md`
- 运行日志：`loop-run-log.md`
