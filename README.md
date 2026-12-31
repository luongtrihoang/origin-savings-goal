# Origin: saving goal simulation

Enter a total amount and a month, and see the monthly deposit that gets you there.

## Run

Needs Node 22.12+ and pnpm (`corepack enable`).

```sh
pnpm install
pnpm dev
```

## Test

```sh
pnpm exec playwright install chromium   # once
pnpm check                              # lint, types, spec coverage, tests, build
pnpm e2e                                # full flow, desktop and mobile
```

## Structure

```
src/app                      page shell; the only place that reads the clock
src/features/savings-plan    domain (pure calculation), state hook, components
src/shared                   ui, lib and styles that know nothing about savings
```

- [Requirements and assumptions](docs/spec.md), including where the brief contradicts itself
- [Architecture](docs/adr/0001-architecture.md) and [libraries](docs/adr/0002-libraries.md)

## How AI was used

This project was built with Claude Code, and the setup is in the repo: `AGENTS.md` holds the rules,
`.claude/` the agents, skills and hooks. Each requirement has an id that a test must carry, the gate
blocks unfinished work, and a second agent that cannot edit reviews every change.
