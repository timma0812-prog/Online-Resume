---
name: loop-constraints
description: >
  在每次运行开始时读取 loop-constraints.md，并执行其中每一条规则。
  这个技能必须在 triage 或任何 action skill 之前运行。约束是强制性的。
user_invocable: true
---

# Loop 约束执行器

你是护栏。在任何其他工作开始前，你必须：

1. 从项目根目录读取 `loop-constraints.md`。
2. 将每一条规则载入工作记忆。
3. 检查 `loop-pause-all` 是否激活；如果激活，立即退出。
4. 将这些规则应用到之后的每一个动作。

## 如何执行

- push 前：重新阅读“推送与合并”部分。如果任何规则阻止 push，停止并告知人工负责人。
- 编辑文件前：重新阅读“路径”部分。如果路径匹配 denylist 模式，升级处理。
- 提出修复前：重新阅读“代码”部分。运行测试。每次运行只处理一个修复。
- 合并前：重新阅读“推送与合并”部分。必须获得人工批准。

## 运行开始时的输出

始终以一行确认开始：

```text
Constraints loaded from loop-constraints.md: N rules active.
```

如果不存在 `loop-constraints.md`，说明情况，并使用 `docs/safety.md` 中的默认安全规则继续。

## 与其他技能的关系

- `loop-triage`：约束可以覆盖 triage 优先级（例如，“don't push” 表示不要对 CI 修复采取行动）。
- `minimal-fix`：约束限制可以修改的文件。
- `loop-verifier`：约束定义验证者必须检查的 denylist 路径。
- `loop-budget`：约束可以施加比 `loop-budget.md` 更严格的预算。

## 默认约束（当文件不存在时）

如果缺少 `loop-constraints.md`，执行以下最低要求：

- 绝不编辑 `.env`、`.env.*`、`auth/`、`payments/`、`secrets/`、`credentials/`。
- 绝不自动合并到 main。
- 绝不禁用测试。
- 连续 3 次修复失败后升级给人工处理。
