# AGENTS.md

## Project Root

All work for this project must stay in:

```text
/Users/mayiming/Desktop/开发/线上简历
```

Do not place project documentation or source code in `/Users/mayiming/Documents/Playground`.

## Test Commands

Before the frontend scaffold exists:

```bash
git status --short
```

After the frontend scaffold exists, run the commands defined in that scaffold. Expected baseline:

```bash
npm run lint
npm run build
```

If a command is unavailable, inspect `package.json` and use the closest configured lint/typecheck/build command.

## Loop Conventions

- Use loop-engineering as assisted development, not unattended automation.
- Read `STATE.md`, `LOOP.md`, and `loop-constraints.md` before substantial edits.
- Report-only is the default loop mode unless the user explicitly asks for implementation.
- See `LOOP.md` for human gates and verification.
