# origin-savings-goal

One screen: simulate saving towards a goal. React, TypeScript, SCSS Modules, Vite.

## Commands

- `pnpm dev` runs the app.
- `pnpm check` runs lint, types, spec coverage, unit and component tests, and the build.
- `pnpm e2e` runs the Playwright flow on desktop Chromium and mobile WebKit. Run it after
  `pnpm check`, not beside it. The two together are the gate, and the Stop hook runs both. `pnpm shots` writes `artifacts/*.png`.
- First run: `pnpm install && pnpm exec playwright install chromium webkit`.

## Rules

The linter checks the direction of imports and that `app` stays out of a feature's internals. The rest
is checked in review.

- Imports go one way: `app` → `features` → `shared`. Biome fails the gate otherwise. From outside, a
  feature is imported through its `index.ts` only.
- `features/*/domain` is pure TypeScript: no React, no UI, no clock. The current month is an argument.
- `shared` knows nothing about savings. Shared components are controlled: `value` in, `onChange` out.
- Only `shared/lib/month.ts` imports `date-fns`. Only `MoneyInput` imports `react-number-format`.
- Money is integer cents. Text becomes cents in `toCents` and nowhere else.
- Do not store what can be derived. State is the amount and the month.
- Colours, radii and the breakpoint come from `shared/styles/_tokens.scss`, text from
  `@include text(<style>)`. Both use the names in the Figma file.
- A new dependency needs a line in `docs/adr/0002-libraries.md` saying what it replaces.

## Tests

- A requirement lives in `docs/spec.md` with an id, and a test title carries that id: `[R4] ...`.
- Test what the user sees, by role and name. No class names, no internal state, no mocked modules.
- `*.test.ts` runs in Node, `*.test.tsx` in a real Chromium, `e2e/*.spec.ts` against the build.

## Workflow

Use `/feature` for any change in behaviour and `/verify-ui` for any change in looks. The owner
approves the plan and the screenshots. Never push without being asked.
