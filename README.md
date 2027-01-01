# Origin: saving goal simulation

Enter a total amount and a month, and see the monthly deposit that gets you there.

**Live demo:** https://luongtrihoang.github.io/origin-savings-goal/

## Run

Needs Node 22.12+ and pnpm 10 (`npm install -g pnpm@10`).

```sh
pnpm install
pnpm dev
```

## Test

```sh
pnpm exec playwright install chromium webkit   # once
pnpm check                              # lint, types, spec coverage, tests, build
pnpm e2e                                # full flow, desktop and mobile
pnpm shots                              # screenshots to compare with docs/mockup
```

Run `check` and `e2e` one after the other: Vite refuses two builds of a project at once.

## Structure

```
src/app                      page shell; the only place that reads the clock
src/features/savings-plan    domain (pure calculation), state hook, components
src/shared                   ui, lib and styles that know nothing about savings
src/assets                   logo and goal artwork from the Figma file
```

- [Requirements and assumptions](docs/spec.md), including where the brief contradicts itself
- [Architecture](docs/adr/0001-architecture.md) and [libraries](docs/adr/0002-libraries.md)

## How AI was used

This project was built with Claude Code, and the setup is in the repo: `AGENTS.md` holds the rules,
`.claude/` the agents, skills and hooks. Each requirement has an id that a test must carry. A hook runs
`pnpm check` and `pnpm e2e` when the AI wants to finish, and sends it back once if they are red. A second agent, which
cannot edit, reviews each feature.
