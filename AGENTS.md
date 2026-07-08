# AGENTS.md

## 项目根目录

本项目的所有工作都必须放在：

```text
/Users/mayiming/Desktop/开发/线上简历
```

不要把项目文档或源代码放到 `/Users/mayiming/Documents/Playground`。

## 测试命令

前端脚手架创建之前：

```bash
git status --short
```

前端脚手架创建之后，运行脚手架中定义的命令。预期基线为：

```bash
npm run lint
npm run build
```

如果某个命令不存在，检查 `package.json`，并使用其中最接近的 lint、typecheck 或 build 命令。

## Loop 约定

- 将 loop-engineering 作为辅助开发机制使用，不作为无人值守自动化。
- 在进行较大编辑前，先阅读 `STATE.md`、`LOOP.md` 和 `loop-constraints.md`。
- 除非用户明确要求实现，否则默认 loop 模式为只报告。
- 人工 gate 和验证规则见 `LOOP.md`。
